const express = require('express');
const router = express.Router();

let habitHistory = {};

router.get('/', (req, res) => {
  res.json({ status: 'success', data: habitHistory });
});

router.post('/sync', (req, res) => {
  const { habitStore, totalPoints, totalCompleted } = req.body;
  if (habitStore && typeof habitStore === 'object') {
    habitHistory = habitStore;
  }
  res.json({
    status: 'success',
    message: 'Daily habits synced with EcoSaathi Backend!',
    totalCompleted: totalCompleted || 0,
    totalPoints: totalPoints || 0,
    data: habitHistory
  });
});

module.exports = router;
