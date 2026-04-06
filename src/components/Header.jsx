import { useFinance } from "../context/FinanceContext";
import "../styles/header.css";

export default function Header() {
  const { state, dispatch } = useFinance();
  const { sidebarOpen } = state;

  const handleToggleSidebar = () => {
    dispatch({ type: "TOGGLE_SIDEBAR" });
  };

  return (
    <header className="header">
      <div className="header-content">
        <button
          className="sidebar-toggle"
          onClick={handleToggleSidebar}
          title={sidebarOpen ? "Close Sidebar" : "Open Sidebar"}
        >
          <i className={`fas ${sidebarOpen ? "fa-chevron-left" : "fa-chevron-right"}`}></i>
        </button>

        <div className="header-title">
          <h1>Finance Dashboard</h1>
        </div>

        <div className="header-spacer"></div>
      </div>
    </header>
  );
}
