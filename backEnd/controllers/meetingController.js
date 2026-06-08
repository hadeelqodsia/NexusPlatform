// controllers/meetingController.js
const Meeting = require("../models/meeting");

// create meeting
exports.createMeeting = async (req, res) => {
  const meeting = await Meeting.create(req.body);
  res.json(meeting);
};

// get meetings
exports.getMeetings = async (req, res) => {
  const meetings = await Meeting.find()
    .populate("investor entrepreneur");
  res.json(meetings);
};

// update status
exports.updateStatus = async (req, res) => {
  const meeting = await Meeting.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );

  res.json(meeting);
};