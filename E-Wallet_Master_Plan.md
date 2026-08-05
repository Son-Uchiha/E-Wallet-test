# 🚀 Master Plan: E-Wallet (Quản lý chi tiêu cá nhân)

Chào em! Rất vui vì em đã chọn dự án này để rèn luyện kỹ năng ReactJS. E-Wallet không chỉ là một ứng dụng CRUD (Thêm, Sửa, Xóa) đơn thuần, mà nó còn chứa rất nhiều logic tính toán và quản lý state (trạng thái) rất thú vị. 

Với tư cách là Mentor của em, anh đã chuẩn bị sẵn một **Bản thiết kế (Blueprint)** chi tiết dưới đây. Hãy đọc thật kỹ, đừng vội code ngay. Hiểu rõ "Bức tranh toàn cảnh" (Big Picture) sẽ giúp em code nhanh hơn gấp 10 lần!

---

## 🎯 1. LỘ TRÌNH CODE TỪNG BƯỚC (Step-by-step Implementation Plan)

Anh chia dự án này thành 6 Phase (Giai đoạn). Hãy làm xong và test kỹ từng Phase trước khi sang Phase mới nhé.

- **Phase 1: Setup & UI Tĩnh (Static UI)**
  - Khởi tạo Vite + React + Tailwind CSS v4.
  - Xây dựng cấu trúc thư mục (`/components`, `/context`, `/utils`).
  - Dựng giao diện tĩnh (HTML/CSS bằng Tailwind) cho các Component: Header, Dashboard, Form, List. Chưa cần chức năng, chỉ cần đẹp!

- **Phase 2: Thiết Kế Dữ Liệu & LocalStorage (Data Layer)**
  - Định hình các Object sẽ lưu trữ.
  - Viết các hàm tiện ích (`utils/storage.js`) để đọc/ghi dữ liệu xuống LocalStorage của trình duyệt.

- **Phase 3: Trái tim ứng dụng - Context API (State Management)**
  - Tạo `FinanceContext.jsx`.
  - Khởi tạo các State chính (`transactions`, `categories`, `budgetTotal`, `selectedMonth`).
  - Viết `useEffect` để mỗi khi State thay đổi -> tự động save xuống LocalStorage.

- **Phase 4: Quản lý Danh mục (Categories)**
  - Viết hàm `addCategory`, `updateCategory`, `deleteCategory` và `clearCategoryMonthData` trong Context.
  - **[Smart Logic]**: Khi xóa danh mục:
    - Nếu danh mục có giao dịch trong tháng hiện tại: Chỉ xóa các giao dịch của tháng này (đưa về 0đ).
    - Nếu danh mục đang trống (0đ) trong tháng này nhưng CÓ lịch sử ở tháng cũ: Thực hiện "Xóa mềm" (Soft delete / Archive) để ẩn khỏi UI nhưng vẫn bảo toàn số liệu cũ.
    - Nếu danh mục hoàn toàn chưa từng có giao dịch nào: Xóa vĩnh viễn (Hard delete).
  - Ghép logic vào giao diện `CategoryForm` và `CategoryList`.

- **Phase 5: Quản lý Giao dịch (Transactions) & Số dư**
  - Viết hàm thêm/xóa giao dịch.
  - Dùng `useMemo` tính toán: Tổng Thu (`totalIncome`), Tổng Chi (`totalExpense`), Số dư (`balance`).
  - Hiển thị lên Dashboard.

- **Phase 6: Filter theo Tháng & Cảnh báo (Nâng cao)**
  - Hoàn thiện chức năng chọn tháng (`MonthPicker`). Lọc lại `transactions` dựa trên tháng được chọn.
  - Xây dựng Logic cảnh báo: Tính toán % đã chi tiêu so với hạn mức của từng Danh mục và Ngân sách tổng. Đổi màu giao diện (Xanh/Đỏ) dựa trên số liệu này.

---

## 💡 2. GIẢI THÍCH NGHIỆP VỤ CHI TIẾT (Business Logic)

> [!NOTE]
> Để lập trình tốt, em cần hiểu cách ứng dụng hoạt động ngoài đời thực trước khi chuyển nó thành Code.

### Số dư (Balance) được tính như thế nào?
Số dư là khoản tiền em còn lại. 
- **Công thức**: `Số dư = Tổng Thu Nhập (Income) - Tổng Chi Tiêu (Expense)`
- **Trong code**: Chúng ta không lưu một biến `balance` cố định trong Database. Thay vào đó, chúng ta tính toán nó *on-the-fly* (động) từ danh sách Giao dịch (`transactions`) bằng cách dùng `Array.reduce()`.

### Tại sao lại dùng Context API thay vì truyền Props?
Nếu dùng Props (truyền dữ liệu từ component cha xuống component con), em sẽ gặp cảnh "Prop Drilling" — truyền dữ liệu qua rất nhiều lớp trung gian không cần thiết. 
Với **Context API**, em tạo ra một "Trạm thu phát sóng" ở trên cùng (`FinanceProvider`). Bất kỳ component nào bên dưới (dù sâu cỡ nào) cũng có thể kết nối (`useFinance`) để lấy hoặc cập nhật dữ liệu một cách trực tiếp. 

### Quản lý dữ liệu theo Tháng (Month Filtering)
Đời thực, ta quản lý tiền theo từng tháng. 
- Mỗi giao dịch (`transaction`) sẽ có một trường `date`. 
- Ta sẽ tạo một state là `selectedMonth` (ví dụ: `"2026-08"`). 
- Khi hiển thị, ta không render toàn bộ giao dịch, mà dùng `Array.filter()` để chỉ lấy ra các giao dịch có thời gian trùng với `selectedMonth`. 

### Cơ chế Cảnh báo vượt Hạn mức (Budget Limit Alert)
- Mỗi Danh mục (Category) có một mức `limit` (giới hạn tối đa).
- Tính tổng tiền đã tiêu (`spent`) cho danh mục đó trong tháng.
- Nếu `spent > limit` ➔ Bật cờ (flag) cảnh báo đỏ!
- Đồ thị tiến trình (Progress bar) được tính bằng `% = (spent / limit) * 100`. Hạn chế không cho vượt qua 100% về mặt hiển thị CSS.

---

## 📂 3. CẤU TRÚC DỮ LIỆU MẪU (Data Schema)

Để lưu vào LocalStorage, chúng ta cần quy định rõ hình thù (schema) của dữ liệu.

> [!TIP]
> Em có thể lấy giấy bút ra vẽ thử các Object này. Mọi nghiệp vụ đều xoay quanh chúng!

**1. Mảng Categories (`ewallet_categories`)**
```json
[
  {
    "id": "cat_1",
    "name": "Ăn uống",
    "limit": 3000000 
  },
  {
    "id": "cat_2",
    "name": "Lương",
    "limit": 0 // 0 nghĩa là không có giới hạn (dành cho Thu nhập)
  }
]
```

**2. Mảng Transactions (`ewallet_transactions`)**
```json
[
  {
    "id": "tx_xyz123",
    "amount": 50000,
    "type": "expense", // "expense" (chi) hoặc "income" (thu)
    "categoryId": "cat_1", // Tham chiếu (Reference) tới Danh mục
    "note": "Ăn phở",
    "date": "2026-08-04T12:30:00.000Z" // Chuẩn ISO 8601
  }
]
```

**3. Ngân sách tổng (`ewallet_budget`)**
- Chỉ là một con số đơn giản: `8000000`

---

## 🗂️ 4. CẤU TRÚC THƯ MỤC COMPONENT (Component Structure)

Để ứng dụng dễ bảo trì và mở rộng, chúng ta sẽ chia nhỏ giao diện thành các Component độc lập. Dưới đây là cấu trúc chi tiết cho thư mục `src/components/`:

```text
src/components/
├── layout/
│   ├── Header.jsx        # Thanh điều hướng trên cùng, chứa tiêu đề, chọn tháng (MonthPicker) và tổng quan số dư.
│   └── Dashboard.jsx     # Layout chính bao bọc nội dung (chia cột cho form và danh sách).
├── transactions/
│   ├── TransactionForm.jsx # Form nhập liệu giao dịch mới (số tiền, loại, danh mục, ghi chú, ngày).
│   ├── TransactionList.jsx # Danh sách hiển thị lịch sử giao dịch (có thể cuộn).
│   └── TransactionItem.jsx # Một dòng giao dịch cụ thể (chứa icon, thông tin và nút xóa).
├── categories/
│   ├── CategoryForm.jsx  # Form tạo mới danh mục và cài đặt hạn mức (limit).
│   ├── CategoryList.jsx  # Danh sách các danh mục.
│   └── CategoryItem.jsx  # Từng danh mục hiển thị kèm thanh tiến trình (progress bar) thể hiện mức chi tiêu.
└── shared/               # Các component dùng chung ở nhiều nơi
    ├── MonthPicker.jsx   # Nút bấm tiến/lùi hoặc dropdown chọn tháng (nếu tách khỏi Header).
    └── ProgressBar.jsx   # Thanh tiến trình dùng để báo động đỏ khi vượt hạn mức.
```

### Giải thích vai trò:
- **`layout/`**: Định hình bộ khung (skeleton) của trang web. Chứa các thành phần cấu trúc lớn như Header và vùng hiển thị chính.
- **`transactions/`**: Xử lý mọi thứ liên quan đến Dòng tiền. Component danh sách (`TransactionList`) sẽ render ra nhiều Component con (`TransactionItem`).
- **`categories/`**: Xử lý phân loại chi tiêu và Ngân sách. Ở đây chứa logic hiển thị thanh cảnh báo (Progress Bar) khi người dùng tiêu lố tiền (vượt `limit`).
- **`shared/`**: Những mảnh lego nhỏ được tái sử dụng lại nhiều lần ở nhiều nơi, giúp code sạch và không bị lặp lại (DRY - Don't Repeat Yourself).

---

## 🎯 5. CHECKLIST HOÀN THÀNH TỪNG PHASE

Để biết mình đi đúng hướng, em hãy dùng bảng kiểm tra sau:

- [ ] **Sau Phase 1**: Chạy `npm run dev`, thấy trang web hiển thị đầy đủ màu sắc, bấm vào các nút có hiệu ứng nhưng chưa đổi số liệu.
- [ ] **Sau Phase 2**: Viết xong file `utils/storage.js`. Test chạy thử hàm `saveToStorage` và kiểm tra tab Application (trong F12) thấy dữ liệu đã được ghi.
- [ ] **Sau Phase 3**: Bọc `<FinanceProvider>` quanh `<App />`. Ứng dụng không bị lỗi (Crash) và có dữ liệu trắng (hoặc dữ liệu mẫu) sẵn sàng.
- [ ] **Sau Phase 4**: Thêm mới một danh mục, thấy nó hiện ra ngay lập tức ở cột phải. F5 lại trang web vẫn thấy nó.
- [ ] **Sau Phase 5**: Thêm một giao dịch 50,000đ. Nhìn lên góc trái thấy "Tổng chi" tăng lên 50k, và "Số dư" giảm đi 50k tự động!
- [ ] **Sau Phase 6**: Đổi qua tháng khác bằng nút `<` `>` trên Header. Giao diện trống trơn (vì tháng mới chưa có giao dịch). Đổi lại tháng cũ, dữ liệu hiện lại bình thường.

Chúc em code vui! Đừng ngại mắc lỗi, vì mỗi dòng lỗi đỏ (Error) giải quyết được sẽ giúp em lên level rất nhanh. Có chỗ nào chưa hiểu về Blueprint này, cứ hỏi anh nhé!
