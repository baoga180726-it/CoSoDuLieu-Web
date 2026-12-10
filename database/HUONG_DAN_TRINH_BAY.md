# Hướng Dẫn Phân Chia Code SQL Server & Đối Chiếu Với Báo Cáo Word + Web

Thư mục `database/` được chia thành 6 file theo đúng thứ tự trình bày khi cô giáo kiểm tra:

| STT | Tên File | Nội dung chính | Dùng khi cô hỏi về |
|---|---|---|---|
| 1 | `01_CauTruc_DuLieu_Va_View_Nen.sql` | Tạo CSDL `QL_LichThucHanh_V4`, 11 bảng, dữ liệu mẫu, 2 View & 2 SP nền cho Web | Chương 1 (Mô hình quan hệ, khóa chính/ngoại, dữ liệu mẫu) |
| 2 | `02_NgocBao_10Cau_TruyVanPhucTap.sql` | 10 câu SQL phức tạp của **Vũ Ngọc Bảo** (`Mục 3.2.1`) | Cô gọi Bảo mở & bôi đen `F5` từng câu 1 → 10 |
| 3 | `03_ThaiDuong_10Cau_TruyVanPhucTap.sql` | 10 câu SQL phức tạp của **Nguyễn Vũ Thái Dương** (`Mục 3.2.3`) + View `vw_ThongKeBuoiPhong` | Cô gọi Dương mở & bôi đen `F5` từng câu 1 → 10 |
| 4 | `04_NgocBao_10Cau_LapTrinhTSQL.sql` | 10 đối tượng T-SQL của **Vũ Ngọc Bảo** (`Mục 3.2.2`): 2 Trigger, 6 SP, 2 Function | Cô kiểm tra Trigger/SP/Function của Bảo |
| 5 | `05_ThaiDuong_10Cau_LapTrinhTSQL.sql` | 10 đối tượng T-SQL của **Nguyễn Vũ Thái Dương** (`Mục 3.2.4`): 2 Trigger, 1 Cursor, 4 SP, 3 Function | Cô kiểm tra Trigger/Cursor/SP/Function của Dương |
| 6 | `06_KiemThu_ChayThu_40Cau.sql` | Các lệnh `EXEC`, `SELECT`, `BEGIN TRY...ROLLBACK` gọi thử nhanh toàn bộ SP/Function/Trigger | Chạy demo kết quả nhanh trong SSMS mà không làm hỏng dữ liệu |

---

## Đối chiếu nhanh: Vị trí trong SSMS Object Explorer & trên ITlab Web

### Phần Vũ Ngọc Bảo (Câu 11 – Câu 20 T-SQL)
- **Câu 11 (`trg_KiemTraXepLich`)**: `Tables → dbo.LichPhongThucHanh → Triggers` ↔ **Web (`Nhân viên → Xếp Lịch Chi Tiết → Kiểm tra xung đột / Sinh lịch chi tiết`)**
- **Câu 12 (`trg_GhiLogThayDoiLich`)**: `Tables → dbo.LichPhongThucHanh → Triggers` ↔ **Web (`Nhân viên / Admin → Lịch Sử Thay Đổi`)**
- **Câu 13 (`sp_PheDuyetBanDangKy`)**: `Programmability → Stored Procedures` ↔ **Web (`Admin → Duyệt Lịch`)**
- **Câu 14 (`sp_SinhLichTuDong`)**: `Programmability → Stored Procedures` ↔ **Web (`Nhân viên → Xếp Lịch Chi Tiết → Sinh lịch chi tiết`)**
- **Câu 15 (`sp_DoiLichThucHanh`)**: `Programmability → Stored Procedures` ↔ **Web (`Nhân viên → Xem Lịch → Điều chỉnh / Dời lịch`)**
- **Câu 16 (`sp_TimPhongPhuHopChoDangKy`)**: `Programmability → Stored Procedures` ↔ **Web (`Nhân viên → Xếp Lịch Chi Tiết → Gợi ý phòng phù hợp`)**
- **Câu 17 (`fn_TinhTyLeSuDungPhong`)**: `Programmability → Functions → Scalar-valued Functions` ↔ **Web (`Admin → DashBoard → Tỷ Lệ Sử Dụng Phòng`)**
- **Câu 18 (`fn_LichTuanGiaoVien`)**: `Programmability → Functions → Table-valued Functions` ↔ **Web (`Giáo viên → Xem Lịch → lọc Từ ngày / Đến ngày`)**
- **Câu 19 (`sp_ChuyenPhongKhiBaoTri`)**: `Programmability → Stored Procedures` ↔ **Web (`Admin → Quản Lý Phòng → Bảo trì & Chuyển lịch`)**
- **Câu 20 (`sp_BaoCaoTongHopHocKy`)**: `Programmability → Stored Procedures` ↔ **Web (`Admin → DashBoard → Tab Tổng Hợp Bộ Môn (Học Kỳ)`)**

### Phần Nguyễn Vũ Thái Dương (Câu 11 – Câu 20 T-SQL)
- **Câu 11 (`trg_KiemTraSoHuuTaiKhoan`)**: `Tables → dbo.TaiKhoan → Triggers` ↔ **Web (`Admin → Quản Lý Tài Khoản → Thêm / Sửa`)**
- **Câu 12 (`trg_XoaBanDangKy`)**: `Tables → dbo.BanDangKy → Triggers` ↔ **Web (`Giáo viên → Xem Bản Đăng Ký → Xóa bản đăng ký`)**
- **Câu 13 (Con trỏ `cur_ThongKePhong`)**: Xem trong `05_ThaiDuong_10Cau_LapTrinhTSQL.sql` hoặc mục **Khai Thác SQL (40 Câu)** trên Web
- **Câu 14 (`sp_DangKyThucHanhAnToan`)**: `Programmability → Stored Procedures` ↔ **Web (`Giáo viên → Đặt Lịch`)**
- **Câu 15 (`sp_XacNhanHoanThanhTheoNgay`)**: `Programmability → Stored Procedures` ↔ **Web (`Nhân viên → Xem Lịch → Xác nhận hoàn thành theo ngày`)**
- **Câu 16 (`sp_ThongKePhongThang`)**: `Programmability → Stored Procedures` ↔ **Web (`Admin → Khai Thác SQL (40 Câu)`)**
- **Câu 17 (`sp_TraCuuLichPhong`)**: `Programmability → Stored Procedures` ↔ **Web (`Nhân viên / GV → Xem Lịch`)**
- **Câu 18 (`fn_SoTietConLaiCuaDangKy`)**: `Programmability → Functions → Scalar-valued Functions` ↔ **Web (`Giáo viên → Xem Bản Đăng Ký → Số tiết còn lại`)**
- **Câu 19 (`fn_ChiTietLichPhongTheoNgay`)**: `Programmability → Functions → Table-valued Functions` ↔ **Web (`Admin → Khai Thác SQL (40 Câu)` & `Xem Lịch`)**
- **Câu 20 (`fn_ThongKeBuoiTheoPhong`)**: `Programmability → Functions → Table-valued Functions` ↔ **Web (`Admin → Khai Thác SQL (40 Câu)`)**

### Màn hình **Khai Thác SQL (40 Câu)** ngay trên Web (dành cho Admin)
Đăng nhập `admin` / `123` → chọn menu **Khai Thác SQL (40 Câu)** để chọn bất kỳ câu nào trong 40 câu (lọc theo Bảo/Dương, SQL phức tạp / T-SQL), xem đoạn code SQL tương ứng và bấm **Chạy trực tiếp trên CSDL** để xem bảng kết quả thật ngay trước mặt cô giáo.
