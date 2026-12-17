const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Course = require("./models/Course");
const Concept = require("./models/Concept");
const QuizResult = require("./models/Result");

const resetJavaResults = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Find Java course
    const javaCourse = await Course.findOne({
      title: "Java Programming",
    });

    if (!javaCourse) {
      console.log("Java Programming course not found");
      process.exit(1);
    }

    // Find all Java concepts
    const concepts = await Concept.find({
      course: javaCourse._id,
    }).select("_id title");

    const conceptIds = concepts.map(
      (concept) => concept._id
    );

    console.log(
      `Found ${concepts.length} Java concepts`
    );

    // Find all Java quiz results
    const results = await QuizResult.find({
      concept: {
        $in: conceptIds,
      },
    }).select("user score");

    console.log(
      `Found ${results.length} Java quiz results`
    );

    // Calculate Java points earned by each user
    const userPoints = {};

    for (const result of results) {
      const userId = result.user.toString();

      if (!userPoints[userId]) {
        userPoints[userId] = 0;
      }

      userPoints[userId] += result.score || 0;
    }

    // Remove Java-earned points from each user
    for (const userId of Object.keys(userPoints)) {
      const pointsToRemove = userPoints[userId];

      await User.findByIdAndUpdate(
        userId,
        {
          $inc: {
            totalPoints: -pointsToRemove,
          },
        }
      );

      console.log(
        `Removed ${pointsToRemove} Java points from user ${userId}`
      );
    }

    // Delete Java quiz results
    const deletedResults = await QuizResult.deleteMany({
      concept: {
        $in: conceptIds,
      },
    });

    console.log(
      `Deleted ${deletedResults.deletedCount} Java quiz results`
    );

    console.log(
      "Java quiz results and Java-earned points reset successfully."
    );

    await mongoose.connection.close();

    process.exit(0);
  } catch (error) {
    console.error("Reset error:", error.message);
    process.exit(1);
  }
};

resetJavaResults();