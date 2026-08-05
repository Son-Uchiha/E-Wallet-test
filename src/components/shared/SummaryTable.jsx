import { useMemo } from "react";
import { useFinance, getPreviousMonth } from "../../context/FinanceContext";

/**
 * Hàm hỗ trợ định dạng số tiền (Ví dụ: 1000000 -> "1.000.000₫")
 */
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("vi-VN").format(amount) + "₫";
};

const MONTH_NAMES = [
  "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
  "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12",
];

/**
 * Hàm chuyển đổi chuỗi "2026-08" thành "Tháng 8/2026"
 */
const formatMonthLabel = (monthKey) => {
  const [year, month] = monthKey.split("-").map(Number);
  return `${MONTH_NAMES[month - 1]}/${year}`;
};

/**
 * Component SummaryTable - Bảng Báo Cáo Tổng Hợp
 * So sánh biến động chi tiêu và thu nhập giữa tháng hiện tại và tháng trước đó.
 */
const SummaryTable = () => {
  // Lấy các dữ liệu và hàm cần thiết từ Context
  const { categories, selectedMonth, getMonthSpending, getMonthIncome } = useFinance();

  // Tính toán Tháng So Sánh (Tháng liền kề trước đó). Dùng useMemo để không phải tính lại liên tục.
  const compareMonth = useMemo(() => getPreviousMonth(selectedMonth), [selectedMonth]);

  // Lấy dữ liệu chi tiêu và thu nhập của Tháng Hiện Tại (currentData) và Tháng Trước (prevData)
  const currentData = useMemo(() => getMonthSpending(selectedMonth), [getMonthSpending, selectedMonth]);
  const prevData = useMemo(() => getMonthSpending(compareMonth), [getMonthSpending, compareMonth]);
  
  const currentIncome = useMemo(() => getMonthIncome(selectedMonth), [getMonthIncome, selectedMonth]);
  const prevIncome = useMemo(() => getMonthIncome(compareMonth), [getMonthIncome, compareMonth]);

  /**
   * Component phụ (Sub-component) dùng để render Huy Hiệu (Badge) Biến Động (Tăng/Giảm)
   * Tách ra nhỏ như thế này giúp code bảng bên dưới gọn gàng hơn.
   */
  const DiffBadge = ({ current, previous, incomeMode = false }) => {
    const diff = current - previous;
    
    // Nếu chi tiêu/thu nhập không thay đổi (bằng nhau)
    if (diff === 0) return <span className="text-text-dim font-medium">—</span>;

    const isPositive = diff > 0;
    
    // Xác định màu sắc tùy theo logic:
    // Thu nhập (incomeMode): Tăng (Positive) = Tốt (Màu xanh), Giảm = Xấu (Màu đỏ)
    // Chi tiêu (!incomeMode): Tăng = Xấu (Màu đỏ), Giảm = Tốt (Màu xanh)
    const colorClass = incomeMode
      ? isPositive ? "text-income bg-income-bg" : "text-expense bg-expense-bg"
      : isPositive ? "text-expense bg-expense-bg" : "text-income bg-income-bg";

    return (
      <span className={`inline-flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-full ${colorClass}`}>
        {/* Render Icon Mũi tên Lên / Xuống tương ứng */}
        {isPositive ? (
          <svg className="w-3 h-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18" />
          </svg>
        ) : (
          <svg className="w-3 h-3 stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
          </svg>
        )}
        {formatCurrency(Math.abs(diff))}
      </span>
    );
  };

  return (
    <div className="card-premium p-6 sm:p-8">
      {/* Khối Tiêu đề */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-primary-bg flex items-center justify-center shrink-0">
          <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-text tracking-tight">Báo cáo Tổng hợp</h2>
          <p className="text-sm font-medium text-text-secondary mt-1">
            So sánh biến động chi tiêu giữa <span className="font-bold text-text">{formatMonthLabel(selectedMonth)}</span> và <span className="font-bold text-text">{formatMonthLabel(compareMonth)}</span>
          </p>
        </div>
      </div>

      {/* Bảng Dữ liệu */}
      <div className="overflow-x-auto rounded-2xl border border-border/50 shadow-sm">
        <table className="w-full text-sm text-left">
          
          {/* Header Bảng (Tên các cột) */}
          <thead className="bg-surface-alt text-text-secondary uppercase text-[11px] font-extrabold tracking-wider">
            <tr>
              <th className="py-4 px-5 rounded-tl-2xl">Danh mục</th>
              <th className="py-4 px-5 text-right">{formatMonthLabel(compareMonth)}</th>
              <th className="py-4 px-5 text-right text-primary">{formatMonthLabel(selectedMonth)}</th>
              <th className="py-4 px-5 text-right rounded-tr-2xl">Biến động</th>
            </tr>
          </thead>
          
          {/* Body Bảng (Nội dung) */}
          <tbody className="divide-y divide-border/50">
            
            {/* Dòng Tổng Thu Nhập (Chỉ hiển thị nếu có thu nhập trong 1 trong 2 tháng) */}
            {(currentIncome > 0 || prevIncome > 0) && (
              <tr className="bg-income-bg/30 hover:bg-income-bg/60 transition-colors">
                <td className="py-4 px-5 font-bold text-income flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-income"></div>
                  Tổng Thu Nhập
                </td>
                {/* tabular-nums giúp các chữ số có độ rộng bằng nhau (monospaced numbers), thẳng hàng đẹp hơn */}
                <td className="py-4 px-5 text-right font-medium text-text-muted tabular-nums">
                  {formatCurrency(prevIncome)}
                </td>
                <td className="py-4 px-5 text-right font-bold text-income tabular-nums">
                  {formatCurrency(currentIncome)}
                </td>
                <td className="py-4 px-5 text-right">
                  {/* Sử dụng Component DiffBadge để render huy hiệu tăng giảm, incomeMode = true */}
                  <DiffBadge current={currentIncome} previous={prevIncome} incomeMode />
                </td>
              </tr>
            )}

            {/* Render các dòng Danh mục Chi tiêu */}
            {categories.map((cat) => {
              // Lấy số tiền đã tiêu của danh mục này trong tháng Hiện Tại và tháng Trước
              const cur = currentData.spending[cat.id] || 0;
              const prev = prevData.spending[cat.id] || 0;

              // Nếu cả 2 tháng đều không phát sinh chi tiêu cho danh mục này, ẩn luôn khỏi bảng báo cáo
              if (cur === 0 && prev === 0) return null;

              return (
                <tr key={cat.id} className="bg-white hover:bg-surface-alt/50 transition-colors group">
                  <td className="py-4 px-5 font-bold text-text">{cat.name}</td>
                  <td className="py-4 px-5 text-right font-medium text-text-muted tabular-nums group-hover:text-text-secondary transition-colors">
                    {formatCurrency(prev)}
                  </td>
                  <td className="py-4 px-5 text-right font-black text-text tabular-nums">
                    {formatCurrency(cur)}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <DiffBadge current={cur} previous={prev} />
                  </td>
                </tr>
              );
            })}

            {/* Dòng Cuối cùng: Tổng Chi Tiêu Của Tháng */}
            <tr className="bg-surface-alt border-t-2 border-border/80">
              <td className="py-5 px-5 font-black text-text uppercase tracking-wide rounded-bl-2xl">Tổng Chi Tiêu</td>
              <td className="py-5 px-5 text-right font-bold text-text-muted tabular-nums">
                {formatCurrency(prevData.total)}
              </td>
              <td className="py-5 px-5 text-right font-black text-expense tabular-nums text-base">
                {formatCurrency(currentData.total)}
              </td>
              <td className="py-5 px-5 text-right rounded-br-2xl">
                <DiffBadge current={currentData.total} previous={prevData.total} />
              </td>
            </tr>
            
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SummaryTable;
