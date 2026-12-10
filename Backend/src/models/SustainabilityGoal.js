const mongoose = require('mongoose');

const sustainabilityGoalSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    target: { type: Number, required: true, min: 1 },
    current: { type: Number, default: 0, min: 0 },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SustainabilityGoal', sustainabilityGoalSchema);
