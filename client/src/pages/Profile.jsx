import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Trophy,
  BookOpen,
  Award,
  ArrowLeft,
  Edit3,
  Save,
  X,
  CheckCircle,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

import "../dashboard.css";
import "../profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [progress, setProgress] = useState(null);

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);

  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const [profileResponse, progressResponse] =
          await Promise.all([
            API.get("/users/profile"),
            API.get("/results/progress"),
          ]);

        const currentUser =
          profileResponse.data.user;

        setUser(currentUser);
        setName(currentUser.name || "");

        setProgress(
          progressResponse.data.progress
        );
      } catch (error) {
        console.error("Profile error:", error);

        setError(
          "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // START EDITING
  const handleEdit = () => {
    setName(user.name || "");
    setMessage("");
    setError("");
    setEditing(true);
  };

  // CANCEL EDITING
  const handleCancel = () => {
    setName(user.name || "");
    setMessage("");
    setError("");
    setEditing(false);
  };

  // SAVE PROFILE
  const handleSave = async () => {
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }

    try {
      setSaving(true);
      setMessage("");
      setError("");

      const response = await API.put(
        "/users/profile",
        {
          name: name.trim(),
        }
      );

      setUser(response.data.user);
      setName(response.data.user.name);

      setEditing(false);

      setMessage(
        "Profile updated successfully!"
      );

    } catch (error) {
      console.error(
        "Update profile error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        Loading profile...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-error">
        {error || "Unable to load profile."}
      </div>
    );
  }

  const coursesJoined =
    user.enrolledCourses?.length || 0;

  const pointsEarned =
    user.totalPoints || 0;

  const conceptsCompleted =
    progress?.completedConcepts || 0;

  const grade =
    progress?.grade || "F";

  const progressPercentage =
    progress?.percentage || 0;

  return (
    <div className="profile-page">

      {/* HEADER */}
      <div className="profile-header">

        <div className="profile-avatar">
          <User size={48} />
        </div>

        <div className="profile-header-content">
          <span>My Profile</span>

          <h1>{user.name}</h1>

          <p>
            Track your CodeQuest learning journey.
          </p>
        </div>

        {!editing && (
          <button
            className="profile-edit-btn"
            onClick={handleEdit}
          >
            <Edit3 size={17} />
            Edit Profile
          </button>
        )}

      </div>

      {/* SUCCESS MESSAGE */}
      {message && (
        <div className="profile-message success">
          <CheckCircle size={18} />
          {message}
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && !loading && (
        <div className="profile-message error">
          {error}
        </div>
      )}

      {/* EDIT PROFILE */}
      {editing && (
        <div className="profile-edit-card">

          <div className="profile-card-header">
            <Edit3 size={21} />
            <h2>Edit Profile</h2>
          </div>

          <div className="profile-edit-form">

            <label htmlFor="profile-name">
              Name
            </label>

            <input
              id="profile-name"
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="Enter your name"
            />

            <div className="profile-edit-actions">

              <button
                className="profile-cancel-btn"
                onClick={handleCancel}
                disabled={saving}
              >
                <X size={17} />
                Cancel
              </button>

              <button
                className="profile-save-btn"
                onClick={handleSave}
                disabled={saving}
              >
                <Save size={17} />

                {saving
                  ? "Saving..."
                  : "Save Changes"}
              </button>

            </div>

          </div>

        </div>
      )}

      {/* PROFILE INFORMATION */}
      <div className="profile-layout">

        {/* PERSONAL INFORMATION */}
        <div className="profile-card">

          <div className="profile-card-header">
            <User size={21} />
            <h2>Personal Information</h2>
          </div>

          <div className="profile-info-list">

            <div className="profile-info-item">

              <div className="profile-info-icon">
                <User size={19} />
              </div>

              <div>
                <span>Name</span>
                <strong>{user.name}</strong>
              </div>

            </div>

            <div className="profile-info-item">

              <div className="profile-info-icon">
                <Mail size={19} />
              </div>

              <div>
                <span>Email</span>
                <strong>{user.email}</strong>
              </div>

            </div>

            <div className="profile-info-item">

              <div className="profile-info-icon">
                <Award size={19} />
              </div>

              <div>
                <span>Role</span>
                <strong>
                  {user.role || "student"}
                </strong>
              </div>

            </div>

          </div>

        </div>

        {/* LEARNING SUMMARY */}
        <div className="profile-card">

          <div className="profile-card-header">
            <Trophy size={21} />
            <h2>Learning Summary</h2>
          </div>

          <div className="profile-stats">

            <div className="profile-stat">
              <div className="profile-stat-icon blue">
                <BookOpen size={22} />
              </div>

              <strong>
                {coursesJoined}
              </strong>

              <span>
                Courses Joined
              </span>
            </div>

            <div className="profile-stat">
              <div className="profile-stat-icon green">
                <Award size={22} />
              </div>

              <strong>
                {conceptsCompleted}
              </strong>

              <span>
                Concepts Completed
              </span>
            </div>

            <div className="profile-stat">
              <div className="profile-stat-icon yellow">
                <Trophy size={22} />
              </div>

              <strong>
                {pointsEarned}
              </strong>

              <span>
                Points Earned
              </span>
            </div>

            <div className="profile-stat">
              <div className="profile-stat-icon purple">
                <Award size={22} />
              </div>

              <strong>
                {grade}
              </strong>

              <span>
                Current Grade
              </span>
            </div>

          </div>

        </div>

      </div>

      {/* OVERALL PROGRESS */}
      <div className="profile-progress-card">

        <div className="profile-progress-header">

          <div>
            <h2>Overall Progress</h2>

            <p>
              Keep learning and complete more
              CodeQuest challenges.
            </p>
          </div>

          <strong>
            {progressPercentage}%
          </strong>

        </div>

        <div className="profile-progress-bar">

          <div
            className="profile-progress-fill"
            style={{
              width: `${progressPercentage}%`,
            }}
          ></div>

        </div>

        <div className="profile-progress-footer">

          <span>
            {conceptsCompleted} concepts completed
          </span>

          <span>
            {progress?.totalConcepts || 0} total
            concepts
          </span>

        </div>

      </div>

      {/* BACK BUTTON */}
      <button
        className="profile-back-btn"
        onClick={() =>
          navigate("/dashboard")
        }
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>

    </div>
  );
}

export default Profile;