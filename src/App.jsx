import Header from "./components/layout/Header";
import Dashboard from "./components/layout/Dashboard";
import TransactionForm from "./components/transactions/TransactionForm";
import TransactionList from "./components/transactions/TransactionList";
import CategoryList from "./components/categories/CategoryList";
import SummaryTable from "./components/shared/SummaryTable";

/**
 * Component App - Component Gốc (Root) của ứng dụng
 * Chứa cấu trúc bộ khung Layout tổng thể của cả trang web.
 */
const App = () => {
  return (
    // Bao phủ toàn màn hình (min-h-screen), đặt màu nền (bg-bg)
    // Tùy chỉnh màu khi bôi đen text (selection:...)
    <div className="min-h-screen bg-bg selection:bg-primary/20 selection:text-primary-deep">
      
      {/* Thanh điều hướng Header ở trên cùng */}
      <Header />

      {/* Thân trang (Main Content) */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        
        {/* Hệ thống Grid (Lưới) chia cột - Trên PC chia 12 cột, trên Mobile là 1 cột */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* --- HÀNG 1 --- */}
          {/* Trái: Dashboard Tổng quan (Chiếm 6/12 cột = 50% chiều rộng) */}
          <div className="lg:col-span-6 w-full flex flex-col">
            <Dashboard />
          </div>
          
          {/* Phải: Form Thêm Giao Dịch (Chiếm 6/12 cột = 50% chiều rộng) */}
          <div className="lg:col-span-6 w-full flex flex-col">
            <TransactionForm />
          </div>

          {/* --- HÀNG 2 --- */}
          {/* Trái: Danh sách Danh mục (Chiếm 6/12 cột) */}
          <div className="lg:col-span-6 w-full flex flex-col">
            <CategoryList />
          </div>
          
          {/* Phải: Lịch sử Giao dịch (Chiếm 6/12 cột) */}
          <div className="lg:col-span-6 w-full flex flex-col">
            <TransactionList />
          </div>
          
        </div>

        {/* --- DƯỚI CÙNG --- */}
        {/* Bảng Tổng Hợp - Nằm trọn 100% chiều rộng (Full width), không bị chia cột */}
        <SummaryTable />
      </main>

      {/* Chân trang (Footer) */}
      <footer className="py-8 mt-4 text-center">
        <p className="text-sm font-medium text-text-dim">
          E-Wallet © {new Date().getFullYear()} — Quản lý chi tiêu cá nhân
        </p>
      </footer>
    </div>
  );
};

export default App;
