import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";
import CategoryForm from "./CategoryForm";
import ConfirmModal from "../shared/ConfirmModal";

/**
 * Hàm định dạng tiền tệ (Utility function)
 * Chuyển số 1000000 thành chuỗi "1.000.000₫" theo chuẩn Việt Nam
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

/**
 * Component CategoryList - Hiển thị danh sách các danh mục chi tiêu/thu nhập.
 * Bao gồm cả chức năng Thêm mới, Chỉnh sửa, và Xóa danh mục.
 */
const CategoryList = () => {
  // Lấy dữ liệu và các hàm thao tác từ FinanceContext (Tầng quản lý State)
  const { 
    categories, 
    categorySpending, 
    selectedMonth, 
    addCategory, 
    updateCategory, 
    deleteCategory, 
    clearCategoryMonthData, 
    filteredTransactions 
  } = useFinance();

  // State quản lý giao diện nội bộ của Component
  const [editingId, setEditingId] = useState(null); // Lưu ID của danh mục đang được bấm "Sửa"
  const [showAddForm, setShowAddForm] = useState(false); // Ẩn/Hiện form "Thêm mới"
  const [deleteTarget, setDeleteTarget] = useState(null); // Lưu ID của danh mục chuẩn bị bị "Xóa"
  const [deleteError, setDeleteError] = useState("");

  /**
   * Xử lý khi Form Thêm Mới được Submit
   */
  const handleAdd = (name, limit) => {
    addCategory(name, limit);
    setShowAddForm(false); // Đóng form sau khi thêm thành công
  };

  /**
   * Xử lý khi Form Chỉnh Sửa được Submit
   * Kỹ thuật Currying: Hàm trả về một hàm khác. Giúp gài sẵn tham số `id`.
   */
  const handleUpdate = (id) => (name, limit) => {
    updateCategory(id, name, limit);
    setEditingId(null); // Thoát khỏi chế độ Edit
  };

  /**
   * Xử lý hành động XÓA danh mục sau khi người dùng bấm Xác Nhận (Confirm)
   */
  const handleDelete = () => {
    if (!deleteTarget) return;
    
    // Kiểm tra xem trong THÁNG HIỆN TẠI, danh mục này đã có giao dịch nào chưa
    const hasTransactionsThisMonth = filteredTransactions.some(t => t.categoryId === deleteTarget);
    
    if (hasTransactionsThisMonth) {
      // Nếu có: Chỉ xóa toàn bộ giao dịch của danh mục này trong tháng hiện tại (Reset về 0đ)
      clearCategoryMonthData(deleteTarget, selectedMonth);
    } else {
      // Nếu không có: Tiến hành Xóa vĩnh viễn (hoặc Xóa mềm) tùy theo logic trong FinanceContext
      deleteCategory(deleteTarget);
    }
    
    // Đóng Popup Confirm
    setDeleteTarget(null);
    setDeleteError("");
  };

  // ==========================================
  // XÂY DỰNG NỘI DUNG CẢNH BÁO CHO POPUP XÓA
  // ==========================================
  const hasTransactionsThisMonthForMessage = deleteTarget 
    ? filteredTransactions.some(t => t.categoryId === deleteTarget) 
    : false;
  const [year, month] = selectedMonth.split("-");
  
  // Thông báo sẽ thay đổi tùy thuộc vào việc danh mục đã có giao dịch trong tháng hay chưa
  const modalMessage = hasTransactionsThisMonthForMessage 
    ? `Hành động này sẽ xóa sạch các giao dịch của danh mục này trong tháng ${month}/${year}. Trạng thái sẽ trở về 0đ. Bạn có tiếp tục không?`
    : "Danh mục này sẽ bị ẩn khỏi tháng hiện tại, nhưng lịch sử chi tiêu ở các tháng trước (nếu có) vẫn được giữ nguyên. Bạn chắc chắn chứ?";

  return (
    <div className="card-premium p-6 sm:p-8 w-full flex-1 flex flex-col">
      {/* Tiêu đề Component và Nút mở form Thêm mới */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-extrabold text-text flex items-center gap-3 tracking-tight">
          <div className="w-10 h-10 rounded-xl bg-primary-bg flex items-center justify-center">
            <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" />
            </svg>
          </div>
          Danh mục chi tiêu
        </h2>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
            showAddForm
              ? "bg-expense-bg text-expense hover:bg-expense/20"
              : "bg-primary-bg text-primary hover:bg-primary/20 hover:scale-105"
          }`}
          aria-label={showAddForm ? "Đóng" : "Thêm danh mục"}
        >
          {/* Đổi Icon dấu + (Thêm) và dấu X (Đóng) */}
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={showAddForm ? "M6 18L18 6M6 6l12 12" : "M12 6v6m0 0v6m0-6h6m-6 0H6"} />
          </svg>
        </button>
      </div>

      {/* Hiển thị form thêm mới nếu biến showAddForm là true */}
      {showAddForm && (
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-surface-alt border border-border/50 animate-in fade-in slide-in-from-top-2">
          <CategoryForm onSubmit={handleAdd} onCancel={() => setShowAddForm(false)} />
        </div>
      )}

      {/* Danh sách các danh mục - Có thanh cuộn nếu quá dài */}
      <div className="space-y-4 flex-1 overflow-y-auto pr-2 min-h-[200px] max-h-[360px]">
        {categories
          /* 
            LỌC DANH MỤC: 
            Chỉ hiển thị các danh mục chưa bị xóa (isArchived = false)
            HOẶC các danh mục đã bị xóa nhưng CÓ PHÁT SINH GIAO DỊCH trong tháng này (để giữ liệu không bị ảo)
          */
          .filter((cat) => !cat.isArchived || filteredTransactions.some(t => t.categoryId === cat.id))
          .map((cat) => {
            
          // TÍNH TOÁN CÁC CHỈ SỐ CỦA DANH MỤC
          const spent = categorySpending[cat.id] || 0;
          const isOverLimit = cat.limit > 0 && spent > cat.limit;
          const isNearLimit = cat.limit > 0 && spent > cat.limit * 0.8 && !isOverLimit; // Cảnh báo khi tiêu > 80% hạn mức
          const spentPercent = cat.limit > 0 ? Math.min((spent / cat.limit) * 100, 100) : 0; // Tính % (tối đa 100)

          // NẾU DANH MỤC NÀY ĐANG ĐƯỢC BẤM NÚT "SỬA" -> Hiển thị Component Form thay cho Component Thẻ
          if (editingId === cat.id) {
            return (
              <div key={cat.id} className="p-4 sm:p-5 rounded-2xl bg-primary-bg border border-primary/20 animate-in fade-in">
                <CategoryForm
                  initialData={cat}
                  onSubmit={handleUpdate(cat.id)} // Gài sẵn ID vào hàm Submit
                  onCancel={() => setEditingId(null)}
                />
              </div>
            );
          }

          // GIAO DIỆN HIỂN THỊ CỦA MỘT THẺ DANH MỤC (Normal Mode)
          return (
            <div
              key={cat.id}
              // Thay đổi màu thẻ tùy theo tình trạng chi tiêu (Bình thường / Vàng / Đỏ)
              className={`p-5 rounded-2xl border transition-all duration-300 group hover:-translate-y-0.5 ${
                isOverLimit
                  ? "bg-expense-bg border-expense/20 hover:shadow-[0_8px_20px_rgba(239,68,68,0.1)]"
                  : isNearLimit
                  ? "bg-warning-bg border-warning/20 hover:shadow-[0_8px_20px_rgba(245,158,11,0.1)]"
                  : "bg-white border-border/50 hover:border-border hover:shadow-[0_8px_20px_rgba(0,0,0,0.03)]"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-base font-bold text-text">{cat.name}</span>
                  {/* Nhãn cảnh báo "Vượt hạn mức" */}
                  {isOverLimit && (
                    <span className="text-[11px] font-extrabold text-white bg-expense px-2.5 py-1 rounded-full shadow-sm tracking-wide">
                      VƯỢT HẠN MỨC
                    </span>
                  )}
                  {/* Nhãn cảnh báo "Sắp đạt hạn mức" */}
                  {isNearLimit && (
                    <span className="text-[11px] font-extrabold text-warning-700 bg-warning-200 px-2.5 py-1 rounded-full tracking-wide">
                      SẮP ĐẠT HẠN MỨC
                    </span>
                  )}
                </div>
                
                {/* Các nút hành động (Sửa / Xóa) - Ẩn theo mặc định, chỉ hiện ra khi rê chuột (hover) vào thẻ */}
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditingId(cat.id)} // Kích hoạt trạng thái sửa
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-text-muted hover:text-primary hover:bg-primary-bg transition-colors cursor-pointer"
                    aria-label="Sửa"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => {
                      setDeleteError("");
                      setDeleteTarget(cat.id); // Kích hoạt Popup Xóa
                    }}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-text-muted hover:text-expense hover:bg-expense-bg transition-colors cursor-pointer"
                    aria-label="Xóa"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Thông tin số tiền (Đã chi / Hạn mức) */}
              <div className="flex items-center justify-between text-sm mb-3">
                <span className="text-text-secondary font-medium">
                  Đã chi:{" "}
                  <span className={`font-black ${isOverLimit ? "text-expense" : "text-text"}`}>
                    {formatCurrency(spent)}
                  </span>
                </span>
                {cat.limit > 0 && (
                  <span className="text-text-muted font-medium">
                    Hạn mức: {formatCurrency(cat.limit)}
                  </span>
                )}
              </div>

              {/* Thanh Tiến Trình (Progress Bar) - Chỉ hiển thị nếu danh mục có thiết lập hạn mức */}
              {cat.limit > 0 && (
                <div className={`w-full h-2.5 rounded-full overflow-hidden shadow-inner ${isOverLimit ? "bg-white/50" : "bg-surface-alt"}`}>
                  <div
                    // Chiều rộng của dải màu phụ thuộc vào biến spentPercent tính ở phía trên
                    className={`h-full rounded-full transition-all duration-700 ease-out relative ${
                      isOverLimit
                        ? "bg-expense"  // Màu đỏ nếu vượt hạn mức
                        : isNearLimit
                        ? "bg-warning"  // Màu vàng nếu sắp vượt hạn mức
                        : "bg-primary"  // Màu tím nếu an toàn
                    }`}
                    style={{ width: `${spentPercent}%` }}
                  >
                     {/* Hiệu ứng chớp sáng ở đầu thanh tiến trình */}
                     {(isNearLimit || isOverLimit) && (
                       <div className="absolute top-0 right-0 bottom-0 w-4 bg-white/40 rounded-full blur-[2px]"></div>
                     )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Component Popup Xác nhận Xóa */}
      <ConfirmModal
        isOpen={!!deleteTarget} // Mở Popup nếu biến deleteTarget có ID
        title={hasTransactionsThisMonthForMessage ? "Làm mới danh mục (Tháng này)" : "Ẩn/Xóa danh mục"}
        message={modalMessage}
        onConfirm={handleDelete}
        onCancel={() => {
          setDeleteTarget(null); // Đóng Popup bằng cách xóa ID khỏi biến
          setDeleteError("");
        }}
      />
    </div>
  );
};

export default CategoryList;
