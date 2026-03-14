const express = require('express');
const router = express.Router();
const { getChatHistory, postMessage, clearChatHistory } = require('../controllers/chatController');

// Chat routes
router.get('/history', getChatHistory);
router.post('/message', postMessage);
router.delete('/history', clearChatHistory);

module.exports = router;