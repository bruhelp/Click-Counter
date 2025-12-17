const express = require('express');
const router = express.Router();
const counterController = require('../controllers/counterController');

// GET /api/counter - получить текущий счётчик
router.get('/counter', counterController.getCounter);

// GET /api/history?limit=10 - получить историю (с query-параметром)
router.get('/history', counterController.getHistory);

// GET /api/history/:id - получить информацию о конкретном клике (req.params)
router.get('/history/:id', counterController.getClickInfo);

// POST /api/counter/increment - увеличить счётчик
router.post('/counter/increment', counterController.incrementCounter);

// PUT /api/counter - установить значение (req.body)
router.put('/counter', counterController.setCounter);

// DELETE /api/counter - сбросить счётчик
router.delete('/counter', counterController.resetCounter);

module.exports = router;