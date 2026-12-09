"use client";

import Link from "next/link";
import NotFound from "@/app/not-found";
import { validateTransactionForm } from "@/app/utils/validate";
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
  // State to store validation error messages
  const [errors, setErrors] = useState({});
  const [transactionExists, setTransactionExists] = useState(true);

  useEffect(() => {
    const fetchTransaction = async () => {
      const res = await fetch(`/api/transactions/${transactionId}`);

      if (!res.ok) {
        setTransactionExists(false);
        return;
      }

      const transaction = await res.json();
      setFormData({
        description: transaction.description,
        amount: transaction.amount,
        type: transaction.type,
        category: transaction.category,
        date: transaction.date,
      });
    };
    fetchTransaction();
  }, [transactionId]); // Run this effect whenever the transactionId changes

  // Handle Change Function
  const handleChange = (e) => {
    // Get the field and the value
    const { name, value } = e.target;
    // Keep all extisting data, and Change only the field you are on.
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Handle Submit Function
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Run Validation function on the current form data
    const validateValues = validateTransactionForm(formData);
    // Save the validation errors
    setErrors(validateValues.errors);

    // Check if the form is invalid
    if (!validateValues.isValid) {
      // Extract all error messages and join them with new lines & then show the error(s) for the user to fix
      const errorMessages = Object.values(validateValues.errors).join("\n");
      // Stop the form submission if there are errors
      return;
    }
    // Create an object including formatted title case
    const finalFormData = {
      ...formData,
      description: validateValues.formattedDescription,
    };

    await fetch(`/api/transactions/${transactionId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(finalFormData),
    });

    // display a message to the user that the transaction has been updated successfully
    alert("✅ Transaction updated successfully!");

    // Navigate back to the transactions page after saving the changes
    router.push("/transactions");
  };

  if (!transactionExists) {
    return <NotFound />;
  }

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
              className={`input-description ${errors.description ? "input-error" : ""}`}
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              // required
            />
            {errors.description && (
              <p className="error-message">{errors.description}</p>
            )}
          </div>

          {/* Amount Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-amount" htmlFor="amount">
              Amount
            </label>
            <input
              className={`amount-input ${errors.amount ? "input-error" : ""}`}
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              // required
            />
            {errors.amount && <p className="error-message">{errors.amount}</p>}
          </div>

          {/* Type Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-type" htmlFor="type">
              Type
            </label>
            <select
              className={`type-input ${errors.type ? "input-error" : ""}`}
              id="type"
              name="type"
              value={formData.type}
              onChange={handleChange}
              // required
            >
              <option value="">–– Select Type ––</option>
              <option value="Income">Income</option>
              <option value="Expense">Expense</option>
            </select>
            {errors.type && <p className="error-message">{errors.type}</p>}
          </div>

          {/* Category Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-category" htmlFor="category">
              Category
            </label>
            <select
              className={`category-input ${errors.category ? "input-error" : ""}`}
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              // required
            >
              <option value="">–– Select Category ––</option>
              {categoriesData.map((category) => (
                <option key={category.id} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
            {errors.category && (
              <p className="error-message">{errors.category}</p>
            )}
          </div>

          {/* Date Field */}
          <div className="edit-transaction-form-container">
            <label className="lbl-date" htmlFor="date">
              Date
            </label>
            <input
              className={`date-input ${errors.date ? "input-error" : ""}`}
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              // required
            />
            {errors.date && <p className="error-message">{errors.date}</p>}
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
