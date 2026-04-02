import React from "react";
import { useApp } from "../context/AppContext";
import "./Navbar.css";

export default function Navbar({ activePage, setActivePage }) {
  const { role, setRole, darkMode, setDarkMode } = useApp();

  const navItems = [
    { id: "dashboard", label: "Overview", icon: "⬡" },
    { id: "transactions", label: "Transactions", icon: "⇄" },
    { id: "insights", label: "Insights", icon: "◈" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar__brand">
        <span className="navbar__logo">⬡</span>
        <span className="navbar__title">FinFlow</span>
      </div>

      <div className="navbar__links">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`navbar__link ${activePage === item.id ? "navbar__link--active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="navbar__link-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </div>

      <div className="navbar__actions">
        <div className="role-toggle">
          <span className="role-toggle__label">Role</span>
          <select
            className="role-toggle__select"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
          <span className={`role-badge role-badge--${role}`}>{role}</span>
        </div>

        <button
          className="theme-toggle"
          onClick={() => setDarkMode(!darkMode)}
          title="Toggle theme"
        >
          {darkMode ? "☀" : "☾"}
        </button>
      </div>
    </nav>
  );
}
