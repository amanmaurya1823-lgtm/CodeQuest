const mongoose = require("mongoose");
require("dotenv").config();

const Course = require("./models/Course");

// Change this only if your .env uses a different MongoDB variable name
const MONGO_URI = process.env.MONGO_URI;

const courses = [
  {
    title: "Java Programming",
    description:
      "Learn Java programming from the basics through interactive lessons and coding challenges.",
    level: "Beginner",
    icon: "☕",
  },
  {
    title: "Python Programming",
    description:
      "Learn Python programming from the basics through interactive lessons and coding challenges.",
    level: "Beginner",
    icon: "🐍",
  },
];

const seedCourses = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    console.log("MongoDB connected");

    // Remove old courses before inserting
    await Course.deleteMany({});

    // Insert new courses
    const insertedCourses = await Course.insertMany(courses);

    console.log("Courses inserted successfully:");
    console.log(insertedCourses);

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedCourses();