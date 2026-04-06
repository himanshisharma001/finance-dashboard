import { useState, useEffect } from "react";
import { useFinance } from "../context/FinanceContext";
import { CATEGORIES } from "../data/transactions";
import "../styles/modal.css";

const emptyForm = {
  description: "",
  amount: "",
  type: "expense",
  category: "Food & Dining",
  date: new Date().toISOString().slice(0, 10),
};

export default function TransactionModal({ onClose, editData }) {
  const { dispatch } = useFinance();
  const [form, setForm] = useState(editData || emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editData) setForm(editData);
  }, [editData]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    if (error) setError("");
  }

  function handleSubmit() {
    const description = form.description.trim();
    if (!description) {
      setError("Description is required");
      return;
    }

    const amount = Number(form.amount);
    if (!form.amount || isNaN(amount) || amount <= 0) {
      setError("Please enter a valid amount greater than 0");
      return;
    }

    if (!form.date) {
      setError("Date is required");
      return;
    }

    const payload = { ...form, amount };

    if (editData) {
      dispatch({ type: "EDIT_TRANSACTION", payload });
    } else {
      dispatch({ type: "ADD_TRANSACTION", payload });
    }

    onClose();
  }

  return (
    <div
      className="modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal">
        <div className="modal-header">
          <h2>{editData ? "Edit Transaction" : "Add New Transaction"}</h2>
          <button className="modal-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <input
              id="description"
              className="form-input"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="e.g., Grocery shopping"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="amount">Amount</label>
              <input
                id="amount"
                className="form-input"
                name="amount"
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={handleChange}
                placeholder="0.00"
              />
            </div>

            <div className="form-group">
              <label htmlFor="type">Type</label>
              <select
                id="type"
                className="form-select"
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                className="form-select"
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                className="form-input"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
              />
            </div>
          </div>

          {error && (
            <div className="form-error">
              <i className="fas fa-exclamation-circle"></i> {error}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            {editData ? "Update" : "Add"} Transaction
          </button>
        </div>
      </div>
    </div>
  );
}
