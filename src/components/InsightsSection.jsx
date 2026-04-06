import { getInsights, groupByMonth } from "../utils/helpers";
import { useFinance } from "../context/FinanceContext";
import "../styles/insights.css";

export default function InsightsSection() {
  const { state } = useFinance();
  const { transactions } = state;

  const insights = getInsights(transactions);
  const monthlyData = groupByMonth(transactions);

  const getSavingsHealth = (rate) => {
    if (rate >= 30) return { label: "Excellent", color: "#22c55e" };
    if (rate >= 20) return { label: "Good", color: "#3b82f6" };
    if (rate >= 10) return { label: "Fair", color: "#f59e0b" };
    return { label: "Needs Improvement", color: "#ef4444" };
  };

  const health = getSavingsHealth(insights.savingsRate);

  const months = Object.keys(monthlyData);
  const width = 600;
  const height = 300;
  const padding = 50;

  if (months.length === 0) {
    return (
      <div className="section insights-section">
        <h2 className="section-title">
          <i className="fas fa-lightbulb"></i> Insights
        </h2>
        <div className="empty-state">
          <p>No data available for insights</p>
        </div>
      </div>
    );
  }

  const allValues = months.flatMap((m) => [
    monthlyData[m].income,
    monthlyData[m].expense,
  ]);
  const maxValue = Math.max(...allValues);
  const chartHeight = height - padding * 2;
  const chartWidth = width - padding * 2;

  return (
    <div className="section insights-section">
      <h2 className="section-title">
        <i className="fas fa-lightbulb"></i> Insights & Analysis
      </h2>

      {/* Key Metrics */}
      <div className="insights-grid">
        {/* Highest Spending Category */}
        <div className="insight-card">
          <div className="insight-icon">
            <i className="fas fa-shopping-cart"></i>
          </div>
          <div className="insight-content">
            <p className="insight-label">Top Spending Category</p>
            <p className="insight-value">
              {insights.highestCategory
                ? insights.highestCategory[0]
                : "No data"}
            </p>
            {insights.highestCategory && (
              <p className="insight-amount">
                ${insights.highestCategory[1].toFixed(2)}
              </p>
            )}
          </div>
        </div>

        {/* Monthly Expense Change */}
        <div className="insight-card">
          <div className="insight-icon">
            <i className="fas fa-chart-line"></i>
          </div>
          <div className="insight-content">
            <p className="insight-label">Monthly Change</p>
            <p className="insight-value">
              {insights.expenseChange ? `${insights.expenseChange}%` : "N/A"}
            </p>
            {insights.prevMonth && (
              <p className="insight-subtitle">vs {insights.prevMonth}</p>
            )}
          </div>
        </div>

        {/* Savings Rate */}
        <div className="insight-card">
          <div className="insight-icon" style={{ color: health.color }}>
            <i className="fas fa-piggy-bank"></i>
          </div>
          <div className="insight-content">
            <p className="insight-label">Savings Rate</p>
            <p className="insight-value">{insights.savingsRate}%</p>
            <p className="insight-status" style={{ color: health.color }}>
              {health.label}
            </p>
          </div>
        </div>

        {/* Net Surplus/Deficit */}
        <div className="insight-card">
          <div className="insight-icon">
            <i className="fas fa-wallet"></i>
          </div>
          <div className="insight-content">
            <p className="insight-label">Net Balance</p>
            <p
              className="insight-value"
              style={{
                color:
                  insights.totalIncome - insights.totalExpense >= 0
                    ? "#22c55e"
                    : "#ef4444",
              }}
            >
              ${(insights.totalIncome - insights.totalExpense).toFixed(2)}
            </p>
            <p className="insight-subtitle">
              Income - Expenses
            </p>
          </div>
        </div>
      </div>

      {/* Monthly Breakdown Chart */}
      <div className="chart-container">
        <h3 className="chart-title">
          <i className="fas fa-calendar-alt"></i> Monthly Breakdown
        </h3>

        <svg
          width="100%"
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          className="chart"
        >
          {/* Y Axis */}
          <line
            x1={padding}
            y1={padding}
            x2={padding}
            y2={height - padding}
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.3"
          />

          {/* X Axis */}
          <line
            x1={padding}
            y1={height - padding}
            x2={width - padding}
            y2={height - padding}
            stroke="currentColor"
            strokeWidth="2"
            opacity="0.3"
          />

          {/* Grid lines and labels */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => (
            <g key={i}>
              <line
                x1={padding}
                y1={height - padding - (chartHeight * ratio)}
                x2={width - padding}
                y2={height - padding - (chartHeight * ratio)}
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.1"
              />
              <text
                x={padding - 10}
                y={height - padding - (chartHeight * ratio) + 5}
                textAnchor="end"
                fontSize="12"
                opacity="0.6"
              >
                ${Math.round((maxValue * ratio) / 100) * 100}
              </text>
            </g>
          ))}

          {/* Bars */}
          {months.map((month, idx) => {
            const incomeHeight = (monthlyData[month].income / maxValue) * chartHeight;
            const expenseHeight =
              (monthlyData[month].expense / maxValue) * chartHeight;
            const baseX = padding + (idx * chartWidth) / months.length;
            const barWidth = (chartWidth / months.length) * 0.35;

            return (
              <g key={month}>
                {/* Income bar */}
                <rect
                  x={baseX + 10}
                  y={height - padding - incomeHeight}
                  width={barWidth}
                  height={incomeHeight}
                  fill="#22c55e"
                  opacity="0.8"
                  rx="4"
                />

                {/* Expense bar */}
                <rect
                  x={baseX + barWidth + 15}
                  y={height - padding - expenseHeight}
                  width={barWidth}
                  height={expenseHeight}
                  fill="#ef4444"
                  opacity="0.8"
                  rx="4"
                />

                {/* Month label */}
                <text
                  x={baseX + barWidth + 12}
                  y={height - padding + 20}
                  textAnchor="middle"
                  fontSize="12"
                  opacity="0.7"
                >
                  {month}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Legend */}
        <div className="chart-legend">
          <div className="legend-item">
            <span
              className="legend-color"
              style={{ backgroundColor: "#22c55e" }}
            ></span>
            <span>Income</span>
          </div>
          <div className="legend-item">
            <span
              className="legend-color"
              style={{ backgroundColor: "#ef4444" }}
            ></span>
            <span>Expenses</span>
          </div>
        </div>
      </div>
    </div>
  );
}
