/**
 * Component ConfirmModal - Hộp thoại xác nhận thao tác (Xóa, Làm mới...)
 * Giao diện hiển thị dưới dạng Popup nằm đè lên trên nội dung hiện tại (overlay).
 *
 * @param {boolean} isOpen - Biến cờ quyết định xem có hiển thị Modal không (true/false)
 * @param {string} title - Tiêu đề của Modal
 * @param {string} message - Lời nhắn cảnh báo chi tiết
 * @param {function} onConfirm - Hàm chạy khi bấm "Xác nhận"
 * @param {function} onCancel - Hàm chạy khi bấm "Hủy bỏ" hoặc click ra ngoài Modal
 */
const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  // Nếu isOpen = false, component sẽ trả về null (không render gì cả ra màn hình)
  if (!isOpen) return null;

  return (
    // fixed inset-0 z-50: Cố định Modal lấp đầy màn hình và luôn nằm trên cùng (z-index: 50)
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      
      {/* 
        Lớp Nền Mờ (Backdrop)
        - Làm tối nền đằng sau để làm nổi bật Modal
        - Bắt sự kiện onClick để cho phép người dùng click ra vùng đen để đóng Modal
      */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onCancel}
      />

      {/* 
        Khối Nội Dung Modal (White Box)
        - relative: Đặt position để nằm đè lên lớp Backdrop
        - zoom-in-95: Hiệu ứng phóng to nhẹ từ 95% lên 100% khi xuất hiện
      */}
      <div className="relative bg-white rounded-3xl p-8 w-full max-w-sm shadow-premium border border-border/50 animate-in zoom-in-95 duration-200">
        
        {/* Icon Cảnh báo (Màu đỏ) */}
        <div className="w-16 h-16 rounded-2xl bg-expense-bg flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-expense" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>

        {/* Tiêu đề & Nội dung */}
        <h3 className="text-xl font-extrabold text-text text-center mb-2 tracking-tight">
          {title || "Xác nhận"}
        </h3>
        <p className="text-sm font-medium text-text-secondary text-center mb-8 leading-relaxed px-2">
          {message || "Bạn có chắc chắn muốn thực hiện thao tác này?"}
        </p>

        {/* Nhóm Nút Bấm: Flex row trên màn hình lớn, Flex col-reverse trên điện thoại */}
        <div className="flex flex-col-reverse sm:flex-row gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3.5 rounded-xl bg-surface-alt text-text-secondary text-sm font-bold hover:bg-surface-hover hover:text-text transition-all active:scale-95 cursor-pointer"
          >
            Hủy bỏ
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3.5 rounded-xl bg-expense text-white text-sm font-bold hover:bg-expense-deep hover:shadow-[0_8px_20px_rgba(239,68,68,0.3)] transition-all active:scale-95 cursor-pointer"
          >
            Xác nhận xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
