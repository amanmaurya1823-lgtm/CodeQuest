import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
  BookOpen,
  Trophy,
  Target,
  CheckCircle2,
  Award,
  Search,
  Bell,
  CalendarDays,
  ArrowRight,
  Gamepad2,
  BarChart3,
  ChevronDown,
} from "lucide-react";

import API from "../services/api";
import "../dashboard.css";

function Dashboard() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [coursesLoading, setCoursesLoading] = useState(true);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [progress, setProgress] = useState(null);
  const [progressLoading, setProgressLoading] = useState(true);

  const [courseProgress, setCourseProgress] = useState({});

  const navigate = useNavigate();

  const [profileOpen, setProfileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };
  // =========================================================
  // FETCH USER PROFILE
  // =========================================================

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await API.get("/users/profile", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setUser(response.data.user);
      } catch (error) {
        console.error("Profile error:", error);

        localStorage.removeItem("token");
        navigate("/login");
      }
    };

    fetchProfile();
  }, [navigate]);

  // =========================================================
  // FETCH COURSES
  // =========================================================

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await API.get("/courses");

        setCourses(response.data.courses || []);
      } catch (error) {
        console.error("Courses error:", error);
      } finally {
        setCoursesLoading(false);
      }
    };

    fetchCourses();
  }, []);

  // =========================================================
  // FETCH USER PROGRESS
  // =========================================================

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await API.get("/results/progress");

        setProgress(response.data);
      } catch (error) {
        console.error("Progress error:", error);
      } finally {
        setProgressLoading(false);
      }
    };

    fetchProgress();
  }, []);

  // =========================================================
  // FETCH COURSE-SPECIFIC PROGRESS
  // =========================================================

  useEffect(() => {
    const fetchCourseProgress = async () => {
      if (!user || courses.length === 0) {
        return;
      }

      const joinedCourses = courses.filter((course) =>
        user.enrolledCourses?.some(
          (enrolledId) =>
            enrolledId.toString() === course._id.toString()
        )
      );

      if (joinedCourses.length === 0) {
        return;
      }

      try {
        const progressData = {};

        for (const course of joinedCourses) {
          const response = await API.get(
            `/results/course/${course._id}`
          );

          progressData[course._id] =
            response.data.progress;
        }

        setCourseProgress(progressData);
      } catch (error) {
        console.error("Course progress error:", error);
      }
    };

    fetchCourseProgress();
  }, [user, courses]);

  // =========================================================
  // LOADING
  // =========================================================

  if (!user) {
    return (
      <div className="loading-screen">
        Loading dashboard...
      </div>
    );
  }

  // =========================================================
  // MY COURSES
  // =========================================================

  const myCourses = courses.filter((course) =>
    user.enrolledCourses?.some(
      (enrolledId) =>
        enrolledId.toString() === course._id.toString()
    )
  );
  const filteredCourses = courses.filter((course) => {
    const query = searchQuery.trim().toLowerCase();

    if (!query) {
      return false;
    }

    return (
      course.title?.toLowerCase().includes(query) ||
      course.description?.toLowerCase().includes(query) ||
      course.level?.toLowerCase().includes(query)
    );
  });

  // =========================================================
  // DASHBOARD
  // IMPORTANT:
  // No .dashboard wrapper
  // No .dashboard-main here.
  // DashboardLayout already provides them.
  // =========================================================

  return (
    <>
      {/* =====================================================
          TOPBAR
      ===================================================== */}

      <div className="topbar">

        <div className="search-wrapper">

          <div className="search-box">

            <Search size={18} />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search courses..."
            />

          </div>


          {searchQuery.trim() !== "" && (
            <div className="search-results">

              {filteredCourses.length > 0 ? (

                filteredCourses.map((course) => (

                  <button
                    key={course._id}
                    className="search-result-item"
                    onClick={() => {
                      setSearchQuery("");
                      navigate(`/courses/${course._id}`);
                    }}
                  >

                    <div className="search-result-icon">
                      <BookOpen size={17} />
                    </div>

                    <div className="search-result-info">

                      <strong>
                        {course.title}
                      </strong>

                      <span>
                        {course.level || "Beginner"}
                      </span>

                    </div>

                    <ArrowRight size={15} />

                  </button>

                ))

              ) : (

                <div className="search-no-results">
                  <Search size={17} />

                  <span>
                    No courses found
                  </span>
                </div>

              )}

            </div>
          )}

        </div>

        <div className="topbar-right">

          <div className="notification-wrapper">
            <button
              className={`notification ${notificationOpen ? "notification-active" : ""}`}
              onClick={() => setNotificationOpen(!notificationOpen)}
              aria-label="Notifications"
            >
              <Bell size={20} />

              <span className="notification-dot"></span>
            </button>

            {notificationOpen && (
              <div className="notification-dropdown">
                <div className="notification-header">
                  <div>
                    <strong>Notifications</strong>
                    <span>Latest updates</span>
                  </div>
                </div>

                <div className="notification-divider"></div>

                <div className="notification-item">
                  <div className="notification-item-icon">
                    <BookOpen size={16} />
                  </div>

                  <div>
                    <strong>Keep learning</strong>
                    <span>Continue your learning journey on CodeQuest.</span>
                  </div>
                </div>

                <div className="notification-divider"></div>

                <div className="notification-empty">
                  You're all caught up.
                </div>
              </div>
            )}
          </div>

          <div className="profile-wrapper">

            <button
              className="user-menu"
              onClick={() => setProfileOpen(!profileOpen)}
              type="button"
            >

              <div className="profile-avatar">
                {user.name?.charAt(0).toUpperCase()}
              </div>

              <div className="user-menu-info">
                <strong>{user.name}</strong>
                <small>Student</small>
              </div>

              <ChevronDown
                size={17}
                className={`profile-chevron ${profileOpen ? "profile-chevron-open" : ""
                  }`}
              />

            </button>


            {profileOpen && (
              <div className="profile-dropdown">

                <div className="profile-dropdown-header">
                  <div className="profile-dropdown-avatar">
                    {user.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                </div>


                <div className="profile-dropdown-divider"></div>


                <button
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/dashboard");
                  }}
                >
                  Dashboard
                </button>


                <button
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileOpen(false);
                    navigate("/courses");
                  }}
                >
                  My Courses
                </button>


                <div className="profile-dropdown-divider"></div>


                <button
                  className="profile-dropdown-item logout-item"
                  onClick={handleLogout}
                >
                  Logout
                </button>

              </div>
            )}

          </div>

        </div>

      </div>


      {/* =====================================================
          WELCOME
      ===================================================== */}

      <div className="welcome-section">

        <div>
          <h1>
            Welcome back, {user.name}! 👋
          </h1>

          <p>
            Continue your coding journey. Learn, practice and earn points.
          </p>
        </div>

        <div className="date-box">

          <CalendarDays size={18} />

          <span>
            {new Date().toLocaleDateString("en-IN", {
              weekday: "short",
              day: "2-digit",
              month: "short",
              year: "numeric",
            })}
          </span>

        </div>

      </div>


      {/* =====================================================
          STATISTICS
      ===================================================== */}

      <div className="stats-grid">

        {/* POINTS BANK */}

        <div className="stat-card points-card">

          <div className="stat-icon blue">
            <Target size={25} />
          </div>

          <div className="points-card-content">

            <p>Points Bank</p>

            <h2>
              {progress?.progress?.pointsEarned || 0}
            </h2>

            <span>
              {progress?.progress?.pointsEarned || 0}
              {" / "}
              {progress?.progress?.maximumPoints || 0}
              {" points"}
            </span>

            <div className="points-mini-bar">

              <div
                className="points-mini-fill"
                style={{
                  width: `${progress?.progress?.maximumPoints > 0
                    ? Math.min(
                      ((progress?.progress?.pointsEarned || 0) /
                        progress?.progress?.maximumPoints) *
                      100,
                      100
                    )
                    : 0
                    }%`,
                }}
              ></div>

            </div>

          </div>

        </div>


        {/* COURSES JOINED */}

        <div className="stat-card">

          <div className="stat-icon green">
            <BookOpen size={25} />
          </div>

          <div>

            <p>Courses Joined</p>

            <h2>
              {user.enrolledCourses?.length || 0}
            </h2>

            <span>
              {user.enrolledCourses?.length
                ? "Keep learning!"
                : "Start your first course"}
            </span>

          </div>

        </div>


        {/* CONCEPTS COMPLETED */}

        <div className="stat-card">

          <div className="stat-icon purple">
            <CheckCircle2 size={25} />
          </div>

          <div>

            <p>Concepts Completed</p>

            <h2>
              {progress?.progress?.completedConcepts || 0}
            </h2>

            <span>
              {progress?.progress?.totalConcepts || 0}
              {" total concepts"}
            </span>

          </div>

        </div>


        {/* CURRENT GRADE */}

        <div className="stat-card">

          <div className="stat-icon yellow">
            <Trophy size={25} />
          </div>

          <div>

            <p>Current Grade</p>

            <h2>
              {progress?.progress?.grade || "F"}
            </h2>

            <span>
              {progress?.progress?.gradePercentage || 0}
              {"% Score"}
            </span>

          </div>

        </div>

      </div>


      {/* =====================================================
          MAIN GRID
      ===================================================== */}

      <div className="dashboard-grid">

        {/* ===================================================
            MY COURSES
        =================================================== */}

        <section className="section-card courses-card">

          <div className="section-header">

            <div className="section-title">
              <BookOpen size={25} />
              <h2>My Courses</h2>
            </div>


          </div>


          {/* COURSES */}

          {coursesLoading ? (

            <p>Loading courses...</p>

          ) : myCourses.length === 0 ? (

            <p>
              You haven't joined any courses yet.
            </p>

          ) : (

            myCourses.map((course) => (

              <div
                className="course-item"
                key={course._id}
              >

                {/* COURSE ICON */}

                <div className="course-logo java-logo">
                  <span>
                    {course.icon || "💻"}
                  </span>
                </div>


                {/* COURSE DETAILS */}

                <div className="course-details">

                  <h3>
                    {course.title}
                  </h3>

                  <p className="course-level">
                    {course.level} Course
                  </p>

                  <p>
                    {course.description}
                  </p>


                  {/* COURSE PROGRESS */}

                  {courseProgress[course._id] && (

                    <div className="course-mini-progress">

                      <div className="course-mini-progress-header">

                        <span>
                          {courseProgress[course._id]
                            .completedConcepts || 0}
                          {" / "}
                          {courseProgress[course._id]
                            .totalConcepts || 0}
                          {" Concepts"}
                        </span>

                        <strong>
                          {courseProgress[course._id]
                            .percentage || 0}
                          %
                        </strong>

                      </div>


                      <div className="course-mini-progress-bar">

                        <div
                          className="course-mini-progress-fill"
                          style={{
                            width: `${courseProgress[course._id]
                              .percentage || 0
                              }%`,
                          }}
                        ></div>

                      </div>


                      {/* COURSE POINTS */}

                      {courseProgress[course._id]
                        ?.maximumPoints > 0 && (

                          <div className="course-points">

                            <span>
                              Points
                            </span>

                            <strong>
                              {courseProgress[course._id]
                                ?.pointsEarned || 0}
                              {" / "}
                              {courseProgress[course._id]
                                ?.maximumPoints || 0}
                            </strong>

                          </div>

                        )}

                    </div>

                  )}


                  {/* COURSE COMPLETED */}

                  {courseProgress[course._id]
                    ?.percentage === 100 && (

                      <div className="course-completed-message">

                        <span className="course-completed-icon">
                          🏆
                        </span>

                        <div>

                          <strong>
                            Course Completed!
                          </strong>

                          <p>
                            You completed all concepts in this course.
                          </p>

                        </div>

                      </div>

                    )}

                </div>


                {/* CONTINUE LEARNING */}

                <button
                  className="start-button"
                  onClick={() =>
                    navigate(`/courses/${course._id}`)
                  }
                >
                  {courseProgress[course._id]
                    ?.percentage === 100
                    ? "Review Course"
                    : "Continue Learning"}

                  <ArrowRight size={17} />

                </button>

              </div>

            ))

          )}

        </section>


        {/* ===================================================
            RIGHT COLUMN
        =================================================== */}

        <div className="right-column">

          {/* =================================================
              LEARNING PROGRESS
          ================================================= */}

          <section className="section-card progress-card">

            <div className="section-header">

              <div className="section-title">

                <BarChart3 size={24} />

                <h2>
                  Learning Progress
                </h2>

              </div>

            </div>


            <div className="progress-content">

              <div className="progress-circle">

                <span>
                  {progress?.progress?.percentage || 0}%
                </span>

              </div>


              <div className="progress-info">

                <h3>
                  Overall Progress
                </h3>

                <div className="progress-bar">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${progress?.progress?.percentage || 0
                        }%`,
                    }}
                  ></div>

                </div>

                <p>
                  {progress?.progress?.completedConcepts || 0}
                  {" / "}
                  {progress?.progress?.totalConcepts || 0}
                  {" Concepts"}
                </p>

              </div>

            </div>


            {/* GRADE PROGRESS */}

            <div className="grade-progress">

              <div className="grade-progress-header">

                <h3>
                  Grade Progress
                </h3>

                <strong>
                  {progress?.progress?.grade || "F"}
                </strong>

              </div>


              <div className="grade-progress-bar">

                <div
                  className="grade-progress-fill"
                  style={{
                    width: `${progress?.progress?.gradePercentage || 0
                      }%`,
                  }}
                ></div>

              </div>

              <p>
                {progress?.progress?.gradePercentage || 0}
                {"% toward your overall grade"}
              </p>

            </div>

          </section>


          {/* =================================================
              ACHIEVEMENTS
          ================================================= */}

          <section className="section-card achievements-card">

            <div className="section-header">

              <div className="section-title">

                <Trophy size={24} />

                <h2>
                  Achievements
                </h2>

              </div>

              <button
                className="view-all"
                onClick={() =>
                  navigate("/achievements")
                }
              >
                View All
                <ArrowRight size={16} />
              </button>

            </div>


            <div className="achievements-list">

              {/* COURSE EXPLORER */}

              {user.enrolledCourses?.length > 0 && (

                <div className="achievement-item">

                  <div className="achievement-icon">
                    <BookOpen size={32} />
                  </div>

                  <div className="achievement-info">

                    <h3>
                      Course Explorer
                    </h3>

                    <p>
                      You joined your first CodeQuest course!
                    </p>

                  </div>

                  <span className="achievement-earned">
                    Earned
                  </span>

                </div>

              )}


              {/* FIRST CHALLENGE */}

              {progress?.progress?.completedConcepts > 0 && (

                <div className="achievement-item">

                  <div className="achievement-icon">
                    <Award size={32} />
                  </div>

                  <div className="achievement-info">

                    <h3>
                      First Challenge
                    </h3>

                    <p>
                      You completed your first coding challenge!
                    </p>

                  </div>

                  <span className="achievement-earned">
                    Earned
                  </span>

                </div>

              )}


              {/* LEARNING STREAK */}

              {progress?.progress?.completedConcepts >= 3 && (

                <div className="achievement-item">

                  <div className="achievement-icon">
                    <Trophy size={32} />
                  </div>

                  <div className="achievement-info">

                    <h3>
                      Learning Streak
                    </h3>

                    <p>
                      You completed 3 coding concepts!
                    </p>

                  </div>

                  <span className="achievement-earned">
                    Earned
                  </span>

                </div>

              )}


              {/* COURSE CHAMPION */}

              {Object.values(courseProgress).some(
                (course) => course?.percentage === 100
              ) && (

                  <div className="achievement-item">

                    <div className="achievement-icon">
                      <Trophy size={32} />
                    </div>

                    <div className="achievement-info">

                      <h3>
                        Course Champion
                      </h3>

                      <p>
                        You completed an entire CodeQuest course!
                      </p>

                    </div>

                    <span className="achievement-earned">
                      Earned
                    </span>

                  </div>

                )}


              {/* POINT COLLECTOR */}

              {(progress?.progress?.pointsEarned || 0) >= 50 && (

                <div className="achievement-item">

                  <div className="achievement-icon">
                    <Target size={32} />
                  </div>

                  <div className="achievement-info">

                    <h3>
                      Point Collector
                    </h3>

                    <p>
                      You earned 50 or more points in CodeQuest!
                    </p>

                  </div>

                  <span className="achievement-earned">
                    Earned
                  </span>

                </div>

              )}


              {/* PERFECT SCORE */}

              {(progress?.progress?.perfectQuizzes || 0) > 0 && (

                <div className="achievement-item">

                  <div className="achievement-icon">
                    <Award size={32} />
                  </div>

                  <div className="achievement-info">

                    <h3>
                      Perfect Score
                    </h3>

                    <p>
                      You achieved 100% in a quiz!
                    </p>

                  </div>

                  <span className="achievement-earned">
                    Earned
                  </span>

                </div>

              )}


              {/* EMPTY STATE */}

              {user.enrolledCourses?.length === 0 &&
                progress?.progress?.completedConcepts === 0 && (

                  <div className="empty-achievements">

                    <Award size={38} />

                    <h3>
                      No achievements yet.
                    </h3>

                    <p>
                      Complete challenges to earn your first badge!
                    </p>

                  </div>

                )}

            </div>

          </section>

        </div>

      </div>


      {/* =====================================================
          LEARNING BANNER
      ===================================================== */}

      <section className="learning-banner">

        <div className="banner-icon">
          <Gamepad2 size={42} />
        </div>

        <div>

          <h2>
            Turn Learning into a Game!
          </h2>

          <p>
            Read concepts, solve challenges, earn points and become
            a certified coder.
          </p>

        </div>

        <button
          onClick={() =>
            navigate("/courses")
          }
        >
          Explore Courses
          <ArrowRight size={18} />
        </button>

      </section>


      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="dashboard-footer">

        <span>
          © 2026 CodeQuest. Built for curious minds.
        </span>

        <div>
          <a href="/about">About</a>
          <a href="/help">Help</a>
          <a href="/contact">Contact</a>
        </div>

      </footer>

    </>
  );
}

export default Dashboard;