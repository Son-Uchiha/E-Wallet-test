import { useState } from "react";
import { useFinance } from "../../context/FinanceContext";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

const Dashboard = () => {
  const { totalIncome, totalExpense, balance, budgetTotal, setBudgetTotal } = useFinance();
  const [isEditingBudget, setIsEditingBudget] = useState(false);
  const [budgetInput, setBudgetInput] = useState("");

  const spentPercent = budgetTotal > 0 ? (totalExpense / budgetTotal) * 100 : 0;
  const isOverBudget = totalExpense > budgetTotal && budgetTotal > 0;

  const handleBudgetSave = () => {
    const val = Number(budgetInput);
    if (val > 0) {
      setBudgetTotal(val);
    }
    setIsEditingBudget(false);
  };

  const handleBudgetKeyDown = (e) => {
    if (e.key === "Enter") handleBudgetSave();
    if (e.key === "Escape") setIsEditingBudget(false);
  };

  return (
    <div className=" w-full flex-1 flex flex-col justify-between">
      {/* Hero Balance Card */}
      <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-primary via-primary to-primary-deep p-8 shadow-[0_20px_40px_-15px_rgba(79,70,229,0.4)]">
        {/* Decorative glass shapes */}
        <div className="absolute -top-12 -right-12 w-56 h-56 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/5 rounded-full blur-xl" />

        {/* Mesh pattern overlay */}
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
            {balance >= 0 ? "" : "-"}
            {formatCurrency(Math.abs(balance))}
          </h2>
        </div>
      </div>

      {/* Income / Expense Row */}
      <div className="grid grid-cols-2 gap-5">
        <div className="card-premium p-5 hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-income-bg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-income"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 11l5-5m0 0l5 5m-5-5v12" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-text-secondary tracking-wide uppercase">Thu nhập</span>
          </div>
          <p className="text-2xl font-extrabold text-text">{formatCurrency(totalIncome)}</p>
        </div>

        <div className="card-premium p-5 hover:-translate-y-1 transition-transform duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-expense-bg flex items-center justify-center">
              <svg
                className="w-6 h-6 text-expense"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 13l-5 5m0 0l-5-5m5 5V6" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-text-secondary tracking-wide uppercase">Chi tiêu</span>
          </div>
          <p className="text-2xl font-extrabold text-text">{formatCurrency(totalExpense)}</p>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="card-premium p-6">
        <div className="flex items-center justify-between ">
          <span className="text-sm font-bold text-text uppercase tracking-wide">Ngân sách tháng</span>

          {isEditingBudget ? (
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={budgetInput}
                onChange={(e) => setBudgetInput(e.target.value)}
                onKeyDown={handleBudgetKeyDown}
                placeholder="Nhập..."
                className="w-32 px-3 py-1.5 text-sm bg-surface-alt border border-border/50 rounded-xl text-text font-semibold focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                autoFocus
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
                setBudgetInput(String(budgetTotal));
                setIsEditingBudget(true);
              }}
              className="text-sm font-bold text-primary hover:text-primary-deep hover:bg-primary-bg px-3 py-1.5 rounded-xl transition-colors cursor-pointer flex items-center gap-1.5"
            >
              {formatCurrency(budgetTotal)}
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-surface-alt rounded-full overflow-hidden mb-3 shadow-inner">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-out relative ${
              isOverBudget
                ? "bg-linear-to-r from-expense to-expense-light"
                : spentPercent > 80
                  ? "bg-linear-to-r from-warning to-yellow-400"
                  : "bg-linear-to-r from-primary to-primary-light"
            }`}
            style={{ width: `${Math.min(spentPercent, 100)}%` }}
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-white/20 w-full h-full -skew-x-12 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
          </div>
        </div>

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
            {budgetTotal > 0
              ? isOverBudget
                ? `Vượt ${Math.round(spentPercent - 100)}%`
                : `Đạt ${Math.round(spentPercent)}%`
              : "Chưa đặt ngân sách"}
          </span>
        </div>
      </div>

      {/* Required keyframes for shimmer */}
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%) skewX(-12deg); }
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
