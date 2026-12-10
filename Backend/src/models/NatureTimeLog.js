const mongoose = require('mongoose');

const natureTimeLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    activityType: { type: String, required: true, trim: true, maxlength: 80 },
    minutes: { type: Number, required: true, min: 1, max: 1440 },
    date: { type: String, default: () => new Date().toISOString().slice(0, 10) },
    reflection: { type: String, trim: true, maxlength: 300, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NatureTimeLog', natureTimeLogSchema);
