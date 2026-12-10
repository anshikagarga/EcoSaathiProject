const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['Resident', 'Society Admin', 'Collection Operator'], default: 'Resident' },
    society: { type: mongoose.Schema.Types.ObjectId, ref: 'Society' },
    bio: { type: String, trim: true, maxlength: 300, default: '' },
    city: { type: String, trim: true, maxlength: 100, default: '' },
    ecoGoal: { type: String, trim: true, maxlength: 200, default: '' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
