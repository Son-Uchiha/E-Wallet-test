import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css"; // Nạp file CSS chứa Tailwind và các cấu hình màu sắc toàn cục
import App from "./App.jsx";
import { FinanceProvider } from "./context/FinanceContext.jsx";

// Tìm thẻ div có id="root" trong file index.html để gắn ứng dụng React vào
createRoot(document.getElementById("root")).render(
  // StrictMode giúp React kiểm tra các lỗi tiềm ẩn trong code ở chế độ Dev
  <StrictMode>
    {/* 
      Bọc toàn bộ App bên trong FinanceProvider. 
      Điều này cho phép mọi component con bên trong App đều có thể truy cập được dữ liệu từ FinanceContext.
    */}
    <FinanceProvider>
      <App />
    </FinanceProvider>
  </StrictMode>
);
