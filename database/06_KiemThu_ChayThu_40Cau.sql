/* ============================================================================
   CHƯƠNG 3 - SCRIPT CHẠY THỬ NHANH CÁC ĐỐI TƯỢNG T-SQL (PHẦN BẢO & DƯƠNG)
   Dùng trong SSMS khi bảo vệ để minh họa nhanh Function, Stored Procedure, Cursor.
   (Các lệnh demo không làm hỏng dữ liệu chính; phần nào thay đổi dữ liệu đều bọc ROLLBACK)
   ============================================================================ */

USE QL_LichThucHanh_V4;
GO
SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

-- ============================================================================
-- PHẦN A: CHẠY THỬ CÁC HÀM & THỦ TỤC CỦA VŨ NGỌC BẢO (Câu 11 – 20)
-- ============================================================================

-- Bảo - Câu 16: Gợi ý phòng phù hợp cho đơn BDK003 vào ngày 2026-01-07
EXEC dbo.sp_TimPhongPhuHopChoDangKy @MaDangKy = N'BDK003', @NgayThucHanh = '2026-01-07';
GO

-- Bảo - Câu 17: Tính tỷ lệ (%) sử dụng phòng PH01 trong tháng 1/2026
SELECT MaPhong, TenPhong,
       dbo.fn_TinhTyLeSuDungPhong(MaPhong, 1, 2026) AS TyLeSuDungThang1_PhanTram
FROM dbo.PhongThucHanh;
GO

-- Bảo - Câu 18: Xem lịch tuần của giáo viên GV001 từ 2026-01-01 đến 2026-01-31
SELECT * FROM dbo.fn_LichTuanGiaoVien(N'GV001', '2026-01-01', '2026-01-31');
GO

-- Bảo - Câu 20: Báo cáo tổng hợp học kỳ 1 năm học 2025-2026 (ra 2 bảng Bộ môn & Phòng)
EXEC dbo.sp_BaoCaoTongHopHocKy @NamHoc = N'2025-2026', @HocKy = N'1';
GO

-- Bảo - Câu 11 (Trigger chặn trùng lịch / bảo trì) - Test thử rồi tự ROLLBACK
BEGIN TRY
    BEGIN TRAN;
    -- Thử chèn vào phòng PH04 đang Bảo trì (TrangThai = 0) -> Trigger phải chặn
    INSERT INTO dbo.LichPhongThucHanh (MaLichPhong, Ngay, TietBatDau, TietKetThuc, TrangThai, MaDangKy, MaPhong, MaNhanVien)
    VALUES (N'LP_TEST_BT', '2026-02-01', 1, 3, 0, N'BDK001', N'PH04', N'NV001');
    ROLLBACK TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    SELECT N'Bảo - Câu 11 (Trigger trg_KiemTraXepLich hoạt động đúng)' AS KetQua, ERROR_MESSAGE() AS ThongBaoLoi;
END CATCH;
GO

-- ============================================================================
-- PHẦN B: CHẠY THỬ CÁC HÀM, THỦ TỤC & CON TRỎ CỦA NGUYỄN VŨ THÁI DƯƠNG (Câu 11 – 20)
-- ============================================================================

-- Dương - Câu 13: Chạy Con trỏ thống kê số buổi đã học của từng phòng (xem tab Messages)
DECLARE @MaPhong NVARCHAR(10), @TenPhong NVARCHAR(50), @SoBuoi INT;
DECLARE cur_Demo CURSOR LOCAL FAST_FORWARD FOR SELECT MaPhong, TenPhong FROM dbo.PhongThucHanh ORDER BY MaPhong;
OPEN cur_Demo;
FETCH NEXT FROM cur_Demo INTO @MaPhong, @TenPhong;
WHILE @@FETCH_STATUS = 0
BEGIN
    SELECT @SoBuoi = COUNT(MaLichPhong) FROM dbo.LichPhongThucHanh WHERE MaPhong = @MaPhong AND TrangThai = 1;
    PRINT @MaPhong + N' - ' + @TenPhong + N': ' + CAST(@SoBuoi AS NVARCHAR(10)) + N' buổi đã học';
    FETCH NEXT FROM cur_Demo INTO @MaPhong, @TenPhong;
END;
CLOSE cur_Demo; DEALLOCATE cur_Demo;
GO

-- Dương - Câu 16: Thủ tục có tham số OUTPUT thống kê phòng PH01 tháng 1/2026
DECLARE @SoBuoiOut INT, @TongTietOut INT;
EXEC dbo.sp_ThongKePhongThang @MaPhong = N'PH01', @Thang = 1, @Nam = 2026, @SoBuoi = @SoBuoiOut OUTPUT, @TongTiet = @TongTietOut OUTPUT;
SELECT N'PH01' AS MaPhong, @SoBuoiOut AS SoBuoiDaHoc, @TongTietOut AS TongSoTiet;
GO

-- Dương - Câu 17: Tra cứu lịch phòng linh hoạt (tham số mặc định NULL)
EXEC dbo.sp_TraCuuLichPhong @MaPhong = N'PH01';
GO

-- Dương - Câu 18: Scalar Function tính số tiết chưa diễn ra của các bản đăng ký
SELECT MaDangKy, TongSoBuoi, dbo.fn_SoTietConLaiCuaDangKy(MaDangKy) AS SoTietChuaDienRa
FROM dbo.BanDangKy;
GO

-- Dương - Câu 19: Inline TVF chi tiết lịch phòng PH01 ngày 2026-01-05
SELECT * FROM dbo.fn_ChiTietLichPhongTheoNgay(N'PH01', '2026-01-05');
GO

-- Dương - Câu 20: Multi-Statement TVF thống kê buổi đã học (truyền NULL để lấy tất cả phòng)
SELECT * FROM dbo.fn_ThongKeBuoiTheoPhong(NULL);
GO

-- Dương - Câu 11 (Trigger kiểm tra sở hữu tài khoản) - Test thử rồi tự ROLLBACK
BEGIN TRY
    BEGIN TRAN;
    -- Thử tạo tài khoản GiaoVien nhưng không gắn MaGiaoVien -> Trigger phải chặn
    INSERT INTO dbo.TaiKhoan (MaTaiKhoan, TenDangNhap, MatKhau, VaiTro, MaGiaoVien, MaNhanVien)
    VALUES (N'TK_TEST', N'test_gv_err', N'123', N'GiaoVien', NULL, NULL);
    ROLLBACK TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    SELECT N'Dương - Câu 11 (Trigger trg_KiemTraSoHuuTaiKhoan hoạt động đúng)' AS KetQua, ERROR_MESSAGE() AS ThongBaoLoi;
END CATCH;
GO
