
const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/authMiddleware');

const User = require('../models/User');
const UserLearning = require('../models/UserLearning');
const NatureTimeLog = require('../models/NatureTimeLog');
const SustainabilityGoal = require('../models/SustainabilityGoal');

// All profile routes require authentication
router.use(protect);

// ========================================
// GET PROFILE
// GET /api/profile
// ========================================

router.get('/', async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    res.json({
      status: 'success',
      data: user
    });

  } catch (error) {
    next(error);
  }
});

// ========================================
// UPDATE PROFILE
// PATCH /api/profile
// ========================================

router.patch('/', async (req, res, next) => {
  try {
    const { name, bio, city, ecoGoal } = req.body;

    const updates = {};

    if (typeof name === 'string' && name.trim()) {
      updates.name = name.trim();
    }

    if (typeof bio === 'string') {
      updates.bio = bio.trim().slice(0, 300);
    }

    if (typeof city === 'string') {
      updates.city = city.trim().slice(0, 100);
    }

    if (typeof ecoGoal === 'string') {
      updates.ecoGoal = ecoGoal.trim().slice(0, 200);
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updates,
      {
        new: true,
        runValidators: true
      }
    ).select('-password');

    if (!user) {
      return res.status(404).json({
        status: 'error',
        message: 'User not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Profile updated successfully',
      data: user
    });

  } catch (error) {
    next(error);
  }
});

// ========================================
// LEARNING JOURNEY
// ========================================

// GET LEARNINGS
router.get('/learnings', async (req, res, next) => {
  try {
    const items = await UserLearning.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json({
      status: 'success',
      data: items
    });

  } catch (error) {
    next(error);
  }
});

// ADD LEARNING
router.post('/learnings', async (req, res, next) => {
  try {
    const { title, category, notes, date } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        status: 'error',
        message: 'Title is required'
      });
    }

    const item = await UserLearning.create({
      user: req.user.id,
      title: title.trim(),
      category: category?.trim() || 'General',
      notes: notes?.trim() || '',
      date: date || undefined
    });

    res.status(201).json({
      status: 'success',
      data: item
    });

  } catch (error) {
    next(error);
  }
});

// DELETE LEARNING
router.delete('/learnings/:id', async (req, res, next) => {
  try {
    const deleted = await UserLearning.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({
        status: 'error',
        message: 'Learning entry not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Deleted'
    });

  } catch (error) {
    next(error);
  }
});

// ========================================
// TIME SPENT IN NATURE
// ========================================

// GET NATURE TIME
router.get('/nature-time', async (req, res, next) => {
  try {
    const logs = await NatureTimeLog.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json({
      status: 'success',
      data: logs
    });

  } catch (error) {
    next(error);
  }
});

// ADD NATURE TIME
router.post('/nature-time', async (req, res, next) => {
  try {
    const { activityType, minutes, date, reflection } = req.body;

    const mins = Number(minutes);

    if (
      !activityType ||
      !activityType.trim() ||
      !Number.isFinite(mins) ||
      mins < 1
    ) {
      return res.status(400).json({
        status: 'error',
        message: 'Valid activityType and minutes (>= 1) are required'
      });
    }

    const log = await NatureTimeLog.create({
      user: req.user.id,
      activityType: activityType.trim(),
      minutes: mins,
      date: date || undefined,
      reflection: reflection?.trim() || ''
    });

    res.status(201).json({
      status: 'success',
      data: log
    });

  } catch (error) {
    next(error);
  }
});

// DELETE NATURE TIME
router.delete('/nature-time/:id', async (req, res, next) => {
  try {
    const deleted = await NatureTimeLog.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({
        status: 'error',
        message: 'Nature time log not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Deleted'
    });

  } catch (error) {
    next(error);
  }
});

// ========================================
// PERSONAL SUSTAINABILITY GOALS
// ========================================

// GET GOALS
router.get('/goals', async (req, res, next) => {
  try {
    const goals = await SustainabilityGoal.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json({
      status: 'success',
      data: goals
    });

  } catch (error) {
    next(error);
  }
});

// ADD GOAL
router.post('/goals', async (req, res, next) => {
  try {
    const { title, target } = req.body;

    const targetNum = Number(target);

    if (
      !title ||
      !title.trim() ||
      !Number.isFinite(targetNum) ||
      targetNum < 1
    ) {
      return res.status(400).json({
        status: 'error',
        message: 'Valid title and target (>= 1) are required'
      });
    }

    const goal = await SustainabilityGoal.create({
      user: req.user.id,
      title: title.trim(),
      target: targetNum
    });

    res.status(201).json({
      status: 'success',
      data: goal
    });

  } catch (error) {
    next(error);
  }
});

// UPDATE GOAL
router.patch('/goals/:id', async (req, res, next) => {
  try {
    const { current, completed } = req.body;

    const updates = {};

    if (typeof current === 'number' && current >= 0) {
      updates.current = current;
    }

    if (typeof completed === 'boolean') {
      updates.completed = completed;
    }

    const goal = await SustainabilityGoal.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!goal) {
      return res.status(404).json({
        status: 'error',
        message: 'Goal not found'
      });
    }

    res.json({
      status: 'success',
      data: goal
    });

  } catch (error) {
    next(error);
  }
});

// DELETE GOAL
router.delete('/goals/:id', async (req, res, next) => {
  try {
    const deleted = await SustainabilityGoal.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!deleted) {
      return res.status(404).json({
        status: 'error',
        message: 'Goal not found'
      });
    }

    res.json({
      status: 'success',
      message: 'Deleted'
    });

  } catch (error) {
    next(error);
  }
});

module.exports = router;
