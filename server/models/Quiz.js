const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true,
  },

  options: {
    type: [String],
    required: true,
  },

  correctAnswer: {
    type: Number,
    required: true,
  },

  explanation: {
    type: String,
    default: "",
  },

  points: {
    type: Number,
    default: 10,
  },
});

const quizSchema = new mongoose.Schema(
  {
    concept: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Concept",
      required: true,
    },

    title: {
      type: String,
      required: true,
    },

    questions: {
      type: [questionSchema],
      default: [],
    },

    totalPoints: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Quiz", quizSchema);