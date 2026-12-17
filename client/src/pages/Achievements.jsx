import { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Target,
  Trophy,
  Flame,
  Star,
  Lock,
  Gamepad2,
  ArrowRight,
  BarChart3,
} from "lucide-react";

import { useNavigate } from "react-router-dom";
import API from "../services/api";

import "../dashboard.css";
import "../achievements.css";

function Achievements() {
  const navigate = useNavigate();

  const [progress, setProgress] = useState(null);
  const [user, setUser] = useState(null);
  const [courseProgress, setCourseProgress] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAchievementData = async () => {
      try {
        const [profileResponse, progressResponse, coursesResponse] =
          await Promise.all([
            API.get("/users/profile"),
            API.get("/results/progress"),
            API.get("/courses"),
          ]);

        const currentUser = profileResponse.data.user;
        const currentProgress = progressResponse.data.progress;
        const courses = coursesResponse.data.courses || [];

        setUser(currentUser);
        setProgress(currentProgress);

        const joinedCourses = courses.filter((course) =>
          currentUser.enrolledCourses?.some(
            (enrolledId) =>
              enrolledId.toString() === course._id.toString()
          )
        );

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
        console.error("Achievements data error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAchievementData();
  }, []);

  const coursesJoined =
    user?.enrolledCourses?.length || 0;

  const conceptsCompleted =
    progress?.completedConcepts || 0;

  const pointsEarned =
    progress?.pointsEarned || 0;

  const perfectQuizzes =
    progress?.perfectQuizzes || 0;

  const completedCourses = Object.values(courseProgress).filter(
    (course) => course?.percentage === 100
  ).length;

  const achievements = [
    {
      title: "Course Explorer",
      description:
        "You joined your first CodeQuest course!",
      extra:
        "Great start on your coding journey!",
      icon: <BookOpen size={34} />,
      earned: coursesJoined > 0,
    },

    {
      title: "First Challenge",
      description:
        "You completed your first coding challenge!",
      extra: "Keep up the good work!",
      icon: <Award size={34} />,
      earned: conceptsCompleted > 0,
    },

    {
      title: "Learning Streak",
      description:
        "Complete 3 coding concepts.",
      extra:
        conceptsCompleted < 3
          ? `${conceptsCompleted} / 3 concepts completed`
          : "Milestone completed!",
      icon: <Flame size={34} />,
      earned: conceptsCompleted >= 3,
      progress: Math.min(
        (conceptsCompleted / 3) * 100,
        100
      ),
      progressText: `${Math.min(conceptsCompleted, 3)} / 3`,
    },

    {
      title: "Course Champion",
      description:
        "Complete an entire CodeQuest course.",
      extra:
        completedCourses === 0
          ? "Finish a course to unlock this badge!"
          : "Course completed!",
      icon: <Trophy size={34} />,
      earned: completedCourses > 0,
      progress: completedCourses > 0 ? 100 : 0,
      progressText: `${completedCourses} / 1`,
    },

    {
      title: "Point Collector",
      description:
        "Earn 50 or more points.",
      extra:
        pointsEarned < 50
          ? "Keep solving quizzes to earn more points!"
          : "You've reached 50 points!",
      icon: <Target size={34} />,
      earned: pointsEarned >= 50,
      progress: Math.min(
        (pointsEarned / 50) * 100,
        100
      ),
      progressText: `${Math.min(pointsEarned, 50)} / 50`,
    },

    {
      title: "Perfect Score",
      description:
        "Achieve 100% in a quiz.",
      extra:
        perfectQuizzes === 0
          ? "Aim for a perfect score!"
          : "Perfect quiz completed!",
      icon: <Star size={34} />,
      earned: perfectQuizzes > 0,
      progress: perfectQuizzes > 0 ? 100 : 0,
      progressText: `${perfectQuizzes > 0 ? 1 : 0} / 1`,
    },
  ];

  if (loading) {
    return (
      <div className="achievements-loading">
        Loading achievements...
      </div>
    );
  }

  return (
    <div className="achievements-page">

      {/* HERO */}
      <div className="achievements-hero">

        <div className="hero-icon">
          <Trophy size={54} />
        </div>

        <div className="hero-content">
          <h1>Achievements</h1>

          <p>
            Complete challenges and earn
            <strong> CodeQuest </strong>
            badges.
          </p>

          <span>
            Track your progress, unlock new milestones
            and become a certified coder!
          </span>
        </div>

        <div className="hero-message">
          <strong>Learn Today</strong>
          <span>A Brighter Tomorrow</span>
        </div>

        <div className="hero-trophy">
          <Trophy size={85} />
        </div>

      </div>

      {/* STATS */}
      <div className="achievement-stats">

        <div className="achievement-stat-card">
          <div className="stat-box-icon green">
            <BarChart3 size={25} />
          </div>

          <div>
            <h2>{coursesJoined}</h2>
            <p>Courses Joined</p>
          </div>
        </div>

        <div className="achievement-stat-card">
          <div className="stat-box-icon blue">
            <BookOpen size={25} />
          </div>

          <div>
            <h2>{conceptsCompleted}</h2>
            <p>Concepts Completed</p>
          </div>
        </div>

        <div className="achievement-stat-card">
          <div className="stat-box-icon yellow">
            <Award size={25} />
          </div>

          <div>
            <h2>{pointsEarned}</h2>
            <p>Points Earned</p>
          </div>
        </div>

        <div className="achievement-stat-card">
          <div className="stat-box-icon purple">
            <Target size={25} />
          </div>

          <div>
            <h2>{perfectQuizzes}</h2>
            <p>Perfect Quizzes</p>
          </div>
        </div>

      </div>

      {/* SECTION HEADER */}
      <div className="achievements-section-header">

        <div>
          <h2>Your Achievements</h2>
          <div className="section-line"></div>
        </div>

      </div>

      {/* ACHIEVEMENTS */}
      <div className="achievement-grid">

        {achievements.map((achievement) => (
          <div
            key={achievement.title}
            className={`achievement-card ${
              achievement.earned
                ? "achievement-card-earned"
                : "achievement-card-locked"
            }`}
          >

            <div
              className={`achievement-large-icon ${
                achievement.earned
                  ? ""
                  : "locked-icon"
              }`}
            >
              {achievement.icon}
            </div>

            <div className="achievement-card-content">

              <div className="achievement-card-title">
                <h3>{achievement.title}</h3>

                <span
                  className={
                    achievement.earned
                      ? "status-earned"
                      : "status-locked"
                  }
                >
                  {achievement.earned ? (
                    <>
                      ✓ Earned
                    </>
                  ) : (
                    <>
                      <Lock size={12} />
                      Locked
                    </>
                  )}
                </span>
              </div>

              <p className="achievement-description">
                {achievement.description}
              </p>

              {achievement.progress !== undefined && (
                <div className="achievement-progress">

                  <div className="achievement-progress-bar">
                    <div
                      className="achievement-progress-fill"
                      style={{
                        width: `${achievement.progress}%`,
                      }}
                    ></div>
                  </div>

                  <strong>
                    {achievement.progressText}
                  </strong>

                </div>
              )}

              <p className="achievement-extra">
                {achievement.extra}
              </p>

            </div>

          </div>
        ))}

      </div>

      {/* BOTTOM CTA */}
      <div className="achievements-cta">

        <div className="cta-icon">
          <Gamepad2 size={40} />
        </div>

        <div className="cta-content">
          <h2>Keep Going!</h2>

          <p>
            Complete more concepts, solve quizzes
            and unlock all achievements.
          </p>
        </div>

        <button
          onClick={() => navigate("/courses")}
        >
          Explore Courses
          <ArrowRight size={19} />
        </button>

      </div>

    </div>
  );
}

export default Achievements;