import React from "react";
import SummaryCards from "../components/SummaryCards";
import Charts from "../components/Charts";
import { useApp } from "../context/AppContext";
import "./Dashboard.css";

function fmt(n) {
  const sign = n > 0 ? "+" : "";
  return sign + "₹" + Math.abs(n).toLocaleString("en-IN");
}

export default function Dashboard() {
  const { transactions } = useApp();
  const recent = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5);

  return (
    <div className="dashboard">
      <div className="dashboard__header fade-in">
        <div>
          <h2 className="page-title">Overview</h2>
          <p className="page-subtitle">Your financial summary at a glance</p>
        </div>
        <div className="dashboard__date">
          {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </div>
      </div>

      <SummaryCards />
      <Charts />

      {/* Recent Transactions */}
      <div className="recent-card fade-in" style={{ animationDelay: "0.3s" }}>
        <div className="recent-card__header">
          <h3 className="recent-card__title">Recent Activity</h3>
          <span className="recent-card__count">{recent.length} latest</span>
        </div>
        <div className="recent-list">
          {recent.map((tx, i) => (
            <div key={tx.id} className="recent-item" style={{ animationDelay: `${0.3 + i * 0.05}s` }}>
              <div className={`recent-item__dot recent-item__dot--${tx.type}`}></div>
              <div className="recent-item__info">
                <span className="recent-item__desc">{tx.description}</span>
                <span className="recent-item__meta">
                  {tx.category} ·{" "}
                  {new Date(tx.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short" })}
                </span>
              </div>
              <span className={`recent-item__amount recent-item__amount--${tx.type}`}>
                {fmt(tx.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
