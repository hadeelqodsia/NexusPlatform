const mongoose = require("mongoose");

const meetingSchema = new mongoose.Schema({
  investor: { type: String, required: true },
  entrepreneur: { type: String, required: true },
  time: { type: String, required: true },
  status: { type: String, default: "pending" }
});

module.exports = mongoose.model("Meeting", meetingSchema);