import { useDashboard } from '../../context/DashboardContext';
import TransactionFilters from './TransactionFilters';
import TransactionRow from './TransactionRow';
import EmptyState from '../common/EmptyState';
import Card from '../common/Card';

export default function TransactionList() {
  const { filteredTransactions, selectedRole } = useDashboard();

  if (filteredTransactions.length === 0) {
    return (
      <Card id="transactions">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Transactions</h3>
        <EmptyState message="No transactions found" />
      </Card>
    );
  }

  return (
    <Card id="transactions" className="overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Transactions</h3>
        <span className="text-sm text-gray-500">
          {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''}
        </span>
      </div>
      
      <TransactionFilters />
      
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTransactions.map((transaction) => (
              <TransactionRow 
                key={transaction.id} 
                transaction={transaction} 
              />
            ))}
          </tbody>
        </table>
      </div>

      {selectedRole === 'admin' && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Add New Transaction
          </button>
        </div>
      )}
    </Card>
  );
}
