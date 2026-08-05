import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";

/**
 * Component TransactionForm - Form điền thông tin Giao dịch (Thu / Chi)
 * Quản lý các state đầu vào như: số tiền, loại giao dịch, danh mục, ngày giờ.
 */
const TransactionForm = () => {
  // Lấy dữ liệu danh sách danh mục và hàm thêm giao dịch từ Context
  const { categories, addTransaction } = useFinance();

  // Khởi tạo state cho dữ liệu form
  const [formData, setFormData] = useState({
    amount: "",             // Số tiền
    type: "expense",        // Loại giao dịch: "expense" (Chi tiêu) hoặc "income" (Thu nhập)
    categoryId: "",         // ID của danh mục được chọn
    note: "",               // Ghi chú thêm
    // Mặc định lấy ngày giờ hiện tại, format "YYYY-MM-DDThh:mm" để dùng cho thẻ <input type="datetime-local">
    date: new Date().toISOString().slice(0, 16), 
  });

  // State lưu trữ lỗi validate cho từng field tương ứng (vd: { amount: "Lỗi...", categoryId: "Lỗi..." })
  const [errors, setErrors] = useState({});

  /**
   * Hàm kiểm tra dữ liệu đầu vào (Validation) trước khi lưu
   * @returns {boolean} true nếu hợp lệ, false nếu có lỗi
   */
  const validate = () => {
    const newErrors = {};
    const amount = Number(formData.amount);

    // Kiểm tra số tiền: Không được để trống và phải lớn hơn 0
    if (!formData.amount || amount <= 0) {
      newErrors.amount = "Số tiền phải lớn hơn 0";
    }
    // Kiểm tra danh mục: Phải chọn một danh mục cụ thể
    if (!formData.categoryId) {
      newErrors.categoryId = "Vui lòng chọn danh mục";
    }
    // Kiểm tra ngày tháng
    if (!formData.date) {
      newErrors.date = "Vui lòng chọn ngày";
    }

    setErrors(newErrors);
    
    // Nếu object newErrors không có key nào nghĩa là không có lỗi (trả về true)
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Xử lý sự kiện khi bấm nút "Thêm giao dịch"
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Chặn load lại trang
    
    // Chạy hàm validate, nếu lỗi thì ngắt hàm (return)
    if (!validate()) return;

    // Gửi dữ liệu hợp lệ xuống Context để lưu vào LocalStorage
    addTransaction({
      ...formData,
      amount: Math.abs(Number(formData.amount)), // Đảm bảo số tiền luôn dương
      date: new Date(formData.date).toISOString(), // Chuẩn hóa định dạng ISO 8601
    });

    // Sau khi thêm thành công -> Reset toàn bộ form về trạng thái ban đầu
    setFormData({
      amount: "",
      type: "expense",
      categoryId: "",
      note: "",
      date: new Date().toISOString().slice(0, 16),
    });
    setErrors({});
  };

  /**
   * Hàm helper dùng chung cho các input để cập nhật giá trị vào biến formData
   * @param {string} field Tên trường cần cập nhật (vd: "amount", "categoryId")
   * @param {any} value Giá trị mới
   */
  const handleChange = (field, value) => {
    // Cập nhật State Form Data (Bảo toàn các giá trị cũ bằng spread operator: ...prev)
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    // Nếu trường đang nhập đang có báo lỗi đỏ, thì tự động xóa lỗi đó đi để báo cho người dùng biết
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="card-premium p-6 sm:p-8 w-full flex-1 flex flex-col justify-center">
      {/* Tiêu đề Form */}
      <h2 className="text-xl font-extrabold text-text mb-6 flex items-center gap-3 tracking-tight">
        <div className="w-10 h-10 rounded-xl bg-primary-bg flex items-center justify-center">
          <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
        </div>
        Thêm giao dịch
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Hàng 1: Nút chuyển đổi (Toggle) giữa CHI TIÊU và THU NHẬP */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-surface-alt rounded-[1rem] border border-border/50">
          <button
            type="button"
            onClick={() => handleChange("type", "expense")}
            // CSS động: Thẻ được active sẽ sáng lên và nổi lên như có bóng (shadow)
            className={`py-3 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer ${
              formData.type === "expense"
                ? "bg-white text-expense shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
                : "text-text-muted hover:text-text hover:bg-white/50"
            }`}
          >
            ↓ Chi tiêu
          </button>
          <button
            type="button"
            onClick={() => handleChange("type", "income")}
            className={`py-3 rounded-xl text-sm font-bold transition-all duration-300 cursor-pointer ${
              formData.type === "income"
                ? "bg-white text-income shadow-[0_4px_12px_rgba(0,0,0,0.05)]"
                : "text-text-muted hover:text-text hover:bg-white/50"
            }`}
          >
            ↑ Thu nhập
          </button>
        </div>

        {/* Hàng 2: Số tiền & Chọn danh mục */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Ô nhập Số Tiền */}
          <div>
            <label className="block text-sm font-bold text-text-secondary mb-2">Số tiền (₫)</label>
            <input
              type="number"
              value={formData.amount}
              onChange={(e) => handleChange("amount", e.target.value)}
              placeholder="Nhập số tiền..."
              min="0"
              className={`w-full px-4 py-3.5 bg-surface-alt border rounded-2xl text-text font-bold placeholder:font-normal placeholder:text-text-dim focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all ${
                // Báo lỗi viền đỏ nếu có error.amount
                errors.amount ? "border-expense ring-4 ring-expense/10 bg-white" : "border-border/50"
              }`}
            />
            {errors.amount && <p className="text-xs text-expense mt-1.5 font-semibold">{errors.amount}</p>}
          </div>

          {/* Ô Dropdown Danh mục */}
          <div>
            <label className="block text-sm font-bold text-text-secondary mb-2">Danh mục</label>
            <select
              value={formData.categoryId}
              onChange={(e) => handleChange("categoryId", e.target.value)}
              className={`w-full px-4 py-3.5 bg-surface-alt border rounded-2xl text-text font-semibold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all cursor-pointer appearance-none ${
                errors.categoryId ? "border-expense ring-4 ring-expense/10 bg-white" : "border-border/50"
              } ${!formData.categoryId ? "text-text-dim font-normal" : ""}`}
            >
              <option value="">Chọn danh mục...</option>
              {categories
                // Form giao dịch chỉ cho phép chọn những danh mục Đang Mở (Không bị Archived)
                .filter((cat) => !cat.isArchived)
                .map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
            {errors.categoryId && <p className="text-xs text-expense mt-1.5 font-semibold">{errors.categoryId}</p>}
          </div>
        </div>

        {/* Hàng 3: Ghi chú & Ngày tháng */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-bold text-text-secondary mb-2">Ghi chú</label>
            <input
              type="text"
              value={formData.note}
              onChange={(e) => handleChange("note", e.target.value)}
              placeholder="Mô tả..."
              className="w-full px-4 py-3.5 bg-surface-alt border border-border/50 rounded-2xl text-text focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-text-secondary mb-2">Thời gian</label>
            <input
              type="datetime-local" // Trình duyệt hỗ trợ chọn ngày giờ tự động
              value={formData.date}
              onChange={(e) => handleChange("date", e.target.value)}
              className={`w-full px-4 py-3.5 bg-surface-alt border rounded-2xl text-text font-semibold focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary focus:bg-white transition-all ${
                errors.date ? "border-expense ring-4 ring-expense/10 bg-white" : "border-border/50"
              }`}
            />
            {errors.date && <p className="text-xs text-expense mt-1.5 font-semibold">{errors.date}</p>}
          </div>
        </div>

        {/* Nút Submit lưu dữ liệu */}
        <button
          type="submit"
          className="w-full mt-2 py-4 bg-primary text-white text-base font-extrabold rounded-2xl hover:bg-primary-deep hover:shadow-[0_8px_20px_rgba(79,70,229,0.3)] hover:-translate-y-0.5 transition-all active:scale-[0.98] active:translate-y-0 cursor-pointer"
        >
          ＋ Thêm giao dịch
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
