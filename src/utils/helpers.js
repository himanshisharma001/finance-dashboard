// Format numbers as currency (USD)
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}

// Format date strings to readable format
export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

// Get month-year label from date string
export function getMonthLabel(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}

// Group transactions by month for trend analysis
export function groupByMonth(transactions) {
  const groups = {};

  transactions.forEach((t) => {
    const label = getMonthLabel(t.date);
    if (!groups[label]) {
      groups[label] = { income: 0, expense: 0 };
    }

    if (t.type === "income") {
      groups[label].income += t.amount;
    } else {
      groups[label].expense += t.amount;
    }
  });

  return groups;
}

// Group expenses by category
export function groupByCategory(transactions) {
  const groups = {};

  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      groups[t.category] = (groups[t.category] || 0) + t.amount;
    });

  return groups;
}

// Calculate financial insights
export function getInsights(transactions) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const income = transactions.filter((t) => t.type === "income");

  const totalExpense = expenses.reduce((s, t) => s + t.amount, 0);
  const totalIncome = income.reduce((s, t) => s + t.amount, 0);

  const categoryTotals = groupByCategory(transactions);
  const highestCategory =
    Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0] || null;

  const monthlyGroups = groupByMonth(transactions);
  const months = Object.keys(monthlyGroups);
  const latestMonth = months[months.length - 1];
  const prevMonth = months[months.length - 2];

  const latestExpense = latestMonth ? monthlyGroups[latestMonth].expense : 0;
  const prevExpense = prevMonth ? monthlyGroups[prevMonth].expense : 0;

  const expenseChange = prevExpense
    ? (((latestExpense - prevExpense) / prevExpense) * 100).toFixed(1)
    : null;

  const savingsRate =
    totalIncome > 0
      ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1)
      : 0;

  return {
    highestCategory,
    latestMonth,
    prevMonth,
    latestExpense,
    prevExpense,
    expenseChange,
    savingsRate,
    totalExpense,
    totalIncome,
  };
}

// Apply filters and sorting to transactions
export function applyFilters(transactions, filters) {
  let result = [...transactions];

  if (filters.search) {
    const q = filters.search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }

  if (filters.type !== "all") {
    result = result.filter((t) => t.type === filters.type);
  }

  if (filters.category !== "all") {
    result = result.filter((t) => t.category === filters.category);
  }

  result.sort((a, b) => {
    let valA = a[filters.sortBy];
    let valB = b[filters.sortBy];

    if (filters.sortBy === "date") {
      valA = new Date(valA);
      valB = new Date(valB);
    }

    if (valA < valB) return filters.sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return filters.sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  return result;
}

// Color mapping for categories in charts
export const CATEGORY_COLORS = {
  "Food & Dining": "#ef4444",
  Transport: "#f97316",
  Shopping: "#eab308",
  Entertainment: "#8b5cf6",
  Health: "#ec4899",
  Utilities: "#06b6d4",
  Salary: "#22c55e",
  Freelance: "#10b981",
  Investment: "#3b82f6",
  Other: "#6b7280",
};
