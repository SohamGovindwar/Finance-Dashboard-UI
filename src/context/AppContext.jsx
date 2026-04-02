import React, { createContext, useContext, useState, useMemo } from "react";
import { transactions as initialTransactions } from "../data/mockData";

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState("viewer"); // "admin" | "viewer"
  const [transactions, setTransactions] = useState(initialTransactions);
  const [filterType, setFilterType] = useState("all"); // "all" | "income" | "expense"
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date"); // "date" | "amount"
  const [sortDir, setSortDir] = useState("desc");
  const [darkMode, setDarkMode] = useState(true);

  const addTransaction = (tx) => {
    setTransactions((prev) => [{ ...tx, id: Date.now() }, ...prev]);
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];
    if (filterType !== "all") result = result.filter((t) => t.type === filterType);
    if (filterCategory !== "all") result = result.filter((t) => t.category === filterCategory);
    if (searchQuery) result = result.filter((t) => t.description.toLowerCase().includes(searchQuery.toLowerCase()));
    result.sort((a, b) => {
      if (sortBy === "date") {
        return sortDir === "desc"
          ? new Date(b.date) - new Date(a.date)
          : new Date(a.date) - new Date(b.date);
      } else {
        return sortDir === "desc"
          ? Math.abs(b.amount) - Math.abs(a.amount)
          : Math.abs(a.amount) - Math.abs(b.amount);
      }
    });
    return result;
  }, [transactions, filterType, filterCategory, searchQuery, sortBy, sortDir]);

  const summary = useMemo(() => {
    const income = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + Math.abs(t.amount), 0);
    return { income, expenses, balance: income - expenses };
  }, [transactions]);

  const categories = useMemo(() => {
    return [...new Set(transactions.map((t) => t.category))];
  }, [transactions]);

  return (
    <AppContext.Provider
      value={{
        role, setRole,
        transactions, filteredTransactions, addTransaction, deleteTransaction,
        filterType, setFilterType,
        filterCategory, setFilterCategory,
        searchQuery, setSearchQuery,
        sortBy, setSortBy,
        sortDir, setSortDir,
        summary, categories,
        darkMode, setDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
