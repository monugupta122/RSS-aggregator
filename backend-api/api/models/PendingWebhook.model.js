const mongoose = require("mongoose");

const pendingWebhookSchema = new mongoose.Schema({
  payload: { type: Object, required: true }, // The full webhookPayload object
  createdAt: { type: Date, default: Date.now },
  attempts: { type: Number, default: 0 }, // For retry tracking
});

module.exports = mongoose.model("PendingWebhook", pendingWebhookSchema);
