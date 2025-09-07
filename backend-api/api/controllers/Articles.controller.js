const debug = require("debug");
const log = debug("app:articles-controller");
const errorHandler = require("../../config/errors");
const Article = require("../models/Article.model");

class ArticlesController {
  constructor() {
    this.module = "Article";
  }

  async getArticles(req, res) {
    try {
      const { q, source, category, page = 1, limit = 20 } = req.query;

      const filter = {};
      if (source) filter.sourceName = source;
      if (category) filter.category = category;
      if (q)
        filter.$or = [
          { title: new RegExp(q, "i") },
          { excerpt: new RegExp(q, "i") },
        ];

      const total = await Article.countDocuments(filter);

      const items = await Article.find(filter)
        .sort({ publishedAt: -1 })
        .skip((Number(page) - 1) * Number(limit))
        .limit(Number(limit));

      return res.status(200).send({
        success: true,
        data: items,
        total,
        page: Number(page),
        limit: Number(limit),
      });
    } catch (error) {
      log(error);
      return res.status(500).send({
        success: false,
        message: error?.message || errorHandler.SERVER_ERROR,
      });
    }
  }

  async getArticle(req, res) {
    try {
      const art = await Article.findById(req.params.id);
      if (!art)
        return res.status(404).json({
          success: false,
          message: "Data not found.",
        });

      return res.status(200).send({
        success: true,
        data: art,
      });
    } catch (error) {
      log(error);
      return res.status(500).send({
        success: false,
        message: error?.message || errorHandler.SERVER_ERROR,
      });
    }
  }

  async getStats(req, res) {
    try {
      const bySource = await Article.aggregate([
        { $group: { _id: "$sourceName", count: { $sum: 1 } } },
      ]);
      const byCategory = await Article.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 } } },
      ]);

      return res.status(200).send({
        success: true,
        data: {
          bySource,
          byCategory,
        },
      });
    } catch (error) {
      log(error);
      return res.status(500).send({
        success: false,
        message: error?.message || errorHandler.SERVER_ERROR,
      });
    }
  }
}

module.exports = new ArticlesController();
