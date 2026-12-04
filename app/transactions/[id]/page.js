"use client";

import Link from "next/link";
import NotFound from "@/app/not-found";
/* 
   - Use the useParams hook to get the transaction ID from the URL
   - Use the useRouter hook to navigate to another page programmatically
   - Use the useState and useEffect hooks to manage state and side effects
  */
import { useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import { transactionsData, categoriesData } from "@/app/data/transactionData";

export default function EditTransactionPage() {
  // Get the transaction ID from the URL parameters using useParams
  const params = useParams();

  // Destructure the id from params
  const { id } = params;

  // Convert the id from string to number (Base 10 - Normal Decimal Numbers) to match the transaction IDs in the data
  const transactionId = parseInt(id, 10);

  // Get the router object to let us navigate to another page after editing/saving the transaction
  const router = useRouter();

  // Form Inputs Data
  const formInputData = {
    description: "",
    amount: "",
    type: "",
    category: "",
    date: "",
  };

  // Use useState to manage the form data state
  const [formData, setFormData] = useState(formInputData);

  // const [transactionFound, setTransactionFound] = useState(true);
  useEffect(() => {
    // Find the transaction with the matching ID from the transactionsData array
    const transaction = transactionsData.find((t) => t.id === transactionId);

    // If a transaction is found, set the form data to the transaction's data
    if (transaction) {
      setFormData({
        description: transaction.description,
        amount: transaction.amount,
        type: transaction.type,
        category: transaction.category,
        date: transaction.date,
      });
      // setTransactionFound(true);
    }
  }, [transactionId]); // Run this effect whenever the transactionId changes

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
    // Log the updated transaction data to the console for debugging purposes
    console.log("Updated Transaction:", formData);
    // display a message to the user that the transaction has been updated successfully
    alert("✅ Transaction updated successfully!");
    // Navigate back to the transactions page after saving the changes
    router.push("/transactions");
  };

  return (
    <section>
      <div className="edit-transaction-container">
        {/* Back Link */}
        <Link href="/transactions" className="back-link">
          <i className="fa-solid fa-arrow-left"></i> Back to Transactions
        </Link>
        <h1 className="edit-transaction-heading">
          <i className="fa-solid fa-circle-info"></i>
          Transaction Details
        </h1>
        <h2 className="edit-transaction-sub-heading">
          <i className="fa-solid fa-pen-to-square"></i>
          Edit Transaction
        </h2>

        <form onSubmit={handleSubmit} className="edit-transaction-form">
          <div className="edit-transaction-form-container">
            <label className="lbl-description" htmlFor="description">
              Description
            </label>
            <input
              className="input-description"
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Amount Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-amount" htmlFor="amount">
              Amount
            </label>
            <input
              className="amount-input"
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          {/* Type Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-type" htmlFor="type">
              Type
            </label>
            <select
              className="type-input"
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">–– Select Type ––</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
          </div>

          {/* Category Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-category" htmlFor="category">
              Category
            </label>
            <select
              className="category-input"
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">–– Select Category ––</option>
              {categoriesData.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* Date Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-date" htmlFor="date">
              Date
            </label>
            <input
              className="date-input"
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="button-container">
            <button type="submit" className="edit-form-btn">
              <i className="fa-solid fa-save"></i>
              Save Changes
            </button>
            <Link href="/transactions" className="form-cancel-btn">
              <i className="fa-solid fa-ban"></i>
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
}
