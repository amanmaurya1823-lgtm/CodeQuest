const Concept = require("../models/Concept");
const QuizResult = require("../models/Result");
// Get all concepts of a course
const getConceptsByCourse = async (req, res) => {
  try {
    const concepts = await Concept.find({
      course: req.params.courseId,
    }).sort({ order: 1 });

    res.status(200).json({
      success: true,
      concepts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch concepts",
      error: error.message,
    });
  }
};

// Get single concept
// Get single concept
const getConceptById = async (req, res) => {
  try {
    const concept = await Concept.findById(req.params.id);

    if (!concept) {
      return res.status(404).json({
        success: false,
        message: "Concept not found",
      });
    }

    // First concept is always unlocked
    if (concept.order === 1) {
      return res.status(200).json({
        success: true,
        concept,
      });
    }

    // User must be logged in
    if (!req.user || !req.user.id) {
      return res.status(401).json({
        success: false,
        message: "Please login to access this concept",
      });
    }

    // Find previous concept
    const previousConcept = await Concept.findOne({
      course: concept.course,
      order: concept.order - 1,
    });

    if (!previousConcept) {
      return res.status(403).json({
        success: false,
        message: "Previous concept not found",
      });
    }

    // Check whether user passed previous concept
    const previousResult = await QuizResult.findOne({
      user: req.user.id,
      concept: previousConcept._id,
      percentage: { $gte: 60 },
    });

    if (!previousResult) {
      return res.status(403).json({
        success: false,
        message:
          "This concept is locked. Complete the previous concept with at least 60%.",
      });
    }

    // Concept is unlocked
    return res.status(200).json({
      success: true,
      concept,
    });

  } catch (error) {
    console.error("Get concept error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch concept",
      error: error.message,
    });
  }
};
const getUserProgress = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get all quiz results of logged-in user
    const results = await QuizResult.find({
      user: userId,
    });

    // Get all concepts
    const Concept = require("../models/Concept");
    const totalConcepts = await Concept.countDocuments();

    // Count unique completed concepts
    const completedConceptIds = [
      ...new Set(
        results.map((result) => result.concept.toString())
      ),
    ];

    const completedConcepts = completedConceptIds.length;

    // Calculate progress percentage
    const percentage =
      totalConcepts === 0
        ? 0
        : Math.round((completedConcepts / totalConcepts) * 100);

    // Calculate points from saved results
    const totalPoints = results.reduce(
      (sum, result) => sum + result.score,
      0
    );

    res.status(200).json({
      success: true,
      progress: {
        totalConcepts,
        completedConcepts,
        percentage,
        totalPoints,
      },
    });
  } catch (error) {
    console.error("Get progress error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch progress",
      error: error.message,
    });
  }
};
module.exports = {
  getConceptsByCourse,
  getConceptById,
};
