const debug = require("debug");
const log = debug("app:feeds-controller");
const errorHandler = require("../../config/errors");
const Feed = require('../models/Feeds.model');
const { fetchFeed } = require('../services/fetcher.service');

class FeedsController {
  constructor() {
    this.module = "Feed";
  }

  async getFeeds(req, res) {
    try {
      return res.status(200).send({
        success: true,
        data: await Feed.find()
      });
    } catch (error) {
      log(error)
      return res.status(500).send({
        success: false,
        message: error?.message || errorHandler.SERVER_ERROR
      });
    }
  }

  async newFeed(req, res) {
    try {
      const feed = await Feed.create(req.body);

      return res.status(200).send({
        success: true,
        data: feed,
        message: "Feed added successfully"
      });
    } catch (error) {
      log(error)
      return res.status(500).send({
        success: false,
        message: error?.message || errorHandler.SERVER_ERROR
      });
    }
  }

  async deleteFeed(req, res) {
    try {
      await Feed.findByIdAndDelete(req.params.id);

      return res.status(200).send({
        success: true,
        message: "Record deleted successfully"
      });
    } catch (error) {
      log(error)
      return res.status(500).send({
        success: false,
        message: error?.message || errorHandler.SERVER_ERROR
      });
    }
  }

  async getArticleFeeds(req, res) {
    try {
      const feed = await Feed.findById(req.params.id);
      if (!feed) return res.status(404).json({ error: 'Not found' });
      await fetchFeed(feed);

      return res.status(200).send({
        success: true,
        message: "Articles fetched successfully"
      });
    } catch (error) {
      log(error)
      return res.status(500).send({
        success: false,
        message: error?.message || errorHandler.SERVER_ERROR
      });
    }
  }
}

module.exports = new FeedsController();
