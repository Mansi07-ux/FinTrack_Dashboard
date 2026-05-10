import React from "react";
import "./Sidebar.css";

const navItems = [
  { id: "dashboard",    icon: "📊", label: "Dashboard"    },
  { id: "transactions", icon: "💳", label: "Transactions" },
  { id: "insights",     icon: "💡", label: "Insights"     },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      {/* Brand */}
      <div className="sidebar-brand">
        <h1>💰 FinTrack</h1>
        <p>Personal Finance</p>
      </div>

      {/* Nav Links */}
      <nav className="sidebar-nav">
        <div className="nav-label">Menu</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p>March 2024 · v1.0</p>
      </div>
    </aside>
  );
}