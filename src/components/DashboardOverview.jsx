import { applyFilters } from "../utils/helpers";
import { useFinance } from "../context/FinanceContext";
import SummaryCards from "./SummaryCards";
import BalanceTrendChart from "./BalanceTrendChart";
import SpendingChart from "./SpendingChart";
import "../styles/dashboard.css";

export default function DashboardOverview() {
  const { state } = useFinance();
  const { transactions } = state;

  const recentTransactions = applyFilters(transactions, {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date",
    sortOrder: "desc",
  }).slice(0, 5);

  return (
    <div className="section dashboard-section">
      {/* Page Header */}
      <div className="page-header">
        <h2>Dashboard Overview</h2>
        <p className="page-subtitle">Your financial summary at a glance</p>
      </div>

      {/* Summary Cards */}
      <SummaryCards />

      {/* Charts Section */}
      <div className="charts-grid">
        <BalanceTrendChart />
        <SpendingChart />
      </div>

      {/* Recent Transactions */}
      <div className="recent-transactions-container">
        <h3 className="section-subtitle">
          <i className="fas fa-history"></i> Recent Transactions
        </h3>

        {recentTransactions.length === 0 ? (
          <div className="empty-state">
            <p>No recent transactions</p>
          </div>
        ) : (
          <div className="transactions-list">
            {recentTransactions.map((t) => (
              <div key={t.id} className="transaction-item">
                <div className="transaction-info">
                  <p className="transaction-description">{t.description}</p>
                  <p className="transaction-meta">
                    <span className="category">{t.category}</span>
                    <span className="date">
                      {new Date(t.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </p>
                </div>
                <p
                  className={`transaction-amount ${t.type}`}
                >
                  {t.type === "income" ? "+" : "-"}
                  ${t.amount.toFixed(2)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
