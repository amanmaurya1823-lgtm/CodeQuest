const express = require("express");

const router = express.Router();

const {
  getQuizByConcept,
} = require("../controllers/quizController");

router.get(
  "/concept/:conceptId",
  getQuizByConcept
);

module.exports = router;