const Course = require("../models/Course");
const User = require("../models/User");

// ==========================================
// GET ALL COURSES
// ==========================================
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find()
      .populate("concepts")
      .sort({ createdAt: 1 });
    res.status(200).json({
      success: true,
      courses,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch courses",
      error: error.message,
    });
  }
};

// ==========================================
// GET SINGLE COURSE
// ==========================================
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch course",
      error: error.message,
    });
  }
};

// ==========================================
// JOIN COURSE
// ==========================================
const joinCourse = async (req, res) => {
  try {
    const userId = req.user.id;
    const courseId = req.params.id;

    // Check course exists
    const course = await Course.findById(courseId);

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    // Check if already joined
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const alreadyJoined = user.enrolledCourses.some(
      (id) => id.toString() === courseId
    );

    if (alreadyJoined) {
      return res.status(200).json({
        success: true,
        message: "Course already joined",
      });
    }

    // Add course to user's enrolled courses
    user.enrolledCourses.push(courseId);

    await user.save();

    res.status(200).json({
      success: true,
      message: "Course joined successfully",
      course,
      enrolledCourses: user.enrolledCourses,
    });
  } catch (error) {
    console.error("Join course error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to join course",
      error: error.message,
    });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  joinCourse,
};