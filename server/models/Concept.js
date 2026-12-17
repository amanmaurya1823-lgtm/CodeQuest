const mongoose = require("mongoose");

const conceptSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    // Main lesson explanation
    content: {
      type: String,
      default: "",
    },

    // Java syntax
    syntax: {
      type: String,
      default: "",
    },

    // Java code example
    example: {
      type: String,
      default: "",
    },

    // Expected output
    output: {
      type: String,
      default: "",
    },

    // Important points
    keyPoints: {
      type: [String],
      default: [],
    },

    order: {
      type: Number,
      required: true,
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Concept", conceptSchema);