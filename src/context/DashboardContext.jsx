import { createContext, useContext, useState, useMemo } from 'react';
import { mockTransactions } from '../data/mockData';

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [transactions] = useState(mockTransactions);
  const [selectedRole, setSelectedRole] = useState('viewer'); // 'viewer' or 'admin'
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    type: 'All',
    sortBy: 'date',
    sortOrder: 'desc'
  });

  // Calculate summary data
  const summary = useMemo(() => {
    const totalBalance = transactions.reduce((acc, t) => {
      return t.type === 'income' ? acc + t.amount : acc - t.amount;
    }, 0);
    
    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, t) => acc + t.amount, 0);
    
    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => acc + t.amount, 0);

    return { totalBalance, totalIncome, totalExpenses };
  }, [transactions]);

  // Filter and sort transactions
  const filteredTransactions = useMemo(() => {
    let result = [...transactions];

    // Search filter
    if (filters.search) {
      result = result.filter(t => 
        t.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        t.category.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Category filter
    if (filters.category !== 'All') {
      result = result.filter(t => t.category === filters.category);
    }

    // Type filter
    if (filters.type !== 'All') {
      result = result.filter(t => t.type === filters.type);
    }

    // Sorting
    result.sort((a, b) => {
      let comparison = 0;
      if (filters.sortBy === 'date') {
        comparison = new Date(a.date) - new Date(b.date);
      } else if (filters.sortBy === 'amount') {
        comparison = a.amount - b.amount;
      }
      return filters.sortOrder === 'desc' ? -comparison : comparison;
    });

    return result;
  }, [transactions, filters]);

  // Calculate insights
  const insights = useMemo(() => {
    const expensesByCategory = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const highestSpendingCategory = Object.entries(expensesByCategory)
      .sort((a, b) => b[1] - a[1])[0];

    // Monthly comparison
    const monthlyData = transactions.reduce((acc, t) => {
      const month = t.date.slice(0, 7); // YYYY-MM
      if (!acc[month]) {
        acc[month] = { income: 0, expenses: 0 };
      }
      if (t.type === 'income') {
        acc[month].income += t.amount;
      } else {
        acc[month].expenses += t.amount;
      }
      return acc;
    }, {});

    const months = Object.keys(monthlyData).sort();
    const lastMonth = months[months.length - 1];
    const secondLastMonth = months[months.length - 2];
    
    let monthlyComparison = null;
    if (lastMonth && secondLastMonth) {
      const lastMonthBalance = monthlyData[lastMonth].income - monthlyData[lastMonth].expenses;
      const prevMonthBalance = monthlyData[secondLastMonth].income - monthlyData[secondLastMonth].expenses;
      const change = ((lastMonthBalance - prevMonthBalance) / Math.abs(prevMonthBalance)) * 100;
      monthlyComparison = {
        current: lastMonth,
        previous: secondLastMonth,
        change: change.toFixed(1)
      };
    }

    return {
      highestSpendingCategory: highestSpendingCategory ? {
        category: highestSpendingCategory[0],
        amount: highestSpendingCategory[1]
      } : null,
      monthlyComparison,
      expensesByCategory
    };
  }, [transactions]);

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: transactions.length + 1
    };
    transactions.unshift(newTransaction);
  };

  const value = {
    transactions,
    selectedRole,
    setSelectedRole,
    filters,
    updateFilters,
    filteredTransactions,
    summary,
    insights,
    addTransaction
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
