import { useDashboard } from '../../context/DashboardContext';
import Card from '../common/Card';

export default function InsightsSection() {
  const { insights, summary } = useDashboard();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatMonth = (monthStr) => {
    if (!monthStr) return '';
    const date = new Date(monthStr + '-01');
    return date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  };

  // Calculate savings rate
  const savingsRate = summary.totalIncome > 0 
    ? ((summary.totalIncome - summary.totalExpenses) / summary.totalIncome * 100).toFixed(1)
    : 0;

  return (
    <div id="insights" className="mb-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Insights</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Highest Spending Category */}
        <Card className="hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Highest Spending</p>
              <p className="text-xl font-bold text-gray-800">
                {insights.highestSpendingCategory?.category || 'N/A'}
              </p>
              {insights.highestSpendingCategory && (
                <p className="text-sm text-gray-500 mt-1">
                  {formatCurrency(insights.highestSpendingCategory.amount)}
                </p>
              )}
            </div>
            <div className="p-3 rounded-full bg-orange-100">
              <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
        </Card>

        {/* Monthly Comparison */}
        {insights.monthlyComparison && (
          <Card className="hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Monthly Trend</p>
                <p className="text-sm text-gray-700 mb-2">
                  {formatMonth(insights.monthlyComparison.previous)} vs {formatMonth(insights.monthlyComparison.current)}
                </p>
                <p className={`text-xl font-bold ${
                  parseFloat(insights.monthlyComparison.change) >= 0 
                    ? 'text-green-600' 
                    : 'text-red-600'
                }`}>
                  {parseFloat(insights.monthlyComparison.change) >= 0 ? '+' : ''}{insights.monthlyComparison.change}%
                </p>
                <p className="text-xs text-gray-500 mt-1">Balance change</p>
              </div>
              <div className="p-3 rounded-full bg-blue-100">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
            </div>
          </Card>
        )}

        {/* Savings Rate */}
        <Card className="hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Savings Rate</p>
              <p className={`text-xl font-bold ${
                parseFloat(savingsRate) >= 20 
                  ? 'text-green-600' 
                  : parseFloat(savingsRate) >= 10 
                    ? 'text-yellow-600' 
                    : 'text-red-600'
              }`}>
                {savingsRate}%
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {parseFloat(savingsRate) >= 20 
                  ? 'Excellent!' 
                  : parseFloat(savingsRate) >= 10 
                    ? 'Good progress' 
                    : 'Could improve'}
              </p>
            </div>
            <div className="p-3 rounded-full bg-green-100">
              <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </Card>
      </div>

      {/* Additional Insight */}
      <Card className="mt-6">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-full bg-purple-100 flex-shrink-0">
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Financial Tip</h4>
            <p className="text-sm text-gray-600">
              {parseFloat(savingsRate) >= 20 
                ? "Great job maintaining a healthy savings rate! Consider diversifying your investments to maximize returns."
                : parseFloat(savingsRate) >= 10
                  ? "You're on the right track! Try to reduce discretionary spending in your highest spending category to boost your savings further."
                  : "Consider reviewing your expenses in categories like Food and Shopping. Small reductions can significantly improve your savings rate."}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
