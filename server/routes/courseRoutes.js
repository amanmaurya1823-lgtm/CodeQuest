const express = require("express");

const {
  getCourses,
  getCourseById,
  joinCourse,
} = require("../controllers/courseController");

const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// GET all courses
router.get("/", getCourses);

// GET single course
router.get("/:id", getCourseById);

// JOIN course
router.post("/:id/join", protect, joinCourse);

module.exports = router;