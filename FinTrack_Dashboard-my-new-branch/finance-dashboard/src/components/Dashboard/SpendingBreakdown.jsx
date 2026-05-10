
import React from "react";
import {
  PieChart, Pie, Cell,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { useSelector } from "react-redux";
import "./Chart.css";

const COLORS = [
  "#6366f1", "#22c55e", "#f59e0b", "#ef4444",
  "#06b6d4", "#ec4899", "#8b5cf6", "#14b8a6",
];

export default function SpendingBreakdown() {
  const transactions = useSelector((state) => state.transactions.list);

  // Group expenses by category
  const expensesByCategory = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});

  const data = Object.entries(expensesByCategory).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="chart-card">
      <h3 className="chart-title">Spending Breakdown</h3>
      <p className="chart-sub">By category</p>

      {data.length === 0 ? (
        <p style={{ color: "var(--text-muted)", textAlign: "center", paddingTop: 60 }}>
          No expenses to show
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => `₹${value.toLocaleString("en-IN")}`}
            />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}