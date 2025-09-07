const express = require('express');
const router = express.Router();
const articlesController = require('../controllers/Articles.controller');

router.get('/', [
  articlesController.getArticles
]);

router.get('/:id', [
  articlesController.getArticle
]);

router.get('/stats/summary', [
  articlesController.getStats
]);

module.exports = router;
