USE QL_LichThucHanh_V4;
GO
SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

/* ============================================================================
   7 STORED PROCEDURE QUẢN LÝ DANH MỤC & TÀI KHOẢN (CRUD - ADMIN)
   1. sp_QuanLyPhongThucHanh : Thêm / Sửa / Xóa phòng thực hành
   2. sp_QuanLyGiaoVien      : Thêm / Sửa / Xóa giáo viên
   3. sp_QuanLyNhanVien      : Thêm / Sửa / Xóa nhân viên
   4. sp_QuanLyTaiKhoan      : Thêm / Sửa / Khóa-Mở khóa / Xóa tài khoản
   5. sp_QuanLyMonHoc        : Thêm / Sửa / Xóa môn học
   6. sp_QuanLyBoMon         : Thêm / Sửa / Xóa bộ môn
   7. sp_QuanLyLopHoc        : Thêm / Sửa / Xóa lớp học
   ============================================================================ */

-- 1. QUẢN LÝ PHÒNG THỰC HÀNH
CREATE OR ALTER PROCEDURE dbo.sp_QuanLyPhongThucHanh
    @Action     NVARCHAR(20),            -- INSERT | UPDATE | DELETE
    @MaPhong    NVARCHAR(10),
    @TenPhong   NVARCHAR(50) = NULL,
    @ViTri      NVARCHAR(30) = NULL,
    @SucChua    INT          = NULL,
    @TrangThai  TINYINT      = 1
AS
BEGIN
    SET NOCOUNT ON;

    IF @Action = N'INSERT'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.PhongThucHanh WHERE MaPhong = @MaPhong)
        BEGIN
            RAISERROR(N'Mã phòng thực hành đã tồn tại!', 16, 1); RETURN;
        END
        IF ISNULL(@SucChua, 0) <= 0
        BEGIN
            RAISERROR(N'Sức chứa phòng phải lớn hơn 0!', 16, 1); RETURN;
        END
        INSERT INTO dbo.PhongThucHanh (MaPhong, TenPhong, ViTri, SucChua, TrangThai)
        VALUES (@MaPhong, @TenPhong, ISNULL(@ViTri, N''), @SucChua, ISNULL(@TrangThai, 1));
    END
    ELSE IF @Action = N'UPDATE'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.PhongThucHanh WHERE MaPhong = @MaPhong)
        BEGIN
            RAISERROR(N'Không tìm thấy phòng thực hành cần cập nhật!', 16, 1); RETURN;
        END
        IF ISNULL(@SucChua, 0) <= 0
        BEGIN
            RAISERROR(N'Sức chứa phòng phải lớn hơn 0!', 16, 1); RETURN;
        END
        UPDATE dbo.PhongThucHanh
        SET TenPhong  = @TenPhong,
            ViTri     = ISNULL(@ViTri, N''),
            SucChua   = @SucChua,
            TrangThai = ISNULL(@TrangThai, 1)
        WHERE MaPhong = @MaPhong;
    END
    ELSE IF @Action = N'DELETE'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.LichPhongThucHanh WHERE MaPhong = @MaPhong)
        BEGIN
            RAISERROR(N'Không thể xóa phòng đang có lịch thực hành liên kết!', 16, 1); RETURN;
        END
        DELETE FROM dbo.PhongThucHanh WHERE MaPhong = @MaPhong;
    END
    ELSE
        RAISERROR(N'Hành động không hợp lệ (chỉ nhận INSERT, UPDATE, DELETE)!', 16, 1);
END;
GO

-- 2. QUẢN LÝ GIÁO VIÊN
CREATE OR ALTER PROCEDURE dbo.sp_QuanLyGiaoVien
    @Action      NVARCHAR(20),           -- INSERT | UPDATE | DELETE
    @MaGiaoVien  NVARCHAR(10),
    @HoTen       NVARCHAR(50) = NULL,
    @NgaySinh    DATE         = NULL,
    @GioiTinh    NVARCHAR(5)  = N'Nam',
    @SoDienThoai NVARCHAR(15) = NULL,
    @Email       NVARCHAR(50) = NULL,
    @MaBoMon     NVARCHAR(12) = N'BM01'
AS
BEGIN
    SET NOCOUNT ON;

    IF @Action = N'INSERT'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.GiaoVien WHERE MaGiaoVien = @MaGiaoVien)
        BEGIN
            RAISERROR(N'Mã giáo viên đã tồn tại!', 16, 1); RETURN;
        END
        IF NOT EXISTS (SELECT 1 FROM dbo.BoMon WHERE MaBoMon = @MaBoMon)
        BEGIN
            RAISERROR(N'Bộ môn không tồn tại trong hệ thống!', 16, 1); RETURN;
        END
        IF LEN(LTRIM(RTRIM(ISNULL(@SoDienThoai, N'')))) <> 10 OR LTRIM(RTRIM(ISNULL(@SoDienThoai, N''))) LIKE N'%[^0-9]%'
        BEGIN
            RAISERROR(N'Số điện thoại phải gồm đúng 10 chữ số (0-9)!', 16, 1); RETURN;
        END
        INSERT INTO dbo.GiaoVien (MaGiaoVien, HoTen, NgaySinh, GioiTinh, SoDienThoai, Email, MaBoMon)
        VALUES (@MaGiaoVien, @HoTen, @NgaySinh, ISNULL(@GioiTinh, N'Nam'), LTRIM(RTRIM(@SoDienThoai)), ISNULL(@Email, N''), @MaBoMon);
    END
    ELSE IF @Action = N'UPDATE'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.GiaoVien WHERE MaGiaoVien = @MaGiaoVien)
        BEGIN
            RAISERROR(N'Không tìm thấy giáo viên cần cập nhật!', 16, 1); RETURN;
        END
        IF NOT EXISTS (SELECT 1 FROM dbo.BoMon WHERE MaBoMon = @MaBoMon)
        BEGIN
            RAISERROR(N'Bộ môn không tồn tại trong hệ thống!', 16, 1); RETURN;
        END
        IF LEN(LTRIM(RTRIM(ISNULL(@SoDienThoai, N'')))) <> 10 OR LTRIM(RTRIM(ISNULL(@SoDienThoai, N''))) LIKE N'%[^0-9]%'
        BEGIN
            RAISERROR(N'Số điện thoại phải gồm đúng 10 chữ số (0-9)!', 16, 1); RETURN;
        END
        UPDATE dbo.GiaoVien
        SET HoTen       = @HoTen,
            NgaySinh    = @NgaySinh,
            GioiTinh    = ISNULL(@GioiTinh, N'Nam'),
            SoDienThoai = LTRIM(RTRIM(@SoDienThoai)),
            Email       = ISNULL(@Email, N''),
            MaBoMon     = @MaBoMon
        WHERE MaGiaoVien = @MaGiaoVien;
    END
    ELSE IF @Action = N'DELETE'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.BanDangKy WHERE MaGiaoVien = @MaGiaoVien)
        BEGIN
            RAISERROR(N'Không thể xóa giáo viên đã có bản đăng ký thực hành!', 16, 1); RETURN;
        END
        IF EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE MaGiaoVien = @MaGiaoVien)
        BEGIN
            RAISERROR(N'Không thể xóa giáo viên đang gắn tài khoản đăng nhập!', 16, 1); RETURN;
        END
        DELETE FROM dbo.GiaoVien WHERE MaGiaoVien = @MaGiaoVien;
    END
    ELSE
        RAISERROR(N'Hành động không hợp lệ (chỉ nhận INSERT, UPDATE, DELETE)!', 16, 1);
END;
GO

-- 3. QUẢN LÝ NHÂN VIÊN
CREATE OR ALTER PROCEDURE dbo.sp_QuanLyNhanVien
    @Action           NVARCHAR(20),           -- INSERT | UPDATE | DELETE
    @MaNhanVien       NVARCHAR(10),
    @HoTen            NVARCHAR(50) = NULL,
    @NgaySinh         DATE         = NULL,
    @GioiTinh         NVARCHAR(5)  = N'Nam',
    @SoDienThoai      NVARCHAR(15) = NULL,
    @Email            NVARCHAR(50) = NULL,
    @MaMonHocPhuTrach NVARCHAR(10) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @MH NVARCHAR(10) = NULLIF(LTRIM(RTRIM(ISNULL(@MaMonHocPhuTrach, N''))), N'');

    IF @Action = N'INSERT'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.NhanVien WHERE MaNhanVien = @MaNhanVien)
        BEGIN
            RAISERROR(N'Mã nhân viên đã tồn tại!', 16, 1); RETURN;
        END
        IF LEN(LTRIM(RTRIM(ISNULL(@SoDienThoai, N'')))) <> 10 OR LTRIM(RTRIM(ISNULL(@SoDienThoai, N''))) LIKE N'%[^0-9]%'
        BEGIN
            RAISERROR(N'Số điện thoại phải gồm đúng 10 chữ số (0-9)!', 16, 1); RETURN;
        END
        IF @MH IS NOT NULL AND EXISTS (SELECT 1 FROM dbo.NhanVien WHERE MaMonHocPhuTrach = @MH)
        BEGIN
            RAISERROR(N'Môn học này đã có nhân viên khác phụ trách! Mỗi môn học chỉ do 1 nhân viên phụ trách.', 16, 1); RETURN;
        END
        INSERT INTO dbo.NhanVien (MaNhanVien, HoTen, NgaySinh, GioiTinh, SoDienThoai, Email, MaMonHocPhuTrach)
        VALUES (@MaNhanVien, @HoTen, @NgaySinh, ISNULL(@GioiTinh, N'Nam'), LTRIM(RTRIM(@SoDienThoai)), ISNULL(@Email, N''), @MH);
    END
    ELSE IF @Action = N'UPDATE'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.NhanVien WHERE MaNhanVien = @MaNhanVien)
        BEGIN
            RAISERROR(N'Không tìm thấy nhân viên cần cập nhật!', 16, 1); RETURN;
        END
        IF LEN(LTRIM(RTRIM(ISNULL(@SoDienThoai, N'')))) <> 10 OR LTRIM(RTRIM(ISNULL(@SoDienThoai, N''))) LIKE N'%[^0-9]%'
        BEGIN
            RAISERROR(N'Số điện thoại phải gồm đúng 10 chữ số (0-9)!', 16, 1); RETURN;
        END
        IF @MH IS NOT NULL AND EXISTS (SELECT 1 FROM dbo.NhanVien WHERE MaMonHocPhuTrach = @MH AND MaNhanVien <> @MaNhanVien)
        BEGIN
            RAISERROR(N'Môn học này đã có nhân viên khác phụ trách! Mỗi môn học chỉ do 1 nhân viên phụ trách.', 16, 1); RETURN;
        END
        UPDATE dbo.NhanVien
        SET HoTen            = @HoTen,
            NgaySinh         = @NgaySinh,
            GioiTinh         = ISNULL(@GioiTinh, N'Nam'),
            SoDienThoai      = LTRIM(RTRIM(@SoDienThoai)),
            Email            = ISNULL(@Email, N''),
            MaMonHocPhuTrach = @MH
        WHERE MaNhanVien = @MaNhanVien;
    END
    ELSE IF @Action = N'DELETE'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.LichPhongThucHanh WHERE MaNhanVien = @MaNhanVien)
        BEGIN
            RAISERROR(N'Không thể xóa nhân viên đang phụ trách buổi thực hành!', 16, 1); RETURN;
        END
        IF EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE MaNhanVien = @MaNhanVien)
        BEGIN
            RAISERROR(N'Không thể xóa nhân viên đang gắn tài khoản đăng nhập!', 16, 1); RETURN;
        END
        DELETE FROM dbo.NhanVien WHERE MaNhanVien = @MaNhanVien;
    END
    ELSE
        RAISERROR(N'Hành động không hợp lệ (chỉ nhận INSERT, UPDATE, DELETE)!', 16, 1);
END;
GO

-- 4. QUẢN LÝ TÀI KHOẢN (kết hợp Trigger trg_KiemTraSoHuuTaiKhoan)
CREATE OR ALTER PROCEDURE dbo.sp_QuanLyTaiKhoan
    @Action      NVARCHAR(20),           -- INSERT | UPDATE | TOGGLE_LOCK | DELETE
    @MaTaiKhoan  NVARCHAR(20),
    @TenDangNhap NVARCHAR(50)  = NULL,
    @MatKhau     NVARCHAR(100) = NULL,
    @VaiTro      NVARCHAR(30)  = NULL,
    @TrangThai   BIT           = 1,
    @MaGiaoVien  NVARCHAR(10)  = NULL,
    @MaNhanVien  NVARCHAR(10)  = NULL
AS
BEGIN
    SET NOCOUNT ON;

    IF @Action = N'INSERT'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE MaTaiKhoan = @MaTaiKhoan)
        BEGIN
            RAISERROR(N'Mã tài khoản đã tồn tại!', 16, 1); RETURN;
        END
        IF EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE TenDangNhap = @TenDangNhap)
        BEGIN
            RAISERROR(N'Tên đăng nhập đã tồn tại trong hệ thống!', 16, 1); RETURN;
        END
        INSERT INTO dbo.TaiKhoan (MaTaiKhoan, TenDangNhap, MatKhau, VaiTro, NgayTao, TrangThai, MaGiaoVien, MaNhanVien)
        VALUES (@MaTaiKhoan, @TenDangNhap, @MatKhau, ISNULL(@VaiTro, N'GiaoVien'), GETDATE(), ISNULL(@TrangThai, 1), @MaGiaoVien, @MaNhanVien);
    END
    ELSE IF @Action = N'UPDATE'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE MaTaiKhoan = @MaTaiKhoan)
        BEGIN
            RAISERROR(N'Không tìm thấy tài khoản cần cập nhật!', 16, 1); RETURN;
        END
        IF EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE TenDangNhap = @TenDangNhap AND MaTaiKhoan <> @MaTaiKhoan)
        BEGIN
            RAISERROR(N'Tên đăng nhập đã bị trùng với tài khoản khác!', 16, 1); RETURN;
        END
        UPDATE dbo.TaiKhoan
        SET TenDangNhap = @TenDangNhap,
            MatKhau     = @MatKhau,
            VaiTro      = @VaiTro,
            TrangThai   = ISNULL(@TrangThai, 1),
            MaGiaoVien  = @MaGiaoVien,
            MaNhanVien  = @MaNhanVien
        WHERE MaTaiKhoan = @MaTaiKhoan;
    END
    ELSE IF @Action = N'TOGGLE_LOCK'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.TaiKhoan WHERE MaTaiKhoan = @MaTaiKhoan)
        BEGIN
            RAISERROR(N'Không tìm thấy tài khoản!', 16, 1); RETURN;
        END
        IF @MaTaiKhoan = N'TK000'
        BEGIN
            RAISERROR(N'Không thể khóa tài khoản quản trị mặc định!', 16, 1); RETURN;
        END
        UPDATE dbo.TaiKhoan
        SET TrangThai = CASE WHEN TrangThai = 1 THEN 0 ELSE 1 END
        WHERE MaTaiKhoan = @MaTaiKhoan;
    END
    ELSE IF @Action = N'DELETE'
    BEGIN
        IF @MaTaiKhoan = N'TK000'
        BEGIN
            RAISERROR(N'Không thể xóa tài khoản quản trị mặc định!', 16, 1); RETURN;
        END
        IF EXISTS (SELECT 1 FROM dbo.LichSuThayDoiLich WHERE MaTaiKhoan = @MaTaiKhoan)
           OR EXISTS (SELECT 1 FROM dbo.BanDangKy WHERE MaTaiKhoanDuyet = @MaTaiKhoan)
        BEGIN
            RAISERROR(N'Không thể xóa tài khoản đã phát sinh lịch sử duyệt hoặc thay đổi lịch!', 16, 1); RETURN;
        END
        DELETE FROM dbo.TaiKhoan WHERE MaTaiKhoan = @MaTaiKhoan;
    END
    ELSE
        RAISERROR(N'Hành động không hợp lệ (chỉ nhận INSERT, UPDATE, TOGGLE_LOCK, DELETE)!', 16, 1);
END;
GO

-- 5. QUẢN LÝ MÔN HỌC
CREATE OR ALTER PROCEDURE dbo.sp_QuanLyMonHoc
    @Action    NVARCHAR(20),             -- INSERT | UPDATE | DELETE
    @MaMonHoc  NVARCHAR(10),
    @TenMonHoc NVARCHAR(50) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    IF @Action = N'INSERT'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.MonHoc WHERE MaMonHoc = @MaMonHoc)
        BEGIN
            RAISERROR(N'Mã môn học đã tồn tại!', 16, 1); RETURN;
        END
        INSERT INTO dbo.MonHoc (MaMonHoc, TenMonHoc) VALUES (@MaMonHoc, @TenMonHoc);
    END
    ELSE IF @Action = N'UPDATE'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.MonHoc WHERE MaMonHoc = @MaMonHoc)
        BEGIN
            RAISERROR(N'Không tìm thấy môn học cần cập nhật!', 16, 1); RETURN;
        END
        UPDATE dbo.MonHoc SET TenMonHoc = @TenMonHoc WHERE MaMonHoc = @MaMonHoc;
    END
    ELSE IF @Action = N'DELETE'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.BanDangKy WHERE MaMonHoc = @MaMonHoc)
        BEGIN
            RAISERROR(N'Không thể xóa môn học đã có bản đăng ký thực hành!', 16, 1); RETURN;
        END
        DELETE FROM dbo.MonHoc WHERE MaMonHoc = @MaMonHoc;
    END
    ELSE
        RAISERROR(N'Hành động không hợp lệ (chỉ nhận INSERT, UPDATE, DELETE)!', 16, 1);
END;
GO

-- 6. QUẢN LÝ BỘ MÔN
CREATE OR ALTER PROCEDURE dbo.sp_QuanLyBoMon
    @Action    NVARCHAR(20),             -- INSERT | UPDATE | DELETE
    @MaBoMon   NVARCHAR(12),
    @TenBoMon  NVARCHAR(50)  = NULL,
    @ChuyenMon NVARCHAR(100) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    IF @Action = N'INSERT'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.BoMon WHERE MaBoMon = @MaBoMon)
        BEGIN
            RAISERROR(N'Mã bộ môn đã tồn tại!', 16, 1); RETURN;
        END
        INSERT INTO dbo.BoMon (MaBoMon, TenBoMon, ChuyenMon)
        VALUES (@MaBoMon, @TenBoMon, ISNULL(@ChuyenMon, N''));
    END
    ELSE IF @Action = N'UPDATE'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.BoMon WHERE MaBoMon = @MaBoMon)
        BEGIN
            RAISERROR(N'Không tìm thấy bộ môn cần cập nhật!', 16, 1); RETURN;
        END
        UPDATE dbo.BoMon
        SET TenBoMon = @TenBoMon, ChuyenMon = ISNULL(@ChuyenMon, N'')
        WHERE MaBoMon = @MaBoMon;
    END
    ELSE IF @Action = N'DELETE'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.GiaoVien WHERE MaBoMon = @MaBoMon)
        BEGIN
            RAISERROR(N'Không thể xóa bộ môn đang có giáo viên trực thuộc!', 16, 1); RETURN;
        END
        DELETE FROM dbo.BoMon WHERE MaBoMon = @MaBoMon;
    END
    ELSE
        RAISERROR(N'Hành động không hợp lệ (chỉ nhận INSERT, UPDATE, DELETE)!', 16, 1);
END;
GO

-- 7. QUẢN LÝ LỚP HỌC
CREATE OR ALTER PROCEDURE dbo.sp_QuanLyLopHoc
    @Action      NVARCHAR(20),           -- INSERT | UPDATE | DELETE
    @MaLop       NVARCHAR(10),
    @TenLop      NVARCHAR(50) = NULL,
    @QuanSo      INT          = NULL,
    @LopTruong   NVARCHAR(50) = NULL,
    @SoDienThoai NVARCHAR(15) = NULL
AS
BEGIN
    SET NOCOUNT ON;

    IF @Action = N'INSERT'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.LopHoc WHERE MaLop = @MaLop)
        BEGIN
            RAISERROR(N'Mã lớp học đã tồn tại!', 16, 1); RETURN;
        END
        IF ISNULL(@QuanSo, 0) <= 0
        BEGIN
            RAISERROR(N'Quân số lớp phải lớn hơn 0!', 16, 1); RETURN;
        END
        IF LEN(LTRIM(RTRIM(ISNULL(@SoDienThoai, N'')))) <> 10 OR LTRIM(RTRIM(ISNULL(@SoDienThoai, N''))) LIKE N'%[^0-9]%'
        BEGIN
            RAISERROR(N'Số điện thoại liên hệ phải gồm đúng 10 chữ số (0-9)!', 16, 1); RETURN;
        END
        INSERT INTO dbo.LopHoc (MaLop, TenLop, QuanSo, LopTruong, SoDienThoai)
        VALUES (@MaLop, @TenLop, @QuanSo, ISNULL(@LopTruong, N''), LTRIM(RTRIM(@SoDienThoai)));
    END
    ELSE IF @Action = N'UPDATE'
    BEGIN
        IF NOT EXISTS (SELECT 1 FROM dbo.LopHoc WHERE MaLop = @MaLop)
        BEGIN
            RAISERROR(N'Không tìm thấy lớp học cần cập nhật!', 16, 1); RETURN;
        END
        IF ISNULL(@QuanSo, 0) <= 0
        BEGIN
            RAISERROR(N'Quân số lớp phải lớn hơn 0!', 16, 1); RETURN;
        END
        IF LEN(LTRIM(RTRIM(ISNULL(@SoDienThoai, N'')))) <> 10 OR LTRIM(RTRIM(ISNULL(@SoDienThoai, N''))) LIKE N'%[^0-9]%'
        BEGIN
            RAISERROR(N'Số điện thoại liên hệ phải gồm đúng 10 chữ số (0-9)!', 16, 1); RETURN;
        END
        UPDATE dbo.LopHoc
        SET TenLop      = @TenLop,
            QuanSo      = @QuanSo,
            LopTruong   = ISNULL(@LopTruong, N''),
            SoDienThoai = LTRIM(RTRIM(@SoDienThoai))
        WHERE MaLop = @MaLop;
    END
    ELSE IF @Action = N'DELETE'
    BEGIN
        IF EXISTS (SELECT 1 FROM dbo.BanDangKy WHERE MaLop = @MaLop)
        BEGIN
            RAISERROR(N'Không thể xóa lớp học đã có bản đăng ký thực hành!', 16, 1); RETURN;
        END
        DELETE FROM dbo.LopHoc WHERE MaLop = @MaLop;
    END
    ELSE
        RAISERROR(N'Hành động không hợp lệ (chỉ nhận INSERT, UPDATE, DELETE)!', 16, 1);
END;
GO
