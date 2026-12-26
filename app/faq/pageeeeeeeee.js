"use client"; // ✅ Need this because we'll use state!

import { useState } from "react";

export default function FAQPage() {
  // Track which question is open
  const [openIndex, setOpenIndex] = useState(null);

  // Toggle open/close
  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Our FAQ data — clean and organized
  const faqs = [
    {
      question: "How do I add a new transaction?",
      answer:
        "Go to the Transactions page, fill in the description, amount, category, and date. Then click 'Add Transaction'. Your new entry will appear in the list below.",
    },
    {
      question: "What's the difference between Income and Expense?",
      answer:
        "Income is money coming in — like your salary, gifts, or refunds. Expense is money going out — like groceries, bills, or transport costs.",
    },
    {
      question: "Can I edit or delete a transaction?",
      answer:
        "Yes! Each transaction in the list has Edit and Delete buttons. Click Edit to update the details, or Delete to remove it permanently.",
    },
    {
      question: "Where is my data stored?",
      answer:
        "Your data is stored securely in our database. Nothing is shared with third parties — your financial information stays private.",
    },
  ];

  return (
    <div
      style={{ maxWidth: "800px", margin: "0 auto", padding: "0 2rem 4rem" }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#0F766E",
          marginBottom: "2.5rem",
        }}
      >
        <i className="fa-solid fa-circle-question"></i> Frequently Asked
        Questions
      </h1>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {faqs.map((faq, index) => (
          <div
            key={index}
            style={{
              borderRadius: "8px",
              overflow: "hidden",
              borderLeft:
                "4px solid " + (index % 2 === 0 ? "#0F766E" : "#B78900"),
              backgroundColor: index % 2 === 0 ? "#F0FDF9" : "#FFFBEB",
            }}
          >
            {/* Question Button */}
            <button
              onClick={() => toggleQuestion(index)}
              style={{
                width: "100%",
                textAlign: "left",
                border: "none",
                background: "transparent",
                padding: "1.25rem",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontWeight: 600,
                fontSize: "1rem",
                color: index % 2 === 0 ? "#0F766E" : "#856404",
              }}
            >
              {faq.question}
              <i
                className={`fa-solid ${openIndex === index ? "fa-minus" : "fa-plus"}`}
              ></i>
            </button>

            {/* Answer — Only shows when open! */}
            <div
              style={{
                maxHeight: openIndex === index ? "500px" : "0",
                overflow: "hidden",
                transition: "max-height 0.3s ease-out",
                backgroundColor: "rgba(255,255,255,0.6)",
              }}
            >
              <p
                style={{
                  padding: "0 1.25rem 1.25rem",
                  margin: 0,
                  color: "#374151",
                  lineHeight: "1.6",
                }}
              >
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
