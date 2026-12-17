const QuizResult = require("../models/Result");
const User = require("../models/User");
const Concept = require("../models/Concept");
const Quiz = require("../models/Quiz");

// SAVE / RETAKE QUIZ RESULT
const saveQuizResult = async (req, res) => {
  try {
    const {
      conceptId,
      quizId,
      answers,
    } = req.body;

    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Please login to save your result",
      });
    }

    if (!conceptId || !quizId || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        message: "Concept, quiz and answers are required",
      });
    }

    const userId = req.user.id;

    // Get quiz from database
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    // Make sure quiz belongs to this concept
    if (quiz.concept.toString() !== conceptId.toString()) {
      return res.status(400).json({
        success: false,
        message: "Quiz does not belong to this concept",
      });
    }

    // -----------------------------------
    // CALCULATE SCORE FROM DATABASE
    // -----------------------------------

    let score = 0;

    quiz.questions.forEach((question, index) => {
      if (
        answers[index] !== undefined &&
        Number(answers[index]) === Number(question.correctAnswer)
      ) {
        score += question.points || 0;
      }
    });

    const totalPoints = quiz.questions.reduce(
      (total, question) =>
        total + (question.points || 0),
      0
    );

    const percentage =
      totalPoints > 0
        ? Math.round((score / totalPoints) * 100)
        : 0;

    // -----------------------------------
    // CHECK PREVIOUS ATTEMPT
    // -----------------------------------

    const existingResult = await QuizResult.findOne({
      user: userId,
      concept: conceptId,
      quiz: quizId,
    });

    // -----------------------------------
    // FIRST ATTEMPT
    // -----------------------------------

    if (!existingResult) {
      const newResult = await QuizResult.create({
        user: userId,
        concept: conceptId,
        quiz: quizId,
        score,
        totalPoints,
        percentage,
        answers,
      });

      const updatedUser = await User.findByIdAndUpdate(
        userId,
        {
          $inc: {
            totalPoints: score,
          },
        },
        {
          new: true,
        }
      ).select("-password");

      return res.status(201).json({
        success: true,
        message: "Quiz result saved successfully",
        result: newResult,
        totalPoints: updatedUser.totalPoints,
      });
    }

    // -----------------------------------
    // RETAKE
    // -----------------------------------

    const oldScore = existingResult.score;

    // New score is higher
    if (score > oldScore) {
      const difference = score - oldScore;

      existingResult.score = score;
      existingResult.totalPoints = totalPoints;
      existingResult.percentage = percentage;
      existingResult.answers = answers;

      await existingResult.save();

      const updatedUser = await User.findByIdAndUpdate(
        userId,
        {
          $inc: {
            totalPoints: difference,
          },
        },
        {
          new: true,
        }
      ).select("-password");

      return res.status(200).json({
        success: true,
        message: "New high score saved successfully",
        result: existingResult,
        totalPoints: updatedUser.totalPoints,
      });
    }

    // New score is same or lower
    existingResult.answers = answers;
    await existingResult.save();

    const user = await User.findById(userId).select("-password");

    return res.status(200).json({
      success: true,
      message: "Retake completed. Previous higher score kept.",
      result: existingResult,
      totalPoints: user ? user.totalPoints : 0,
    });

  } catch (error) {
    console.error("Save result error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to save quiz result",
      error: error.message,
    });
  }
};


// GET STUDENT PROGRESS
const getProgress = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Please login",
      });
    }

    const userId = req.user.id;

    // Get total concepts
    const totalConcepts = await Concept.countDocuments();

    // Get student's quiz results
    const results = await QuizResult.find({
      user: userId,
    });

    // Each result represents a completed concept
    const completedConceptIds = [
      ...new Set(
        results.map((result) => result.concept.toString())
      ),
    ];

    const completedConcepts = completedConceptIds.length;

    // Count perfect quizzes
    const perfectQuizzes = results.filter(
      (result) => result.percentage === 100
    ).length;

    // Calculate overall progress percentage
    const progressPercentage =
      totalConcepts > 0
        ? Math.round(
          (completedConcepts / totalConcepts) * 100
        )
        : 0;

    // Get user's Points Bank
    const user = await User.findById(userId).select("-password");

    const pointsEarned = user ? user.totalPoints : 0;

    // Calculate maximum points
    // Calculate maximum points from all quizzes
    const quizzes = await Quiz.find().select(
      "totalPoints"
    );

    const maximumPoints = quizzes.reduce(
      (total, quiz) => total + quiz.totalPoints,
      0
    );

    // Calculate grade percentage
    const gradePercentage =
      maximumPoints > 0
        ? Math.round(
          (pointsEarned / maximumPoints) * 100
        )
        : 0;

    // Calculate grade
    let grade = "F";

    if (gradePercentage >= 80) {
      grade = "A";
    } else if (gradePercentage >= 70) {
      grade = "B";
    } else if (gradePercentage >= 60) {
      grade = "C";
    } else if (gradePercentage >= 50) {
      grade = "D";
    }

    return res.status(200).json({
      success: true,
      progress: {
        totalConcepts,
        completedConcepts,
        percentage: progressPercentage,

        pointsEarned,
        maximumPoints,

        gradePercentage,
        grade,

        perfectQuizzes,
      },
    });
  } catch (error) {
    console.error("Get progress error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get progress",
      error: error.message,
    });
  }
};


// GET COURSE-SPECIFIC PROGRESS
const getCourseProgress = async (req, res) => {
  try {
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Please login",
      });
    }

    const userId = req.user.id;
    const courseId = req.params.courseId;

    // Find all concepts belonging to this course
    const concepts = await Concept.find({
      course: courseId,
    })
      .select("_id title order")
      .sort({ order: 1 });

    const totalConcepts = concepts.length;

    const conceptIds = concepts.map(
      (concept) => concept._id
    );

    // Find completed quiz results for this course
    const completedResults = await QuizResult.find({
      user: userId,
      concept: {
        $in: conceptIds,
      },
    }).select("concept percentage");

    // Get unique completed concept IDs
    const completedConceptIds = [
      ...new Set(
        completedResults.map(
          (result) => result.concept.toString()
        )
      ),
    ];

    const completedConcepts =
      completedConceptIds.length;
    // -----------------------------------
    // CALCULATE UNLOCKED CONCEPTS
    // -----------------------------------

    const PASSING_PERCENTAGE = 60;

    const unlockedConceptIds = [];

    // First concept is always unlocked
    if (concepts.length > 0) {
      unlockedConceptIds.push(
        concepts[0]._id.toString()
      );
    }

    // Unlock the next concept only when
    // the previous concept is passed
    for (let i = 1; i < concepts.length; i++) {
      const previousConceptId =
        concepts[i - 1]._id.toString();

      const previousResult = completedResults.find(
        (result) =>
          result.concept.toString() === previousConceptId &&
          result.percentage >= PASSING_PERCENTAGE
      );

      if (previousResult) {
        unlockedConceptIds.push(
          concepts[i]._id.toString()
        );
      }
    }
    // Get course quiz results for points
    const courseResults = await QuizResult.find({
      user: userId,
      concept: {
        $in: conceptIds,
      },
    }).select("score");

    const pointsEarned = courseResults.reduce(
      (total, result) => total + result.score,
      0
    );

    // Get all quizzes belonging to this course's concepts
    const courseQuizzes = await Quiz.find({
      concept: {
        $in: conceptIds,
      },
    }).select("questions");

    const maximumPoints = courseQuizzes.reduce(
      (total, quiz) => {
        const quizPoints = quiz.questions.reduce(
          (sum, question) =>
            sum + (question.points || 0),
          0
        );

        return total + quizPoints;
      },
      0
    );

    // Calculate course progress percentage
    const percentage =
      totalConcepts > 0
        ? Math.round(
          (completedConcepts / totalConcepts) * 100
        )
        : 0;

    return res.status(200).json({
      success: true,
      progress: {
        totalConcepts,
        completedConcepts,
        percentage,

        completedConceptIds,
        unlockedConceptIds,

        pointsEarned,
        maximumPoints,
      },
    });
  } catch (error) {
    console.error("Course progress error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to get course progress",
      error: error.message,
    });
  }
};


module.exports = {
  saveQuizResult,
  getProgress,
  getCourseProgress,
};