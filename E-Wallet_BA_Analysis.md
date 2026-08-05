# 📊 Tài Liệu Phân Tích Nghiệp Vụ (Business Analysis) - E-Wallet

Tài liệu này đóng vai trò như một **Business Requirements Document (BRD)** do một Business Analyst (BA) soạn thảo. Mục đích là để làm rõ **luồng nghiệp vụ (Business Flows)**, **quy tắc nghiệp vụ (Business Rules)** và **các Use Case (Trường hợp sử dụng)** của dự án Quản lý chi tiêu cá nhân (E-Wallet).

---

## 1. TỔNG QUAN HỆ THỐNG (SYSTEM OVERVIEW)
E-Wallet là hệ thống dạng Single Page Application (SPA) hoạt động offline trên trình duyệt. 
Hệ thống giải quyết bài toán: **Kiểm soát luồng tiền vào (Thu) và luồng tiền ra (Chi)**, đồng thời đưa ra **Cảnh báo (Alerts)** khi người dùng có xu hướng chi tiêu vượt định mức đã đặt ra (Ngân sách).

**Đối tượng sử dụng (Actors):** 
- Cá nhân (End-user) có nhu cầu ghi chép thu chi hàng ngày.

---

## 2. QUY TẮC NGHIỆP VỤ (BUSINESS RULES - BR)
Đây là các quy tắc "luật bất thành văn" mà code phải tuân theo.

*   **BR-01 (Tính toàn vẹn của Giao dịch):** Mỗi giao dịch (Transaction) BẮT BUỘC phải được gắn với một và chỉ một Danh mục (Category). Nếu không có danh mục, giao dịch không hợp lệ.
*   **BR-02 (Quy tắc Số tiền):** Số tiền nhập vào cho Thu/Chi luôn phải là số nguyên dương (> 0). Hệ thống sẽ tự hiểu Thu là Cộng (+) và Chi là Trừ (-) vào Số dư.
*   **BR-03 (Quy tắc Âm tiền):** Hệ thống CHẤP NHẬN số dư (Balance) bị âm (Ví dụ: Tổng thu 5tr, tiêu 7tr ➔ Số dư -2tr). Điều này phản ánh thực tế người dùng đang đi vay mượn.
*   **BR-04 (Ràng buộc Xóa Danh mục):** KHÔNG ĐƯỢC PHÉP xóa một Danh mục nếu trong hệ thống đang tồn tại ít nhất 1 Giao dịch thuộc danh mục đó. (Phải xóa giao dịch trước, hoặc hệ thống báo lỗi).
*   **BR-05 (Tính Độc lập của Tháng):** Dữ liệu thu/chi/ngân sách của tháng nào chỉ được tính toán và hiển thị trong phạm vi tháng đó. Ngoại trừ số dư (Balance) có thể là lũy kế, nhưng trong scope dự án này, ta tính Balance = Thu (tháng hiện tại) - Chi (tháng hiện tại).

---

## 3. PHÂN TÍCH USE CASE CHI TIẾT

### UC-01: Ghi nhận Giao dịch (Ghi chép Thu/Chi)
Luồng thao tác quan trọng nhất của hệ thống.

*   **Trigger (Sự kiện kích hoạt):** User mua một ly cafe và muốn ghi sổ.
*   **Tiền điều kiện:** Hệ thống phải có ít nhất 1 Danh mục "Ăn uống".
*   **Luồng chính (Happy Path):**
    1. User nhập số tiền: `50.000`.
    2. User chọn loại: `Chi tiêu (Expense)`.
    3. User chọn danh mục: `Ăn uống`.
    4. User chọn ngày/giờ (mặc định là hiện tại).
    5. User nhập ghi chú: `Cafe sáng`.
    6. User bấm "Thêm giao dịch".
    7. Hệ thống Validate: Số tiền > 0, đã chọn đủ danh mục.
    8. Hệ thống lưu xuống LocalStorage.
    9. Giao diện cập nhật: Giao dịch mới nằm trên cùng danh sách, Số dư tự động trừ đi 50.000đ.
*   **Luồng ngoại lệ (Exceptions):**
    - Nhập chữ cái vào ô số tiền ➔ Hệ thống chặn ngay lập tức (Input Validation).
    - Để trống danh mục ➔ Nút "Thêm giao dịch" bị mờ (Disabled) hoặc báo lỗi màu đỏ.

### UC-02: Thiết lập Hạn mức & Cảnh báo (Budgeting)
Đóng vai trò như một người quản gia, nhắc nhở user.

*   **Trigger:** User muốn tháng này không tiêu quá 2.000.000đ cho "Ăn uống".
*   **Luồng chính:**
    1. User vào chức năng sửa danh mục "Ăn uống", nhập `Limit (Hạn mức) = 2.000.000`.
    2. Trong tháng, mỗi khi có giao dịch mới thuộc loại "Chi tiêu" + danh mục "Ăn uống", hệ thống sẽ tính lại **Tổng đã chi**.
    3. **Tính tỷ lệ:** `% = (Tổng đã chi / 2.000.000) * 100`.
    4. **Render Giao diện Cảnh báo:**
       - `< 80%`: Thanh Progress Bar màu Xanh lá (An toàn).
       - `>= 80% và < 100%`: Thanh Progress Bar chuyển màu Vàng/Cam (Sắp chạm ngưỡng).
       - `>= 100%`: Thanh Progress Bar chuyển màu Đỏ (Đã vượt hạn mức). Vạch ProgressBar đầy 100% (không tràn ra ngoài UI).

### UC-03: Chốt sổ theo tháng (Month Filtering)
*   **Trigger:** Chuyển giao từ ngày 31/08 sang 01/09.
*   **Luồng chính:**
    1. Giao diện có thanh chọn tháng (Mặc định khi mở web là tháng hiện tại `09/2026`).
    2. Nếu User đang xem Tháng 9: Hệ thống Query toàn bộ Data ➔ Lọc (Filter) giữ lại các record có chuỗi tháng là `2026-09`.
    3. Dựa trên data đã lọc này: 
       - `Bảng Lịch sử`: Chỉ hiện giao dịch tháng 9.
       - `Card Thu/Chi`: Chỉ tổng hợp tiền tháng 9.
       - `Card Số dư`: Thu tháng 9 - Chi tháng 9.
    4. Nếu User bấm mũi tên lùi về Tháng 8: Hệ thống lập tức vứt bỏ data tháng 9 trên UI ➔ Filter lấy data `2026-08` ➔ Render lại giao diện.

---

## 4. WORKFLOWS (SƠ ĐỒ LUỒNG SỰ KIỆN XỬ LÝ DỮ LIỆU)

### Flow 1: Khi Người dùng bấm "Xóa" một Danh mục (Smart Delete)
Là BA, phải lường trước tình huống rủi ro mất dữ liệu, đồng thời đảm bảo UX tiện lợi nhất.

```ascii
[Bấm nút Xóa danh mục] 
       │
       ▼
(Hệ thống Check) ➔ Danh mục này có đang phát sinh giao dịch trong tháng hiện tại không?
       │
       ├─────────► (CÓ) ➔ Bật Popup Confirm 1: "Làm mới danh mục (Tháng này)?"
       │                    │
       │                    ├─► (ĐỒNG Ý) ➔ Xóa các giao dịch của tháng này ➔ Danh mục về 0đ.
       │                    └─► (HỦY) ➔ KHÔNG XÓA.
       │
       ▼
   (KHÔNG - Danh mục đang 0đ trong tháng này) 
       │
       ▼
(Hệ thống Check 2) ➔ Danh mục này có từng phát sinh giao dịch ở các tháng cũ không?
       │
       ├─────────► (CÓ - Đã có lịch sử) ➔ Bật Popup Confirm 2: "Ẩn danh mục khỏi tháng này?"
       │                                  │
       │                                  ├─► (ĐỒNG Ý) ➔ Soft Delete (Ẩn danh mục). Giữ nguyên lịch sử cũ.
       │                                  └─► (HỦY) ➔ KHÔNG XÓA.
       │
       ▼
   (KHÔNG - Hoàn toàn chưa từng có giao dịch)
       │
       ▼
 Bật Popup Confirm 2: "Xóa vĩnh viễn danh mục?"
       │
       ├─► (ĐỒNG Ý) ➔ Hard Delete. Xóa sổ hoàn toàn khỏi hệ thống.
       └─► (HỦY) ➔ KHÔNG XÓA.
```

### Flow 2: Luồng Sinh Data (Lifecycle của một Transaction)

```ascii
[Giao diện] Nhập form: 
Amount: 100
Type: "income"
CategoryId: "c_1"
       │
       ▼
[Controller] Khởi tạo Đối tượng (Object) mới:
{
  id: Tự tạo bằng Date.now(), // Rất quan trọng để phân biệt nếu xóa/sửa
  amount: 100,
  type: "income",
  categoryId: "c_1",
  date: "2026-08-04T12:00:00Z" // ISO Format
}
       │
       ▼
[State Management]
Push Object này vào đầu mảng (unshift) `transactions`
       │
       ▼
[Side-Effect / Watcher]
Phát hiện `transactions` bị đổi ➔ Cập nhật lại biểu đồ / Tính lại Total Balance
Phát hiện `transactions` bị đổi ➔ Save xuống LocalStorage
```

---

## 5. THIẾT KẾ CÁC BIỂU MẪU (UI/UX - WIREFRAMING THÔNG TIN)

Là BA, tôi yêu cầu các biểu mẫu trên giao diện phải có đủ các thông tin sau:

**Form Thêm Giao dịch:**
- **Loại giao dịch:** Switch/Tab 2 nút (Thu / Chi). Mặc định là Chi (Vì hành vi tiêu tiền diễn ra thường xuyên hơn nhận lương).
- **Số tiền:** Textbox nhập số. Phải có auto-format hàng nghìn (1.000.000) khi người dùng gõ để tránh nhập nhầm số 0.
- **Danh mục:** Dropdown List. Chỉ hiện các danh mục. 
- **Ngày tháng:** Date/Time picker. Mặc định là `Now()`.
- **Ghi chú:** Textarea (Tùy chọn, không bắt buộc).

**Báo cáo Tổng hợp (Summary Board):**
- Thay vì chỉ hiện 1 cục số, phải tách ra:
  - TỔNG THU (Chữ màu Xanh).
  - TỔNG CHI (Chữ màu Đỏ).
  - SỐ DƯ HIỆN TẠI (Chữ to nhất, in đậm).
- So sánh với tháng trước: Ví dụ "Chi tiêu tháng này tăng 20% so với tháng trước" (Tính năng Nâng cao).

---
*Tài liệu này là nền tảng để Frontend Developer biết chính xác những Ràng buộc (Constraints) mà họ phải code (if/else), tránh việc làm ra ứng dụng cho phép "Xóa danh mục gây lỗi mất dữ liệu giao dịch".*
