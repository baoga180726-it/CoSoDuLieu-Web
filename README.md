# Quản Lý Lịch Thực Hành Phòng Máy (ITlab - Học Viện Kỹ Thuật Quân Sự)

Dự án gồm:
- `database/QL_LichThucHanh_V4.sql`: Script T-SQL chuẩn cho **SQL Server** (đầy đủ `CREATE DATABASE`, `CREATE TABLE`, `PRIMARY KEY`, `FOREIGN KEY`, `INSERT` dữ liệu mẫu, `VIEW`, `STORED PROCEDURE`, `TRIGGER`).
- `web/`: Ứng dụng **Web (Node.js)** chạy trên trình duyệt (Edge / Cốc Cốc / Chrome), tự động kết nối **SQL Server (`QL_LichThucHanh_V4`)** khi chạy trên máy Windows (đồng bộ 2 chiều với SSMS) và dùng SQLite khi chạy trên Cloud (Render).
- `CoSoDuLieu/`: Phiên bản C# WinForms cũ (giữ nguyên tham khảo).

---

## Hướng Dẫn Cài Đặt Cho Thành Viên Nhóm (Chạy Đồng Bộ SQL Server + Web)

### Yêu cầu cài sẵn trên máy Windows
1. **SQL Server** (ví dụ SQL Server Express) + **SSMS** (SQL Server Management Studio)
2. **Node.js** phiên bản **22.13 trở lên** (khuyên dùng **Node 24 LTS**)

### Bước 1: Tạo Database trên SQL Server
1. Mở **SSMS**, kết nối vào `.\SQLEXPRESS` (hoặc `localhost`) bằng **Windows Authentication**.
2. Bấm `Ctrl + O`, mở file `database\QL_LichThucHanh_V4.sql`.
3. Bấm **Execute (`F5`)** để tự động tạo database `QL_LichThucHanh_V4`, 11 bảng, dữ liệu mẫu, View, Stored Procedure và Trigger.

### Bước 2: Chạy Web đồng bộ với SQL Server
1. Vào thư mục `web\` và nháy đúp vào **`MoWeb.bat`** (lần đầu chạy sẽ tự động cài đặt `mssql` và `msnodesqlv8`).
2. Trình duyệt sẽ mở **`http://127.0.0.1:3000`** (khi thấy dòng log `Da ket noi SQL Server (QL_LichThucHanh_V4)` là đã đồng bộ thành công 2 chiều giữa SSMS và Web).

### Tài khoản đăng nhập
- **Trưởng trung tâm:** `admin` / mật khẩu `123`
- **Giáo viên (15 tài khoản):** `gv1` đến `gv15` / mật khẩu `gv1` đến `gv15`
- **Nhân viên (10 tài khoản):** `nv1` đến `nv10` / mật khẩu `nv1` đến `nv10`
