import { useEffect, useState } from "react";
import {
  BookOpen,
  ArrowRight,
  CheckCircle,
  Trophy,
  Code2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

import "../dashboard.css";
import "../courses.css";

function Courses() {
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [user, setUser] = useState(null);
  const [courseProgress, setCourseProgress] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const [coursesResponse, profileResponse] =
          await Promise.all([
            API.get("/courses"),
            API.get("/users/profile"),
          ]);

        const allCourses =
          coursesResponse.data.courses || [];

        const currentUser =
          profileResponse.data.user;

        setUser(currentUser);

        const enrolledCourses = allCourses.filter(
          (course) =>
            currentUser.enrolledCourses?.some(
              (enrolledId) =>
                enrolledId.toString() ===
                course._id.toString()
            )
        );

        setCourses(enrolledCourses);

        const progressData = {};

        for (const course of enrolledCourses) {
          try {
            const response = await API.get(
              `/results/course/${course._id}`
            );

            progressData[course._id] =
              response.data.progress;
          } catch (error) {
            console.error(
              `Progress error for ${course.title}:`,
              error
            );

            progressData[course._id] = {
              percentage: 0,
              completedConcepts: 0,
              totalConcepts:
                course.concepts?.length || 0,
              pointsEarned: 0,
              maximumPoints: 0,
            };
          }
        }

        setCourseProgress(progressData);
      } catch (error) {
        console.error("Courses page error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="courses-loading">
        Loading your courses...
      </div>
    );
  }

  return (
    <div className="courses-page">

      {/* HEADER */}
      <div className="courses-header">

        <div>
          <div className="courses-title-row">
            <div className="courses-title-icon">
              <BookOpen size={30} />
            </div>

            <div>
              <h1>My Courses</h1>

              <p>
                Continue learning and complete your
                coding journey.
              </p>
            </div>
          </div>
        </div>

        <div className="courses-points">
          <Trophy size={20} />

          <div>
            <strong>
              {user?.totalPoints || 0}
            </strong>

            <span>Points</span>
          </div>
        </div>

      </div>

      {/* COURSE COUNT */}
      <div className="courses-section-header">
        <div>
          <h2>Your Enrolled Courses</h2>

          <p>
            {courses.length}{" "}
            {courses.length === 1
              ? "course"
              : "courses"}{" "}
            enrolled
          </p>
        </div>
      </div>

      {/* NO COURSES */}
      {courses.length === 0 ? (
        <div className="no-courses">

          <div className="no-courses-icon">
            <BookOpen size={42} />
          </div>

          <h2>No Courses Yet</h2>

          <p>
            You haven't joined any courses yet.
          </p>

          <button
            onClick={() => navigate("/dashboard")}
          >
            Back to Dashboard
            <ArrowRight size={18} />
          </button>

        </div>
      ) : (

        /* COURSE CARDS */
        <div className="courses-grid">

          {courses.map((course) => {

            const progress =
              courseProgress[course._id] || {};

            const percentage =
              progress.percentage || 0;

            const completedConcepts =
              progress.completedConcepts || 0;

            const totalConcepts =
              progress.totalConcepts ??
              course.concepts?.length ??
              0;

            const isCompleted =
              percentage === 100;

            return (
              <div
                key={course._id}
                className="my-course-card"
              >

                {/* COURSE ICON */}
                <div className="my-course-icon">
                  <Code2 size={28} />
                </div>

                {/* COURSE CONTENT */}
                <div className="my-course-content">

                  <div className="my-course-top">

                    <span className="course-level">
                      {course.level || "Beginner"}
                    </span>

                    {isCompleted && (
                      <span className="course-completed">
                        <CheckCircle size={14} />
                        Completed
                      </span>
                    )}

                  </div>

                  <h3>{course.title}</h3>

                  <p className="my-course-description">
                    {course.description}
                  </p>

                  {/* PROGRESS */}
                  <div className="my-course-progress">

                    <div className="progress-info">
                      <span>Course Progress</span>

                      <strong>
                        {percentage}%
                      </strong>
                    </div>

                    <div className="progress-bar">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${percentage}%`,
                        }}
                      ></div>
                    </div>

                    <div className="concept-count">
                      {completedConcepts} /{" "}
                      {totalConcepts} concepts completed
                    </div>

                  </div>

                  {/* BUTTON */}
                  <button
                    className="continue-course-btn"
                    onClick={() =>
                      navigate(
                        `/courses/${course._id}`
                      )
                    }
                  >
                    {isCompleted
                      ? "Review Course"
                      : "Continue Learning"}

                    <ArrowRight size={18} />
                  </button>

                </div>

              </div>
            );
          })}

        </div>
      )}

    </div>
  );
}

export default Courses;