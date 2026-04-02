import React from "react";
import { useApp } from "../context/AppContext";
import "./SummaryCards.css";

function fmt(n) {
  return "₹" + Math.abs(n).toLocaleString("en-IN");
}

export default function SummaryCards() {
  const { summary } = useApp();

  const cards = [
    {
      label: "Total Balance",
      value: fmt(summary.balance),
      change: "+12.4% vs last month",
      positive: true,
      icon: "◈",
      accent: "accent",
    },
    {
      label: "Total Income",
      value: fmt(summary.income),
      change: "+8.2% vs last month",
      positive: true,
      icon: "↑",
      accent: "green",
    },
    {
      label: "Total Expenses",
      value: fmt(summary.expenses),
      change: "+3.1% vs last month",
      positive: false,
      icon: "↓",
      accent: "red",
    },
    {
      label: "Savings Rate",
      value: `${Math.round((summary.balance / summary.income) * 100)}%`,
      change: "of income saved",
      positive: true,
      icon: "⬡",
      accent: "amber",
    },
  ];

  return (
    <div className="summary-cards">
      {cards.map((card, i) => (
        <div
          key={card.label}
          className={`summary-card summary-card--${card.accent} fade-in`}
          style={{ animationDelay: `${i * 0.07}s` }}
        >
          <div className="summary-card__header">
            <span className="summary-card__label">{card.label}</span>
            <span className="summary-card__icon">{card.icon}</span>
          </div>
          <div className="summary-card__value">{card.value}</div>
          <div className={`summary-card__change summary-card__change--${card.positive ? "pos" : "neg"}`}>
            {card.change}
          </div>
        </div>
      ))}
    </div>
  );
}
