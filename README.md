# Finance Dashboard

A professional, fully responsive financial management dashboard built with React and Vite. This application provides a clean interface for tracking income, expenses, and financial insights with real-time calculations and persistent data storage.

## ✨ Features

### 📊 Dashboard Overview
- **Summary Cards**: Display total balance, income, expenses, and savings rate
- **Income vs Expenses Trend**: Interactive bar chart showing monthly trends
- **Spending by Category**: Pie chart visualization of expense breakdown
- **Recent Transactions**: Quick view of the 5 latest transactions

### 💳 Transactions Management
- **Complete Transaction List**: View all transactions with detailed information
- **Advanced Filtering**: Search by description, filter by type (income/expense) and category
- **Smart Sorting**: Click column headers to sort by date or amount
- **CSV Export**: Download filtered transactions as CSV files
- **Add/Edit/Delete**: Admin-only operations for managing transactions

### 💡 Insights & Analytics
- **Top Spending Category**: Identifies where you spend the most
- **Monthly Trends**: Compare expenses month-over-month with percentage changes
- **Savings Rate**: Calculate and track your savings percentage
- **Net Balance**: Quick view of overall financial position
- **Monthly Breakdown**: Visual representation of income vs expenses trends

### 👥 Role-Based Access Control
- **Viewer Role**: Read-only access to all data and charts
- **Admin Role**: Full access including add, edit, and delete operations

### 🌙 Dark Mode
- Toggle between light and dark themes
- Persistent theme preference stored in localStorage
- Smooth transitions between themes

### 📱 Responsive Design
- **Desktop**: Full sidebar navigation with all features
- **Tablet**: Optimized layout with collapsible sidebar
- **Mobile**: Touch-friendly interface with mobile-specific navigation
- Fully responsive charts and tables

## 🚀 Quick Start

### Prerequisites
- Node.js v16 or higher
- npm or yarn

### Installation

```bash
# Clone or extract the project
cd finance-dashboard

# Install dependencies
npm install

# Start the development server
npm run dev

# Open in browser
# Visit http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
finance-dashboard/
├── src/
│   ├── components/          # React components
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   ├── Header.jsx       # Top header
│   │   ├── SummaryCards.jsx # Financial metrics cards
│   │   ├── BalanceTrendChart.jsx
│   │   ├── SpendingChart.jsx
│   │   ├── DashboardOverview.jsx
│   │   ├── TransactionsSection.jsx
│   │   ├── TransactionModal.jsx
│   │   └── InsightsSection.jsx
│   ├── context/
│   │   └── FinanceContext.jsx # State management with Context API
│   ├── data/
│   │   └── transactions.js   # Mock data and constants
│   ├── utils/
│   │   └── helpers.js        # Utility functions
│   ├── styles/               # CSS modules
│   │   ├── index.css         # Global styles
│   │   ├── layout.css
│   │   ├── sidebar.css
│   │   ├── header.css
│   │   ├── buttons.css
│   │   ├── summary-cards.css
│   │   ├── charts.css
│   │   ├── modal.css
│   │   ├── transactions.css
│   │   ├── dashboard.css
│   │   └── insights.css
│   ├── App.jsx               # Main app component
│   └── main.jsx              # React entry point
├── index.html                # HTML entry point
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
└── README.md                 # This file
```

## 🏗️ State Management

The application uses **React Context API with useReducer** for state management:

- **FinanceContext**: Manages all application state
- **Actions**: SET_ROLE, TOGGLE_DARK_MODE, TOGGLE_SIDEBAR, SET_ACTIVE_TAB, SET_FILTER, ADD_TRANSACTION, EDIT_TRANSACTION, DELETE_TRANSACTION
- **Persistence**: All state is automatically saved to localStorage and restored on page load

## 🎨 Design System

### Color Palette
- **Primary**: #3b82f6 (Blue)
- **Success**: #22c55e (Green)
- **Danger**: #ef4444 (Red)
- **Warning**: #f59e0b (Amber)
- **Info**: #06b6d4 (Cyan)

### Typography
- **Font Family**: System UI fonts (-apple-system, BlinkMacSystemFont, "Segoe UI", etc.)
- **Base Size**: 16px
- **Line Height**: 1.6

### Spacing Scale
- xs: 0.25rem
- sm: 0.5rem
- md: 1rem
- lg: 1.5rem
- xl: 2rem
- 2xl: 3rem

## 🔧 Technologies Used

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Font Awesome 6**: Icon library
- **CSS 3**: Styling with custom properties and Grid/Flexbox
- **LocalStorage API**: Data persistence

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔐 Data Privacy

All data is stored locally in your browser using localStorage. No data is sent to any external servers.

## 📊 Mock Data

The application comes with sample transactions spanning two months to demonstrate features:
- Income transactions (Salary, Freelance)
- Expense transactions (Food, Transport, Shopping, etc.)
- Multiple categories for realistic financial tracking

## 🎯 Key Components

### FinanceContext
Manages global state including:
- Transactions array
- User role (viewer/admin)
- Dark mode preference
- Sidebar state
- Active tab and filters

### Sidebar
- Navigation between Dashboard, Transactions, and Insights
- Role switcher
- Dark mode toggle
- Responsive collapse on mobile

### Charts
- **BalanceTrendChart**: Bar chart comparing income vs expenses by month
- **SpendingChart**: Pie chart showing expense distribution by category
- Both charts are responsive and built with SVG

### Filters
- Real-time search across descriptions and categories
- Type and category filters
- Sort by date or amount
- Reset functionality

## 🚀 Performance

- Lazy rendering of components
- Efficient state updates with Context API
- CSS animations for smooth transitions
- Optimized chart rendering with SVG
- No external UI library dependencies

## 🤝 Contributing

Feel free to customize and extend this project:
- Modify colors in CSS custom properties
- Add new transaction categories
- Extend charts with more metrics
- Connect to a backend API

## 📄 License

This project is open source and available for personal and educational use.

## 🎓 Learning Resources

This project demonstrates:
- React Hooks (useState, useReducer, useContext, useEffect)
- Context API for state management
- CSS Grid and Flexbox layouts
- SVG chart creation
- localStorage API usage
- Responsive design principles
- Form handling and validation
- Date formatting and calculations

## 🐛 Troubleshooting

### Data not persisting?
Clear your browser's localStorage and refresh the page.

### Styles not applying?
Make sure all CSS files are imported in the component files.

### Charts not displaying?
Check that your browser supports SVG graphics (all modern browsers do).

## 📞 Support

For issues or questions, review the code comments or check the component implementations.

---

**Built with ❤️ using React and Vite**

Last Updated: 2024
