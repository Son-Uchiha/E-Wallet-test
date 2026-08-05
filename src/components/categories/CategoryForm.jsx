import { useState } from "react";

/**
 * Component CategoryForm - Form dùng để Thêm mới hoặc Chỉnh sửa danh mục.
 * Nhận vào 3 props:
 * - onSubmit: Hàm callback được gọi khi người dùng bấm Lưu (truyền tên và hạn mức lên component cha).
 * - initialData: Dữ liệu khởi tạo (nếu có) khi form ở chế độ "Chỉnh sửa". Nếu truyền null/undefined thì là chế độ "Thêm mới".
 * - onCancel: Hàm callback được gọi khi người dùng bấm nút Hủy.
 */
const CategoryForm = ({ onSubmit, initialData, onCancel }) => {
  // Khởi tạo state với dữ liệu cũ (nếu đang sửa) hoặc rỗng (nếu thêm mới)
  const [name, setName] = useState(initialData?.name || "");
  const [limit, setLimit] = useState(initialData?.limit?.toString() || "");
  const [error, setError] = useState("");

  /**
   * Xử lý sự kiện khi submit form
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Chặn hành vi load lại trang mặc định của thẻ <form>
    
    // Loại bỏ khoảng trắng ở 2 đầu của tên danh mục
    const trimmedName = name.trim();

    // Validation (Kiểm tra dữ liệu): Tên danh mục là bắt buộc
    if (!trimmedName) {
      setError("Tên danh mục không được để trống");
      return;
    }

    // Gọi hàm onSubmit từ component cha truyền xuống
    // Chuyển đổi limit từ chuỗi (string) sang số (number). Nếu rỗng thì mặc định là 0 (Không giới hạn)
    onSubmit(trimmedName, Number(limit) || 0);
    
    // Reset form về trạng thái ban đầu sau khi thành công
    setName("");
    setLimit("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Trường nhập: Tên danh mục */}
        <div className="flex-1">
           <label className="block text-xs font-bold text-text-secondary mb-1.5 ml-1">Tên danh mục</label>
           <input
             type="text"
             value={name}
             onChange={(e) => {
               setName(e.target.value);
               // Tự động xóa dòng báo lỗi màu đỏ ngay khi người dùng bắt đầu gõ chữ lại
               if (error) setError("");
             }}
             placeholder="Ví dụ: Ăn uống, Mua sắm..."
             // Nếu có lỗi (error != "") thì viền ô input chuyển sang màu đỏ (border-expense)
             className={`w-full px-4 py-3 bg-white border rounded-xl text-text text-sm font-semibold placeholder:font-normal placeholder:text-text-dim focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm ${
               error ? "border-expense ring-4 ring-expense/10" : "border-border/50"
             }`}
           />
        </div>
        
        {/* Trường nhập: Hạn mức chi tiêu */}
        <div className="w-full sm:w-40">
           <label className="block text-xs font-bold text-text-secondary mb-1.5 ml-1">Hạn mức (₫)</label>
           <input
             type="number"
             value={limit}
             onChange={(e) => setLimit(e.target.value)}
             placeholder="Không giới hạn"
             min="0"
             className="w-full px-4 py-3 bg-white border border-border/50 rounded-xl text-text text-sm font-semibold placeholder:font-normal placeholder:text-text-dim focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm"
           />
        </div>
      </div>

      {/* Thông báo lỗi (chỉ hiển thị khi biến error có dữ liệu) */}
      {error && <p className="text-sm text-expense font-bold px-1">{error}</p>}

      {/* Nhóm nút bấm: Lưu / Hủy */}
      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          className="px-6 py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-deep hover:shadow-[0_8px_20px_rgba(79,70,229,0.25)] transition-all active:scale-95 cursor-pointer"
        >
          {/* Tùy biến text nút bấm dựa trên việc form đang ở chế độ Sửa (initialData) hay Thêm */}
          {initialData ? "Lưu thay đổi" : "＋ Thêm danh mục"}
        </button>
        
        {/* Nút Hủy chỉ xuất hiện nếu Component cha truyền vào prop onCancel */}
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 bg-white border border-border/50 text-text-secondary text-sm font-bold rounded-xl hover:bg-surface-alt hover:text-text transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            Hủy
          </button>
        )}
      </div>
    </form>
  );
};

export default CategoryForm;
