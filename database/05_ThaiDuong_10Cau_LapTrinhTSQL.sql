/* ============================================================================
   CHƯƠNG 3 - MỤC 3.2.4: 10 CÂU LẬP TRÌNH T-SQL (Trigger, Cursor, Stored Procedure, Function)
   Thành viên thực hiện: NGUYỄN VŨ THÁI DƯƠNG (Câu 11 – Câu 20)
   Chạy toàn bộ file (F5) để biên dịch các đối tượng vào QL_LichThucHanh_V4.
   ============================================================================ */

USE QL_LichThucHanh_V4;
GO
SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

-- ============================================================================
-- DƯƠNG - CÂU 11: Trigger trg_KiemTraSoHuuTaiKhoan (AFTER INSERT, UPDATE)
-- đảm bảo tài khoản Giáo viên/Nhân viên gắn đúng một hồ sơ sở hữu tương ứng.
-- ============================================================================
CREATE OR ALTER TRIGGER dbo.trg_KiemTraSoHuuTaiKhoan
ON dbo.TaiKhoan
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (
        SELECT 1 FROM inserted
        WHERE (VaiTro = N'GiaoVien' AND (MaGiaoVien IS NULL OR MaNhanVien IS NOT NULL))
           OR (VaiTro = N'NhanVien' AND (MaNhanVien IS NULL OR MaGiaoVien IS NOT NULL))
    )
    BEGIN
        RAISERROR(N'Tài khoản Giáo viên hoặc Nhân viên phải gắn đúng một hồ sơ tương ứng!', 16, 1);
        ROLLBACK TRAN;
        RETURN;
    END
END;
GO

-- ============================================================================
-- DƯƠNG - CÂU 12: Trigger trg_XoaBanDangKy (INSTEAD OF DELETE) tự động xóa
-- nhật ký và các buổi lịch chi tiết liên quan trước khi xóa bản đăng ký.
-- ============================================================================
CREATE OR ALTER TRIGGER dbo.trg_XoaBanDangKy
ON dbo.BanDangKy
INSTEAD OF DELETE
AS
BEGIN
    SET NOCOUNT ON;
    DELETE FROM dbo.LichSuThayDoiLich
    WHERE MaLichPhong IN (
        SELECT MaLichPhong FROM dbo.LichPhongThucHanh
        WHERE MaDangKy IN (SELECT MaDangKy FROM deleted)
    );

    DELETE FROM dbo.LichPhongThucHanh
    WHERE MaDangKy IN (SELECT MaDangKy FROM deleted);

    DELETE FROM dbo.BanDangKy
    WHERE MaDangKy IN (SELECT MaDangKy FROM deleted);
END;
GO

-- ============================================================================
-- DƯƠNG - CÂU 13: Con trỏ (CURSOR) duyệt danh sách các phòng thực hành để
-- thống kê số buổi đã hoàn thành (TrangThai = 1) của từng phòng và in ra màn hình.
-- ============================================================================
DECLARE @MaPhong NVARCHAR(10), @TenPhong NVARCHAR(50), @SoBuoi INT;

DECLARE cur_ThongKePhong CURSOR LOCAL FAST_FORWARD FOR
    SELECT MaPhong, TenPhong FROM dbo.PhongThucHanh ORDER BY MaPhong;

OPEN cur_ThongKePhong;
FETCH NEXT FROM cur_ThongKePhong INTO @MaPhong, @TenPhong;

WHILE @@FETCH_STATUS = 0
BEGIN
    SELECT @SoBuoi = COUNT(MaLichPhong)
    FROM dbo.LichPhongThucHanh
    WHERE MaPhong = @MaPhong AND TrangThai = 1;

    PRINT @MaPhong + N' - ' + @TenPhong + N': ' + CAST(@SoBuoi AS NVARCHAR(10)) + N' buổi đã học';
    FETCH NEXT FROM cur_ThongKePhong INTO @MaPhong, @TenPhong;
END;

CLOSE cur_ThongKePhong;
DEALLOCATE cur_ThongKePhong;
GO

-- ============================================================================
-- DƯƠNG - CÂU 14: Stored Procedure sp_DangKyThucHanhAnToan kiểm tra trùng thứ
-- và khung tiết của giáo viên trong học kỳ trước khi lưu bản đăng ký.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_DangKyThucHanhAnToan
    @MaDangKy NVARCHAR(15), @NamHoc NVARCHAR(15), @HocKy NVARCHAR(5),
    @TietBD INT, @TietKT INT, @TongSoBuoi INT,
    @NgayBD DATE, @NgayKT DATE, @Thu INT,
    @MaGiaoVien NVARCHAR(10), @MaLop NVARCHAR(10), @MaMonHoc NVARCHAR(10)
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (
        SELECT 1 FROM dbo.BanDangKy
        WHERE MaGiaoVien = @MaGiaoVien AND NamHoc = @NamHoc AND HocKy = @HocKy
          AND ThuTrongTuan = @Thu AND TrangThai IN (0, 1)
          AND TietBatDauMongMuon <= @TietKT AND TietKetThucMongMuon >= @TietBD
    )
    BEGIN
        RAISERROR(N'Giáo viên đã có đơn đăng ký trùng thứ và khung tiết!', 16, 1);
        RETURN;
    END

    INSERT INTO dbo.BanDangKy (
        MaDangKy, NamHoc, HocKy, TietBatDauMongMuon, TietKetThucMongMuon,
        TongSoBuoi, NgayBatDau, NgayKetThuc, ThuTrongTuan, MaGiaoVien, MaLop, MaMonHoc
    )
    VALUES (
        @MaDangKy, @NamHoc, @HocKy, @TietBD, @TietKT,
        @TongSoBuoi, @NgayBD, @NgayKT, @Thu, @MaGiaoVien, @MaLop, @MaMonHoc
    );
END;
GO

-- ============================================================================
-- DƯƠNG - CÂU 15: Stored Procedure sp_XacNhanHoanThanhTheoNgay xác nhận hoàn
-- thành hàng loạt buổi học của nhân viên trực trong ngày.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_XacNhanHoanThanhTheoNgay
    @NgayXacNhan DATE,
    @MaNhanVien NVARCHAR(10)
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE dbo.LichPhongThucHanh
    SET TrangThai = 1
    WHERE Ngay = @NgayXacNhan AND MaNhanVien = @MaNhanVien AND TrangThai = 0;

    SELECT @@ROWCOUNT AS SoBuoiDaXacNhan;
END;
GO

-- ============================================================================
-- DƯƠNG - CÂU 16: Stored Procedure sp_ThongKePhongThang (tham số OUTPUT) trả về
-- số buổi và tổng số tiết đã sử dụng của một phòng trong tháng.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_ThongKePhongThang
    @MaPhong NVARCHAR(10),
    @Thang INT,
    @Nam INT,
    @SoBuoi INT OUTPUT,
    @TongTiet INT OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT @SoBuoi = COUNT(MaLichPhong),
           @TongTiet = ISNULL(SUM(TongThoiGian), 0)
    FROM dbo.LichPhongThucHanh
    WHERE MaPhong = @MaPhong
      AND MONTH(Ngay) = @Thang AND YEAR(Ngay) = @Nam
      AND TrangThai = 1;
END;
GO

-- ============================================================================
-- DƯƠNG - CÂU 17: Stored Procedure sp_TraCuuLichPhong (tham số mặc định)
-- tra cứu lịch thực hành linh hoạt theo mã phòng và ngày.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_TraCuuLichPhong
    @MaPhong NVARCHAR(10) = NULL,
    @NgayXem DATE = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SELECT l.MaLichPhong, l.Ngay, l.TietBatDau, l.TietKetThuc, p.TenPhong, l.TrangThai
    FROM dbo.LichPhongThucHanh l
    INNER JOIN dbo.PhongThucHanh p ON l.MaPhong = p.MaPhong
    WHERE (@MaPhong IS NULL OR l.MaPhong = @MaPhong)
      AND (@NgayXem IS NULL OR l.Ngay = @NgayXem)
    ORDER BY l.Ngay, l.TietBatDau;
END;
GO

-- ============================================================================
-- DƯƠNG - CÂU 18: Scalar Function fn_SoTietConLaiCuaDangKy tính tổng số tiết
-- chưa diễn ra (TrangThai = 0) của một bản đăng ký.
-- ============================================================================
CREATE OR ALTER FUNCTION dbo.fn_SoTietConLaiCuaDangKy (@MaDangKy NVARCHAR(15))
RETURNS INT
AS
BEGIN
    DECLARE @SoTiet INT;
    SELECT @SoTiet = ISNULL(SUM(TongThoiGian), 0)
    FROM dbo.LichPhongThucHanh
    WHERE MaDangKy = @MaDangKy AND TrangThai = 0;
    RETURN @SoTiet;
END;
GO

-- ============================================================================
-- DƯƠNG - CÂU 19: Inline Table-Valued Function fn_ChiTietLichPhongTheoNgay
-- tra cứu lịch sử dụng chi tiết của một phòng trong ngày.
-- ============================================================================
CREATE OR ALTER FUNCTION dbo.fn_ChiTietLichPhongTheoNgay (@MaPhong NVARCHAR(10), @NgayXem DATE)
RETURNS TABLE
AS
RETURN (
    SELECT l.MaLichPhong, l.TietBatDau, l.TietKetThuc, l.TongThoiGian,
           lh.TenLop, mh.TenMonHoc
    FROM dbo.LichPhongThucHanh l
    INNER JOIN dbo.BanDangKy dk ON l.MaDangKy = dk.MaDangKy
    INNER JOIN dbo.LopHoc lh ON dk.MaLop = lh.MaLop
    INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
    WHERE l.MaPhong = @MaPhong AND l.Ngay = @NgayXem AND l.TrangThai <> 2
);
GO

-- ============================================================================
-- DƯƠNG - CÂU 20: Multi-Statement Table-Valued Function fn_ThongKeBuoiTheoPhong
-- thống kê số buổi đã học theo mã phòng (NULL hoặc '' thì thống kê tất cả).
-- ============================================================================
CREATE OR ALTER FUNCTION dbo.fn_ThongKeBuoiTheoPhong (@MaPhong NVARCHAR(10))
RETURNS @BangThongKe TABLE (
    MaPhong NVARCHAR(10),
    TenPhong NVARCHAR(50),
    SoBuoiDaHoc INT
)
AS
BEGIN
    IF (@MaPhong IS NULL OR @MaPhong = N'')
        INSERT INTO @BangThongKe
        SELECT p.MaPhong, p.TenPhong, COUNT(l.MaLichPhong)
        FROM dbo.PhongThucHanh p
        LEFT JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong AND l.TrangThai = 1
        GROUP BY p.MaPhong, p.TenPhong;
    ELSE
        INSERT INTO @BangThongKe
        SELECT p.MaPhong, p.TenPhong, COUNT(l.MaLichPhong)
        FROM dbo.PhongThucHanh p
        LEFT JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong AND l.TrangThai = 1
        WHERE p.MaPhong = @MaPhong
        GROUP BY p.MaPhong, p.TenPhong;
    RETURN;
END;
GO
