const express = require('express');
const router = express.Router();

// Helper to calculate current & longest streaks from habitStore dates
function calculateStreaks(habitStore = {}) {
  const activeDates = Object.keys(habitStore)
    .filter((date) => Array.isArray(habitStore[date]) && habitStore[date].length > 0)
    .sort();

  if (activeDates.length === 0) return { currentStreak: 0, longestStreak: 0 };

  let longestStreak = 1;
  let tempStreak = 1;

  for (let i = 1; i < activeDates.length; i++) {
    const prev = new Date(activeDates[i - 1]);
    const curr = new Date(activeDates[i]);
    const diffDays = Math.round((curr - prev) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      tempStreak++;
      if (tempStreak > longestStreak) longestStreak = tempStreak;
    } else if (diffDays > 1) {
      tempStreak = 1; // Missed day resets streak
    }
  }

  // Check if streak is still active up to today or yesterday
  const lastActive = new Date(activeDates[activeDates.length - 1]);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  lastActive.setHours(0, 0, 0, 0);
  const gapFromToday = Math.round((today - lastActive) / (1000 * 60 * 60 * 24));

  const currentStreak = gapFromToday <= 1 ? tempStreak : 0;
  return { currentStreak, longestStreak };
}

// Helper to calculate CO2, Water & Plastic saved per habit
function calculateEnvironmentalImpact(habitStore = {}) {
  let co2SavedKg = 0;
  let waterSavedLiters = 0;
  let plasticSavedGrams = 0;

  Object.values(habitStore).forEach((ids) => {
    if (!Array.isArray(ids)) return;
    ids.forEach((id) => {
      if (id === 'segregate-waste') co2SavedKg += 0.8;
      if (id === 'save-water') waterSavedLiters += 25;
      if (id === 'avoid-plastic') plasticSavedGrams += 40;
      if (id === 'plant-trees') co2SavedKg += 1.5;
      if (id === 'reuse-recycle') { co2SavedKg += 0.5; plasticSavedGrams += 20; }
      if (id === 'save-electricity') co2SavedKg += 1.2;
    });
  });

  return {
    co2SavedKg: Number(co2SavedKg.toFixed(2)),
    waterSavedLiters: Math.round(waterSavedLiters),
    plasticSavedGrams: Math.round(plasticSavedGrams)
  };
}

let savedImpactState = {
  currentStreak: 0,
  longestStreak: 0,
  co2SavedKg: 0,
  waterSavedLiters: 0,
  plasticSavedGrams: 0
};

router.get('/', (req, res) => {
  res.json({ status: 'success', data: savedImpactState });
});

router.post('/calculate', (req, res) => {
  const { habitStore } = req.body;
  const streaks = calculateStreaks(habitStore || {});
  const impact = calculateEnvironmentalImpact(habitStore || {});
  savedImpactState = { ...streaks, ...impact };

  res.json({
    status: 'success',
    message: 'Streaks and environmental impact calculated!',
    data: savedImpactState
  });
});

module.exports = router;
