import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setRole } from "./store/roleSlice";
import Sidebar from "./components/Layout/Sidebar";
import SummaryCards from "./components/Dashboard/SummaryCards";
import BalanceTrend from "./components/Dashboard/BalanceTrend";
import SpendingBreakdown from "./components/Dashboard/SpendingBreakdown";
import TransactionList from "./components/Transactions/TransactionList";
import InsightsPanel from "./components/Insights/InsightsPanel";

const PAGE_TITLES = {
  dashboard: "Dashboard Overview",
  transactions: "Transactions",
  insights: "Insights",
};

export default function App() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.role.current);
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="main-content">
        {/* Top Header */}
        <header className="top-header">
          <h2>{PAGE_TITLES[activePage]}</h2>
          <div className="header-right">
            <span className="role-badge">Role:</span>
            <select
              className="role-select"
              value={role}
              onChange={(e) => dispatch(setRole(e.target.value))}
            >
              <option value="viewer">👁 Viewer</option>
              <option value="admin">🛠 Admin</option>
            </select>
          </div>
        </header>

        {/* Page Content */}
        <div className="page-body">
          {activePage === "dashboard" && <DashboardPage />}
          {activePage === "transactions" && <TransactionList />}
          {activePage === "insights" && <InsightsPanel />}
        </div>
      </div>
    </div>
  );
}

function DashboardPage() {
  return (
    <>
      <SummaryCards />
      <div className="charts-grid">
        <BalanceTrend />
        <SpendingBreakdown />
      </div>
    </>
  );
}