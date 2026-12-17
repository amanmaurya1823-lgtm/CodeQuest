const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getProfile,
  updateProfile,
} = require("../controllers/userController");

// Test route
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "User routes are working",
  });
});

// Protected profile route
router.get("/profile", protect, getProfile);

// Update profile route
router.put("/profile", protect, updateProfile);

module.exports = router;