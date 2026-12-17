const express = require("express");

const {
  getConceptsByCourse,
  getConceptById,
} = require("../controllers/conceptController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all concepts of a course
router.get("/course/:courseId", protect, getConceptsByCourse);

// Get single concept
router.get("/:id", protect, getConceptById);

module.exports = router;