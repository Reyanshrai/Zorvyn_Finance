# Finance Dashboard UI

A modern, clean finance dashboard built with React and Tailwind CSS.

## Features

### Core Requirements Implemented ✅

1. **Dashboard Overview**
   - Summary cards showing Total Balance, Income, and Expenses
   - Time-based visualization (Balance Trend line chart)
   - Categorical visualization (Spending Breakdown pie chart)

2. **Transactions Section**
   - Complete transaction list with Date, Amount, Category, and Type
   - Search functionality
   - Filtering by category and type (income/expense)
   - Sorting by date or amount (ascending/descending)

3. **Role-Based UI**
   - Viewer role: Read-only access
   - Admin role: Can add/edit transactions (UI ready)
   - Easy role switching via dropdown

4. **Insights Section**
   - Highest spending category
   - Monthly comparison with percentage change
   - Savings rate calculation
   - Contextual financial tips

5. **State Management**
   - Context API for global state
   - Managed: transactions data, filters, selected role

6. **UI/UX**
   - Clean, readable design
   - Fully responsive (mobile, tablet, desktop)
   - Empty state handling
   - Smooth transitions and hover effects

## Tech Stack

- **React** - UI library
- **Tailwind CSS** - Styling
- **Recharts** - Charts and visualizations
- **Context API** - State management
- **Vite** - Build tool

## Project Structure

```
src/
├── components/
│   ├── dashboard/          # Dashboard overview components
│   │   ├── SummaryCards.jsx
│   │   ├── BalanceTrendChart.jsx
│   │   └── SpendingBreakdownChart.jsx
│   ├── transactions/       # Transaction-related components
│   │   ├── TransactionList.jsx
│   │   ├── TransactionFilters.jsx
│   │   └── TransactionRow.jsx
│   ├── insights/           # Insights section
│   │   └── InsightsSection.jsx
│   ├── common/             # Reusable components
│   │   ├── Card.jsx
│   │   ├── RoleSwitcher.jsx
│   │   └── EmptyState.jsx
│   └── layout/             # Layout components
│       ├── Header.jsx
│       ├── Sidebar.jsx
│       └── MainLayout.jsx
├── context/                # React Context
│   └── DashboardContext.jsx
├── data/                   # Mock data
│   └── mockData.js
├── App.jsx                 # Main app component
└── index.css               # Global styles
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

## Usage

1. **View Dashboard**: See an overview of your finances with summary cards and charts
2. **Browse Transactions**: Scroll through the transaction list
3. **Filter & Search**: Use the filters to find specific transactions
4. **Switch Roles**: Toggle between Viewer and Admin roles using the dropdown in the header
5. **View Insights**: Check the insights section for financial analysis

## Design Highlights

- **Modern Color Scheme**: Professional blues, greens for income, reds for expenses
- **Responsive Design**: Mobile-first approach with hamburger menu on small screens
- **Clean Typography**: System fonts for optimal readability
- **Intuitive Icons**: SVG icons for visual clarity
- **Smooth Interactions**: Hover effects and transitions throughout

## Optional Enhancements Included ✨

- ✅ Responsive design for all screen sizes
- ✅ Empty state handling
- ✅ Loading states ready
- ✅ Smooth animations and transitions
- ✅ Modern, clean UI

## Code Quality

- Modular, reusable components
- Clear naming conventions
- Proper separation of concerns
- Efficient state management with Context API
- Memoized calculations for performance

