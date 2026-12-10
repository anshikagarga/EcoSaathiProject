const express = require('express');
const router = express.Router();

let userProfile = {
  name: 'EcoSaathi Member',
  email: 'member@ecosaathi.com',
  city: 'New Delhi',
  primaryGoal: 'Reduce single-use plastic',
  ecoGoal: 'Reduce single-use plastic',
  bio: 'Building daily sustainable habits for a cleaner green India.'
};

let learnings = [];
let natureTimes = [];
let goals = [];

// Main Profile GET, PUT & PATCH
router.get('/', (req, res) => {
  res.json({ status: 'success', data: userProfile, profile: userProfile });
});

const updateProfileHandler = (req, res) => {
  const { name, city, primaryGoal, ecoGoal, bio } = req.body;
  if (name !== undefined) userProfile.name = name;
  if (city !== undefined) userProfile.city = city;
  if (primaryGoal !== undefined) {
    userProfile.primaryGoal = primaryGoal;
    userProfile.ecoGoal = primaryGoal;
  }
  if (ecoGoal !== undefined) {
    userProfile.ecoGoal = ecoGoal;
    userProfile.primaryGoal = ecoGoal;
  }
  if (bio !== undefined) userProfile.bio = bio;

  res.json({
    status: 'success',
    message: 'Profile updated successfully!',
    data: userProfile,
    profile: userProfile
  });
};

router.put('/', updateProfileHandler);
router.patch('/', updateProfileHandler);

// My Learning Journey CRUD (/api/profile/learnings)
router.get('/learnings', (req, res) => {
  res.json({ status: 'success', data: learnings, learnings });
});

router.post('/learnings', (req, res) => {
  const title = req.body.title || req.body.text || req.body.note || 'Eco Learning';
  const item = { _id: Date.now().toString(), id: Date.now().toString(), title, text: title, createdAt: new Date().toISOString() };
  learnings.unshift(item);
  res.status(201).json({ status: 'success', data: item, item });
});

router.delete('/learnings/:id', (req, res) => {
  learnings = learnings.filter((l) => l._id !== req.params.id && l.id !== req.params.id);
  res.json({ status: 'success', message: 'Learning deleted' });
});

// Time in Nature CRUD (/api/profile/nature-time)
router.get('/nature-time', (req, res) => {
  res.json({ status: 'success', data: natureTimes, entries: natureTimes });
});

router.post('/nature-time', (req, res) => {
  const activity = req.body.activity || req.body.title || 'Nature Walk';
  const minutes = Number(req.body.minutes || req.body.duration || 30);
  const item = { _id: Date.now().toString(), id: Date.now().toString(), activity, minutes, createdAt: new Date().toISOString() };
  natureTimes.unshift(item);
  res.status(201).json({ status: 'success', data: item, item });
});

router.delete('/nature-time/:id', (req, res) => {
  natureTimes = natureTimes.filter((n) => n._id !== req.params.id && n.id !== req.params.id);
  res.json({ status: 'success', message: 'Nature time entry deleted' });
});

// Personal Goals CRUD (/api/profile/goals)
router.get('/goals', (req, res) => {
  res.json({ status: 'success', data: goals, goals });
});

router.post('/goals', (req, res) => {
  const title = req.body.title || req.body.text || req.body.goal || 'Green Goal';
  const item = { _id: Date.now().toString(), id: Date.now().toString(), title, text: title, completed: false, createdAt: new Date().toISOString() };
  goals.unshift(item);
  res.status(201).json({ status: 'success', data: item, item });
});

const toggleGoalHandler = (req, res) => {
  const goal = goals.find((g) => g._id === req.params.id || g.id === req.params.id);
  if (!goal) return res.status(404).json({ status: 'error', message: 'Goal not found' });
  goal.completed = req.body.completed !== undefined ? req.body.completed : !goal.completed;
  res.json({ status: 'success', data: goal, item: goal });
};

router.patch('/goals/:id', toggleGoalHandler);
router.put('/goals/:id', toggleGoalHandler);

router.delete('/goals/:id', (req, res) => {
  goals = goals.filter((g) => g._id !== req.params.id && g.id !== req.params.id);
  res.json({ status: 'success', message: 'Goal deleted' });
});

module.exports = router;
