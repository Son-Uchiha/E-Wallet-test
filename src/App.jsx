import Header from "./components/layout/Header";
import Dashboard from "./components/layout/Dashboard";
import TransactionForm from "./components/transactions/TransactionForm";
import TransactionList from "./components/transactions/TransactionList";
import CategoryList from "./components/categories/CategoryList";
import SummaryTable from "./components/shared/SummaryTable";

const App = () => {
  return (
    <div className="min-h-screen bg-bg selection:bg-primary/20 selection:text-primary-deep">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Main Grid: Flat component structure using CSS Grid Rows */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Row 1: Overview & Input */}
          <div className="lg:col-span-6 w-full flex flex-col">
            <Dashboard />
          </div>
          
          <div className="lg:col-span-6 w-full flex flex-col">
            <TransactionForm />
          </div>

          {/* Row 2: Lists */}
          <div className="lg:col-span-6 w-full flex flex-col">
            <CategoryList />
          </div>
          
          <div className="lg:col-span-6 w-full flex flex-col">
            <TransactionList />
          </div>
          
        </div>

        {/* Summary Table — Full width */}
        <SummaryTable />
      </main>

      {/* Footer */}
      <footer className="py-8 mt-4 text-center">
        <p className="text-sm font-medium text-text-dim">
          E-Wallet © {new Date().getFullYear()} — Quản lý chi tiêu cá nhân
        </p>
      </footer>
    </div>
  );
};

export default App;
