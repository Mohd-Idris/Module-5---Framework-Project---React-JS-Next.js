"use client";

import Link from "next/link";
import { useState } from "react";
import { categoriesData, transactionsData } from "@/app/data/transactionData";
import { validateTransactionForm } from "@/app/utils/validate";

// Transactions Data
const transactionsList = transactionsData;
// Categories Data
const categoriesList = categoriesData;

// Form Inputs Data
const formInputData = {
  description: "",
  amount: "",
  type: "",
  category: "",
  date: "",
  // new Date().toISOString().split("T")[0], // Set the default date to today's date in DD-MM-YYYY format
};

export default function TransactionPage() {
  const [transactions, setTransactions] = useState(transactionsList);
  // State to store the current values of the form inputs
  const [formData, setFormData] = useState(formInputData);
  // State to store validation error messages
  const [errors, setErrors] = useState({});

  // Handle Change Function
  const handleChange = (e) => {
    // Get the field and the value
    const { name, value } = e.target;
    // Keep all extisting data, and Change only the field you are on.
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: "",
    }));
  };

  // Handle Submit Function
  const handleSubmit = (e) => {
    e.preventDefault();

    const validateValues = validateTransactionForm(formData);
    setErrors(validateValues.errors);
    if (!validateValues.isValid) {
      const errorMessages = Object.values(validateValues.errors).join("\n");
      // Show alert message contains all errors for the user to fix
      // alert(`Please fix the following errors:\n${errorMessages}`);
      return;
    }
    // If the form is valid, create a new transaction object with the formatted description
    const finalFormData = {
      ...formData,
      description: validateValues.formattedDescription,
    };

    const newTransaction = {
      id: Date.now(), // Generate a unique ID based on the current timestamp
      description: finalFormData.description,
      amount: parseFloat(finalFormData.amount),
      type: finalFormData.type,
      category: finalFormData.category,
      date: finalFormData.date,
    };
    // Add the new transaction to the transactions array
    setTransactions([newTransaction, ...transactions]);
    // Add a success message to the user
    alert(`Transaction "${newTransaction.description}" added successfully!`);
    // Reset Form
    setFormData(formInputData);
  };

  // Handle Delete Functionlity
  const handleDelete = (id) => {
    // show a confirmation dialog before deleting the transaction
    if (
      // Check if the user confirms the deletion
      !confirm(
        `Are you sure you want to delete ${transactions.find((t) => t.id === id)?.description} transaction?`,
      )
    ) {
      return;
    }
    // Filter out the transaction with the matching ID from the transactions array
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
              <div>
                <label htmlFor="description" className="lbl-description">
                  Description
                </label>
                <input
                  // className="input-description"
                  className={`input-description ${errors.description ? "input-error" : ""}`}
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="e.g. Groceries"
                  // required
                />
                {errors.description && (
                  <p className="error-message">{errors.description}</p>
                )}
              </div>

              {/* Amount Input */}
              <div>
                <label htmlFor="amount" className="lbl-amount">
                  Amount
                </label>
                <input
                  // className="input-amount"
                  className={`amount-input ${errors.amount ? "input-error" : ""}`}
                  type="number"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                  placeholder="e.g. 0.00"
                  // required
                />
                {errors.amount && (
                  <p className="error-message">{errors.amount}</p>
                )}
              </div>

              {/* Type Input */}
              <div>
                <label htmlFor="type" className="lbl-type">
                  Type
                </label>
                <select
                  // className="input-type"
                  className={`type-input ${errors.type ? "input-error" : ""}`}
                  name="type"
                  value={formData.type}
                  onChange={handleChange}
                  // required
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
                {errors.type && <p className="error-message">{errors.type}</p>}
              </div>

              {/* Category Input */}
              <div>
                <label htmlFor="category" className="lbl-category">
                  Category
                </label>
                <select
                  // className="input-category"
                  className={`category-input ${errors.category ? "input-error" : ""}`}
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  // required
                >
                  <option className="input-category-option" value="">
                    -- Select a category --
                  </option>
                  {categoriesList.map((category) => (
                    <option
                      className="input-category-option"
                      key={category.id}
                      value={category.name}
                    >
                      {category.name}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="error-message">{errors.category}</p>
                )}
              </div>

              {/* Date Input */}
              <div>
                <label htmlFor="date" className="lbl-date">
                  Date
                </label>
                <input
                  // className="input-date"
                  className={`date-input ${errors.date ? "input-error" : ""}`}
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  // required
                />
                {errors.date && <p className="error-message">{errors.date}</p>}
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
