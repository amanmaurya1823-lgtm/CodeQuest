const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema(
  {
    // Student who completed the quiz
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Concept associated with the quiz
    concept: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Concept",
      required: true,
    },

    // Quiz completed
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true,
    },

    // Student's earned score
    score: {
      type: Number,
      required: true,
      default: 0,
    },

    // Maximum possible score
    totalPoints: {
      type: Number,
      required: true,
      default: 0,
    },

    // Percentage score
    percentage: {
      type: Number,
      required: true,
      default: 0,
    },

    // Selected answers
    // Example: [1, 0, 2, 3, 1]
    answers: {
      type: [Number],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

// Prevent OverwriteModelError
module.exports =
  mongoose.models.QuizResult ||
  mongoose.model("QuizResult", resultSchema);