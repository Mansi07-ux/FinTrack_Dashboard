import React from "react";
import { useSelector } from "react-redux";
import {
  BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { monthlyComparison } from "../../data/mockData";
import "./InsightsPanel.css";

const CAT_COLORS = [
  "#6366f1", "#ef4444", "#f59e0b", "#22c55e",
  "#06b6d4", "#ec4899", "#8b5cf6", "#14b8a6",
];

function formatINR(n) {
  return "₹" + n.toLocaleString("en-IN");
}

export default function InsightsPanel() {
  const transactions = useSelector((state) => state.transactions.list);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  const savingsRate =
    totalIncome > 0
      ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100)
      : 0;

  // Group & sort expenses by category
  const expenseByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const sortedCategories = Object.entries(expenseByCategory).sort(
    (a, b) => b[1] - a[1]
  );

  const topCategory = sortedCategories[0];
  const topCategoryPercent = topCategory
    ? Math.round((topCategory[1] / totalExpense) * 100)
    : 0;

  return (
    <div className="insights-grid">

      {/* Card 1 — Top Spending Category */}
      <div className="insight-card">
        <div className="insight-card-header">
          <div className="insight-icon red">🔥</div>
          <div>
            <h3>Top Spending Category</h3>
            <p>Where most money went</p>
          </div>
        </div>
        {topCategory ? (
          <>
            <div className="top-category-name">{topCategory[0]}</div>
            <div className="top-category-amount">{formatINR(topCategory[1])} spent</div>
            <div className="category-bar-bg">
              <div className="category-bar-fill" style={{ width: `${topCategoryPercent}%` }} />
            </div>
            <div className="category-bar-label">
              <span>0%</span>
              <span>{topCategoryPercent}% of total</span>
              <span>100%</span>
            </div>
          </>
        ) : (
          <p style={{ color: "var(--text-muted)" }}>No data</p>
        )}
      </div>

      {/* Card 2 — Savings Rate */}
      <div className="insight-card">
        <div className="insight-card-header">
          <div className="insight-icon green">💚</div>
          <div>
            <h3>Savings Rate</h3>
            <p>% of income saved</p>
          </div>
        </div>
        <div className="savings-rate-value">{savingsRate}%</div>
        <div className="savings-rate-sub">
          {savingsRate >= 20
            ? "Great job! You're saving well."
            : savingsRate >= 10
            ? "Decent. Try to aim for 20%."
            : "Consider reducing expenses."}
        </div>
        <div className="savings-bar-bg">
          <div className="savings-bar-fill" style={{ width: `${Math.min(savingsRate, 100)}%` }} />
        </div>
      </div>

      {/* Card 3 — Monthly Comparison Bar Chart */}
      <div className="insight-card">
        <div className="insight-card-header">
          <div className="insight-icon purple">📅</div>
          <div>
            <h3>Monthly Comparison</h3>
            <p>Feb vs Mar — Income &amp; Expenses</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={monthlyComparison} barGap={6} barSize={28}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={(v, name) => [formatINR(v), name === "income" ? "Income" : "Expenses"]} />
            <Legend wrapperStyle={{ fontSize: 12 }}
              formatter={(v) => (v === "income" ? "Income" : "Expenses")} />
            <Bar dataKey="income"   fill="#22c55e" radius={[4, 4, 0, 0]} />
            <Bar dataKey="expenses" fill="#ef4444" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Card 4 — Quick Observations */}
      <div className="insight-card">
        <div className="insight-card-header">
          <div className="insight-icon amber">💡</div>
          <div>
            <h3>Quick Observations</h3>
            <p>Auto-generated tips</p>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {topCategory && (
            <Observation
              emoji="📌"
              text={`"${topCategory[0]}" is your highest expense at ${formatINR(topCategory[1])} — ${topCategoryPercent}% of total spending.`}
            />
          )}
          <Observation
            emoji="📊"
            text={`You saved ${savingsRate}% of income this month. ${
              savingsRate >= 20 ? "Excellent!" : "Aim for at least 20%."
            }`}
          />
          <Observation
            emoji="🧾"
            text={`${transactions.filter((t) => t.type === "expense").length} expenses and ${
              transactions.filter((t) => t.type === "income").length
            } income entries recorded.`}
          />
        </div>
      </div>

      {/* Card 5 — Full-width Category Table */}
      <div className="insight-card full-width">
        <div className="insight-card-header">
          <div className="insight-icon purple">📋</div>
          <div>
            <h3>Spending by Category</h3>
            <p>All categories ranked by amount</p>
          </div>
        </div>
        {sortedCategories.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>No expenses recorded.</p>
        ) : (
          <table className="category-table">
            <thead>
              <tr>
                <th>Category</th>
                <th style={{ textAlign: "right" }}>Amount</th>
                <th style={{ textAlign: "right" }}>% of Expenses</th>
              </tr>
            </thead>
            <tbody>
              {sortedCategories.map(([cat, amount], idx) => (
                <tr key={cat}>
                  <td>
                    <span className="cat-dot"
                      style={{ background: CAT_COLORS[idx % CAT_COLORS.length] }} />
                    {cat}
                  </td>
                  <td className="cat-amount">{formatINR(amount)}</td>
                  <td className="cat-percent">
                    {Math.round((amount / totalExpense) * 100)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}

function Observation({ emoji, text }) {
  return (
    <div style={{
      display: "flex", gap: 10, alignItems: "flex-start",
      padding: "10px 12px", background: "#f8fafc",
      borderRadius: 8, fontSize: 13, lineHeight: 1.5,
    }}>
      <span style={{ fontSize: 16, flexShrink: 0 }}>{emoji}</span>
      <span>{text}</span>
    </div>
  );
}