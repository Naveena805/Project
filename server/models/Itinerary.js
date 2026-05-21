const mongoose = require('mongoose');

const itinerarySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: String,
  bookings: Array, // extracted booking info
  itinerary: Object, // generated itinerary
  createdAt: { type: Date, default: Date.now },
  shareId: { type: String, unique: true },
});

module.exports = mongoose.model('Itinerary', itinerarySchema);
