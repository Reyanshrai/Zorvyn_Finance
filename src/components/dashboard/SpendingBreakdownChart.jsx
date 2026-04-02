import { useMemo } from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useDashboard } from '../../context/DashboardContext';
import Card from '../common/Card';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#6366f1', '#14b8a6'];

export default function SpendingBreakdownChart() {
  const { insights } = useDashboard();

  const chartData = useMemo(() => {
    if (!insights.expensesByCategory) return [];

    return Object.entries(insights.expensesByCategory)
      .map(([category, amount]) => ({
        name: category,
        value: amount
      }))
      .sort((a, b) => b.value - a.value);
  }, [insights.expensesByCategory]);

  if (chartData.length === 0) {
    return (
      <Card className="mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Spending Breakdown</h3>
        <p className="text-gray-500 text-center py-8">No expense data available</p>
      </Card>
    );
  }

  return (
    <Card className="mb-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Spending Breakdown</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => `$${value.toLocaleString()}`}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
