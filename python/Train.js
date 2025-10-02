const mongoose = require("mongoose");

const trainSchema = new mongoose.Schema({
  trainNumber: { type: String, required: true },
  name: { type: String, required: true },
  source: String,
  destination: String,
  currentLocation: String,
  status: { type: String, enum: ["On Time", "Delayed", "Cancelled"], default: "On Time" },
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Train", trainSchema);