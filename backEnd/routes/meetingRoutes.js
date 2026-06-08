const express = require("express");
const router = express.Router();

const {
  createMeeting,
  getMeetings,
  updateStatus,
} = require("../controllers/meetingController");

router.post("/", createMeeting);
router.get("/", getMeetings);
router.put("/:id", updateStatus);

module.exports = router;