import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";
import CategoryForm from "./CategoryForm";
import ConfirmModal from "../shared/ConfirmModal";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

const CategoryList = () => {
  const { categories, categorySpending, selectedMonth, addCategory, updateCategory, deleteCategory, clearCategoryMonthData, filteredTransactions } =
    useFinance();
  const [editingId, setEditingId] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteError, setDeleteError] = useState("");

  const handleAdd = (name, limit) => {
    addCategory(name, limit);
    setShowAddForm(false);
  };

  const handleUpdate = (id) => (name, limit) => {
    updateCategory(id, name, limit);
    setEditingId(null);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    
    const hasTransactionsThisMonth = filteredTransactions.some(t => t.categoryId === deleteTarget);
    
    if (hasTransactionsThisMonth) {
      // Chỉ xóa giao dịch của tháng này (kể cả Thu hay Chi)
      clearCategoryMonthData(deleteTarget, selectedMonth);
    } else {
      // Xóa vĩnh viễn / Ẩn danh mục
      deleteCategory(deleteTarget);
    }
    
    setDeleteTarget(null);
    setDeleteError("");
  };

  const hasTransactionsThisMonthForMessage = deleteTarget 
    ? filteredTransactions.some(t => t.categoryId === deleteTarget) 
    : false;
  const [year, month] = selectedMonth.split("-");
  const modalMessage = hasTransactionsThisMonthForMessage 
    ? `Hành động này sẽ xóa sạch các giao dịch của danh mục này trong tháng ${month}/${year}. Trạng thái sẽ trở về 0đ. Bạn có tiếp tục không?`
    : "Danh mục này sẽ bị ẩn khỏi tháng hiện tại, nhưng lịch sử chi tiêu ở các tháng trước (nếu có) vẫn được giữ nguyên. Bạn chắc chắn chứ?";

  return (
    <div className="card-premium p-6 sm:p-8 w-full flex-1 flex flex-col">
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
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d={showAddForm ? "M6 18L18 6M6 6l12 12" : "M12 6v6m0 0v6m0-6h6m-6 0H6"} />
          </svg>
        </button>
      </div>

      {/* Add Form */}
      {showAddForm && (
        <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-surface-alt border border-border/50 animate-in fade-in slide-in-from-top-2">
          <CategoryForm onSubmit={handleAdd} onCancel={() => setShowAddForm(false)} />
        </div>
      )}

      {/* Category Items */}
      <div className="space-y-4 flex-1 overflow-y-auto pr-2 min-h-[200px] max-h-[360px]">
        {categories
          .filter((cat) => !cat.isArchived || filteredTransactions.some(t => t.categoryId === cat.id))
          .map((cat) => {
          const spent = categorySpending[cat.id] || 0;
          const isOverLimit = cat.limit > 0 && spent > cat.limit;
          const isNearLimit = cat.limit > 0 && spent > cat.limit * 0.8 && !isOverLimit;
          const spentPercent = cat.limit > 0 ? Math.min((spent / cat.limit) * 100, 100) : 0;

          if (editingId === cat.id) {
            return (
              <div key={cat.id} className="p-4 sm:p-5 rounded-2xl bg-primary-bg border border-primary/20 animate-in fade-in">
                <CategoryForm
                  initialData={cat}
                  onSubmit={handleUpdate(cat.id)}
                  onCancel={() => setEditingId(null)}
                />
              </div>
            );
          }

          return (
            <div
              key={cat.id}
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
                  {isOverLimit && (
                    <span className="text-[11px] font-extrabold text-white bg-expense px-2.5 py-1 rounded-full shadow-sm tracking-wide">
                      VƯỢT HẠN MỨC
                    </span>
                  )}
                  {isNearLimit && (
                    <span className="text-[11px] font-extrabold text-warning-700 bg-warning-200 px-2.5 py-1 rounded-full tracking-wide">
                      SẮP ĐẠT HẠN MỨC
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => setEditingId(cat.id)}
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
                      setDeleteTarget(cat.id);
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

              {cat.limit > 0 && (
                <div className={`w-full h-2.5 rounded-full overflow-hidden shadow-inner ${isOverLimit ? "bg-white/50" : "bg-surface-alt"}`}>
                  <div
                    className={`h-full rounded-full transition-all duration-700 ease-out relative ${
                      isOverLimit
                        ? "bg-expense"
                        : isNearLimit
                        ? "bg-warning"
                        : "bg-primary"
                    }`}
                    style={{ width: `${spentPercent}%` }}
                  >
                     {/* Glow effect on the tip if near or over limit */}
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

      <ConfirmModal
        isOpen={!!deleteTarget}
        title={hasTransactionsThisMonthForMessage ? "Làm mới danh mục (Tháng này)" : "Ẩn/Xóa danh mục"}
        message={modalMessage}
        onConfirm={handleDelete}
        onCancel={() => {
          setDeleteTarget(null);
          setDeleteError("");
        }}
      />
    </div>
  );
};

export default CategoryList;
