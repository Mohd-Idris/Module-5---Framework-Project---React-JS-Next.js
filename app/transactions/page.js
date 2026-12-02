"use client";

import Link from "next/link";
import { useState } from "react";

// Transactions Data
const transactionsData = [
  {
    id: 1,
    description: "Salary",
    amount: 3000,
    type: "Income",
    category: "Salary",
    date: "2026-11-25",
  },
  {
    id: 2,
    description: "Groceries",
    amount: 85.5,
    type: "Expense",
    category: "Food & Groceries",
    date: "2026-11-24",
  },
  {
    id: 3,
    description: "Electricity Bill",
    amount: 120,
    type: "Expense",
    category: "Utilities",
    date: "2026-11-23",
  },
  {
    id: 4,
    description: "Freelance Work",
    amount: 400,
    type: "Income",
    category: "Others",
    date: "2026-11-22",
  },
  {
    id: 5,
    description: "Bus Ticket",
    amount: 35,
    type: "Expense",
    category: "Transport",
    date: "2026-11-21",
  },
];

// Categories Data
const categoriesData = [
  {
    id: 1,
    name: "Food & Groceries",
  },
  {
    id: 2,
    name: "Transport",
  },
  {
    id: 3,
    name: "Entertainment",
  },
  {
    id: 4,
    name: "Utilities",
  },
  {
    id: 5,
    name: "Salary",
  },
  {
    id: 6,
    name: "Others",
  },
];

// Form Inputs Data
const formInputData = {
  description: "",
  amount: "",
  type: "",
  category: "",
  date: new Date().toISOString().split("T")[0],
};

export default function TransactionPage() {
  const [transactions, setTransactions] = useState(transactionsData);
  const [formData, setFormData] = useState(formInputData);

  // Handle Change Function
  const handleChange = (e) => {
    // Get the field and the value
    const { name, value } = e.target;
    // Keep all extisting data, and Change only the field you are on.
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle Submit Function
  const handleSubmit = (e) => {
    e.preventDefault();

    const newTransaction = {
      id: Date.now(), // Generate a unique ID based on the current timestamp
      description: formData.description,
      amount: parseFloat(formData.amount),
      type: formData.type,
      category: formData.category,
      date: formData.date,
    };
    setTransactions([newTransaction, ...transactions]);
    // Reset Form
    setFormData(formInputData);
  };

  // Handle Delete Functionlity
  const handleDelete = (id) => {
    setTransactions(
      transactions.filter((transaction) => transaction.id !== id),
    );
  };

  return (
    <section>
      <div className="transaction-container">
        <h1 className="transaction-heading">
          <i className="fa-solid fa-file-invoice-dollar"></i>Transactions
        </h1>

        {/* Add Transaction Form - Create */}
        <div className="transaction-content-container">
          <h2 className="transaction-sub-heading">
            <i className="fa-solid fa-plus"></i> Add New Transaction
          </h2>
          <form onSubmit={handleSubmit} className="transaction-form">
            {/* Description Input */}
            <div className="transaction-form-container">
              <div className="transaction-form-container">
                <label className="lbl-description">Description</label>
                <input
                  className="input-description"
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="e.g. Groceries"
                  required
                />
              </div>

              {/* Amount Input */}
              <div className="transaction-form-container">
                <label className="lbl-amount">Amount</label>
                <input
                  className="input-amount"
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="e.g. 0.00"
                  required
                />
              </div>

              {/* Type Input */}
              <div className="transaction-form-container">
                <label className="lbl-type">Type</label>
                <select
                  className="input-type"
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  required
                >
                  <option className="input-category-option" value="">
                    -- Select a type --
                  </option>
                  <option className="input-type-option" value="Income">
                    Income
                  </option>
                  <option className="input-type-option" value="Expense">
                    Expense
                  </option>
                </select>
              </div>

              {/* Category Input */}
              <div className="transaction-form-container">
                <label className="lbl-category">Category</label>
                <select
                  className="input-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option className="input-category-option" value="">
                    -- Select a category --
                  </option>
                  {categoriesData.map((category) => (
                    <option
                      className="input-category-option"
                      key={category.id}
                      value={category.name}
                    >
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Input */}
              <div className="transaction-form-container">
                <label className="lbl-date">Date</label>
                <input
                  className="input-date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <button className="form-btn" type="submit">
              <i className="fa-solid fa-plus"></i> Add Transaction
            </button>
          </form>
        </div>
        {/* Transactions List - READ */}
        <div className="transaction-list-container">
          <h2 className="transaction-list-heading">
            <i className="fa-solid fa-list"></i> All Transactions
          </h2>
          {transactions.length === 0 ? (
            <p className="transaction-list-text">
              No transactions yet. Add some!
            </p>
          ) : (
            <div className="transaction-list-table-container">
              <table>
                <thead>
                  <tr>
                    <th>Description</th>
                    <th>Amount</th>
                    <th>Category</th>
                    <th>Date</th>
                    <th className="action-buttons">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td>{transaction.description}</td>
                      <td className="transaction-type">
                        <span
                          className={
                            transaction.type === "Income"
                              ? "income-table"
                              : "expense-table"
                          }
                        >
                          {transaction.type === "Income" ? "+" : "-"}€
                          {Math.abs(transaction.amount).toFixed(2)}
                        </span>
                      </td>
                      <td>{transaction.category}</td>
                      <td>{transaction.date}</td>
                      <td>
                        {/* Update/Edit Button */}
                        <Link
                          className="transaction-list-edit-btn"
                          href={`/transactions/${transaction.id}`}
                        >
                          <i className="fa-solid fa-pen-to-square"></i> Edit
                        </Link>
                        {/* Delete Button */}
                        <button
                          className="transaction-list-delete-btn"
                          onClick={() => handleDelete(transaction.id)}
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
    </section>
  );
}
