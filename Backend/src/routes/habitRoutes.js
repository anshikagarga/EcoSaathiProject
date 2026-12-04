const express = require('express');
const router = express.Router();

let userHabits = [
  { id: 'waste', title: 'Segregate Your Waste', points: 20, completed: false },
  { id: 'water', title: 'Save Water', points: 15, completed: false },
  { id: 'plastic', title: 'Avoid Single-Use Plastic', points: 20, completed: false },
  { id: 'trees', title: 'Plant More Trees', points: 25, completed: false },
  { id: 'recycle', title: 'Reuse and Recycle', points: 15, completed: false },
  { id: 'energy', title: 'Save Electricity', points: 15, completed: false }
];

router.get('/', (req, res) => {
  const totalPoints = userHabits.filter(h => h.completed).reduce((sum, h) => sum + h.points, 0);
  res.json({ status: 'success', totalPoints, data: userHabits });
});

router.post('/toggle/:id', (req, res) => {
  const habit = userHabits.find(h => h.id === req.params.id);
  if (!habit) return res.status(404).json({ status: 'error', message: 'Habit not found' });
  habit.completed = !habit.completed;
  const totalPoints = userHabits.filter(h => h.completed).reduce((sum, h) => sum + h.points, 0);
  res.json({ status: 'success', totalPoints, data: habit });
});

module.exports = router;
