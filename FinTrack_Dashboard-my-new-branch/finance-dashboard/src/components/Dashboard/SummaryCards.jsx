import React from "react";
import { useSelector } from "react-redux";
import "./SummaryCards.css";

function formatINR(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

export default function SummaryCards() {
  const transactions = useSelector((state) => state.transactions.list);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalBalance = totalIncome - totalExpense;

  const cards = [
    {
      label:       "Total Balance",
      amount:      totalBalance,
      icon:        "💰",
      iconClass:   "balance",
      amountClass: "",
      footer:      "Net savings this month",
    },
    {
      label:       "Total Income",
      amount:      totalIncome,
      icon:        "📈",
      iconClass:   "income",
      amountClass: "income-color",
      footer:      `${transactions.filter((t) => t.type === "income").length} income entries`,
    },
    {
      label:       "Total Expenses",
      amount:      totalExpense,
      icon:        "📉",
      iconClass:   "expense",
      amountClass: "expense-color",
      footer:      `${transactions.filter((t) => t.type === "expense").length} expense entries`,
    },
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <div className="summary-card" key={card.label}>
          <div className="card-top">
            <span className="card-label">{card.label}</span>
            <div className={`card-icon ${card.iconClass}`}>{card.icon}</div>
          </div>
          <div className={`card-amount ${card.amountClass}`}>
            {formatINR(card.amount)}
          </div>
          <div className="card-footer">{card.footer}</div>
        </div>
      ))}
    </div>
  );
}