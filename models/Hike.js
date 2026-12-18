const mongoose = require('mongoose');

const hikeSchema = new mongoose.Schema(
  {
    trail: { type: mongoose.Schema.Types.ObjectId, ref: 'Trail', required: true },
    guide: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    date: { type: Date, required: true },
    maxPeople: { type: Number, required: true, min: 1 },
    description: { type: String, trim: true },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hike', hikeSchema);