const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onCancel}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl p-8 w-full max-w-sm shadow-premium border border-border/50 animate-in zoom-in-95 duration-200">
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-expense-bg flex items-center justify-center mx-auto mb-5">
          <svg className="w-8 h-8 text-expense" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>

        <h3 className="text-xl font-extrabold text-text text-center mb-2 tracking-tight">
          {title || "Xác nhận"}
        </h3>
        <p className="text-sm font-medium text-text-secondary text-center mb-8 leading-relaxed px-2">
          {message || "Bạn có chắc chắn muốn thực hiện thao tác này?"}
        </p>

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
