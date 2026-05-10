# 💰 FinTrack — Personal Finance Dashboard

A clean, interactive, and fully responsive **Personal Finance Dashboard** built with **React**, **Redux Toolkit**, and **Recharts**. Designed to help users track income, expenses, and spending patterns through an intuitive and modern UI.

> Built as a project — focuses on component architecture, state management, role-based UI, and data visualization.

---

## 🖥️ Live Preview

https://fintrack-yashika-dashboard.netlify.app/


---

## ✨ Features

### 📊 Dashboard Overview
- **Summary Cards** — Total Balance, Total Income, Total Expenses calculated live from transaction data
- **Balance Trend Chart** — Area chart showing balance growth over the last 6 months
- **Spending Breakdown** — Donut/Pie chart showing expense distribution by category

### 💳 Transactions
- Full transaction table with **date, description, category, type, and amount**
- **Search** transactions by name or category
- **Filter** by category (Housing, Food, Groceries, etc.) and by type (Income / Expense)
- **Sort** by date, amount, or category (ascending / descending) by clicking column headers
- Shows total count of filtered results

### 🔐 Role-Based UI
- Switch between **Viewer** and **Admin** roles using the dropdown in the header
- **Viewer** — read-only access, can browse all data
- **Admin** — can **add new transactions** via a modal form and **delete** existing ones
- No backend needed — roles are simulated entirely on the frontend

### 💡 Insights
- **Top Spending Category** with a visual progress bar
- **Savings Rate** with a dynamic bar and personalized advice
- **Monthly Comparison** — grouped bar chart comparing Feb vs Mar income and expenses
- **Quick Observations** — auto-generated tips based on real transaction data
- **Category Breakdown Table** — all expense categories ranked by amount with percentages

### 📱 Responsive Design
- Works on **desktop, tablet, and mobile**
- Sidebar collapses on smaller screens
- Charts and grids reflow gracefully

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 18](https://react.dev/) | UI library |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Redux Toolkit](https://redux-toolkit.js.org/) | State management |
| [React Redux](https://react-redux.js.org/) | React bindings for Redux |
| [Recharts](https://recharts.org/) | Charts & data visualization |
| Plain CSS | Styling (no UI library used) |

---

## 📁 Project Structure

```
finance-dashboard/
├── index.html                        # App entry HTML (Vite)
├── src/
│   ├── main.jsx                      # React root — wraps app with Redux Provider
│   ├── App.jsx                       # Main layout — sidebar, header, page routing
│   ├── App.css                       # Global styles & CSS variables
│   │
│   ├── data/
│   │   └── mockData.js               # All mock transactions, chart data, categories
│   │
│   ├── store/
│   │   ├── index.js                  # Redux store configuration
│   │   ├── transactionsSlice.js      # Transactions list, filters, sort state
│   │   └── roleSlice.js              # Current role state (viewer / admin)
│   │
│   └── components/
│       ├── Layout/
│       │   ├── Sidebar.jsx           # Navigation sidebar
│       │   └── Sidebar.css
│       ├── Dashboard/
│       │   ├── SummaryCards.jsx      # Balance, Income, Expense cards
│       │   ├── SummaryCards.css
│       │   ├── BalanceTrend.jsx      # Area chart — 6-month balance trend
│       │   ├── SpendingBreakdown.jsx # Pie chart — expenses by category
│       │   └── Chart.css             # Shared chart card styles
│       ├── Transactions/
│       │   ├── TransactionList.jsx   # Table with filter, search, sort, add, delete
│       │   └── TransactionList.css
│       └── Insights/
│           ├── InsightsPanel.jsx     # Top category, savings rate, comparison, tips
│           └── InsightsPanel.css
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have **Node.js** installed (v16 or higher recommended).
Download from: https://nodejs.org

### Installation

**1. Clone the repository**
```bash
git clone https://github.com/Chahal-Yashika/FinTrack_Dashboard
cd finance-dashboard
```

**2. Install dependencies**
```bash
npm install
```

**3. Install additional packages** (if not already in node_modules)
```bash
npm install @reduxjs/toolkit react-redux recharts
```

**4. Start the development server**
```bash
npm run dev
```

**5. Open in browser**
```
http://localhost:5173
```

---

## 🔐 Role Switching

Use the dropdown in the **top-right header** to switch roles:

| Role | Permissions |
|---|---|
| 👁 **Viewer** | Can view dashboard, transactions, and insights |
| 🛠 **Admin** | Can view everything + **add** and **delete** transactions |

No login required — this is a frontend simulation for demonstration purposes.

---

## 📊 State Management

The app uses **Redux Toolkit** with two slices:

- **`transactionsSlice`** — manages the list of transactions, active filters (category, type, search query), and sort preferences (column + direction)
- **`roleSlice`** — manages the currently selected role (viewer or admin)

All UI components read from and dispatch to the Redux store, making the state predictable and easy to trace.

---

## 🎨 Design Decisions

- **No UI framework** — all styles are written in plain CSS using custom properties (variables) for a consistent design system
- **Component-per-feature** structure keeps each feature self-contained and easy to maintain
- **Mock data** is centralized in one file (`mockData.js`) so it's easy to swap out for a real API later
- **Recharts** was chosen for its simple declarative API and good React integration

---

## 📌 Future Improvements

- [ ] Dark mode toggle
- [ ] Local storage persistence (so data survives page refresh)
- [ ] Export transactions as CSV
- [ ] Edit existing transactions (Admin role)
- [ ] Date range filter
- [ ] Real API / backend integration

---

## 👤 Author

**Mansi**
- GitHub:https://github.com/Mansi07-ux 
- LinkedIn: https://www.linkedin.com/in/mansi-chahal-3878bb278?utm_source=share_via&utm_content=profile&utm_medium=member_ios

---

## 📄 License

This project was built for educational and evaluation purposes.

---

> ⭐ If you found this project helpful, feel free to star the repository!
