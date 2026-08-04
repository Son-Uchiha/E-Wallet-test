<div align="center">
  <h1>💳 E-Wallet - Quản Lý Chi Tiêu Cá Nhân</h1>
  <p><i>Một giải pháp tối giản, nhanh chóng và bảo mật để kiểm soát tài chính cá nhân của bạn.</i></p>
  
  <!-- Badges -->
  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  </p>
</div>

---

## 📌 Giới thiệu dự án

**E-Wallet** là một ứng dụng Single Page Application (SPA) được thiết kế đặc biệt giúp người dùng ghi chép và theo dõi thu chi hàng ngày một cách trực quan. Với triết lý "Local-First", mọi dữ liệu của bạn đều được lưu trữ an toàn ngay trên trình duyệt mà không cần phải đăng ký tài khoản hay lo lắng về quyền riêng tư. Hệ thống tích hợp các công cụ cảnh báo ngân sách thông minh giúp bạn không bao giờ tiêu xài quá tay.

---

## ✨ Tính năng chính (Features)

*   📊 **Dashboard thống kê realtime**: Theo dõi tổng số dư, tổng thu và tổng chi ngay lập tức mỗi khi có biến động giao dịch.
*   🏷️ **Quản lý danh mục (Categories)**: Tự do tạo các danh mục thu/chi (Ăn uống, Mua sắm, v.v.) và thiết lập hạn mức chi tiêu cho từng danh mục.
*   📝 **Quản lý giao dịch (Transactions)**: Thêm, xóa và theo dõi chi tiết từng khoản tiền ra vào kèm theo ghi chú.
*   📅 **Lọc dữ liệu theo tháng (Month Picker)**: Dễ dàng chuyển đổi giữa các tháng để xem lại lịch sử chi tiêu trong quá khứ.
*   ⚠️ **Cảnh báo trực quan (Visual Alerts)**: Thanh Progress Bar tự động chuyển màu (Xanh/Vàng/Đỏ) cảnh báo bạn khi chi tiêu có nguy cơ vượt ngưỡng ngân sách.

---

## 🛠️ Tech Stack

Dự án được xây dựng hoàn toàn dựa trên nền tảng Frontend hiện đại, chú trọng vào hiệu năng và kiến trúc chuẩn:

*   **Frontend Library**: ReactJS (Sử dụng JSX, Functional Components & Hooks).
*   **Build Tool**: Vite (Cực kỳ nhanh và tối ưu).
*   **Styling**: Tailwind CSS (Utility-first framework giúp phát triển UI thần tốc).
*   **State Management**: React Context API (Quản lý state toàn cục tối giản, **KHÔNG** dùng Redux, **KHÔNG** dùng React Router).
*   **Database**: Browser LocalStorage (Dữ liệu được lưu persist trực tiếp trên máy client).

---

## 🚀 Hướng dẫn cài đặt (Installation & Usage)

Để chạy dự án này trên máy local của bạn, hãy làm theo các bước dưới đây:

**Bước 1:** Clone repository về máy
```bash
git clone https://github.com/shawn-nguyen/e-wallet.git
cd e-wallet
```

**Bước 2:** Cài đặt các thư viện cần thiết (Dependencies)
```bash
npm install
```

**Bước 3:** Khởi chạy Development Server
```bash
npm run dev
```
Sau khi chạy lệnh trên, ứng dụng sẽ hoạt động tại địa chỉ: `http://localhost:5174` (hoặc port tương ứng mà Vite hiển thị). Mở đường link này trên trình duyệt và trải nghiệm!

---

## 📂 Cấu trúc thư mục (Folder Structure)

Dự án được tổ chức theo kiến trúc modular, giúp code dễ đọc, dễ bảo trì và mở rộng:

```ascii
📦 e-wallet
 ┣ 📂 src
 ┃ ┣ 📂 components          # Chứa các UI Components có thể tái sử dụng
 ┃ ┃ ┣ 📜 CategoryForm.jsx
 ┃ ┃ ┣ 📜 CategoryList.jsx
 ┃ ┃ ┣ 📜 ConfirmModal.jsx
 ┃ ┃ ┣ 📜 Dashboard.jsx
 ┃ ┃ ┣ 📜 Header.jsx
 ┃ ┃ ┣ 📜 MonthPicker.jsx
 ┃ ┃ ┣ 📜 SummaryTable.jsx
 ┃ ┃ ┣ 📜 TransactionForm.jsx
 ┃ ┃ ┗ 📜 TransactionList.jsx
 ┃ ┣ 📂 context             # Chứa Global State Logic
 ┃ ┃ ┗ 📜 FinanceContext.jsx 
 ┃ ┣ 📂 utils               # Các hàm tiện ích dùng chung
 ┃ ┃ ┗ 📜 storage.js        # Logic xử lý đọc/ghi LocalStorage
 ┃ ┣ 📜 App.jsx             # Component gốc lắp ráp toàn bộ trang
 ┃ ┣ 📜 index.css           # Cấu hình Tailwind và Global CSS
 ┃ ┗ 📜 main.jsx            # Entry point khởi tạo React DOM
 ┣ 📜 package.json          # File cấu hình project và dependencies
 ┣ 📜 tailwind.config.js    # Tùy chỉnh theme của Tailwind (Nếu có)
 ┣ 📜 vite.config.js        # Cấu hình Vite bundler
 ┗ 📜 README.md
```

---

<div align="center">
  <p>Được phát triển với ❤️ bởi</p>
  <h3>Shawn Nguyen - Học viện Công nghệ Bưu chính Viễn thông (PTIT)</h3>
</div>
