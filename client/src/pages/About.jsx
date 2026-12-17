import { useNavigate } from "react-router-dom";
import {
  BookOpen,
  Code2,
  Target,
  Trophy,
  ArrowLeft,
  Users,
} from "lucide-react";

import "./infoPages.css";

function About() {
  const navigate = useNavigate();

  return (
    <div className="info-page">
      <div className="info-card">

        <button
          className="info-back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={17} />
          Back to Dashboard
        </button>

        <div className="info-icon">
          <Code2 size={28} />
        </div>

        <h1>About CodeQuest</h1>

        <p className="info-intro">
          CodeQuest is an interactive learning platform designed to help
          students understand programming concepts through structured
          lessons, quizzes, challenges, and progress tracking.
        </p>

        <div className="info-section">
          <h2>Our Purpose</h2>

          <p>
            CodeQuest aims to make programming easier to understand by
            combining theoretical concepts with practical activities.
            Students can learn concepts, test their knowledge, earn points,
            and track their learning progress.
          </p>
        </div>

        <div className="info-features">

          <div className="info-feature">
            <BookOpen size={21} />
            <div>
              <strong>Learn</strong>
              <span>Study programming concepts step by step.</span>
            </div>
          </div>

          <div className="info-feature">
            <Target size={21} />
            <div>
              <strong>Practice</strong>
              <span>Test your understanding through quizzes.</span>
            </div>
          </div>

          <div className="info-feature">
            <Trophy size={21} />
            <div>
              <strong>Progress</strong>
              <span>Earn points and monitor your achievements.</span>
            </div>
          </div>

          <div className="info-feature">
            <Users size={21} />
            <div>
              <strong>Students</strong>
              <span>Designed with student learning in mind.</span>
            </div>
          </div>

        </div>

        <div className="info-actions">
          <button
            className="primary-info-button"
            onClick={() => navigate("/courses")}
          >
            Explore Courses
          </button>

          <button
            className="secondary-info-button"
            onClick={() => navigate("/help")}
          >
            Need Help?
          </button>
        </div>

      </div>
    </div>
  );
}

export default About;