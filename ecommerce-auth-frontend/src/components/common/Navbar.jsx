import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [theme, setTheme] = useState("light");

  // ✅ Load saved theme on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.body.classList.add(savedTheme);
  }, []);

  // ✅ Toggle light / dark theme
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);

    // remove old theme & add new one
    document.body.classList.remove("light", "dark");
    document.body.classList.add(newTheme);

    localStorage.setItem("theme", newTheme);
  };

  return (
    <nav className="navbar">
      <div>
        <Link to="/" className="navbar-brand">
          Electronics Store
        </Link>
      </div>

      <div className="navbar-links">
        {user ? (
          <>
            <span className="navbar-user">Hi, {user.username}</span>
            <button onClick={logout} className="btn btn-logout">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="navbar-link">
              Login
            </Link>
            <Link to="/signup" className="navbar-link">
              Signup
            </Link>
          </>
        )}
        {/* 🌙 Light / Dark toggle */}
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === "light" ? "🌙 Dark" : "🌞 Light"}
        </button>
      </div>
    </nav>
  );
}

