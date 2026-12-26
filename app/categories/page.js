"use client";

import { categoriesData } from "@/app/data/transactionData";
import Link from "next/link";

export default function CategoriesPage() {
  return (
    <section>
      <div className="categories-container">
        {/* <Link href="/dashboard" className="back-link">
          <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
        </Link> */}
        {/* Admin: Add New Category Button */}
        {/* <div className="add-category-container">
          <Link href="/dashboard" className="back-link">
            <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
          </Link>
          <button className="add-category-btn" disabled>
            <i className="fa-solid fa-plus"></i> Add New Category
          </button>
        </div> */}
        {/* <h1 className="categories-heading">
          <i className="fa-solid fa-tags"></i> Manage Categories
        </h1> */}
        <h1 className="categories-heading">
          <i className="fa-solid fa-tags"></i> My Categories
        </h1>
        {/* <p className="categories-text-admin">
          <i className="fa-solid fa-circle-info"></i> This page is for
          adminstrator(s) only. Users cannot manage categories such as Add,
          Edit, or Delete categories.
        </p> */}
        <p className="categories-text">
          {/* Later: dynamically render all of the user's own categories from the database */}
        </p>

        {/* <div className="categories-content">
          {categoriesData.map((category) => (
            <div key={category.id} className="category-card">
              <h3 className="category-name">{category.name}</h3>
              <p className="category-description">{category.description}</p> */}

        {/* Admin Actions */}
        {/* <div className="category-actions">
                <button className="category-edit-btn">
                  <i className="fa-solid fa-pen-to-square"></i> Edit
                </button>
                <button className="category-delete-btn">
                  <i className="fa-solid fa-trash"></i> Delete
                </button>
              </div>
            </div>
          ))}
        </div> */}

        <Link href="/dashboard" className="back-link">
          <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
        </Link>
      </div>
    </section>
  );
}
