import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Code2,
  LayoutDashboard,
  BookOpen,
  Trophy,
  User,
  LogOut,
} from "lucide-react";

import "../dashboard.css";

function DashboardLayout() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">

          <div className="brand-icon">
            <Code2 size={30} />
          </div>

          <div>
            <h2>
              Code<span>Quest</span>
            </h2>

            <p>Learn • Play • Grow</p>
          </div>

        </div>

        <nav className="sidebar-menu">

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <BookOpen size={20} />
            My Courses
          </NavLink>

          <NavLink
            to="/achievements"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <Trophy size={20} />
            Achievements
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
          >
            <User size={20} />
            Profile
          </NavLink>

          <button onClick={logout}>
            <LogOut size={20} />
            Logout
          </button>

        </nav>

        <div className="sidebar-quote">
          <p>
            “Small steps
            <br />
            create big coders.”
          </p>

          <span>— CodeQuest</span>
        </div>

        <div className="sidebar-waves"></div>

      </aside>

      {/* PAGE CONTENT */}
      <main className="dashboard-main">
        <Outlet />
      </main>

    </div>
  );
}

export default DashboardLayout;