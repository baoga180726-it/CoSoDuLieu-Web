/* ============================================================================
   CHƯƠNG 3 - MỤC 3.2.2: 10 CÂU LẬP TRÌNH T-SQL (Trigger, Stored Procedure, Function)
   Thành viên thực hiện: VŨ NGỌC BẢO (Câu 11 – Câu 20)
   Chạy toàn bộ file (F5) để biên dịch sẵn 10 đối tượng vào QL_LichThucHanh_V4.
   ============================================================================ */

USE QL_LichThucHanh_V4;
GO
SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

-- Gỡ trigger ghi log trùng tên cũ (nếu có) để dùng đúng trg_GhiLogThayDoiLich (Câu 12)
DROP TRIGGER IF EXISTS dbo.trg_LichPhong_GhiNhanSuaTrucTiep;
GO

-- ============================================================================
-- BẢO - CÂU 11: Trigger trg_KiemTraXepLich ngăn chặn xếp lịch vào phòng bảo trì,
-- phòng thiếu sức chứa hoặc bị trùng phòng – ngày – tiết.
-- ============================================================================
CREATE OR ALTER TRIGGER dbo.trg_KiemTraXepLich
ON dbo.LichPhongThucHanh
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    -- 1. Kiểm tra phòng đang bảo trì (TrangThai = 0)
    IF EXISTS (
        SELECT 1 FROM inserted i
        INNER JOIN dbo.PhongThucHanh p ON i.MaPhong = p.MaPhong
        WHERE p.TrangThai = 0 AND i.TrangThai <> 2
    )
    BEGIN
        RAISERROR(N'Phòng thực hành đang bảo trì, không thể xếp lịch!', 16, 1);
        ROLLBACK TRANSACTION; RETURN;
    END

    -- 2. Kiểm tra sức chứa phòng < quân số lớp
    IF EXISTS (
        SELECT 1 FROM inserted i
        INNER JOIN dbo.PhongThucHanh p ON i.MaPhong = p.MaPhong
        INNER JOIN dbo.BanDangKy dk ON i.MaDangKy = dk.MaDangKy
        INNER JOIN dbo.LopHoc lh ON dk.MaLop = lh.MaLop
        WHERE lh.QuanSo > p.SucChua AND i.TrangThai <> 2
    )
    BEGIN
        RAISERROR(N'Sức chứa phòng không đủ cho quân số lớp!', 16, 1);
        ROLLBACK TRANSACTION; RETURN;
    END

    -- 3. Kiểm tra trùng phòng, trùng ngày và giao nhau về tiết
    IF EXISTS (
        SELECT 1 FROM inserted i
        INNER JOIN dbo.LichPhongThucHanh l
            ON i.MaPhong = l.MaPhong AND i.Ngay = l.Ngay AND i.MaLichPhong <> l.MaLichPhong
           AND i.TrangThai <> 2 AND l.TrangThai <> 2
           AND i.TietBatDau <= l.TietKetThuc AND i.TietKetThuc >= l.TietBatDau
    )
    BEGIN
        RAISERROR(N'Xung đột lịch: Phòng đã có lịch trùng khung tiết!', 16, 1);
        ROLLBACK TRANSACTION; RETURN;
    END
END;
GO

-- ============================================================================
-- BẢO - CÂU 12: Trigger trg_GhiLogThayDoiLich tự động ghi nhật ký vào
-- LichSuThayDoiLich khi cập nhật phòng, ngày, tiết hoặc trạng thái.
-- ============================================================================
CREATE OR ALTER TRIGGER dbo.trg_GhiLogThayDoiLich
ON dbo.LichPhongThucHanh
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    -- Nếu ứng dụng Web đã tự ghi nhật ký chi tiết qua CONTEXT_INFO = 0x01 thì bỏ qua tránh ghi đúp
    IF CONTEXT_INFO() = 0x01 RETURN;

    IF UPDATE(MaPhong) OR UPDATE(Ngay) OR UPDATE(TietBatDau) OR UPDATE(TietKetThuc) OR UPDATE(TrangThai)
    BEGIN
        INSERT INTO dbo.LichSuThayDoiLich (HanhDong, NoiDungCu, NoiDungMoi, MaLichPhong, MaTaiKhoan)
        SELECT N'Cập nhật lịch thực hành',
               CONCAT(N'Phòng: ', d.MaPhong, N', Ngày: ', CONVERT(NVARCHAR(10), d.Ngay, 103), N', Tiết: ', d.TietBatDau, N'-', d.TietKetThuc, N', TT: ', d.TrangThai),
               CONCAT(N'Phòng: ', i.MaPhong, N', Ngày: ', CONVERT(NVARCHAR(10), i.Ngay, 103), N', Tiết: ', i.TietBatDau, N'-', i.TietKetThuc, N', TT: ', i.TrangThai),
               i.MaLichPhong,
               ISNULL((SELECT TOP 1 MaTaiKhoan FROM dbo.TaiKhoan WHERE MaNhanVien = i.MaNhanVien), N'TK000')
        FROM inserted i
        INNER JOIN deleted d ON i.MaLichPhong = d.MaLichPhong;
    END
END;
GO

-- ============================================================================
-- BẢO - CÂU 13: Stored Procedure sp_PheDuyetBanDangKy kiểm tra quyền Trưởng
-- trung tâm và tiến độ xếp buổi trước khi duyệt hoặc từ chối.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_PheDuyetBanDangKy
    @MaDangKy NVARCHAR(15),
    @MaTaiKhoanDuyet NVARCHAR(20),
    @TrangThaiDuyet TINYINT,
    @LyDoTuChoi NVARCHAR(200) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    IF NOT EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE MaTaiKhoan = @MaTaiKhoanDuyet AND VaiTro = N'TruongTrungTam' AND TrangThai = 1)
    BEGIN
        RAISERROR(N'Chỉ Trưởng trung tâm đang hoạt động mới có quyền phê duyệt!', 16, 1);
        RETURN;
    END
    IF @TrangThaiDuyet = 1
    BEGIN
        DECLARE @SoBuoiDK INT, @SoBuoiXep INT;
        SELECT @SoBuoiDK = TongSoBuoi FROM dbo.BanDangKy WHERE MaDangKy = @MaDangKy;
        SELECT @SoBuoiXep = COUNT(*) FROM dbo.LichPhongThucHanh WHERE MaDangKy = @MaDangKy AND TrangThai <> 2;
        IF @SoBuoiXep < @SoBuoiDK
        BEGIN
            RAISERROR(N'Chưa xếp đủ số buổi chi tiết, không thể duyệt!', 16, 1);
            RETURN;
        END
    END
    UPDATE dbo.BanDangKy
    SET TrangThai = @TrangThaiDuyet,
        MaTaiKhoanDuyet = @MaTaiKhoanDuyet,
        NgayDuyet = GETDATE(),
        LyDoTuChoi = CASE WHEN @TrangThaiDuyet = 2 THEN @LyDoTuChoi ELSE NULL END,
        TrangThaiXuLy = N'DA_XU_LY',
        TruongLoi = NULL,
        NoiDungYeuCauSua = NULL
    WHERE MaDangKy = @MaDangKy AND TrangThai = 0;
END;
GO

-- ============================================================================
-- BẢO - CÂU 14: Stored Procedure sp_SinhLichTuDong sinh hàng loạt các buổi
-- thực hành định kỳ hàng tuần trong một Transaction an toàn.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_SinhLichTuDong
    @MaDangKy NVARCHAR(15),
    @MaPhong NVARCHAR(10),
    @MaNhanVien NVARCHAR(10)
AS
BEGIN
    SET NOCOUNT ON;
    SET DATEFIRST 7; -- Chủ nhật=1, Thứ 2=2..Thứ 7=7
    BEGIN TRY
        BEGIN TRANSACTION;
        DECLARE @NgayBD DATE, @NgayKT DATE, @Thu INT, @TietBD INT, @TietKT INT, @TongBuoi INT;
        SELECT @NgayBD = NgayBatDau, @NgayKT = NgayKetThuc, @Thu = ThuTrongTuan,
               @TietBD = TietBatDauMongMuon, @TietKT = TietKetThucMongMuon, @TongBuoi = TongSoBuoi
        FROM dbo.BanDangKy WHERE MaDangKy = @MaDangKy;

        DECLARE @NgayHT DATE = @NgayBD, @Dem INT = 0;
        WHILE @NgayHT <= @NgayKT AND @Dem < @TongBuoi
        BEGIN
            DECLARE @Dow INT = CASE WHEN DATEPART(WEEKDAY, @NgayHT) = 1 THEN 8 ELSE DATEPART(WEEKDAY, @NgayHT) END;
            IF @Dow = @Thu
            BEGIN
                SET @Dem = @Dem + 1;
                INSERT INTO dbo.LichPhongThucHanh (MaLichPhong, Ngay, TietBatDau, TietKetThuc, TrangThai, MaDangKy, MaPhong, MaNhanVien)
                VALUES (CONCAT(@MaDangKy, N'_B', @Dem), @NgayHT, @TietBD, @TietKT, 0, @MaDangKy, @MaPhong, @MaNhanVien);
            END
            SET @NgayHT = DATEADD(DAY, 1, @NgayHT);
        END

        IF @Dem < @TongBuoi
            THROW 50001, N'Khoảng ngày không đủ tuần để sinh đủ số buổi đăng ký!', 1;
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO

-- ============================================================================
-- BẢO - CÂU 15: Stored Procedure sp_DoiLichThucHanh dời một buổi thực hành
-- chưa diễn ra sang phòng, ngày hoặc khung tiết mới.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_DoiLichThucHanh
    @MaLichPhong NVARCHAR(20),
    @MaPhongMoi NVARCHAR(10),
    @NgayMoi DATE,
    @TietBDMoi INT,
    @TietKTMoi INT,
    @LyDo NVARCHAR(200)
AS
BEGIN
    SET NOCOUNT ON;
    IF NOT EXISTS (SELECT 1 FROM dbo.LichPhongThucHanh WHERE MaLichPhong = @MaLichPhong AND TrangThai = 0)
    BEGIN
        RAISERROR(N'Chỉ được dời lịch các buổi chưa diễn ra!', 16, 1);
        RETURN;
    END
    UPDATE dbo.LichPhongThucHanh
    SET MaPhong = @MaPhongMoi,
        Ngay = @NgayMoi,
        TietBatDau = @TietBDMoi,
        TietKetThuc = @TietKTMoi,
        GhiChu = @LyDo
    WHERE MaLichPhong = @MaLichPhong;
END;
GO

-- ============================================================================
-- BẢO - CÂU 16: Stored Procedure sp_TimPhongPhuHopChoDangKy gợi ý danh sách
-- phòng trống tối ưu cho một bản đăng ký.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_TimPhongPhuHopChoDangKy
    @MaDangKy NVARCHAR(15),
    @NgayThucHanh DATE
AS
BEGIN
    SET NOCOUNT ON;
    SELECT p.MaPhong, p.TenPhong, p.ViTri, p.SucChua,
           (p.SucChua - lh.QuanSo) AS SoChoDu
    FROM dbo.BanDangKy dk
    INNER JOIN dbo.LopHoc lh ON dk.MaLop = lh.MaLop
    CROSS JOIN dbo.PhongThucHanh p
    WHERE dk.MaDangKy = @MaDangKy
      AND p.TrangThai = 1
      AND p.SucChua >= lh.QuanSo
      AND NOT EXISTS (
          SELECT 1 FROM dbo.LichPhongThucHanh l
          WHERE l.MaPhong = p.MaPhong
            AND l.Ngay = @NgayThucHanh
            AND l.TrangThai <> 2
            AND l.TietBatDau <= dk.TietKetThucMongMuon
            AND l.TietKetThuc >= dk.TietBatDauMongMuon
      )
    ORDER BY SoChoDu ASC;
END;
GO

-- ============================================================================
-- BẢO - CÂU 17: Scalar Function fn_TinhTyLeSuDungPhong tính tỷ lệ phần trăm (%)
-- sử dụng phòng trong tháng (trên quỹ 312 tiết/tháng).
-- ============================================================================
CREATE OR ALTER FUNCTION dbo.fn_TinhTyLeSuDungPhong (@MaPhong NVARCHAR(10), @Thang INT, @Nam INT)
RETURNS DECIMAL(5,2)
AS
BEGIN
    DECLARE @TongTiet INT;
    SELECT @TongTiet = ISNULL(SUM(TongThoiGian), 0)
    FROM dbo.LichPhongThucHanh
    WHERE MaPhong = @MaPhong
      AND MONTH(Ngay) = @Thang
      AND YEAR(Ngay) = @Nam
      AND TrangThai = 1;
    RETURN CAST((@TongTiet * 100.0) / 312.0 AS DECIMAL(5,2));
END;
GO

-- ============================================================================
-- BẢO - CÂU 18: Inline Table-Valued Function fn_LichTuanGiaoVien xuất
-- thời khóa biểu thực hành theo tuần của một giáo viên.
-- ============================================================================
CREATE OR ALTER FUNCTION dbo.fn_LichTuanGiaoVien (@MaGiaoVien NVARCHAR(10), @TuNgay DATE, @DenNgay DATE)
RETURNS TABLE
AS
RETURN (
    SELECT l.Ngay, l.TietBatDau, l.TietKetThuc,
           p.TenPhong, p.ViTri, lh.TenLop, mh.TenMonHoc, nv.HoTen AS NhanVienTruc
    FROM dbo.LichPhongThucHanh l
    INNER JOIN dbo.PhongThucHanh p ON l.MaPhong = p.MaPhong
    INNER JOIN dbo.NhanVien nv ON l.MaNhanVien = nv.MaNhanVien
    INNER JOIN dbo.BanDangKy dk ON l.MaDangKy = dk.MaDangKy
    INNER JOIN dbo.LopHoc lh ON dk.MaLop = lh.MaLop
    INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
    WHERE dk.MaGiaoVien = @MaGiaoVien
      AND l.Ngay BETWEEN @TuNgay AND @DenNgay
      AND l.TrangThai <> 2
);
GO

-- ============================================================================
-- BẢO - CÂU 19: Stored Procedure sp_ChuyenPhongKhiBaoTri chuyển toàn bộ lịch
-- sắp tới của phòng bảo trì sang phòng thay thế.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_ChuyenPhongKhiBaoTri
    @MaPhongBaoTri NVARCHAR(10),
    @MaPhongThayThe NVARCHAR(10),
    @TuNgay DATE
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        BEGIN TRANSACTION;
        UPDATE dbo.PhongThucHanh SET TrangThai = 0 WHERE MaPhong = @MaPhongBaoTri;
        UPDATE dbo.LichPhongThucHanh
        SET MaPhong = @MaPhongThayThe,
            GhiChu = CONCAT(N'Chuyển từ phòng ', @MaPhongBaoTri, N' do bảo trì')
        WHERE MaPhong = @MaPhongBaoTri AND Ngay >= @TuNgay AND TrangThai = 0;
        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO

-- ============================================================================
-- BẢO - CÂU 20: Stored Procedure sp_BaoCaoTongHopHocKy xuất đồng thời 2 bảng
-- báo cáo tổng hợp theo bộ môn và theo phòng thực hành.
-- ============================================================================
CREATE OR ALTER PROCEDURE dbo.sp_BaoCaoTongHopHocKy
    @NamHoc NVARCHAR(15),
    @HocKy NVARCHAR(5)
AS
BEGIN
    SET NOCOUNT ON;
    -- Bảng 1: Thống kê theo Bộ môn
    SELECT bm.TenBoMon, COUNT(DISTINCT dk.MaDangKy) AS SoDon,
           COUNT(l.MaLichPhong) AS TongBuoi, ISNULL(SUM(l.TongThoiGian), 0) AS TongTiet
    FROM dbo.BoMon bm
    LEFT JOIN dbo.GiaoVien gv ON bm.MaBoMon = gv.MaBoMon
    LEFT JOIN dbo.BanDangKy dk ON gv.MaGiaoVien = dk.MaGiaoVien AND dk.NamHoc = @NamHoc AND dk.HocKy = @HocKy
    LEFT JOIN dbo.LichPhongThucHanh l ON dk.MaDangKy = l.MaDangKy AND l.TrangThai = 1
    GROUP BY bm.TenBoMon;

    -- Bảng 2: Thống kê theo Phòng thực hành
    SELECT p.MaPhong, p.TenPhong, COUNT(l.MaLichPhong) AS SoBuoi,
           ISNULL(SUM(l.TongThoiGian), 0) AS TongTiet
    FROM dbo.PhongThucHanh p
    LEFT JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong AND l.TrangThai = 1
    LEFT JOIN dbo.BanDangKy dk ON l.MaDangKy = dk.MaDangKy AND dk.NamHoc = @NamHoc AND dk.HocKy = @HocKy
    GROUP BY p.MaPhong, p.TenPhong;
END;
GO
