import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";
import ConfirmModal from "../shared/ConfirmModal";

/**
 * Hàm hỗ trợ định dạng số tiền (Ví dụ: 1000000 -> "1.000.000₫")
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

/**
 * Hàm hỗ trợ định dạng ngày tháng (Ví dụ: "2026-08-16T15:00:00Z" -> "16/08/2026 22:00")
 */
const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return d.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Component TransactionList - Hiển thị danh sách Giao dịch trong tháng hiện tại.
 */
const TransactionList = () => {
  // Lấy danh sách giao dịch đã được lọc theo tháng từ Context
  const { filteredTransactions, categories, deleteTransaction } = useFinance();
  
  // State lưu trữ ID của giao dịch đang chuẩn bị bị xóa (để hiển thị modal xác nhận)
  const [deleteTarget, setDeleteTarget] = useState(null);

  /**
   * Truy xuất tên danh mục từ ID. 
   * Nếu danh mục đã bị xóa vĩnh viễn (không tìm thấy), sẽ hiển thị "Không rõ".
   */
  const getCategoryName = (categoryId) => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat ? cat.name : "Không rõ";
  };

  /**
   * Gọi hàm xóa giao dịch từ Context khi người dùng xác nhận trên Modal
   */
  const handleDelete = () => {
    if (deleteTarget) {
      deleteTransaction(deleteTarget);
      setDeleteTarget(null); // Đóng modal sau khi xóa
    }
  };

  // MÀN HÌNH TRỐNG: Hiển thị giao diện này nếu tháng chưa có giao dịch nào
  if (filteredTransactions.length === 0) {
    return (
      <div className="card-premium p-10 text-center flex flex-col items-center justify-center min-h-[300px]">
        <div className="w-16 h-16 rounded-[2rem] bg-surface-alt flex items-center justify-center mb-4">
          {/* Biểu tượng (Icon) trống rỗng */}
          <svg className="w-8 h-8 text-text-dim" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <p className="text-base font-bold text-text-secondary">Chưa có giao dịch nào</p>
        <p className="text-sm text-text-dim mt-1">Hãy thêm giao dịch đầu tiên của tháng</p>
      </div>
    );
  }

  // MÀN HÌNH CHÍNH: Render danh sách các giao dịch
  return (
    <div className="card-premium p-6 sm:p-8 w-full flex-1 flex flex-col">
      {/* Phần Tiêu đề Component */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-extrabold text-text flex items-center gap-3 tracking-tight">
          <div className="w-10 h-10 rounded-xl bg-primary-bg flex items-center justify-center">
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          Lịch sử giao dịch
        </h2>
        {/* Bong bóng hiển thị tổng số lượng giao dịch trong tháng */}
        <span className="text-sm font-bold text-text-secondary bg-surface-alt px-3 py-1.5 rounded-xl">
          {filteredTransactions.length}
        </span>
      </div>

      {/* 
        Danh sách giao dịch (Có scrollbar)
        flex-1: Kéo giãn để lấp đầy không gian trống
        overflow-y-auto: Hiển thị thanh cuộn dọc khi danh sách quá dài
        max-h-[360px]: Khống chế chiều cao tối đa không cho quá 360px
      */}
      <div className="space-y-2 flex-1 overflow-y-auto pr-2 min-h-[200px] max-h-[360px]">
        {filteredTransactions.map((tx) => (
          <div
            key={tx.id} // Bắt buộc phải có key duy nhất khi dùng hàm map()
            // Hiệu ứng hover nổi nhẹ lên trên (hover:-translate-y-0.5)
            className="flex items-center gap-4 p-4 rounded-[1.25rem] bg-white border border-transparent hover:border-border hover:shadow-md transition-all duration-300 group hover:-translate-y-0.5"
          >
            {/* Cột 1: Icon mũi tên chỉ Loại giao dịch */}
            <div
              className={`w-12 h-12 rounded-[1rem] flex items-center justify-center shrink-0 ${
                tx.type === "income" ? "bg-income-bg" : "bg-expense-bg"
              }`}
            >
              {tx.type === "income" ? (
                // Mũi tên Thu nhập (Màu xanh lá)
                <svg className="w-6 h-6 text-income" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 11l5-5m0 0l5 5m-5-5v12" />
                </svg>
              ) : (
                // Mũi tên Chi tiêu (Màu đỏ)
                <svg className="w-6 h-6 text-expense" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 13l-5 5m0 0l-5-5m5 5V6" />
                </svg>
              )}
            </div>

            {/* Cột 2: Chi tiết (Tên danh mục, Ghi chú, Thời gian) */}
            <div className="flex-1 min-w-0">
              <p className="text-base font-bold text-text truncate">
                {getCategoryName(tx.categoryId)}
              </p>
              {/* Chỉ render ghi chú nếu user có nhập ghi chú */}
              {tx.note && (
                <p className="text-sm font-medium text-text-muted truncate mt-0.5">{tx.note}</p>
              )}
              <p className="text-xs font-semibold text-text-dim mt-1">
                {formatDate(tx.date)}
              </p>
            </div>

            {/* Cột 3: Số tiền */}
            <p
              className={`text-lg font-black shrink-0 ${
                tx.type === "income" ? "text-income" : "text-expense"
              }`}
            >
              {/* Thêm dấu + hoặc - tùy loại giao dịch */}
              {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount)}
            </p>

            {/* Cột 4: Nút Xóa (Bình thường bị ẩn, chỉ hiện ra khi người dùng hover vào dòng giao dịch) */}
            <button
              onClick={() => setDeleteTarget(tx.id)} // Truyền ID vào State để kích hoạt Modal
              className="w-10 h-10 rounded-xl flex items-center justify-center text-text-dim opacity-0 group-hover:opacity-100 hover:bg-expense-bg hover:text-expense transition-all cursor-pointer shrink-0 ml-1"
              aria-label="Xóa giao dịch"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ))}
      </div>

      {/* Modal Cảnh báo Xóa */}
      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Xóa giao dịch"
        message="Giao dịch này sẽ bị xóa vĩnh viễn và số liệu sẽ được cập nhật lại ngay lập tức."
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default TransactionList;
