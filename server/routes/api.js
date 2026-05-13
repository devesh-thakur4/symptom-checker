const express = require('express');
const router = express.Router();
const { analyze, getHistory, getHistoryById } = require('../controllers/analyzeController');

// POST /api/analyze - Analyze symptoms
router.post('/analyze', analyze);

// GET /api/history - Get all previous checks
router.get('/history', getHistory);

// GET /api/history/:id - Get a single check
router.get('/history/:id', getHistoryById);

module.exports = router;
