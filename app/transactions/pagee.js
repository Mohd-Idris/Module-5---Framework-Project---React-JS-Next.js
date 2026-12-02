"use client";
import { useState } from "react";
import Link from "next/link";

const mockCategories = [
  { id: 1, name: "Food & Groceries" },
  { id: 2, name: "Transport" },
  { id: 3, name: "Entertainment" },
  { id: 4, name: "Utilities" },
  { id: 5, name: "Salary" },
  { id: 6, name: "Other" },
];

const initialTransactions = [
  {
    id: 1,
    description: "Salary",
    amount: 3500,
    type: "income",
    category: "Salary",
    date: "2026-11-25",
  },
  {
    id: 2,
    description: "Weekly Groceries",
    amount: 85.5,
    type: "expense",
    category: "Food & Groceries",
    date: "2026-11-24",
  },
  {
    id: 3,
    description: "Electricity Bill",
    amount: 120,
    type: "expense",
    category: "Utilities",
    date: "2026-11-23",
  },
  {
    id: 4,
    description: "Bus Ticket",
    amount: 3.5,
    type: "expense",
    category: "Transport",
    date: "2026-11-22",
  },
  {
    id: 5,
    description: "Freelance Project",
    amount: 400,
    type: "income",
    category: "Other",
    date: "2026-11-21",
  },
];

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    type: "expense",
    category: "",
    date: new Date().toISOString().split("T")[0],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTransaction = {
      id: Date.now(),
      description: formData.description,
      amount: parseFloat(formData.amount),
      type: formData.type,
      category: formData.category,
      date: formData.date,
    };
    setTransactions([newTransaction, ...transactions]);
    setFormData({
      description: "",
      amount: "",
      type: "expense",
      category: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  const handleDelete = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  return (
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ color: "#0F766E", marginBottom: "2rem" }}>
        <i className="fa-solid fa-file-invoice-dollar"></i> Transactions
      </h1>

      {/* Add Transaction Form — CREATE */}
      <div
        style={{
          backgroundColor: "#F9FAFB",
          padding: "1.5rem",
          borderRadius: "8px",
          marginBottom: "2.5rem",
          border: "1px solid #E5E7EB",
        }}
      >
        <h2
          style={{ fontSize: "1.1rem", color: "#374151", margin: "0 0 1rem 0" }}
        >
          <i className="fa-solid fa-plus" style={{ color: "#0F766E" }}></i> Add
          New Transaction
        </h2>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem",
            }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.25rem",
                  fontWeight: 500,
                  color: "#374151",
                }}
              >
                Description
              </label>
              <input
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "0.625rem",
                  border: "1px solid #D1D5DB",
                  borderRadius: "4px",
                  fontSize: "1rem",
                }}
                placeholder="e.g., Groceries"
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.25rem",
                  fontWeight: 500,
                  color: "#374151",
                }}
              >
                Amount (€)
              </label>
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                required
                min="0.01"
                step="0.01"
                style={{
                  width: "100%",
                  padding: "0.625rem",
                  border: "1px solid #D1D5DB",
                  borderRadius: "4px",
                  fontSize: "1rem",
                }}
                placeholder="0.00"
              />
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.25rem",
                  fontWeight: 500,
                  color: "#374151",
                }}
              >
                Type
              </label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                style={{
                  width: "100%",
                  padding: "0.625rem",
                  border: "1px solid #D1D5DB",
                  borderRadius: "4px",
                  fontSize: "1rem",
                }}
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.25rem",
                  fontWeight: 500,
                  color: "#374151",
                }}
              >
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "0.625rem",
                  border: "1px solid #D1D5DB",
                  borderRadius: "4px",
                  fontSize: "1rem",
                }}
              >
                <option value="">Select a category</option>
                {mockCategories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                style={{
                  display: "block",
                  marginBottom: "0.25rem",
                  fontWeight: 500,
                  color: "#374151",
                }}
              >
                Date
              </label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                style={{
                  width: "100%",
                  padding: "0.625rem",
                  border: "1px solid #D1D5DB",
                  borderRadius: "4px",
                  fontSize: "1rem",
                }}
              />
            </div>
          </div>
          <button
            type="submit"
            style={{
              alignSelf: "flex-start",
              padding: "0.625rem 1.5rem",
              backgroundColor: "#0F766E",
              color: "white",
              border: "none",
              borderRadius: "4px",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            <i className="fa-solid fa-plus"></i> Add Transaction
          </button>
        </form>
      </div>

      {/* Transactions List — READ */}
      <div>
        <h2
          style={{ fontSize: "1.1rem", color: "#374151", margin: "0 0 1rem 0" }}
        >
          <i className="fa-solid fa-list" style={{ color: "#B78900" }}></i> All
          Transactions
        </h2>
        {transactions.length === 0 ? (
          <p style={{ textAlign: "center", color: "#6B7280", padding: "2rem" }}>
            No transactions yet. Add your first one above!
          </p>
        ) : (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #E5E7EB" }}>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "0.75rem 1rem",
                      color: "#6B7280",
                    }}
                  >
                    Description
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "0.75rem 1rem",
                      color: "#6B7280",
                    }}
                  >
                    Amount
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "0.75rem 1rem",
                      color: "#6B7280",
                    }}
                  >
                    Category
                  </th>
                  <th
                    style={{
                      textAlign: "left",
                      padding: "0.75rem 1rem",
                      color: "#6B7280",
                    }}
                  >
                    Date
                  </th>
                  <th
                    style={{
                      textAlign: "center",
                      padding: "0.75rem 1rem",
                      color: "#6B7280",
                    }}
                  >
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx) => (
                  <tr key={tx.id} style={{ borderBottom: "1px solid #F3F4F6" }}>
                    <td style={{ padding: "0.75rem 1rem" }}>
                      {tx.description}
                    </td>
                    <td style={{ padding: "0.75rem 1rem", fontWeight: 600 }}>
                      <span
                        className={tx.type === "income" ? "income" : "expense"}
                      >
                        {tx.type === "income" ? "+" : "-"}€
                        {Math.abs(tx.amount).toFixed(2)}
                      </span>
                    </td>
                    <td style={{ padding: "0.75rem 1rem" }}>{tx.category}</td>
                    <td style={{ padding: "0.75rem 1rem", color: "#6B7280" }}>
                      {tx.date}
                    </td>
                    <td
                      style={{ padding: "0.75rem 1rem", textAlign: "center" }}
                    >
                      {/* UPDATE — Edit Button */}
                      <Link
                        href={`/transactions/${tx.id}`}
                        style={{
                          padding: "0.375rem 0.75rem",
                          backgroundColor: "#E0F2FE",
                          color: "#0369A1",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "0.875rem",
                          textDecoration: "none",
                          marginRight: "0.5rem",
                          display: "inline-block",
                        }}
                      >
                        <i className="fa-solid fa-pen-to-square"></i> Edit
                      </Link>
                      {/* DELETE — Delete Button */}
                      <button
                        onClick={() => handleDelete(tx.id)}
                        style={{
                          padding: "0.375rem 0.75rem",
                          backgroundColor: "#FEE2E2",
                          color: "#DC2626",
                          border: "none",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "0.875rem",
                        }}
                      >
                        <i className="fa-solid fa-trash"></i> Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
