const axios = require("axios");
const PendingWebhook = require("../models/PendingWebhook.model");

class WebhookService {
  constructor() {}

  async sendArticleToWebhook(article, feed) {
    console.log(
      "n8n Webhook URL:",
      process.env.N8N_WEBHOOK_URL,
      process.env.N8N_WEBHOOK_URL
    );
    if (!process.env.N8N_WEBHOOK_URL) {
      console.log("n8n webhook URL not configured, skipping webhook");
      return;
    }

    // Instead of sending immediately, storing in the pending queue
    try {
      const webhookPayload = {
        event: "new_article",
        timestamp: new Date().toISOString(),
        article,
        feed,
        metadata: {
          source: "rss-aggregator",
          version: "1.0",
        },
      };

      await PendingWebhook.create({ payload: webhookPayload });
      console.log(`Webhook buffered for article: ${article.title}`);
    } catch (error) {
      console.error(
        `Failed to buffer webhook for article ${article.id}:`,
        error.message
      );
      throw error;
    }
  }

  async testWebhook() {
    if (!process.env.N8N_WEBHOOK_URL) {
      return {
        success: false,
        message: "n8n webhook URL not configured",
      };
    }

    try {
      const testPayload = {
        event: "test",
        timestamp: new Date().toISOString(),
        message: "Test webhook from RSS Aggregator",
      };

      const response = await axios.post(
        process.env.N8N_WEBHOOK_URL,
        testPayload,
        {
          headers: {
            "Content-Type": "application/json",
            "User-Agent": "RSS-aggregator",
          },
          timeout: 10000,
        }
      );

      return {
        success: true,
        message: `Webhook test successful (Status: ${response.status})`,
      };
    } catch (error) {
      return {
        success: false,
        message: `Webhook test failed: ${error.message}`,
      };
    }
  }

  isConfigured() {
    return !!process.env.N8N_WEBHOOK_URL;
  }

  getWebhookUrl() {
    return process.env.N8N_WEBHOOK_URL;
  }

  updateWebhookUrl(url) {
    process.env.N8N_WEBHOOK_URL = url;
  }

  async processPendingWebhooks() {
    const webhookUrl = process.env.N8N_WEBHOOK_URL;
    if (!webhookUrl) return;

    try {
      // (FIFO)
      const pending = await PendingWebhook.findOne().sort({ createdAt: 1 });
      if (!pending) return; // Queue empty

      const response = await axios.post(webhookUrl, pending.payload, {
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "RSS-aggregator",
        },
        timeout: 10000,
      });

      if (response.status >= 200 && response.status < 300) {
        console.log(
          `Webhook sent successfully for buffered article: ${pending.payload.article.title}`
        );
        await PendingWebhook.deleteOne({ _id: pending._id }); // Clear from queue
      } else {
        console.log(`Error: Webhook returned status ${response.status}`);
      }
    } catch (error) {
      console.error(`Failed to send buffered webhook:`, error.message);
      if (pending) {
        pending.attempts += 1;
        if (pending.attempts >= 3) {
          // Max retries
          await PendingWebhook.deleteOne({ _id: pending._id }); // Remove failed job
          console.log(`Removed failed webhook after max retries`);
        } else {
          await pending.save(); // Save updated attempts for next run
        }
      }
    }
  }
}

const webhookService = new WebhookService();
module.exports = { WebhookService, webhookService };
