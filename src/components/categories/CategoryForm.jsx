import { useState } from "react";

const CategoryForm = ({ onSubmit, initialData, onCancel }) => {
  const [name, setName] = useState(initialData?.name || "");
  const [limit, setLimit] = useState(initialData?.limit?.toString() || "");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Tên danh mục không được để trống");
      return;
    }

    onSubmit(trimmedName, Number(limit) || 0);
    setName("");
    setLimit("");
    setError("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
           <label className="block text-xs font-bold text-text-secondary mb-1.5 ml-1">Tên danh mục</label>
           <input
             type="text"
             value={name}
             onChange={(e) => {
               setName(e.target.value);
               if (error) setError("");
             }}
             placeholder="Ví dụ: Ăn uống, Mua sắm..."
             className={`w-full px-4 py-3 bg-white border rounded-xl text-text text-sm font-semibold placeholder:font-normal placeholder:text-text-dim focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary transition-all shadow-sm ${
               error ? "border-expense ring-4 ring-expense/10" : "border-border/50"
             }`}
           />
        </div>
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

      {error && <p className="text-sm text-expense font-bold px-1">{error}</p>}

      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          className="px-6 py-3 bg-primary text-white text-sm font-bold rounded-xl hover:bg-primary-deep hover:shadow-[0_8px_20px_rgba(79,70,229,0.25)] transition-all active:scale-95 cursor-pointer"
        >
          {initialData ? "Lưu thay đổi" : "＋ Thêm danh mục"}
        </button>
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
