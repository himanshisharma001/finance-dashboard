import { useFinance } from "../context/FinanceContext";
import "../styles/sidebar.css";

export default function Sidebar() {
  const { state, dispatch } = useFinance();
  const { role, darkMode, activeTab, sidebarOpen } = state;

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: "fa-chart-line", permission: ["viewer", "admin"] },
    { id: "transactions", label: "Transactions", icon: "fa-wallet", permission: ["viewer", "admin"] },
    { id: "insights", label: "Insights", icon: "fa-lightbulb", permission: ["viewer", "admin"] },
  ];

  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : "closed"} ${darkMode ? "dark" : ""}`}>
      {sidebarOpen && (
        <button
          className="mobile-close-btn"
          onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })}
        >
          <i className="fas fa-times"></i>
        </button>
      )}

      {/* Logo */}
      <div className="sidebar-header">
        <div className="logo-container">
          <i className="fas fa-chart-pie logo-icon"></i>
          {sidebarOpen && <span className="logo-text">Finance Dashboard</span>}
        </div>
      </div>

      {/* Menu */}
      <nav className="sidebar-menu">
        {menuItems
          .filter((item) => item.permission.includes(role))
          .map((item) => (
            <button
              key={item.id}
              className={`menu-item ${activeTab === item.id ? "active" : ""}`}
              onClick={() => dispatch({ type: "SET_ACTIVE_TAB", payload: item.id })}
            >
              <i className={`fas ${item.icon}`}></i>
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
      </nav>

      {/* Settings */}
      {sidebarOpen && (
        <div className="sidebar-settings">
          <select
            value={role}
            onChange={(e) =>
              dispatch({ type: "SET_ROLE", payload: e.target.value })
            }
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <button onClick={() => dispatch({ type: "TOGGLE_DARK_MODE" })}>
            <i className={`fas ${darkMode ? "fa-sun" : "fa-moon"}`}></i>
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      )}
    </aside>
  );
}