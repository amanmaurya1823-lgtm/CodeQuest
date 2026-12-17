const mongoose = require("mongoose");
const Quiz = require("../models/Quiz");

// GET QUIZ BY CONCEPT
const getQuizByConcept = async (req, res) => {
  try {
    const { conceptId } = req.params;

    console.log("=================================");
    console.log("Quiz request received");
    console.log("Concept ID:", conceptId);
    console.log("=================================");

    // Check valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(conceptId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid concept ID",
      });
    }

    const quiz = await Quiz.findOne({
      concept: conceptId,
    }).populate("concept", "title");

    if (!quiz) {
      console.log("❌ No quiz found for concept:", conceptId);

      return res.status(404).json({
        success: false,
        message: "Quiz not found for this concept",
      });
    }

    console.log("✅ Quiz found:", quiz.title);

    res.status(200).json({
      success: true,
      quiz,
    });
  } catch (error) {
    console.error("❌ Get quiz error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch quiz",
      error: error.message,
    });
  }
};

module.exports = {
  getQuizByConcept,
};