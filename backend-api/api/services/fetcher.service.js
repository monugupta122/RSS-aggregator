const Parser = require('rss-parser');
const axios = require('axios');
const Article = require('../models/Article.model');
const { webhookService } = require('./webhook.service');

const parser = new Parser();

async function fetchFeed(feed) {
  let items = [];

  try {
    if (feed.type === 'rssapp') {
      // rss.app JSON endpoint
      const res = await axios.get(feed.url);
      items = res.data.items || [];
    } else {
      // Default: RSS/XML feed
      const parsed = await parser.parseURL(feed.url);
      items = parsed.items || [];
    }
  } catch (e) {
    console.error("Failed to parse", feed.url, e.message);
    return;
  }

  for (const i of items) {
    const link = i.link;
    if (!link) continue;

    const exists = await Article.findOne({ link });
    if (exists) continue;

    const art = new Article({
      title: i.title,
      link,
      excerpt: i.contentSnippet || i.description || i.content || '',
      content: i.content || i.description || '',
      publishedAt: new Date(i.pubDate || i.published || Date.now()),
      source: feed._id,
      sourceName: feed.name,
      category: feed.category
    });

    await art.save();

    await webhookService.sendArticleToWebhook(art.toObject(), feed.toObject());
  }
}

module.exports = { fetchFeed };
