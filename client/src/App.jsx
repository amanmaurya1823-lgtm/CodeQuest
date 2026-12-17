import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import CoursePage from "./pages/CoursePage";
import Courses from "./pages/Courses";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ConceptPage from "./pages/ConceptPage";
import GamePage from "./pages/GamePage";
import Achievements from "./pages/Achievements";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Help from "./pages/Help";
import Contact from "./pages/Contact";

import DashboardLayout from "./components/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public Pages */}
        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        {/* Dashboard Layout */}
        <Route element={<DashboardLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/courses"
            element={<Courses />}
          />

          <Route
            path="/achievements"
            element={<Achievements />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route path="/about" element={<About />} />
          <Route path="/help" element={<Help />} />
          <Route path="/contact" element={<Contact />} />

        </Route>

        {/* Learning Pages */}
        <Route
          path="/courses/:id"
          element={<CoursePage />}
        />

        <Route
          path="/concepts/:id"
          element={<ConceptPage />}
        />

        <Route
          path="/game/:id"
          element={<GamePage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;