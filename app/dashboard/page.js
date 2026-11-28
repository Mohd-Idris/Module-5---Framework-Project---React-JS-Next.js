"use client";

import Link from "next/link";

const transactionData = [
  {
    id: 1,
    description: "Salary",
    amount: 3000,
    type: "Income",
    date: "2026-11-25",
  },

  {
    id: 2,
    description: "Groceries",
    amount: -85.5,
    type: "Expense",
    date: "2026-11-24",
  },

  {
    id: 3,
    description: "Electricity Bill",
    amount: -120,
    type: "Expense",
    date: "2026-11-23",
  },

  {
    id: 4,
    description: "Freelance Work",
    amount: 400,
    type: "Income",
    date: "2026-11-22",
  },

  {
    id: 5,
    description: "Transport",
    amount: -35,
    type: "Expense",
    date: "2026-11-21",
  },
];

export default function DashboardPage() {
  const totalIncome = transactionData
    .filter((transaction) => transaction.type === "Income")
    .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0);

  const totalExpense = transactionData
    .filter((transaction) => transaction.type === "Expense")
    .reduce((sum, transaction) => sum + Math.abs(transaction.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <section>
      <div className="dashboard-container">
        <h1 className="dash-heading">
          {/* <i className="fa-solid fa-chart-pie"></i>Your Dashboard */}
          <i className="fa-solid fa-chart-line"></i>Your Dashboard
        </h1>

        {/* Summary Cards */}
        <div className="dash-card-container">
          {/* Total Income Card */}
          <div className="dash-card-item dash-card-1">
            <h3 className="dash-card-heading card-heading-1">
              <i className="fa-solid fa-arrow-up"></i>Total Income
            </h3>
            <p className="dash-card-text card-text-1">
              €{totalIncome.toFixed(2)}
            </p>
          </div>
          {/* Total Expense Card */}
          <div className="dash-card-item dash-card-2">
            <h3 className="dash-card-heading card-heading-2">
              <i className="fa-solid fa-arrow-down"></i>Total Expense
            </h3>
            <p className="dash-card-text card-text-2">
              €{totalExpense.toFixed(2)}
            </p>
          </div>
          {/* Balance Card */}
          <div className="dash-card-item dash-card-3">
            <h3 className="dash-card-heading card-heading-3">
              <i className="fa-solid fa-wallet"></i>Current Balance
            </h3>
            <p
              className="dash-card-text card-text"
              style={{
                color: balance >= 0 ? "var(--primary-color)" : "#DC2626",
              }}
            >
              €{balance.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dash-button-container">
          <Link href="/transactions" className="dash-btn new-transaction-btn">
            <i className="fa-solid fa-plus"></i>New Transaction
          </Link>
          <Link href="/categories" className="dash-btn manage-transaction-btn">
            <i className="fa-solid fa-tags"></i>Manage Categories
          </Link>
        </div>

        {/* Recent Transaction */}
        <div className="dash-transaction-deatails-container">
          <h2 className="dash-transaction-heading">
            <i className="fa-solid fa-clock-rotate-left"></i>Recent Transactions
          </h2>
          <div className="dash-transaction-content">
            <table>
              <thead>
                <tr className="dash-transaction-table-row">
                  <th className="dash-transaction-table-cell">Description</th>
                  <th className="dash-transaction-table-cell">Amount</th>
                  <th className="dash-transaction-table-cell">Date</th>
                </tr>
              </thead>
              <tbody>
                {transactionData.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="dash-transaction-table-body-row"
                  >
                    <td className="dash-transaction-table-body-cell">
                      {transaction.description}
                    </td>
                    <td
                      className={
                        transaction.type === "Income"
                          ? "income-table"
                          : "expense-table"
                      }
                    >
                      {transaction.type === "Income" ? "+" : "-"}£
                      {Math.abs(transaction.amount).toFixed(2)}
                    </td>
                    <td className="dash-transaction-table-body-cell">
                      {transaction.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* View All Transaction Link */}
          <div className="dash-transaction-link-container">
            <Link href="/transactions" className="dash-transaction-link">
              View All <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
