import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import "./Transactions.css";

function fmt(n) {
  const sign = n > 0 ? "+" : "";
  return sign + "₹" + Math.abs(n).toLocaleString("en-IN");
}

function AddTransactionModal({ onClose }) {
  const { addTransaction, categories } = useApp();
  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "Food",
    type: "expense",
    date: new Date().toISOString().split("T")[0],
  });

  const handleSubmit = () => {
    if (!form.description || !form.amount) return;
    addTransaction({
      ...form,
      amount: form.type === "income" ? +form.amount : -Math.abs(+form.amount),
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal__header">
          <h3>Add Transaction</h3>
          <button className="modal__close" onClick={onClose}>✕</button>
        </div>
        <div className="modal__body">
          <div className="form-group">
            <label>Description</label>
            <input
              type="text"
              placeholder="What was this for?"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Amount (₹)</label>
              <input
                type="number"
                placeholder="0"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Type</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>
          </div>
        </div>
        <div className="modal__footer">
          <button className="btn btn--ghost" onClick={onClose}>Cancel</button>
          <button className="btn btn--primary" onClick={handleSubmit}>Add Transaction</button>
        </div>
      </div>
    </div>
  );
}

export default function Transactions() {
  const {
    role, filteredTransactions, deleteTransaction,
    filterType, setFilterType,
    filterCategory, setFilterCategory,
    searchQuery, setSearchQuery,
    sortBy, setSortBy,
    sortDir, setSortDir,
    categories,
  } = useApp();

  const [showModal, setShowModal] = useState(false);

  const toggleSort = (field) => {
    if (sortBy === field) setSortDir(sortDir === "desc" ? "asc" : "desc");
    else { setSortBy(field); setSortDir("desc"); }
  };

  return (
    <div className="transactions fade-in">
      <div className="transactions__header">
        <div>
          <h2 className="page-title">Transactions</h2>
          <p className="page-subtitle">{filteredTransactions.length} records found</p>
        </div>
        {role === "admin" && (
          <button className="btn btn--primary" onClick={() => setShowModal(true)}>
            + Add Transaction
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="search-box">
          <span className="search-box__icon">⌕</span>
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-pills">
          {["all", "income", "expense"].map((t) => (
            <button
              key={t}
              className={`pill ${filterType === t ? "pill--active" : ""}`}
              onClick={() => setFilterType(t)}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
        <select
          className="filter-select"
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="tx-table-wrap">
        {filteredTransactions.length === 0 ? (
          <div className="empty-state">
            <span>◈</span>
            <p>No transactions found</p>
          </div>
        ) : (
          <table className="tx-table">
            <thead>
              <tr>
                <th onClick={() => toggleSort("date")} className="sortable">
                  Date {sortBy === "date" ? (sortDir === "desc" ? "↓" : "↑") : ""}
                </th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th onClick={() => toggleSort("amount")} className="sortable right">
                  Amount {sortBy === "amount" ? (sortDir === "desc" ? "↓" : "↑") : ""}
                </th>
                {role === "admin" && <th></th>}
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx, i) => (
                <tr key={tx.id} className="tx-row" style={{ animationDelay: `${i * 0.02}s` }}>
                  <td className="tx-date">
                    {new Date(tx.date).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "2-digit" })}
                  </td>
                  <td className="tx-desc">{tx.description}</td>
                  <td>
                    <span className="category-tag">{tx.category}</span>
                  </td>
                  <td>
                    <span className={`type-badge type-badge--${tx.type}`}>{tx.type}</span>
                  </td>
                  <td className={`tx-amount tx-amount--${tx.type} right`}>
                    {fmt(tx.amount)}
                  </td>
                  {role === "admin" && (
                    <td>
                      <button className="delete-btn" onClick={() => deleteTransaction(tx.id)} title="Delete">✕</button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && <AddTransactionModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
