IF DB_ID(N'QL_LichThucHanh_V4') IS NULL
BEGIN
    CREATE DATABASE QL_LichThucHanh_V4;
END
GO

USE QL_LichThucHanh_V4;
GO
SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

/* ============================================================================
   PHẦN 1: ĐỊNH NGHĨA CẤU TRÚC BẢNG (PRIMARY KEY, FOREIGN KEY, DEFAULT, COMPUTED)
   ============================================================================ */

IF OBJECT_ID(N'dbo.BoMon', N'U') IS NULL
CREATE TABLE dbo.BoMon (
    MaBoMon   NVARCHAR(12)  NOT NULL PRIMARY KEY,
    TenBoMon  NVARCHAR(50)  NOT NULL,
    ChuyenMon NVARCHAR(100) NULL
);
GO

IF OBJECT_ID(N'dbo.MonHoc', N'U') IS NULL
CREATE TABLE dbo.MonHoc (
    MaMonHoc  NVARCHAR(10) NOT NULL PRIMARY KEY,
    TenMonHoc NVARCHAR(50) NOT NULL
);
GO

IF OBJECT_ID(N'dbo.LopHoc', N'U') IS NULL
CREATE TABLE dbo.LopHoc (
    MaLop       NVARCHAR(10) NOT NULL PRIMARY KEY,
    TenLop      NVARCHAR(50) NOT NULL,
    QuanSo      INT          NOT NULL,
    LopTruong   NVARCHAR(50) NULL,
    SoDienThoai NVARCHAR(15) NULL
);
GO

IF OBJECT_ID(N'dbo.PhongThucHanh', N'U') IS NULL
CREATE TABLE dbo.PhongThucHanh (
    MaPhong   NVARCHAR(10) NOT NULL PRIMARY KEY,
    TenPhong  NVARCHAR(50) NOT NULL,
    ViTri     NVARCHAR(30) NULL,
    SucChua   INT          NOT NULL,
    TrangThai TINYINT      NOT NULL CONSTRAINT DF_PhongThucHanh_TrangThai DEFAULT (1) -- 1: Sẵn sàng, 0: Bảo trì
);
GO

IF OBJECT_ID(N'dbo.GiaoVien', N'U') IS NULL
CREATE TABLE dbo.GiaoVien (
    MaGiaoVien  NVARCHAR(10) NOT NULL PRIMARY KEY,
    HoTen       NVARCHAR(50) NOT NULL,
    NgaySinh    DATE         NULL,
    GioiTinh    NVARCHAR(5)  NULL,
    SoDienThoai NVARCHAR(15) NULL,
    Email       NVARCHAR(50) NULL,
    MaBoMon     NVARCHAR(12) NOT NULL,
    CONSTRAINT FK_GiaoVien_BoMon FOREIGN KEY (MaBoMon) REFERENCES dbo.BoMon(MaBoMon)
);
GO

IF OBJECT_ID(N'dbo.NhanVien', N'U') IS NULL
CREATE TABLE dbo.NhanVien (
    MaNhanVien      NVARCHAR(10) NOT NULL PRIMARY KEY,
    HoTen           NVARCHAR(50) NOT NULL,
    NgaySinh        DATE         NULL,
    GioiTinh        NVARCHAR(5)  NULL,
    SoDienThoai     NVARCHAR(15) NULL,
    Email           NVARCHAR(50) NULL,
    MaPhongPhuTrach NVARCHAR(10) NULL,
    CONSTRAINT FK_NhanVien_Phong FOREIGN KEY (MaPhongPhuTrach) REFERENCES dbo.PhongThucHanh(MaPhong)
);
GO

IF COL_LENGTH(N'dbo.NhanVien', N'MaPhongPhuTrach') IS NULL
    ALTER TABLE dbo.NhanVien ADD MaPhongPhuTrach NVARCHAR(10) NULL;
GO

IF OBJECT_ID(N'dbo.TaiKhoan', N'U') IS NULL
CREATE TABLE dbo.TaiKhoan (
    MaTaiKhoan  NVARCHAR(20)  NOT NULL PRIMARY KEY,
    TenDangNhap NVARCHAR(50)  NOT NULL UNIQUE,
    MatKhau     NVARCHAR(100) NOT NULL,
    VaiTro      NVARCHAR(30)  NOT NULL, -- GiaoVien | NhanVien | TruongTrungTam
    NgayTao     DATETIME      NULL CONSTRAINT DF_TaiKhoan_NgayTao DEFAULT (GETDATE()),
    TrangThai   BIT           NOT NULL CONSTRAINT DF_TaiKhoan_TrangThai DEFAULT (1), -- 1: Hoạt động, 0: Tạm khóa
    MaGiaoVien  NVARCHAR(10)  NULL,
    MaNhanVien  NVARCHAR(10)  NULL,
    CONSTRAINT FK_TaiKhoan_GiaoVien FOREIGN KEY (MaGiaoVien) REFERENCES dbo.GiaoVien(MaGiaoVien),
    CONSTRAINT FK_TaiKhoan_NhanVien FOREIGN KEY (MaNhanVien) REFERENCES dbo.NhanVien(MaNhanVien)
);
GO

IF OBJECT_ID(N'dbo.BanDangKy', N'U') IS NULL
CREATE TABLE dbo.BanDangKy (
    MaDangKy           NVARCHAR(15)  NOT NULL PRIMARY KEY,
    NamHoc             NVARCHAR(15)  NOT NULL,
    HocKy              NVARCHAR(5)   NOT NULL,
    TietBatDauMongMuon INT           NOT NULL,
    TietKetThucMongMuon INT          NOT NULL,
    TongSoBuoi         INT           NOT NULL,
    NgayBatDau         DATE          NOT NULL,
    NgayKetThuc        DATE          NOT NULL,
    ThuTrongTuan       INT           NOT NULL, -- 2..7 (Thứ 2..Thứ 7), 8 (Chủ nhật)
    NgayDangKy         DATETIME      NULL CONSTRAINT DF_BanDangKy_NgayDangKy DEFAULT (GETDATE()),
    TrangThai          TINYINT       NOT NULL CONSTRAINT DF_BanDangKy_TrangThai DEFAULT (0), -- 0: Chờ duyệt, 1: Đã duyệt, 2: Từ chối, 3: Đã hủy
    NgayDuyet          DATETIME      NULL,
    LyDoTuChoi         NVARCHAR(200) NULL,
    TrangThaiXuLy      NVARCHAR(30)  NOT NULL CONSTRAINT DF_BanDangKy_TrangThaiXuLy DEFAULT (N'MOI'), -- MOI | CHO_GV_SUA | DA_SUA_GUI_LAI | CHO_ADMIN_TU_CHOI | DA_XU_LY
    TruongLoi          NVARCHAR(200) NULL,
    NoiDungYeuCauSua   NVARCHAR(500) NULL,
    MaGiaoVien         NVARCHAR(10)  NOT NULL,
    MaLop              NVARCHAR(10)  NOT NULL,
    MaLopGhep          NVARCHAR(10)  NULL,
    MaMonHoc           NVARCHAR(10)  NOT NULL,
    MaPhongMongMuon    NVARCHAR(10)  NULL,
    MaTaiKhoanDuyet    NVARCHAR(20)  NULL,
    CONSTRAINT FK_BanDangKy_GiaoVien FOREIGN KEY (MaGiaoVien)      REFERENCES dbo.GiaoVien(MaGiaoVien),
    CONSTRAINT FK_BanDangKy_LopHoc   FOREIGN KEY (MaLop)           REFERENCES dbo.LopHoc(MaLop),
    CONSTRAINT FK_BanDangKy_LopGhep  FOREIGN KEY (MaLopGhep)       REFERENCES dbo.LopHoc(MaLop),
    CONSTRAINT FK_BanDangKy_MonHoc   FOREIGN KEY (MaMonHoc)        REFERENCES dbo.MonHoc(MaMonHoc),
    CONSTRAINT FK_BanDangKy_PhongMM  FOREIGN KEY (MaPhongMongMuon) REFERENCES dbo.PhongThucHanh(MaPhong),
    CONSTRAINT FK_BanDangKy_TaiKhoan FOREIGN KEY (MaTaiKhoanDuyet) REFERENCES dbo.TaiKhoan(MaTaiKhoan)
);
GO

IF COL_LENGTH(N'dbo.BanDangKy', N'TrangThaiXuLy') IS NULL
    ALTER TABLE dbo.BanDangKy ADD TrangThaiXuLy NVARCHAR(30) NOT NULL CONSTRAINT DF_BanDangKy_TrangThaiXuLy_Mig DEFAULT (N'MOI');
IF COL_LENGTH(N'dbo.BanDangKy', N'TruongLoi') IS NULL
    ALTER TABLE dbo.BanDangKy ADD TruongLoi NVARCHAR(200) NULL;
IF COL_LENGTH(N'dbo.BanDangKy', N'NoiDungYeuCauSua') IS NULL
    ALTER TABLE dbo.BanDangKy ADD NoiDungYeuCauSua NVARCHAR(500) NULL;
IF COL_LENGTH(N'dbo.BanDangKy', N'DanhSachThu') IS NULL
    ALTER TABLE dbo.BanDangKy ADD DanhSachThu NVARCHAR(200) NULL;
ELSE
    ALTER TABLE dbo.BanDangKy ALTER COLUMN DanhSachThu NVARCHAR(200) NULL;
IF COL_LENGTH(N'dbo.BanDangKy', N'MaLopGhep') IS NULL
    ALTER TABLE dbo.BanDangKy ADD MaLopGhep NVARCHAR(10) NULL;
IF COL_LENGTH(N'dbo.BanDangKy', N'MaPhongMongMuon') IS NULL
    ALTER TABLE dbo.BanDangKy ADD MaPhongMongMuon NVARCHAR(10) NULL;
GO

IF OBJECT_ID(N'dbo.LichPhongThucHanh', N'U') IS NULL
CREATE TABLE dbo.LichPhongThucHanh (
    MaLichPhong  NVARCHAR(20)  NOT NULL PRIMARY KEY,
    Ngay         DATE          NOT NULL,
    TietBatDau   INT           NOT NULL,
    TietKetThuc  INT           NOT NULL,
    TongThoiGian AS (([TietKetThuc] - [TietBatDau]) + 1),
    TrangThai    TINYINT       NOT NULL CONSTRAINT DF_LichPhong_TrangThai DEFAULT (0), -- 0: Chưa diễn ra, 1: Đã sử dụng, 2: Hủy/Dời
    GhiChu       NVARCHAR(200) NULL,
    MaDangKy     NVARCHAR(15)  NOT NULL,
    MaPhong      NVARCHAR(10)  NOT NULL,
    MaNhanVien   NVARCHAR(10)  NOT NULL,
    CONSTRAINT FK_Lich_BanDangKy     FOREIGN KEY (MaDangKy)   REFERENCES dbo.BanDangKy(MaDangKy),
    CONSTRAINT FK_Lich_PhongThucHanh FOREIGN KEY (MaPhong)    REFERENCES dbo.PhongThucHanh(MaPhong),
    CONSTRAINT FK_Lich_NhanVien      FOREIGN KEY (MaNhanVien) REFERENCES dbo.NhanVien(MaNhanVien)
);
GO

IF OBJECT_ID(N'dbo.LichSuThayDoiLich', N'U') IS NULL
CREATE TABLE dbo.LichSuThayDoiLich (
    MaLichSu    INT           IDENTITY(1,1) NOT NULL PRIMARY KEY,
    HanhDong    NVARCHAR(50)  NOT NULL,
    NoiDungCu   NVARCHAR(MAX) NULL,
    NoiDungMoi  NVARCHAR(MAX) NULL,
    ThoiGian    DATETIME      NULL CONSTRAINT DF_LichSu_ThoiGian DEFAULT (GETDATE()),
    MaLichPhong NVARCHAR(20)  NOT NULL,
    MaTaiKhoan  NVARCHAR(20)  NOT NULL,
    CONSTRAINT FK_LichSu_Lich     FOREIGN KEY (MaLichPhong) REFERENCES dbo.LichPhongThucHanh(MaLichPhong),
    CONSTRAINT FK_LichSu_TaiKhoan FOREIGN KEY (MaTaiKhoan)  REFERENCES dbo.TaiKhoan(MaTaiKhoan)
);
GO

IF OBJECT_ID(N'dbo.YeuCauQuenMatKhau', N'U') IS NULL
CREATE TABLE dbo.YeuCauQuenMatKhau (
    Id           INT           IDENTITY(1,1) NOT NULL PRIMARY KEY,
    TenDangNhap  NVARCHAR(50)  NOT NULL,
    SoDienThoai  NVARCHAR(15)  NOT NULL,
    ThoiGian     DATETIME      NOT NULL CONSTRAINT DF_QuenMK_ThoiGian DEFAULT (GETDATE()),
    TrangThai    NVARCHAR(50)  NOT NULL CONSTRAINT DF_QuenMK_TrangThai DEFAULT (N'Chờ xử lý'),
    NgayXuLy     DATETIME      NULL,
    GhiChuAdmin  NVARCHAR(200) NULL
);
GO

/* ============================================================================
   PHẦN 2: NẠP DỮ LIỆU MẪU CHUẨN (CHỈ NẠP KHI BẢNG ĐANG TRỐNG)
   ============================================================================ */

IF NOT EXISTS (SELECT 1 FROM dbo.BoMon)
BEGIN
    INSERT INTO dbo.BoMon (MaBoMon, TenBoMon, ChuyenMon) VALUES
    (N'BM01', N'Công nghệ phần mềm', N'Phát triển phần mềm & Web'),
    (N'BM02', N'Mạng máy tính',       N'Mạng & An toàn thông tin'),
    (N'BM03', N'Khoa học máy tính',   N'Trí tuệ nhân tạo & Thuật toán'),
    (N'BM04', N'Kỹ thuật máy tính',   N'Phần cứng & Hệ thống nhúng'),
    (N'BM05', N'Hệ thống thông tin',  N'Cơ sở dữ liệu & Phân tích dữ liệu');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.MonHoc)
BEGIN
    INSERT INTO dbo.MonHoc (MaMonHoc, TenMonHoc) VALUES
    (N'MH01', N'Lập trình C'),
    (N'MH02', N'Lập trình C++'),
    (N'MH03', N'Cơ sở dữ liệu'),
    (N'MH04', N'Mạng máy tính'),
    (N'MH05', N'Bảo trì máy tính'),
    (N'MH06', N'Phân tích và TKGT'),
    (N'MH07', N'AI cơ bản'),
    (N'MH08', N'Quản trị mạng'),
    (N'MH09', N'An toàn mạng'),
    (N'MH10', N'Cấu trúc máy tính'),
    (N'MH11', N'Thiết kế web'),
    (N'MH12', N'Java cơ bản'),
    (N'MH13', N'Python cơ bản');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.LopHoc)
BEGIN
    INSERT INTO dbo.LopHoc (MaLop, TenLop, QuanSo, LopTruong, SoDienThoai) VALUES
    (N'L001', N'CNTT1',  24, N'Trần Văn Bình',   N'0912340001'),
    (N'L002', N'CNTT2',  24, N'Lê Thị Chi',      N'0912340002'),
    (N'L003', N'TTNT',   15, N'Phạm Minh Đức',   N'0912340003'),
    (N'L004', N'TBBKNL', 10, N'Nguyễn Hải Đăng', N'0912340004'),
    (N'L005', N'BDATTT',  8, N'Hoàng Anh Tuấn',  N'0912340005'),
    (N'L006', N'TKCTTL',  8, N'Vũ Minh Khôi',    N'0912340006');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.PhongThucHanh)
BEGIN
    INSERT INTO dbo.PhongThucHanh (MaPhong, TenPhong, ViTri, SucChua, TrangThai) VALUES
    (N'PH01', N'Phòng máy P.301', N'Tòa H3 - Tầng 3', 40, 1),
    (N'PH02', N'Phòng máy P.302', N'Tòa H3 - Tầng 3', 45, 1),
    (N'PH03', N'Phòng máy P.401', N'Tòa A2 - Tầng 4', 50, 1),
    (N'PH04', N'Phòng máy P.402', N'Tòa A2 - Tầng 4', 35, 0),
    (N'PH05', N'Phòng Lab Mạng',  N'Tòa H3 - Tầng 5', 40, 1),
    (N'PH06', N'Phòng Lab AI',    N'Tòa H1 - Tầng 2', 48, 1),
    (N'PH07', N'Phòng máy P.205', N'Tòa H1 - Tầng 2', 25, 1);
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.GiaoVien)
BEGIN
    INSERT INTO dbo.GiaoVien (MaGiaoVien, HoTen, NgaySinh, GioiTinh, SoDienThoai, Email, MaBoMon) VALUES
    (N'GV001', N'Nguyễn Minh Anh', '1985-10-02', N'Nam', N'0905000001', N'gv1@mta.edu.vn',  N'BM01'),
    (N'GV002', N'Trần Thu Hà',     '1988-12-04', N'Nữ',  N'0905000002', N'gv2@mta.edu.vn',  N'BM05'),
    (N'GV003', N'Lê Văn Cường',    '1984-05-23', N'Nam', N'0905000003', N'gv3@mta.edu.vn',  N'BM02'),
    (N'GV004', N'Bùi Thị Dung',    '1990-01-15', N'Nữ',  N'0905000004', N'gv4@mta.edu.vn',  N'BM03'),
    (N'GV005', N'Ngô Quang Huy',   '1986-07-19', N'Nam', N'0905000005', N'gv5@mta.edu.vn',  N'BM04'),
    (N'GV006', N'Phạm Lan Hương',  '1991-08-10', N'Nữ',  N'0905000006', N'gv6@mta.edu.vn',  N'BM01'),
    (N'GV007', N'Vũ Đức Mạnh',     '1983-03-14', N'Nam', N'0905000007', N'gv7@mta.edu.vn',  N'BM02'),
    (N'GV008', N'Đỗ Thanh Nga',    '1989-11-28', N'Nữ',  N'0905000008', N'gv8@mta.edu.vn',  N'BM03'),
    (N'GV009', N'Hoàng Tiến Dũng', '1982-06-07', N'Nam', N'0905000009', N'gv9@mta.edu.vn',  N'BM04'),
    (N'GV010', N'Nguyễn Hải Yến',  '1992-09-19', N'Nữ',  N'0905000010', N'gv10@mta.edu.vn', N'BM05'),
    (N'GV011', N'Trịnh Xuân Bắc',  '1987-04-11', N'Nam', N'0905000011', N'gv11@mta.edu.vn', N'BM01'),
    (N'GV012', N'Phan Thị Mai',    '1993-02-22', N'Nữ',  N'0905000012', N'gv12@mta.edu.vn', N'BM02'),
    (N'GV013', N'Đặng Quốc Bảo',   '1981-12-09', N'Nam', N'0905000013', N'gv13@mta.edu.vn', N'BM03'),
    (N'GV014', N'Lý Ngọc Ánh',     '1990-05-30', N'Nữ',  N'0905000014', N'gv14@mta.edu.vn', N'BM04'),
    (N'GV015', N'Chu Văn Kiên',    '1986-08-17', N'Nam', N'0905000015', N'gv15@mta.edu.vn', N'BM05');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.NhanVien)
BEGIN
    INSERT INTO dbo.NhanVien (MaNhanVien, HoTen, NgaySinh, GioiTinh, SoDienThoai, Email, MaPhongPhuTrach) VALUES
    (N'NV001', N'Nguyễn Văn An',     '1985-12-03', N'Nam', N'0912345001', N'nv1@mta.edu.vn', N'PH01'),
    (N'NV002', N'Lê Thị Bình',       '1992-07-21', N'Nữ',  N'0912345002', N'nv2@mta.edu.vn', N'PH02'),
    (N'NV003', N'Hoàng Mạnh Cường',  '1990-09-15', N'Nam', N'0912345003', N'nv3@mta.edu.vn', N'PH03'),
    (N'NV004', N'Trần Thùy Dung',    '1994-11-09', N'Nữ',  N'0912345004', N'nv4@mta.edu.vn', N'PH04'),
    (N'NV005', N'Phạm Đức Duy',      '1989-02-18', N'Nam', N'0912345005', N'nv5@mta.edu.vn', N'PH05'),
    (N'NV006', N'Võ Minh Hải',       '1991-06-12', N'Nam', N'0912345006', N'nv6@mta.edu.vn', N'PH06'),
    (N'NV007', N'Bùi Thu Hiền',      '1995-04-25', N'Nữ',  N'0912345007', N'nv7@mta.edu.vn', N'PH07');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.TaiKhoan)
BEGIN
    INSERT INTO dbo.TaiKhoan (MaTaiKhoan, TenDangNhap, MatKhau, VaiTro, NgayTao, TrangThai, MaGiaoVien, MaNhanVien) VALUES
    (N'TK000', N'admin', N'123',  N'TruongTrungTam', '2024-09-01', 1, NULL, NULL),
    (N'TK001', N'gv1',   N'gv1',  N'GiaoVien',       '2024-12-10', 1, N'GV001', NULL),
    (N'TK002', N'gv2',   N'gv2',  N'GiaoVien',       '2024-12-10', 1, N'GV002', NULL),
    (N'TK003', N'gv3',   N'gv3',  N'GiaoVien',       '2024-12-10', 1, N'GV003', NULL),
    (N'TK004', N'gv4',   N'gv4',  N'GiaoVien',       '2024-12-10', 1, N'GV004', NULL),
    (N'TK005', N'gv5',   N'gv5',  N'GiaoVien',       '2024-12-10', 1, N'GV005', NULL),
    (N'TK006', N'gv6',   N'gv6',  N'GiaoVien',       '2024-12-10', 1, N'GV006', NULL),
    (N'TK007', N'gv7',   N'gv7',  N'GiaoVien',       '2024-12-10', 1, N'GV007', NULL),
    (N'TK008', N'gv8',   N'gv8',  N'GiaoVien',       '2024-12-10', 1, N'GV008', NULL),
    (N'TK009', N'gv9',   N'gv9',  N'GiaoVien',       '2024-12-10', 1, N'GV009', NULL),
    (N'TK010', N'gv10',  N'gv10', N'GiaoVien',       '2024-12-10', 1, N'GV010', NULL),
    (N'TK011', N'gv11',  N'gv11', N'GiaoVien',       '2024-12-10', 1, N'GV011', NULL),
    (N'TK012', N'gv12',  N'gv12', N'GiaoVien',       '2024-12-10', 1, N'GV012', NULL),
    (N'TK013', N'gv13',  N'gv13', N'GiaoVien',       '2024-12-10', 1, N'GV013', NULL),
    (N'TK014', N'gv14',  N'gv14', N'GiaoVien',       '2024-12-10', 1, N'GV014', NULL),
    (N'TK015', N'gv15',  N'gv15', N'GiaoVien',       '2024-12-10', 1, N'GV015', NULL),
    (N'TK016', N'nv1',   N'nv1',  N'NhanVien',       '2024-12-10', 1, NULL, N'NV001'),
    (N'TK017', N'nv2',   N'nv2',  N'NhanVien',       '2024-12-10', 1, NULL, N'NV002'),
    (N'TK018', N'nv3',   N'nv3',  N'NhanVien',       '2024-12-10', 1, NULL, N'NV003'),
    (N'TK019', N'nv4',   N'nv4',  N'NhanVien',       '2024-12-10', 1, NULL, N'NV004'),
    (N'TK020', N'nv5',   N'nv5',  N'NhanVien',       '2024-12-10', 1, NULL, N'NV005'),
    (N'TK021', N'nv6',   N'nv6',  N'NhanVien',       '2024-12-10', 1, NULL, N'NV006'),
    (N'TK022', N'nv7',   N'nv7',  N'NhanVien',       '2024-12-10', 1, NULL, N'NV007');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.BanDangKy)
BEGIN
    INSERT INTO dbo.BanDangKy (
        MaDangKy, NamHoc, HocKy, TietBatDauMongMuon, TietKetThucMongMuon, TongSoBuoi,
        NgayBatDau, NgayKetThuc, ThuTrongTuan, NgayDangKy, TrangThai, NgayDuyet,
        LyDoTuChoi, MaGiaoVien, MaLop, MaMonHoc, MaTaiKhoanDuyet
    ) VALUES
    (N'BDK001', N'2025-2026', N'1', 1, 3, 12, '2026-01-05', '2026-03-23', 2, '2025-12-20', 1, '2025-12-24', NULL,                                     N'GV001', N'L001', N'MH03', N'TK000'),
    (N'BDK002', N'2025-2026', N'1', 7, 9,  6, '2026-01-06', '2026-02-10', 3, '2025-12-21', 0, NULL,         NULL,                                     N'GV001', N'L002', N'MH02', NULL),
    (N'BDK003', N'2025-2026', N'1', 4, 6, 10, '2026-01-07', '2026-03-18', 4, '2025-12-22', 0, NULL,         NULL,                                     N'GV002', N'L004', N'MH03', NULL),
    (N'BDK004', N'2025-2026', N'1', 1, 4,  6, '2026-01-08', '2026-02-12', 5, '2025-12-22', 2, '2025-12-25', N'Trùng lịch bảo trì phòng Lab Mạng',     N'GV003', N'L003', N'MH09', N'TK000'),
    (N'BDK005', N'2025-2026', N'1', 7, 9,  6, '2026-01-09', '2026-02-13', 6, '2025-12-23', 3, NULL,         NULL,                                     N'GV001', N'L005', N'MH11', NULL),
    (N'BDK006', N'2025-2026', N'1', 4, 6,  6, '2026-01-08', '2026-02-12', 5, '2025-12-24', 2, '2025-12-26', N'Phòng P.402 đang bảo trì thiết bị',     N'GV001', N'L003', N'MH01', N'TK000');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.LichPhongThucHanh)
BEGIN
    INSERT INTO dbo.LichPhongThucHanh (
        MaLichPhong, Ngay, TietBatDau, TietKetThuc, TrangThai, GhiChu, MaDangKy, MaPhong, MaNhanVien
    ) VALUES
    (N'LP001', '2026-01-05', 1, 3, 1, N'Đầy đủ máy hoạt động tốt', N'BDK001', N'PH01', N'NV003'),
    (N'LP002', '2026-01-12', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP003', '2026-01-19', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP004', '2026-01-06', 7, 9, 1, N'Chờ Trưởng TT duyệt',       N'BDK002', N'PH03', N'NV005'),
    (N'LP005', '2026-01-13', 7, 9, 2, N'Dời sang tuần kế tiếp',     N'BDK002', N'PH03', N'NV005'),
    (N'LP021', '2026-01-26', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP022', '2026-02-02', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP023', '2026-02-09', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP024', '2026-02-16', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP025', '2026-02-23', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP026', '2026-03-02', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP027', '2026-03-09', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP028', '2026-03-16', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003'),
    (N'LP029', '2026-03-23', 1, 3, 1, N'',                          N'BDK001', N'PH01', N'NV003');
END
GO

IF NOT EXISTS (SELECT 1 FROM dbo.LichSuThayDoiLich)
BEGIN
    INSERT INTO dbo.LichSuThayDoiLich (HanhDong, NoiDungCu, NoiDungMoi, ThoiGian, MaLichPhong, MaTaiKhoan) VALUES
    (N'Xếp lịch',            N'(Chưa xếp)',                           N'PH01 | 05/01/2026 | Tiết 1-3',              '2025-12-23T08:30:00', N'LP001', N'TK016'),
    (N'Cập nhật trạng thái', N'Chưa diễn ra (0)',                     N'Đã sử dụng (1)',                            '2026-01-05T10:15:00', N'LP001', N'TK016'),
    (N'Dời lịch',            N'PH02 | 13/01/2026 | Tiết 7-9',         N'PH03 | 13/01/2026 | Tiết 7-9 (Hủy/Dời)',    '2026-01-07T14:20:00', N'LP005', N'TK018');
END
GO

/* ============================================================================
   PHẦN 3: VIEW, STORED PROCEDURE VÀ TRIGGER (T-SQL)
   ============================================================================ */

CREATE OR ALTER VIEW dbo.vw_ThongKeSuDungPhong AS
SELECT
    p.MaPhong,
    p.TenPhong,
    p.SucChua,
    p.TrangThai,
    COUNT(l.MaLichPhong) AS SoBuoiDaXep,
    SUM(CASE WHEN l.TrangThai = 1 THEN 1 ELSE 0 END) AS DaSuDung,
    SUM(CASE WHEN l.TrangThai = 2 THEN 1 ELSE 0 END) AS HuyDoi,
    SUM(CASE WHEN l.TrangThai <> 2 THEN l.TongThoiGian ELSE 0 END) AS TongSoTiet
FROM dbo.PhongThucHanh p
LEFT JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
GROUP BY p.MaPhong, p.TenPhong, p.SucChua, p.TrangThai;
GO

CREATE OR ALTER VIEW dbo.vw_LichThucHanhChiTiet AS
SELECT
    l.MaLichPhong,
    l.MaDangKy,
    l.Ngay,
    l.TietBatDau,
    l.TietKetThuc,
    l.TongThoiGian,
    l.MaPhong,
    p.TenPhong,
    lh.TenLop,
    mh.TenMonHoc,
    gv.HoTen AS GiaoVien,
    nv.MaNhanVien,
    nv.HoTen AS TenNhanVien,
    l.TrangThai,
    l.GhiChu
FROM dbo.LichPhongThucHanh l
JOIN dbo.BanDangKy b       ON l.MaDangKy   = b.MaDangKy
JOIN dbo.LopHoc lh         ON b.MaLop      = lh.MaLop
JOIN dbo.MonHoc mh         ON b.MaMonHoc   = mh.MaMonHoc
JOIN dbo.GiaoVien gv       ON b.MaGiaoVien = gv.MaGiaoVien
JOIN dbo.PhongThucHanh p   ON l.MaPhong    = p.MaPhong
JOIN dbo.NhanVien nv       ON l.MaNhanVien = nv.MaNhanVien;
GO

CREATE OR ALTER PROCEDURE dbo.sp_KiemTraXungDotPhong
    @MaPhong        NVARCHAR(10),
    @Ngay           DATE,
    @TietBatDau     INT,
    @TietKetThuc    INT,
    @ExcludeMaLich  NVARCHAR(20) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    SELECT TOP 1
        l.MaLichPhong,
        l.MaDangKy,
        CASE WHEN lh2.TenLop IS NOT NULL THEN CONCAT(lh.TenLop, N' + ', lh2.TenLop) ELSE lh.TenLop END AS TenLop,
        l.TietBatDau,
        l.TietKetThuc
    FROM dbo.LichPhongThucHanh l
    JOIN dbo.BanDangKy b ON l.MaDangKy = b.MaDangKy
    JOIN dbo.LopHoc lh   ON b.MaLop    = lh.MaLop
    LEFT JOIN dbo.LopHoc lh2 ON b.MaLopGhep = lh2.MaLop
    WHERE l.MaPhong = @MaPhong
      AND l.Ngay = @Ngay
      AND l.TrangThai <> 2
      AND (@ExcludeMaLich IS NULL OR l.MaLichPhong <> @ExcludeMaLich)
      AND (@TietBatDau <= l.TietKetThuc AND @TietKetThuc >= l.TietBatDau);
END
GO

CREATE OR ALTER PROCEDURE dbo.sp_DuyetBanDangKy
    @MaDangKy        NVARCHAR(15),
    @TrangThai       TINYINT,      -- 1: Duyệt, 2: Từ chối, 3: Hủy
    @MaTaiKhoanDuyet NVARCHAR(20) = NULL,
    @LyDoTuChoi      NVARCHAR(200) = NULL
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE dbo.BanDangKy
    SET TrangThai        = @TrangThai,
        NgayDuyet        = CASE WHEN @TrangThai IN (1, 2) THEN GETDATE() ELSE NgayDuyet END,
        LyDoTuChoi       = CASE WHEN @TrangThai = 2 THEN @LyDoTuChoi ELSE NULL END,
        MaTaiKhoanDuyet  = COALESCE(@MaTaiKhoanDuyet, MaTaiKhoanDuyet),
        TrangThaiXuLy    = N'DA_XU_LY',
        TruongLoi        = NULL,
        NoiDungYeuCauSua = NULL
    WHERE MaDangKy = @MaDangKy;

    -- Tự động giải phóng các buổi Chưa diễn ra (0) sang Hủy / Dời (2) khi đơn bị Từ chối hoặc Hủy
    IF @TrangThai IN (2, 3)
    BEGIN
        UPDATE dbo.LichPhongThucHanh
        SET TrangThai = 2,
            GhiChu    = CASE
                            WHEN ISNULL(GhiChu, N'') = N'' THEN
                                CASE WHEN @TrangThai = 2 THEN N'Tự động hủy do bản đăng ký bị từ chối' ELSE N'Tự động hủy do giáo viên hủy bản đăng ký' END
                            ELSE GhiChu
                        END
        WHERE MaDangKy = @MaDangKy AND TrangThai = 0;
    END
END
GO

CREATE OR ALTER TRIGGER dbo.trg_LichPhong_GhiNhanSuaTrucTiep
ON dbo.LichPhongThucHanh
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    -- Nếu ứng dụng Web đã tự ghi nhật ký với MaTaiKhoan cụ thể qua CONTEXT_INFO = 0x01 thì bỏ qua
    IF CONTEXT_INFO() = 0x01 RETURN;

    INSERT INTO dbo.LichSuThayDoiLich (HanhDong, NoiDungCu, NoiDungMoi, ThoiGian, MaLichPhong, MaTaiKhoan)
    SELECT
        CASE WHEN d.MaPhong <> i.MaPhong OR d.Ngay <> i.Ngay OR d.TietBatDau <> i.TietBatDau OR d.TietKetThuc <> i.TietKetThuc
             THEN N'Dời lịch (SQL)'
             ELSE N'Cập nhật trạng thái (SQL)' END,
        CONCAT(d.MaPhong, N' | ', CONVERT(NVARCHAR(10), d.Ngay, 103), N' | Tiết ', d.TietBatDau, N'-', d.TietKetThuc, N' | TT=', d.TrangThai),
        CONCAT(i.MaPhong, N' | ', CONVERT(NVARCHAR(10), i.Ngay, 103), N' | Tiết ', i.TietBatDau, N'-', i.TietKetThuc, N' | TT=', i.TrangThai),
        GETDATE(),
        i.MaLichPhong,
        N'TK000'
    FROM deleted d
    JOIN inserted i ON d.MaLichPhong = i.MaLichPhong;
END
GO

CREATE OR ALTER TRIGGER dbo.trg_BanDangKy_KiemTraNgay
ON dbo.BanDangKy
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF NOT EXISTS (SELECT 1 FROM deleted) OR UPDATE(NgayBatDau) OR UPDATE(NgayKetThuc)
    BEGIN
        IF EXISTS (SELECT 1 FROM inserted WHERE NgayBatDau > NgayKetThuc)
        BEGIN
            RAISERROR(N'Vi phạm ràng buộc ngày: Ngày bắt đầu không được lớn hơn ngày kết thúc!', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END
    END

    IF NOT EXISTS (SELECT 1 FROM deleted) OR UPDATE(TietBatDauMongMuon) OR UPDATE(TietKetThucMongMuon)
    BEGIN
        IF EXISTS (
            SELECT 1 FROM inserted
            WHERE TietBatDauMongMuon < 1 OR TietBatDauMongMuon > 12
               OR TietKetThucMongMuon < 1 OR TietKetThucMongMuon > 12
               OR TietBatDauMongMuon > TietKetThucMongMuon
        )
        BEGIN
            RAISERROR(N'Vi phạm ràng buộc tiết học: Tiết bắt đầu và tiết kết thúc phải từ 1 đến 12 và tiết bắt đầu phải nhỏ hơn hoặc bằng tiết kết thúc!', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END
    END
END
GO

CREATE OR ALTER TRIGGER dbo.trg_LichPhong_KiemTraTiet
ON dbo.LichPhongThucHanh
AFTER INSERT, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF NOT EXISTS (SELECT 1 FROM deleted) OR UPDATE(TietBatDau) OR UPDATE(TietKetThuc)
    BEGIN
        IF EXISTS (
            SELECT 1 FROM inserted
            WHERE TietBatDau < 1 OR TietBatDau > 12
               OR TietKetThuc < 1 OR TietKetThuc > 12
               OR TietBatDau > TietKetThuc
        )
        BEGIN
            RAISERROR(N'Vi phạm ràng buộc tiết học: Tiết bắt đầu và tiết kết thúc phải từ 1 đến 12 và tiết bắt đầu phải nhỏ hơn hoặc bằng tiết kết thúc!', 16, 1);
            ROLLBACK TRANSACTION;
            RETURN;
        END
    END
END
GO
