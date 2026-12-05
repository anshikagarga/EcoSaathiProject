const express = require('express');
const router = express.Router();

let communityMembers = [
  { id: 1, name: 'Anshika Garg', city: 'Delhi', points: 320, streak: 12 },
  { id: 2, name: 'Rishabh Kumar', city: 'Patna', points: 290, streak: 10 },
  { id: 3, name: 'Aarav Sharma', city: 'Bengaluru', points: 240, streak: 8 },
  { id: 4, name: 'Priya Verma', city: 'Pune', points: 190, streak: 6 }
];

router.get('/', (req, res) => {
  const userPoints = Number(req.query.userPoints || 0);
  const userName = req.query.userName || 'You (EcoSaathi User)';

  const combined = [...communityMembers];
  if (userPoints > 0) {
    const existing = combined.find((m) => m.name.toLowerCase() === userName.toLowerCase());
    if (existing) {
      existing.points = Math.max(existing.points, userPoints);
    } else {
      combined.push({ id: 99, name: userName, city: 'India', points: userPoints, streak: 1 });
    }
  }

  const ranked = combined
    .sort((a, b) => b.points - a.points)
    .map((member, index) => ({ ...member, rank: index + 1 }));

  res.json({ status: 'success', data: ranked });
});

module.exports = router;
