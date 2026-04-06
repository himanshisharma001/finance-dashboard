import { groupByCategory, CATEGORY_COLORS } from "../utils/helpers";
import { useFinance } from "../context/FinanceContext";
import "../styles/charts.css";

export default function SpendingChart() {
  const { state } = useFinance();
  const { transactions } = state;

  const categoryData = groupByCategory(transactions);
  const categories = Object.entries(categoryData).sort((a, b) => b[1] - a[1]);

  if (categories.length === 0) {
    return (
      <div className="chart-container empty-state">
        <p>No expense data available</p>
      </div>
    );
  }

  const total = categories.reduce((sum, [, amount]) => sum + amount, 0);
  const radius = 80;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;

  const getPieSegment = (index, percent) => {
    const startAngle = (cumulativePercent / 100) * 360;
    const endAngle = ((cumulativePercent + percent) / 100) * 360;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = 100 + radius * Math.cos(startRad);
    const y1 = 100 + radius * Math.sin(startRad);
    const x2 = 100 + radius * Math.cos(endRad);
    const y2 = 100 + radius * Math.sin(endRad);

    const largeArc = percent > 50 ? 1 : 0;

    cumulativePercent += percent;

    return (
      <path
        key={index}
        d={`M 100 100 L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`}
        fill={CATEGORY_COLORS[categories[index][0]] || "#6b7280"}
        opacity="0.85"
      />
    );
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">
        <i className="fas fa-chart-pie"></i> Spending by Category
      </h3>

      <div className="pie-chart-wrapper">
        <svg width="200" height="200" viewBox="0 0 200 200" className="pie-chart">
          {categories.map(([category, amount], idx) => {
            const percent = (amount / total) * 100;
            return getPieSegment(idx, percent);
          })}
        </svg>

        <div className="pie-legend">
          {categories.slice(0, 5).map(([category, amount]) => (
            <div key={category} className="legend-item">
              <span
                className="legend-color"
                style={{ backgroundColor: CATEGORY_COLORS[category] || "#6b7280" }}
              ></span>
              <span className="legend-label">
                {category}
                <span className="legend-value">
                  ${amount.toFixed(2)}
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="chart-stats">
        <p className="total-spent">
          <strong>Total Spent:</strong> ${total.toFixed(2)}
        </p>
      </div>
    </div>
  );
}
