import { getInsights } from "../utils/helpers";
import { useFinance } from "../context/FinanceContext";
import "../styles/summary-cards.css";

export default function SummaryCards() {
  const { state } = useFinance();
  const { transactions } = state;

  const insights = getInsights(transactions);

  const cards = [
    {
      id: "balance",
      title: "Total Balance",
      icon: "fa-wallet",
      value: insights.totalIncome - insights.totalExpense,
      color: "#3b82f6",
      type: "currency",
    },
    {
      id: "income",
      title: "Total Income",
      icon: "fa-arrow-down",
      value: insights.totalIncome,
      color: "#22c55e",
      type: "currency",
    },
    {
      id: "expenses",
      title: "Total Expenses",
      icon: "fa-arrow-up",
      value: insights.totalExpense,
      color: "#ef4444",
      type: "currency",
    },
    {
      id: "savings",
      title: "Savings Rate",
      icon: "fa-piggy-bank",
      value: insights.savingsRate,
      color: "#8b5cf6",
      type: "percent",
    },
  ];

  const formatValue = (value, type) => {
    if (type === "currency") {
      return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(value);
    }
    return value + "%";
  };

  return (
    <div className="summary-cards-container">
      {cards.map((card) => (
        <div key={card.id} className="summary-card" style={{ "--accent-color": card.color }}>
          <div className="card-icon">
            <i className={`fas ${card.icon}`}></i>
          </div>
          <div className="card-content">
            <p className="card-title">{card.title}</p>
            <p className="card-value">{formatValue(card.value, card.type)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
