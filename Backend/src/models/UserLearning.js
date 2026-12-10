const mongoose = require('mongoose');

const userLearningSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    category: { type: String, trim: true, maxlength: 60, default: 'General' },
    notes: { type: String, trim: true, maxlength: 600, default: '' },
    date: { type: String, default: () => new Date().toISOString().slice(0, 10) },
  },
  { timestamps: true }
);

module.exports = mongoose.model('UserLearning', userLearningSchema);
