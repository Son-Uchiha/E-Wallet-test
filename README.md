<div align="center">
  <h1>💳 E-Wallet - Quản Lý Chi Tiêu Cá Nhân</h1>
  <p><i>Một giải pháp tối giản, trực quan và chạy hoàn toàn trên trình duyệt để kiểm soát tài chính cá nhân.</i></p>

  <p><strong>🔗 Trải nghiệm ngay (Live Demo): <a href="https://son-uchiha.github.io/E-Wallet-test/" target="_blank">https://son-uchiha.github.io/E-Wallet-test/</a></strong></p>
  
  <!-- Badges -->
  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

---

## 📌 Giới thiệu dự án

**E-Wallet** là một ứng dụng Single Page Application (SPA) giúp người dùng ghi chép, phân loại và theo dõi thu chi hàng tháng một cách trực quan. 
Dự án được thiết kế theo triết lý **"Local-First"**, nghĩa là toàn bộ dữ liệu của bạn được lưu trữ an toàn ngay trên trình duyệt (LocalStorage). Không cần đăng nhập, không rò rỉ dữ liệu, bạn có thể sử dụng ngay lập tức.

Ứng dụng đặc biệt phù hợp cho những ai muốn một công cụ nhẹ, chạy nhanh, giao diện đẹp mắt (có hiệu ứng kính mờ glassmorphism và gradient) mà không tốn tài nguyên.

---

## ✨ Tính năng chính (Features)

- 📊 **Dashboard Tổng Quan**: Theo dõi số dư hiện tại, tổng thu, tổng chi và tiến độ ngân sách tháng thông qua giao diện thẻ (cards) cực kỳ trực quan.
- 🎯 **Quản lý Ngân Sách (Budgeting)**: Đặt ngân sách chi tiêu trong tháng. Thanh tiến trình (Progress Bar) sẽ tự động đổi màu cảnh báo (Xanh -> Vàng -> Đỏ) khi bạn tiêu gần hết tiền.
- 🏷️ **Quản lý Danh mục (Categories)**: Tạo các danh mục thu/chi (Ăn uống, Tiền nhà, Mua sắm...). Mỗi danh mục có thể đặt một giới hạn chi tiêu (Limit) riêng.
- 📝 **Theo dõi Giao dịch (Transactions)**: Thêm giao dịch Thu nhập (+) hoặc Chi tiêu (-) cực kỳ dễ dàng, gán với danh mục và ngày giờ tùy chọn.
- 📅 **Lọc Dữ liệu Theo Tháng**: Tích hợp bộ chọn tháng (Month Picker), cho phép xem báo cáo và lịch sử giao dịch của từng tháng riêng biệt.
- 📈 **Bảng Báo cáo So sánh (Summary Table)**: Tự động so sánh số liệu chi tiêu/thu nhập của tháng hiện tại với tháng trước đó (hiển thị biến động tăng/giảm rõ ràng).

---

## 🛠️ Công nghệ sử dụng (Tech Stack)

Dự án được xây dựng với kiến trúc chuẩn, tận dụng sức mạnh của React Hooks:

- **Frontend Library**: ReactJS (Sử dụng 100% Functional Components).
- **Hooks Nâng Cao**: `useState`, `useEffect`, `useContext`, `useReducer`, `useMemo`.
- **Build Tool**: Vite (Bundle cực nhanh, Hot Module Replacement mượt mà).
- **Styling**: Tailwind CSS (Utility-first CSS, thiết kế giao diện nhanh chóng).
- **State Management**: React Context API (`FinanceContext.jsx` kết hợp `useReducer` để quản lý luồng dữ liệu).
- **Database**: Browser LocalStorage.

---

## 🚀 Hướng dẫn cài đặt (Installation & Usage)

Để chạy dự án này trên máy của bạn:

**Bước 1:** Clone repository về máy

```bash
git clone https://github.com/Son-Uchiha/E-Wallet-test
cd e-wallet
```

**Bước 2:** Cài đặt các thư viện cần thiết

```bash
npm install
```

**Bước 3:** Khởi chạy Development Server

```bash
npm run dev
```

Sau khi chạy lệnh, ứng dụng sẽ hoạt động tại địa chỉ: `http://localhost:5173` (hoặc cổng mà Vite cấp).

**Bước 4 (Tùy chọn):** Build sản phẩm

```bash
npm run build
```

---

## 📂 Cấu trúc thư mục (Folder Structure)

Dự án được chia module logic, tách biệt giao diện, dữ liệu và các thành phần dùng chung:

```ascii
📦 e-wallet
 ┣ 📂 src
 ┃ ┣ 📂 components               # Chứa các UI Components (Giao diện)
 ┃ ┃ ┣ 📂 categories             # Components liên quan đến Danh mục
 ┃ ┃ ┃ ┣ 📜 CategoryForm.jsx     # Form thêm/sửa danh mục
 ┃ ┃ ┃ ┗ 📜 CategoryList.jsx     # Hiển thị danh sách danh mục & cảnh báo
 ┃ ┃ ┣ 📂 layout                 # Cấu trúc khung trang chung
 ┃ ┃ ┃ ┣ 📜 Dashboard.jsx        # Bảng điều khiển (Số dư, Tổng thu/chi)
 ┃ ┃ ┃ ┗ 📜 Header.jsx           # Thanh điều hướng (Logo, Nút chọn tháng)
 ┃ ┃ ┣ 📂 shared                 # Components dùng chung ở nhiều nơi
 ┃ ┃ ┃ ┣ 📜 ConfirmModal.jsx     # Popup cảnh báo (Xác nhận xóa)
 ┃ ┃ ┃ ┣ 📜 MonthPicker.jsx      # Bộ chuyển đổi chọn Tháng/Năm
 ┃ ┃ ┃ ┗ 📜 SummaryTable.jsx     # Bảng báo cáo so sánh tháng này vs tháng trước
 ┃ ┃ ┗ 📂 transactions           # Components liên quan đến Giao dịch
 ┃ ┃   ┣ 📜 TransactionForm.jsx  # Form điền thu/chi mới
 ┃ ┃   ┗ 📜 TransactionList.jsx  # Danh sách lịch sử giao dịch
 ┃ ┣ 📂 context                  # Quản lý State toàn cục (Global State)
 ┃ ┃ ┗ 📜 FinanceContext.jsx     # Tái tạo kho dữ liệu chung (Context + Reducer)
 ┃ ┣ 📂 utils                    # Các hàm tiện ích (Utility functions)
 ┃ ┃ ┗ 📜 storage.js             # Hàm tương tác với LocalStorage
 ┃ ┣ 📜 App.jsx                  # Lắp ghép các Components thành lưới hoàn chỉnh
 ┃ ┣ 📜 index.css                # File CSS nạp Tailwind & keyframes animation
 ┃ ┗ 📜 main.jsx                 # Entry point khởi chạy React
 ┣ 📜 package.json               # Cấu hình project & dependencies
 ┣ 📜 tailwind.config.js         # Tùy chỉnh màu sắc, theme cho Tailwind
 ┣ 📜 vite.config.js             # Cấu hình Vite
 ┗ 📜 README.md                  # Tài liệu giới thiệu (File bạn đang đọc)
```

---

<div align="center">
  <p>Được thiết kế và làm mới để thân thiện hơn với người bắt đầu học React</p>
  <h3>Shawn Nguyen - Học viện Công nghệ Bưu chính Viễn thông (PTIT)</h3>
</div>
