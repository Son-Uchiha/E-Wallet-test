import MonthPicker from "../shared/MonthPicker";

/**
 * Component Header - Thanh điều hướng trên cùng của ứng dụng.
 * Chứa Logo và bộ chọn tháng (MonthPicker).
 */
const Header = () => {
  return (
    // Dùng sticky top-0 để thanh Header luôn bám dính ở trên cùng khi người dùng cuộn trang.
    // Dùng backdrop-blur-xl để làm hiệu ứng kính mờ (kính xuyên thấu) nền đằng sau.
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        
        {/* Khối Logo (Bao gồm Icon và Tên ứng dụng) */}
        <div className="flex items-center gap-3">
          {/* Hộp chứa Icon - Có bo góc và đổ bóng (Shadow) */}
          <div className="w-11 h-11 rounded-2xl bg-linear-to-br from-primary to-primary-light flex items-center justify-center shadow-lg shadow-primary/25">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-text tracking-tight leading-tight">
              E-Wallet
            </h1>
            <p className="text-[11.5px] font-medium text-text-dim leading-none mt-0.5 hidden sm:block">
              Quản lý chi tiêu cá nhân
            </p>
          </div>
        </div>

        {/* Khối chọn Tháng (Được tách thành 1 component riêng để tái sử dụng hoặc dễ quản lý) */}
        <MonthPicker />
      </div>
    </header>
  );
};

export default Header;
