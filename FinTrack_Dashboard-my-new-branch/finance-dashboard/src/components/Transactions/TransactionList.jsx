import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  setFilterCategory,
  setFilterType,
  setSearchQuery,
  setSortBy,
  setSortOrder,
  addTransaction,
  deleteTransaction,
} from "../../store/transactionsSlice";
import { categories } from "../../data/mockData";
import "./TransactionList.css";

const EMPTY_FORM = {
  description: "",
  amount: "",
  category: "Food",
  type: "expense",
  date: new Date().toISOString().split("T")[0],
};

export default function TransactionList() {
  const dispatch = useDispatch();
  const role = useSelector((state) => state.role.current);
  const { list, filterCategory, filterType, searchQuery, sortBy, sortOrder } =
    useSelector((state) => state.transactions);

  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);

  // ── Filter ──
  let filtered = list.filter((t) => {
    const matchCategory = filterCategory === "All" || t.category === filterCategory;
    const matchType     = filterType === "All"     || t.type === filterType;
    const matchSearch   =
      searchQuery === "" ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchType && matchSearch;
  });

  // ── Sort ──
  filtered = [...filtered].sort((a, b) => {
    let aVal = sortBy === "date" ? new Date(a[sortBy]) : a[sortBy];
    let bVal = sortBy === "date" ? new Date(b[sortBy]) : b[sortBy];
    if (sortOrder === "asc") return aVal > bVal ? 1 : -1;
    return aVal < bVal ? 1 : -1;
  });

  // ── Sort column click ──
  function handleSort(col) {
    if (sortBy === col) {
      dispatch(setSortOrder(sortOrder === "asc" ? "desc" : "asc"));
    } else {
      dispatch(setSortBy(col));
      dispatch(setSortOrder("desc"));
    }
  }

  // ── Add Transaction ──
  function handleAdd() {
    if (!form.description.trim() || !form.amount) return;
    dispatch(
      addTransaction({
        id: Date.now(),
        description: form.description,
        amount: parseFloat(form.amount),
        category: form.category,
        type: form.type,
        date: form.date,
      })
    );
    setForm(EMPTY_FORM);
    setShowModal(false);
  }

  function sortIcon(col) {
    if (sortBy !== col) return "";
    return sortOrder === "asc" ? " ↑" : " ↓";
  }

  return (
    <>
      <div className="transactions-wrapper">
        {/* ── Filter Bar ── */}
        <div className="filter-bar">
          <input
            className="search-input"
            placeholder="🔍  Search..."
            value={searchQuery}
            onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          />

          <select
            className="filter-select"
            value={filterCategory}
            onChange={(e) => dispatch(setFilterCategory(e.target.value))}
          >
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <select
            className="filter-select"
            value={filterType}
            onChange={(e) => dispatch(setFilterType(e.target.value))}
          >
            <option value="All">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* Only Admin sees the Add button */}
          {role === "admin" && (
            <button className="add-btn" onClick={() => setShowModal(true)}>
              + Add Transaction
            </button>
          )}
        </div>

        {/* ── Table ── */}
        <div className="table-wrapper">
          <table className="transaction-table">
            <thead>
              <tr>
                <th onClick={() => handleSort("date")}>
                  Date{sortIcon("date")}
                </th>
                <th>Description</th>
                <th onClick={() => handleSort("category")}>
                  Category{sortIcon("category")}
                </th>
                <th>Type</th>
                <th onClick={() => handleSort("amount")}>
                  Amount{sortIcon("amount")}
                </th>
                {role === "admin" && <th>Action</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={role === "admin" ? 6 : 5}>
                    <div className="empty-state">No transactions found 🔎</div>
                  </td>
                </tr>
              ) : (
                filtered.map((t) => (
                  <tr key={t.id}>
                    <td className="t-date">{t.date}</td>
                    <td className="t-desc">{t.description}</td>
                    <td>{t.category}</td>
                    <td>
                      <span className={`badge badge-${t.type}`}>
                        {t.type === "income" ? "Income" : "Expense"}
                      </span>
                    </td>
                    <td className={`t-amount-${t.type}`}>
                      {t.type === "income" ? "+" : "-"}₹
                      {t.amount.toLocaleString("en-IN")}
                    </td>
                    {role === "admin" && (
                      <td>
                        <button
                          className="delete-btn"
                          onClick={() => dispatch(deleteTransaction(t.id))}
                          title="Delete"
                        >
                          🗑
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ── Row Count ── */}
        <div className="table-footer">
          Showing {filtered.length} of {list.length} transactions
        </div>
      </div>

      {/* ── Add Transaction Modal (Admin only) ── */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h3>Add New Transaction</h3>

            <div className="form-row">
              <label>Description</label>
              <input
                className="form-input"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="e.g. Grocery shopping"
              />
            </div>

            <div className="form-row">
              <label>Amount (₹)</label>
              <input
                className="form-input"
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="e.g. 1500"
              />
            </div>

            <div className="form-row">
              <label>Category</label>
              <select
                className="form-input"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {categories.filter((c) => c !== "All").map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label>Type</label>
              <select
                className="form-input"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="form-row">
              <label>Date</label>
              <input
                className="form-input"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
              />
            </div>

            <div className="modal-actions">
              <button className="btn-cancel" onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="btn-save" onClick={handleAdd}>
                Save Transaction
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}