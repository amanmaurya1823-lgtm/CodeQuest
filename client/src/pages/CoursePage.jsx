import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Code2,
} from "lucide-react";

import API from "../services/api";
import "../coursePage.css";

function CoursePage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [joining, setJoining] = useState(false);
  const [joined, setJoined] = useState(false);
  const [courseProgress, setCourseProgress] = useState(null);
  const [completedConceptIds, setCompletedConceptIds] = useState([]);
  const [unlockedConceptIds, setUnlockedConceptIds] = useState([]);
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const courseResponse = await API.get(`/courses/${id}`);
        const courseData = courseResponse.data.course;

        setCourse(courseData);

        const conceptsResponse = await API.get(
          `/concepts/course/${id}`
        );

        setConcepts(conceptsResponse.data.concepts || []);

        // Check if user has already joined this course
        const profileResponse = await API.get("/users/profile");

        const user = profileResponse.data.user;

        const isJoined = user.enrolledCourses?.some(
          (courseId) => courseId.toString() === id
        );

        setJoined(isJoined);
        // Fetch course-specific progress
        const progressResponse = await API.get(
          `/results/course/${id}`
        );

        setCourseProgress(progressResponse.data.progress);

        setCompletedConceptIds(
          progressResponse.data.progress?.completedConceptIds || []
        );
        setUnlockedConceptIds(
          progressResponse.data.progress?.unlockedConceptIds || []
        );
        console.log(
          "Course Progress:",
          progressResponse.data.progress
        );
        console.log(
          "Completed Concept IDs:",
          progressResponse.data.progress?.completedConceptIds
        );
      } catch (err) {
        console.error("Course page error:", err);

        if (err.response?.status === 401) {
          navigate("/login");
          return;
        }

        setError("Failed to load course.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id, navigate]);
  const handleJoinCourse = async () => {
    try {
      setJoining(true);

      const response = await API.post(`/courses/${id}/join`);

      if (response.data.success) {
        setJoined(true);
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Join course error:", error);

      if (error.response?.status === 401) {
        navigate("/login");
        return;
      }

      alert(
        error.response?.data?.message ||
        "Failed to join course."
      );
    } finally {
      setJoining(false);
    }
  };
  if (loading) {
    return <div className="course-loading">Loading course...</div>;
  }

  if (error || !course) {
    return (
      <div className="course-error">
        <h2>{error || "Course not found"}</h2>

        <button onClick={() => navigate("/dashboard")}>
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="course-page">

      {/* HEADER */}

      <header className="course-header">

        <button
          className="back-button"
          onClick={() => navigate("/dashboard")}
        >
          <ArrowLeft size={20} />
          Dashboard
        </button>

        <div className="course-brand">
          <Code2 size={28} />
          <span>CodeQuest</span>
        </div>

      </header>


      {/* COURSE HERO */}

      <section className="course-hero">

        <div className="course-hero-icon">
          {course.icon || "💻"}
        </div>

        <div className="course-hero-content">

          <p className="course-label">
            {course.level} Course
          </p>

          <h1>{course.title}</h1>

          <p>{course.description}</p>

          <div className="course-meta">

            <span>
              <BookOpen size={17} />
              {concepts.length} Concepts
            </span>

            <span>
              <CheckCircle2 size={17} />
              Beginner Friendly
            </span>

          </div>
          <button
            className="join-course-button"
            onClick={handleJoinCourse}
            disabled={joining || joined}
          >
            {joining
              ? "Joining..."
              : joined
                ? "✓ Course Joined"
                : "Join Course"}
          </button>
        </div>

      </section>


      {/* CONCEPTS */}

      <main className="course-content">

        <div className="course-content-header">

          <div>
            <h2>Course Concepts</h2>

            <p>
              Learn each concept step by step and complete
              the challenge to earn points.
            </p>
          </div>

          <div className="course-progress">
            <span>{courseProgress?.percentage || 0}%</span>
            <small>Course Progress</small>
          </div>

        </div>


        <div className="concept-list">

          {concepts.map((concept, index) => {
            const isCompleted = completedConceptIds.includes(
              concept._id.toString()
            );
            const isUnlocked = unlockedConceptIds.includes(
              concept._id.toString()
            );

            return (
              <div
                className={`concept-card ${isCompleted
                  ? "completed"
                  : !isUnlocked
                    ? "locked"
                    : ""
                  }`}
                key={concept._id}
              >
                <div className="concept-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="concept-icon">
                  {isUnlocked ? (
                    <BookOpen size={24} />
                  ) : (
                    <span className="lock-icon">🔒</span>
                  )}
                </div>
                <div className="concept-info">
                  <span className="concept-tag">
                    CONCEPT {index + 1}
                  </span>

                  <h3>{concept.title}</h3>

                  <p>{concept.description}</p>

                  {isCompleted && (
                    <span className="completed-badge">
                      ✓ Completed
                    </span>
                  )}

                  {!isCompleted && isUnlocked && (
                    <span className="unlocked-badge">
                      🔓 Unlocked
                    </span>
                  )}

                  {!isUnlocked && (
                    <span className="locked-badge">
                      🔒 Locked
                    </span>
                  )}
                </div>

                <button
                  className="learn-button"
                  disabled={!isUnlocked}
                  onClick={() => {
                    if (isUnlocked) {
                      navigate(`/concepts/${concept._id}`);
                    }
                  }}
                >
                  {isCompleted
                    ? "Review"
                    : isUnlocked
                      ? "Learn"
                      : "Locked"}

                  {isUnlocked ? (
                    <ArrowRight size={18} />
                  ) : (
                    <span>🔒</span>
                  )}
                </button>

              </div>

            )
          })}

        </div>

      </main>

    </div>
  );
}

export default CoursePage;