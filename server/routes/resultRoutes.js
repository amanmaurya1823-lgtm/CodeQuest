const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const protect =
  typeof authMiddleware === "function"
    ? authMiddleware
    : authMiddleware.protect;

const resultController = require("../controllers/resultController");

const saveQuizResult = resultController.saveQuizResult;
const getProgress = resultController.getProgress;
const getCourseProgress = resultController.getCourseProgress;

if (typeof protect !== "function") {
  throw new Error(
    "ERROR: protect middleware is not exported correctly from authMiddleware.js"
  );
}

if (typeof saveQuizResult !== "function") {
  throw new Error(
    "ERROR: saveQuizResult is not exported correctly from resultController.js"
  );
}

if (typeof getProgress !== "function") {
  throw new Error(
    "ERROR: getProgress is not exported correctly from resultController.js"
  );
}

router.post("/", protect, saveQuizResult);

router.get("/progress", protect, getProgress);

router.get(
  "/course/:courseId",
  protect,
  getCourseProgress
);

module.exports = router;