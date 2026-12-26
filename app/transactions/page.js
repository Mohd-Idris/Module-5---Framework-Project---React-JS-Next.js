"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { categoriesData } from "@/app/data/transactionData";
import { titleCase, validateTransactionForm } from "@/app/utils/validate";

// Transactions Data
// const transactionsList = transactionsData;
// Categories Data
// const categoriesList = categoriesData;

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
  // State to store all fetched transactions from the API
  const [transactions, setTransactions] = useState([]);
  // State to store the current values of the form inputs
  const [formData, setFormData] = useState(formInputData);
  // State to store ALL validation error messages
  const [errors, setErrors] = useState({});

  // State to control the category pop-up modal is visible or not
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  // State to store the name of category that the user types inside the pop-up modal
  const [newCategoryName, setNewCategoryName] = useState("");
  // State to hold ALL categories (default ones) plus the custom categories (created by the user)
  const [addCategory, setAddCategory] = useState(categoriesData);

  // Function that runs when the user clicks on "Save Category" inside the pop-up madal
  const handleCreatecategory = () => {
    const categoryNameTrimmed = newCategoryName.trim();
    if (!categoryNameTrimmed) {
      alert("You should add a category name first!");
      return;
    }
    // Make the first letter of each word CAPITALIZED
    const formattedCategoryName = titleCase(categoryNameTrimmed);
    // Testing the saving, but later on will be switched to backend
    console.log("New Category created:", categoryNameTrimmed);
    // Add new custom category into the categories state array
    setAddCategory((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: formattedCategoryName,
        description: "",
      },
    ]);
    alert(
      `You've been added "${formattedCategoryName}" to your Categories field`,
    );
    // Reset the Category Name input
    setNewCategoryName("");
    // Hide/Close the Category pop-up modal
    setShowCategoryModal(false);
  };

  // Fetch all the transactions
  useEffect(() => {
    const fetchTransactions = async () => {
      const res = await fetch("/api/transactions");
      const data = await res.json();
      setTransactions(data);
    };
    fetchTransactions();
  }, []);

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
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { isValid, errors: formErrors } = validateTransactionForm(formData);
    setErrors(formErrors);

    if (!isValid) return;

    // Send POST request to API
    await fetch("/api/transactions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    // Reset the form Inputs
    setFormData(formInputData);

    // Referesh the Transactions list
    const res = await fetch("/api/transactions");
    const newDataList = await res.json();
    setTransactions(newDataList);
  };

  // Handle Delete Functionlity
  const handleDelete = async (id) => {
    const deleteTransacion = transactions.find((t) => t.id === id)?.description;
    // show a confirmation dialog before deleting the transaction
    if (
      // Check if the user confirms the deletion
      !confirm(
        `Are you sure you want to delete "${deleteTransacion}" transaction?`,
      )
    ) {
      return;
    }

    // Call Delete API endpoint
    await fetch(`/api/transactions/${id}`, { method: "DELETE" });

    // Referesh the Transactions list
    const res = await fetch("/api/transactions");
    const newDataList = await res.json();
    setTransactions(newDataList);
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
                  {addCategory.map((category) => (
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
                {/* <button
                  className="add-new-category-btn"
                  type="button"
                  // onClick={() => setShowCategoryModal(true)}
                  onClick={() => {
                    console.log("button clicked");
                    setShowCategoryModal(true);
                  }}
                >
                  <i className="fa-solid fa-plus"></i>Create New Category
                </button> */}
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
            <div className="form-buttons-container">
              <button className="form-btn" type="submit">
                <i className="fa-solid fa-plus"></i> Add Transaction
              </button>
              <button
                className="add-new-category-btn"
                type="button"
                // onClick={() => setShowCategoryModal(true)}
                onClick={() => {
                  console.log("button clicked");
                  setShowCategoryModal(true);
                }}
              >
                <i className="fa-solid fa-puzzle-piece"></i>Create New Category
              </button>
            </div>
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
      {showCategoryModal && (
        <div className="modal-overlay">
          <div className="modal-card">
            <h3 className="sub-sub-heading">Create New Category</h3>
            <input
              className="modal-input"
              type="text"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              placeholder="Enter New Category Name"
            />
            <div className="modal-buttons">
              <button
                className="modal-save-btn"
                type="button"
                onClick={handleCreatecategory}
              >
                Save Category
              </button>
              <button
                className="modal-cancel-btn"
                type="button"
                onClick={() => setShowCategoryModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
