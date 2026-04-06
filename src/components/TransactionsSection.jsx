import { useState } from "react";
import { useFinance } from "../context/FinanceContext";
import { formatCurrency, formatDate, applyFilters } from "../utils/helpers";
import { CATEGORIES } from "../data/transactions";
import TransactionModal from "./TransactionModal";
import "../styles/transactions.css";

export default function TransactionsSection() {
  const { state, dispatch } = useFinance();
  const { transactions, filters, role } = state;
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const filtered = applyFilters(transactions, filters);

  function setFilter(key, value) {
    dispatch({ type: "SET_FILTER", key, value });
  }

  function handleEdit(t) {
    setEditData(t);
    setShowModal(true);
  }

  function handleDelete(id) {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
    setConfirmDelete(null);
  }

  function handleCloseModal() {
    setShowModal(false);
    setEditData(null);
  }

  function handleSort(col) {
    if (filters.sortBy === col) {
      setFilter("sortOrder", filters.sortOrder === "asc" ? "desc" : "asc");
    } else {
      setFilter("sortBy", col);
      setFilter("sortOrder", "desc");
    }
  }

  function exportCSV() {
    const header = "Date,Description,Category,Type,Amount\n";
    const rows = filtered
      .map(
        (t) =>
          `${t.date},"${t.description}",${t.category},${t.type},${t.amount}`
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="section transactions-section">
      {/* Section Header */}
      <div className="section-header">
        <div>
          <h2 className="section-title">
            <i className="fas fa-wallet"></i> Transactions
          </h2>
          <p className="section-subtitle">
            {filtered.length} of {transactions.length} transactions
          </p>
        </div>
        <div className="section-actions">
          <button className="btn btn-outline" onClick={exportCSV}>
            <i className="fas fa-download"></i> Export CSV
          </button>
          {role === "admin" && (
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              <i className="fas fa-plus"></i> Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <div className="filter-search">
          <i className="fas fa-search"></i>
          <input
            className="filter-input"
            placeholder="Search transactions..."
            value={filters.search}
            onChange={(e) => setFilter("search", e.target.value)}
          />
          {filters.search && (
            <button
              className="filter-clear"
              onClick={() => setFilter("search", "")}
            >
              <i className="fas fa-times"></i>
            </button>
          )}
        </div>

        <select
          className="filter-select"
          value={filters.type}
          onChange={(e) => setFilter("type", e.target.value)}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          className="filter-select"
          value={filters.category}
          onChange={(e) => setFilter("category", e.target.value)}
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <button
          className="btn btn-outline btn-sm"
          onClick={() => {
            setFilter("search", "");
            setFilter("type", "all");
            setFilter("category", "all");
          }}
        >
          <i className="fas fa-redo"></i> Reset
        </button>
      </div>

      {/* Transactions Table */}
      {filtered.length === 0 ? (
        <div className="empty-state">
          <i className="fas fa-inbox"></i>
          <p>No transactions found</p>
          <button
            className="btn btn-outline btn-sm"
            onClick={() => {
              setFilter("search", "");
              setFilter("type", "all");
              setFilter("category", "all");
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th
                  className="sortable"
                  onClick={() => handleSort("date")}
                  title="Click to sort"
                >
                  Date
                  <i
                    className={`fas ${
                      filters.sortBy === "date"
                        ? filters.sortOrder === "asc"
                          ? "fa-arrow-up"
                          : "fa-arrow-down"
                        : "fa-arrows-alt-v"
                    } sort-icon`}
                  ></i>
                </th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th
                  className="sortable text-right"
                  onClick={() => handleSort("amount")}
                  title="Click to sort"
                >
                  Amount
                  <i
                    className={`fas ${
                      filters.sortBy === "amount"
                        ? filters.sortOrder === "asc"
                          ? "fa-arrow-up"
                          : "fa-arrow-down"
                        : "fa-arrows-alt-v"
                    } sort-icon`}
                  ></i>
                </th>
                {role === "admin" && <th className="text-center">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="transaction-row">
                  <td className="date-cell">{formatDate(t.date)}</td>
                  <td className="description-cell">{t.description}</td>
                  <td>
                    <span className="category-badge">{t.category}</span>
                  </td>
                  <td>
                    <span
                      className={`type-badge ${t.type}`}
                    >
                      <i
                        className={`fas ${
                          t.type === "income" ? "fa-arrow-down" : "fa-arrow-up"
                        }`}
                      ></i>
                      {t.type === "income" ? "Income" : "Expense"}
                    </span>
                  </td>
                  <td className={`amount-cell ${t.type}`}>
                    {t.type === "income" ? "+" : "-"}
                    {formatCurrency(t.amount)}
                  </td>
                  {role === "admin" && (
                    <td className="actions-cell">
                      <button
                        className="action-btn edit"
                        onClick={() => handleEdit(t)}
                        title="Edit"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => setConfirmDelete(t.id)}
                        title="Delete"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div
          className="modal-overlay"
          onClick={(e) => e.target === e.currentTarget && setConfirmDelete(null)}
        >
          <div className="modal modal-sm">
            <div className="modal-header">
              <h3>Confirm Delete</h3>
            </div>
            <div className="modal-body">
              <p>Are you sure you want to delete this transaction? This action cannot be undone.</p>
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                onClick={() => setConfirmDelete(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(confirmDelete)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Modal */}
      {showModal && (
        <TransactionModal onClose={handleCloseModal} editData={editData} />
      )}
    </div>
  );
}
