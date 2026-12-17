const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const courseRoutes = require("./routes/courseRoutes");
const conceptRoutes = require("./routes/conceptRoutes");
const quizRoutes = require("./routes/quizRoutes");
const resultRoutes = require("./routes/resultRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/concepts", conceptRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/results", resultRoutes);


const path = require("node:path");
const web = path.resolve(__dirname, "../client/dist");
app.use(express.static(web));
app.get(/^(?!\/api(?:\/|$)).*/, (req,res) => res.sendFile(path.join(web,"index.html")));
const port = process.env.PORT || 5000;
connectDB().then(() => app.listen(port, "0.0.0.0"));
