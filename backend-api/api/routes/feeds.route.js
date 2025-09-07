const express = require('express');
const router = express.Router();
const Feed = require('../models/Feeds.model');
const { fetchFeed } = require('../services/fetcher.service');
const feedsController = require('../controllers/Feeds.controller');
const { body } = require('express-validator');

router.get('/', [
    feedsController.getFeeds
]);

router.post('/', [
    body('name')
        .notEmpty()
        .withMessage('Feed name is required'),
    body('url')
        .isURL()
        .withMessage('Valid feed URL is required'),
    body('type')
        .isIn(['rss', 'rssapp'])
        .withMessage('Type must be either rss or rssapp'),
    body('category')
        .optional()
        .isString()
        .trim(),
    feedsController.newFeed
]);

router.delete('/:id', [
    feedsController.deleteFeed
]);

router.post('/:id/fetch', [
    feedsController.getArticleFeeds
]);

module.exports = router;
