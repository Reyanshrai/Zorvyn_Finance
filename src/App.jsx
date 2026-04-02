import MainLayout from './components/layout/MainLayout';
import SummaryCards from './components/dashboard/SummaryCards';
import BalanceTrendChart from './components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart from './components/dashboard/SpendingBreakdownChart';
import TransactionList from './components/transactions/TransactionList';
import InsightsSection from './components/insights/InsightsSection';
import { DashboardProvider } from './context/DashboardContext';

function App() {
  return (
    <DashboardProvider>
      <MainLayout>
        {/* Dashboard Overview */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Dashboard Overview</h2>
          <SummaryCards />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BalanceTrendChart />
            <SpendingBreakdownChart />
          </div>
        </section>

        {/* Transactions Section */}
        <section className="mb-8">
          <TransactionList />
        </section>

        {/* Insights Section */}
        <section>
          <InsightsSection />
        </section>
      </MainLayout>
    </DashboardProvider>
  );
}

export default App;
