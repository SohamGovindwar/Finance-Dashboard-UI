import React from "react";
import { useApp } from "../context/AppContext";
import { categoryData, monthlyData } from "../data/mockData";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from "recharts";
import "./Insights.css";

const expenseCategories = categoryData.filter((c) => c.name !== "Income").sort((a, b) => b.value - a.value);
const totalExpense = expenseCategories.reduce((s, c) => s + c.value, 0);

function fmt(n) {
  return "₹" + n.toLocaleString("en-IN");
}

export default function Insights() {
  const { transactions } = useApp();

  const topCategory = expenseCategories[0];
  const avgMonthlyExpense = Math.round(monthlyData.reduce((s, m) => s + m.expenses, 0) / monthlyData.length);
  const avgMonthlyIncome = Math.round(monthlyData.reduce((s, m) => s + m.income, 0) / monthlyData.length);
  const avgSavings = avgMonthlyIncome - avgMonthlyExpense;

  const lastMonth = monthlyData[monthlyData.length - 1];
  const prevMonth = monthlyData[monthlyData.length - 2];
  const expenseChange = (((lastMonth.expenses - prevMonth.expenses) / prevMonth.expenses) * 100).toFixed(1);
  const incomeChange = (((lastMonth.income - prevMonth.income) / prevMonth.income) * 100).toFixed(1);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="chart-tooltip">
          <p className="chart-tooltip__label">{label}</p>
          <p style={{ color: payload[0].fill }}>₹{payload[0].value.toLocaleString("en-IN")}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="insights fade-in">
      <div className="insights__header">
        <h2 className="page-title">Insights</h2>
        <p className="page-subtitle">Smart observations from your financial data</p>
      </div>

      {/* Insight Cards */}
      <div className="insight-cards">
        <div className="insight-card insight-card--highlight">
          <div className="insight-card__icon" style={{ background: "var(--red-light)", color: "var(--red)" }}>↑</div>
          <div>
            <p className="insight-card__label">Top Spending Category</p>
            <p className="insight-card__value">{topCategory.name}</p>
            <p className="insight-card__sub">{fmt(topCategory.value)} · {((topCategory.value / totalExpense) * 100).toFixed(0)}% of expenses</p>
          </div>
        </div>
        <div className="insight-card">
          <div className="insight-card__icon" style={{ background: "var(--green-light)", color: "var(--green)" }}>⬡</div>
          <div>
            <p className="insight-card__label">Avg Monthly Savings</p>
            <p className="insight-card__value">{fmt(avgSavings)}</p>
            <p className="insight-card__sub">{Math.round((avgSavings / avgMonthlyIncome) * 100)}% savings rate</p>
          </div>
        </div>
        <div className="insight-card">
          <div className="insight-card__icon" style={{ background: "var(--amber-light)", color: "var(--amber)" }}>◈</div>
          <div>
            <p className="insight-card__label">Month vs Previous</p>
            <p className="insight-card__value" style={{ color: +expenseChange > 0 ? "var(--red)" : "var(--green)" }}>
              {expenseChange > 0 ? "+" : ""}{expenseChange}% expenses
            </p>
            <p className="insight-card__sub">{incomeChange > 0 ? "+" : ""}{incomeChange}% income</p>
          </div>
        </div>
        <div className="insight-card">
          <div className="insight-card__icon" style={{ background: "var(--accent-light)", color: "var(--accent)" }}>⇄</div>
          <div>
            <p className="insight-card__label">Total Transactions</p>
            <p className="insight-card__value">{transactions.length}</p>
            <p className="insight-card__sub">across all categories</p>
          </div>
        </div>
      </div>

      {/* Category Bar Chart */}
      <div className="insights-grid">
        <div className="insight-chart-card">
          <h3 className="chart-card__title" style={{ padding: "20px 24px 0", fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600 }}>
            Spending by Category
          </h3>
          <p style={{ padding: "4px 24px 0", fontSize: 12, color: "var(--text-muted)" }}>Total: {fmt(totalExpense)}</p>
          <div style={{ padding: "16px" }}>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={expenseCategories} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: "#8888aa", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#8888aa", fontSize: 11 }} axisLine={false} tickLine={false}
                  tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {expenseCategories.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Breakdown List */}
        <div className="insight-chart-card">
          <h3 style={{ padding: "20px 24px 16px", fontFamily: "var(--font-display)", fontSize: 16, fontWeight: 600 }}>
            Category Breakdown
          </h3>
          <div className="category-list">
            {expenseCategories.map((cat) => (
              <div key={cat.name} className="category-row">
                <div className="category-row__left">
                  <span className="category-dot" style={{ background: cat.color }}></span>
                  <span className="category-row__name">{cat.name}</span>
                </div>
                <div className="category-row__right">
                  <span className="category-row__amount">{fmt(cat.value)}</span>
                  <div className="category-bar-wrap">
                    <div
                      className="category-bar"
                      style={{
                        width: `${(cat.value / topCategory.value) * 100}%`,
                        background: cat.color,
                      }}
                    ></div>
                  </div>
                  <span className="category-row__pct">{((cat.value / totalExpense) * 100).toFixed(0)}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
