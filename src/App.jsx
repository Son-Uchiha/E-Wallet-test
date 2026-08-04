import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import CategoryList from "./components/CategoryList";
import SummaryTable from "./components/SummaryTable";

const App = () => {
  return (
    <div className="min-h-screen bg-bg selection:bg-primary/20 selection:text-primary-deep">
      <Header />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Main Grid: 5/7 split but with more gap and softer flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column — Dashboard + Form */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <Dashboard />
            <TransactionForm />
          </div>

          {/* Right Column — Categories + Transactions */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <CategoryList />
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
}

export default App;
