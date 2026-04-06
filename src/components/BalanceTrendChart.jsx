import { groupByMonth } from "../utils/helpers";
import { useFinance } from "../context/FinanceContext";
import "../styles/charts.css";

export default function BalanceTrendChart() {
  const { state } = useFinance();
  const { transactions } = state;

  const monthlyData = groupByMonth(transactions);

  if (!monthlyData || Object.keys(monthlyData).length === 0) {
    return (
      <div className="chart-container empty-state">
        <p>No transaction data available</p>
      </div>
    );
  }

  const months = Object.keys(monthlyData);
  const width = 600;
  const height = 300;
  const padding = 50;

  // Get min/max values for scaling
  const allValues = months.flatMap((m) => [
    monthlyData[m].income,
    monthlyData[m].expense,
  ]);
  const maxValue = Math.max(...allValues);
  const chartHeight = height - padding * 2;
  const chartWidth = width - padding * 2;
  const barWidth = chartWidth / (months.length * 2.5);

  const getYPosition = (value) => {
    return height - padding - (value / maxValue) * chartHeight;
  };

  const getXPosition = (index, offset) => {
    return padding + (index * chartWidth) / months.length + offset;
  };

  return (
    <div className="chart-container">
      <h3 className="chart-title">
        <i className="fas fa-chart-line"></i> Income vs Expenses Trend
      </h3>

      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="chart">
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

        {/* Grid lines */}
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
          const expenseHeight = (monthlyData[month].expense / maxValue) * chartHeight;
          const baseX = padding + (idx * chartWidth) / months.length;

          return (
            <g key={month}>
              {/* Income bar */}
              <rect
                x={baseX + 10}
                y={getYPosition(monthlyData[month].income)}
                width={barWidth}
                height={incomeHeight}
                fill="#22c55e"
                opacity="0.8"
                rx="4"
              />

              {/* Expense bar */}
              <rect
                x={baseX + barWidth + 15}
                y={getYPosition(monthlyData[month].expense)}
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
          <span className="legend-color" style={{ backgroundColor: "#22c55e" }}></span>
          <span>Income</span>
        </div>
        <div className="legend-item">
          <span className="legend-color" style={{ backgroundColor: "#ef4444" }}></span>
          <span>Expenses</span>
        </div>
      </div>
    </div>
  );
}
