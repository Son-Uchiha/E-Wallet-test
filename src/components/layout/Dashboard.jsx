import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";

/**
 * Hàm hỗ trợ định dạng số tiền (Ví dụ: 1000000 -> "1.000.000₫")
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

/**
 * Component Dashboard - Bảng điều khiển tổng quan
 * Chứa các thẻ thông tin quan trọng: Số dư hiện tại, Tổng Thu/Chi, và Tiến độ Ngân sách tháng
 */
const Dashboard = () => {
  // Lấy các state toàn cục liên quan đến dữ liệu tổng quát từ Context
  const { totalIncome, totalExpense, balance, budgetTotal, setBudgetTotal } = useFinance();
  
  // State cục bộ để quản lý việc "Chỉnh sửa ngân sách"
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState("");

  // TÍNH TOÁN TIẾN ĐỘ NGÂN SÁCH
  // spentPercent: Tỷ lệ % số tiền đã tiêu so với Ngân sách (Ví dụ: Tiêu 5tr / Ngân sách 10tr = 50%)
  const spentPercent = budgetTotal > 0 ? (totalExpense / budgetTotal) * 100 : 0;
  // isOverBudget: Kiểm tra xem đã tiêu VƯỢT quá ngân sách cho phép chưa
  const isOverBudget = totalExpense > budgetTotal && budgetTotal > 0;

  /**
   * Xử lý lưu ngân sách mới vào hệ thống
   */
  const handleBudgetSave = () => {
    const val = Number(budgetInput);
    if (val > 0) {
      setBudgetTotal(val);
    }
    setIsEditingBudget(false); // Đóng ô input sau khi lưu
  };

  /**
   * Hỗ trợ bấm phím Enter để lưu, hoặc Escape để hủy gõ
   */
  const handleBudgetKeyDown = (e) => {
    if (e.key === "Enter") handleBudgetSave();
    if (e.key === "Escape") setIsEditingBudget(false);
  };

  return (
    <div className="w-full flex-1 flex flex-col justify-between">
      
      {/* 
        1. THẺ SỐ DƯ HIỆN TẠI (HERO BALANCE CARD) 
        - Được thiết kế nổi bật với hiệu ứng gradient và bóng đổ shadow
      */}
      <div className="relative overflow-hidden rounded-4xl bg-linear-to-br from-primary via-primary to-primary-deep p-8 shadow-[0_20px_40px_-15px_rgba(79,70,229,0.4)]">
        {/* Các hình tròn trang trí (Decorative glass shapes) tạo hiệu ứng mờ (blur) */}
        <div className="absolute -top-12 -right-12 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-xl" />

        {/* Họa tiết chấm bi chìm (Mesh pattern overlay) */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "24px 24px",
          }}
        ></div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <p className="text-sm font-medium text-white/80 mb-2 tracking-wide uppercase">Số dư hiện tại</p>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-sm">
            {/* Hiển thị dấu trừ (-) nếu balance bị âm (Tiêu nhiều hơn Thu) */}
            {balance >= 0 ? "" : "-"}
            {formatCurrency(Math.abs(balance))}
          </h2>
        </div>
      </div>

      {/* 
        2. HAI THẺ THU NHẬP / CHI TIÊU (INCOME / EXPENSE ROW) 
      */}
      <div className="grid grid-cols-2 gap-5 mt-6 mb-6">
        {/* Thẻ Tổng Thu Nhập */}
        <div className="card-premium p-5 hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-income-bg flex items-center justify-center">
              <svg className="w-6 h-6 text-income" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 11l5-5m0 0l5 5m-5-5v12" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-text-secondary tracking-wide uppercase">Thu nhập</span>
          </div>
          <p className="text-2xl font-extrabold text-text">{formatCurrency(totalIncome)}</p>
        </div>

        {/* Thẻ Tổng Chi Tiêu */}
        <div className="card-premium p-5 hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-expense-bg flex items-center justify-center">
              <svg className="w-6 h-6 text-expense" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 13l-5 5m0 0l-5-5m5 5V6" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-text-secondary tracking-wide uppercase">Chi tiêu</span>
          </div>
          <p className="text-2xl font-extrabold text-text">{formatCurrency(totalExpense)}</p>
        </div>
      </div>

      {/* 
        3. KHỐI THEO DÕI NGÂN SÁCH (BUDGET PROGRESS) 
      */}
      <div className="card-premium p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-bold text-text uppercase tracking-wide">Ngân sách tháng</span>

          {/* Render theo chế độ: Đang chỉnh sửa (Input) hay Hiển thị bình thường (Text) */}
          {isEditingBudget ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                onKeyDown={handleBudgetKeyDown} // Hỗ trợ gõ Enter để lưu
                placeholder="Nhập..."
                className="w-32 px-3 py-1.5 text-sm bg-surface-alt border border-border/50 rounded-xl text-text font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                autoFocus // Tự động trỏ nháy chuột vào ô input khi nó xuất hiện
              />
              <button
                onClick={handleBudgetSave}
                className="px-4 py-1.5 text-xs font-bold text-white bg-primary rounded-xl hover:bg-primary-deep transition-colors cursor-pointer shadow-md shadow-primary/20"
              >
                Lưu
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setBudgetInput(String(budgetTotal)); // Điền sẵn ngân sách cũ vào ô input
                setIsEditingBudget(true); // Mở chế độ chỉnh sửa
              }}
              className="text-sm font-bold text-primary hover:text-primary-deep hover:bg-primary-bg px-3 py-1.5 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
              title="Nhấp để sửa ngân sách"
            >
              {formatCurrency(budgetTotal)}
              {/* Icon cây bút (Edit) */}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
          )}
        </div>

        {/* Thanh Tiến trình (Progress Bar) */}
        <div className="w-full h-4 bg-surface-alt rounded-full overflow-hidden mb-3 shadow-inner">
          <div
            // Đổi màu thanh tiến trình dựa vào tình trạng chi tiêu
            className={`h-full rounded-full transition-all duration-1000 ease-out relative ${
              isOverBudget
                ? "bg-linear-to-r from-expense to-expense-light"  // Vượt 100%: Đỏ
                : spentPercent > 80
                  ? "bg-linear-to-r from-warning to-yellow-400"   // Lớn hơn 80%: Vàng
                  : "bg-linear-to-r from-primary to-primary-light"// An toàn: Tím
            }`}
            // Chiều rộng tối đa là 100% (dù spentPercent có vượt quá 100 đi chăng nữa)
            style={{ width: `${Math.min(spentPercent, 100)}%` }}
          >
            {/* Hiệu ứng chớp sáng lướt qua (Shimmer effect) */}
            <div className="absolute inset-0 bg-white/20 w-full h-full -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
          </div>
        </div>

        {/* Phụ đề dưới thanh tiến trình */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-sm font-semibold text-text">
            {formatCurrency(totalExpense)} <span className="text-text-dim font-medium">đã tiêu</span>
          </span>
          
          <span
            className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${
              isOverBudget
                ? "text-expense bg-expense-bg border-expense/20"
                : "text-primary bg-primary-bg border-primary/20"
            }`}
          >
            {/* Nếu có set ngân sách thì tính %, nếu chưa thì báo "Chưa đặt" */}
            {budgetTotal > 0
              ? isOverBudget
                ? `Vượt ${Math.round(spentPercent - 100)}%`
                : `Đạt ${Math.round(spentPercent)}%`
              : "Chưa đặt ngân sách"}
          </span>
        </div>
      </div>

      {/* 
        Định nghĩa CSS Keyframes ngay trong component để chạy animation Shimmer 
      */}
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%) skewX(-12deg); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
