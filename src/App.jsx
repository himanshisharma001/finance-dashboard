import { FinanceProvider, useFinance } from "./context/FinanceContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import DashboardOverview from "./components/DashboardOverview";
import TransactionsSection from "./components/TransactionsSection";
import InsightsSection from "./components/InsightsSection";
import "./styles/layout.css";

function AppContent() {
  const { state } = useFinance();
  const { activeTab, darkMode } = state;

  return (
    <div className={`app-container ${darkMode ? "dark-mode" : "light-mode"}`}>
      <Sidebar />
      <div className="main-wrapper">
        <Header />
        <main className="main-content">
          {activeTab === "dashboard" && <DashboardOverview />}
          {activeTab === "transactions" && <TransactionsSection />}
          {activeTab === "insights" && <InsightsSection />}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}
