const express = require('express');
const router = express.Router();

let userProfile = {
  name: 'EcoSaathi Member',
  email: 'member@ecosaathi.com',
  city: 'Patna, India',
  ecoGoal: 'Reduce single-use plastic & save 500L water monthly',
  bio: 'Building daily sustainable habits for a cleaner green India.'
};

router.get('/', (req, res) => {
  res.json({ status: 'success', data: userProfile });
});

router.patch('/', (req, res) => {
  const { name, city, ecoGoal, bio } = req.body;
  if (name) userProfile.name = name;
  if (city) userProfile.city = city;
  if (ecoGoal) userProfile.ecoGoal = ecoGoal;
  if (bio) userProfile.bio = bio;

  res.json({
    status: 'success',
    message: 'User profile updated successfully!',
    data: userProfile
  });
});

module.exports = router;
