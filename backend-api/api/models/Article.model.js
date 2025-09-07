const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
  title: String,
  link: { type: String, unique: true },
  excerpt: String,
  content: String,
  publishedAt: Date,
  source: { type: mongoose.Schema.Types.ObjectId, ref: 'Feed' },
  sourceName: String,
  category: String
}, { timestamps: true });

module.exports = mongoose.model('Article', ArticleSchema);
