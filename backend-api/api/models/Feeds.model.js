const mongoose = require('mongoose');

const FeedSchema = new mongoose.Schema({
  name: { type: String, required: true },
  url: { type: String, required: true, unique: true },
  category: { type: String, default: 'general' },
  type: { type: String, enum: ['rss', 'rssapp'], default: 'rss' }  // NEW
});

module.exports = mongoose.model('Feed', FeedSchema);
