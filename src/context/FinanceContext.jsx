import { createContext, useContext, useReducer, useEffect } from "react";
import { initialTransactions } from "../data/transactions";

const FinanceContext = createContext();

const STORAGE_KEY = "finance_dashboard_state";

// Load saved state from localStorage
function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.warn("Failed to load saved state from localStorage");
  }
  return null;
}

const defaultState = {
  transactions: initialTransactions,
  role: "viewer",
  darkMode: false,
  sidebarOpen: true,
  filters: {
    search: "",
    type: "all",
    category: "all",
    sortBy: "date",
    sortOrder: "desc",
  },
  activeTab: "dashboard",
};

// State reducer for managing all actions
function financeReducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "TOGGLE_DARK_MODE":
      return { ...state, darkMode: !state.darkMode };

    case "TOGGLE_SIDEBAR":
      return { ...state, sidebarOpen: !state.sidebarOpen };

    case "SET_ACTIVE_TAB":
      return { ...state, activeTab: action.payload };

    case "SET_FILTER":
      return {
        ...state,
        filters: { ...state.filters, [action.key]: action.value },
      };

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [
          { ...action.payload, id: Date.now() },
          ...state.transactions,
        ],
      };

    case "EDIT_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    default:
      return state;
  }
}

export function FinanceProvider({ children }) {
  const saved = loadState();
  const [state, dispatch] = useReducer(
    financeReducer,
    saved || defaultState
  );

  // Persist state to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  return (
    <FinanceContext.Provider value={{ state, dispatch }}>
      {children}
    </FinanceContext.Provider>
  );
}

// Hook to use finance context
export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance must be used within FinanceProvider");
  }
  return context;
}
