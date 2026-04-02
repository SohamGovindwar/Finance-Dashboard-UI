# FinFlow — Finance Dashboard UI

A clean, interactive finance dashboard built with React for the Zorvyn Frontend Developer Intern assignment.

---

## Tech Stack

- **React 18** — UI framework
- **Recharts** — Data visualizations (area chart, bar chart, pie chart)
- **CSS Modules** — Component-scoped styling with CSS variables
- **React Context API** — Global state management

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

The app runs at `http://localhost:3000`

---

## Features

### 1. Dashboard Overview
- Summary cards: Total Balance, Income, Expenses, Savings Rate
- **Balance Trend** — 6-month area chart (income vs expenses vs balance)
- **Spending Breakdown** — Donut/pie chart by category
- Recent transactions list

### 2. Transactions Section
- Full transaction list with Date, Description, Category, Type, Amount
- **Search** by description
- **Filter** by type (all / income / expense) and category
- **Sort** by date or amount (asc/desc)
- **Add Transaction** modal (Admin only)
- **Delete Transaction** (Admin only)

### 3. Role-Based UI (Simulated RBAC)
- Toggle between **Viewer** and **Admin** roles via the navbar dropdown
- **Viewer**: Read-only access — can view all data but cannot add/delete
- **Admin**: Full access — can add and delete transactions
- Role badge shown in the navbar

### 4. Insights Section
- Top spending category card
- Average monthly savings + savings rate
- Month-over-month expense & income comparison
- Total transaction count
- Bar chart: Spending by category
- Category breakdown list with progress bars

### 5. State Management
- All state managed via **React Context API** (`AppContext`)
- Shared state: transactions, filters, search, sort, role, dark mode
- `useMemo` for derived data (filtered transactions, summary totals, category list)

### 6. UI/UX
- **Dark / Light mode** toggle (top-right of navbar)
- Fully **responsive** — works on mobile, tablet, desktop
- Empty state handling for filtered results
- Smooth CSS animations on load (`fade-in`, `slide-up`)
- Custom scrollbar styling

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx / .css        # Top navigation + role switcher
│   ├── SummaryCards.jsx / .css  # KPI cards row
│   └── Charts.jsx / .css        # Area + pie charts
├── context/
│   └── AppContext.jsx           # Global state (Context API)
├── data/
│   └── mockData.js              # Static mock transactions + chart data
├── pages/
│   ├── Dashboard.jsx / .css     # Overview page
│   ├── Transactions.jsx / .css  # Transactions page with CRUD
│   └── Insights.jsx / .css      # Insights & analytics page
├── styles/
│   └── globals.css              # CSS variables, base reset, animations
├── App.jsx / App.css            # Root shell + routing
└── index.js                     # React entry point
```

---

## Design Decisions

- **No React Router** — simple page state kept in App shell to reduce boilerplate
- **No backend** — all data is mock/static as specified in the assignment
- **CSS Variables** for theming makes dark/light switching effortless
- **Recharts** chosen for its React-first API and clean default aesthetics
- Fonts: **Syne** (display/headings) + **DM Sans** (body) for a distinctive fintech feel
