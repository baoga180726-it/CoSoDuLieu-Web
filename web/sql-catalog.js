// Danh mục trọn bộ 40 câu SQL & T-SQL (Chương 3 - Vũ Ngọc Bảo & Nguyễn Vũ Thái Dương)
// Phục vụ tra cứu & chạy demo trực tiếp trên SQL Server / SQLite ngay trên Web.

const SQL_CATALOG = [
  // =========================================================================
  // VŨ NGỌC BẢO - 10 CÂU TRUY VẤN SQL PHỨC TẠP (Mục 3.2.1: Câu 1 – Câu 10)
  // =========================================================================
  {
    id: 'bao-sql-1',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 1,
    title: "Tìm phòng sẵn sàng, đủ sức chứa lớp 'L001' và còn trống ngày '2026-11-12' (tiết 7–9)",
    technique: 'Truy vấn con NOT EXISTS + giao khoảng tiết',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 1)',
    webFeature: 'Xem Phòng → Tìm phòng trống theo ngày & tiết',
    webMenu: 'phong-thuc-hanh',
    sql: `SELECT p.MaPhong, p.TenPhong, p.ViTri, p.SucChua
FROM dbo.PhongThucHanh p
WHERE p.TrangThai = 1
  AND p.SucChua >= (SELECT QuanSo FROM dbo.LopHoc WHERE MaLop = N'L001')
  AND NOT EXISTS (
      SELECT 1
      FROM dbo.LichPhongThucHanh l
      WHERE l.MaPhong = p.MaPhong
        AND l.Ngay = '2026-11-12'
        AND l.TrangThai <> 2
        AND l.TietBatDau <= 9 AND l.TietKetThuc >= 7
  )
ORDER BY p.SucChua ASC;`
  },
  {
    id: 'bao-sql-2',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 2,
    title: 'Tìm các lớp đã từng thực hành ở TẤT CẢ phòng có sức chứa > 45 chỗ (Phép chia)',
    technique: 'Phép chia quan hệ (2 lần NOT EXISTS)',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 2)',
    webFeature: 'Xem Lịch / Báo Cáo Thống Kê',
    webMenu: 'bao-cao',
    sql: `SELECT lh.MaLop, lh.TenLop, lh.QuanSo
FROM dbo.LopHoc lh
WHERE NOT EXISTS (
    SELECT p.MaPhong
    FROM dbo.PhongThucHanh p
    WHERE p.SucChua > 45
      AND NOT EXISTS (
          SELECT 1
          FROM dbo.BanDangKy dk
          INNER JOIN dbo.LichPhongThucHanh l ON dk.MaDangKy = l.MaDangKy
          WHERE dk.MaLop = lh.MaLop
            AND l.MaPhong = p.MaPhong
            AND l.TrangThai = 1
      )
);`
  },
  {
    id: 'bao-sql-3',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 3,
    title: 'Phát hiện các cặp buổi lịch khác nhau bị xếp trùng phòng – ngày – tiết',
    technique: 'SELF JOIN (LichPhongThucHanh l1 ⋈ l2)',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 3)',
    webFeature: 'Xếp Lịch Chi Tiết → Kiểm tra xung đột',
    webMenu: 'xep-lich',
    sql: `SELECT l1.MaPhong, p.TenPhong, l1.Ngay,
       l1.MaLichPhong AS Lich1, l1.TietBatDau AS BD1, l1.TietKetThuc AS KT1,
       l2.MaLichPhong AS Lich2, l2.TietBatDau AS BD2, l2.TietKetThuc AS KT2
FROM dbo.LichPhongThucHanh l1
INNER JOIN dbo.LichPhongThucHanh l2
    ON l1.MaPhong = l2.MaPhong
   AND l1.Ngay = l2.Ngay
   AND l1.MaLichPhong < l2.MaLichPhong
   AND l1.TrangThai <> 2 AND l2.TrangThai <> 2
   AND l1.TietBatDau <= l2.TietKetThuc
   AND l1.TietKetThuc >= l2.TietBatDau
INNER JOIN dbo.PhongThucHanh p ON l1.MaPhong = p.MaPhong;`
  },
  {
    id: 'bao-sql-4',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 4,
    title: 'Xếp hạng sử dụng phòng năm 2026 theo tổng số tiết và lấy Top 3 phòng cao nhất',
    technique: 'CTE & Window Function DENSE_RANK()',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 4)',
    webFeature: 'DashBoard → Tỷ Lệ Sử Dụng Phòng',
    webMenu: 'bao-cao',
    sql: `WITH ThongKePhong AS (
    SELECT p.MaPhong, p.TenPhong,
           ISNULL(SUM(l.TongThoiGian), 0) AS TongSoTiet,
           DENSE_RANK() OVER (ORDER BY ISNULL(SUM(l.TongThoiGian), 0) DESC) AS ThuHang
    FROM dbo.PhongThucHanh p
    LEFT JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
         AND YEAR(l.Ngay) = 2026 AND l.TrangThai = 1
    GROUP BY p.MaPhong, p.TenPhong
)
SELECT MaPhong, TenPhong, TongSoTiet, ThuHang
FROM ThongKePhong
WHERE ThuHang <= 3;`
  },
  {
    id: 'bao-sql-5',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 5,
    title: "Tìm phòng được dùng bởi giảng viên cả hai bộ môn 'CNPM' và 'HTTT'",
    technique: 'Phép giao tập hợp INTERSECT',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 5)',
    webFeature: 'DashBoard → Thống kê Phòng / Bộ môn',
    webMenu: 'bao-cao',
    sql: `SELECT p.MaPhong, p.TenPhong
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
INNER JOIN dbo.BanDangKy dk ON l.MaDangKy = dk.MaDangKy
INNER JOIN dbo.GiaoVien gv ON dk.MaGiaoVien = gv.MaGiaoVien
INNER JOIN dbo.BoMon bm ON gv.MaBoMon = bm.MaBoMon
WHERE bm.TenBoMon = N'Công nghệ phần mềm'
INTERSECT
SELECT p.MaPhong, p.TenPhong
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
INNER JOIN dbo.BanDangKy dk ON l.MaDangKy = dk.MaDangKy
INNER JOIN dbo.GiaoVien gv ON dk.MaGiaoVien = gv.MaGiaoVien
INNER JOIN dbo.BoMon bm ON gv.MaBoMon = bm.MaBoMon
WHERE bm.TenBoMon = N'Hệ thống thông tin';`
  },
  {
    id: 'bao-sql-6',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 6,
    title: "Giáo viên 'Khoa học máy tính' có tài khoản hoạt động nhưng chưa lập đơn năm '2026-2027'",
    technique: 'Phép trừ tập hợp EXCEPT',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 6)',
    webFeature: 'Quản Lý Giáo Viên / Tài Khoản',
    webMenu: 'ql-giao-vien',
    sql: `SELECT gv.MaGiaoVien, gv.HoTen, gv.Email
FROM dbo.GiaoVien gv
INNER JOIN dbo.BoMon bm ON gv.MaBoMon = bm.MaBoMon
INNER JOIN dbo.TaiKhoan tk ON gv.MaGiaoVien = tk.MaGiaoVien
WHERE bm.TenBoMon = N'Khoa học máy tính' AND tk.TrangThai = 1
EXCEPT
SELECT gv.MaGiaoVien, gv.HoTen, gv.Email
FROM dbo.GiaoVien gv
INNER JOIN dbo.BanDangKy dk ON gv.MaGiaoVien = dk.MaGiaoVien
WHERE dk.NamHoc = N'2026-2027';`
  },
  {
    id: 'bao-sql-7',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 7,
    title: 'Tìm nhân viên trực phụ trách nhiều buổi thực hành nhất trong hệ thống',
    technique: 'GROUP BY + HAVING COUNT >= ALL',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 7)',
    webFeature: 'DashBoard → Số Buổi Phụ Trách Nhân Viên',
    webMenu: 'bao-cao',
    sql: `SELECT nv.MaNhanVien, nv.HoTen, COUNT(l.MaLichPhong) AS TongBuoiTruc
FROM dbo.NhanVien nv
INNER JOIN dbo.LichPhongThucHanh l ON nv.MaNhanVien = l.MaNhanVien
WHERE l.TrangThai <> 2
GROUP BY nv.MaNhanVien, nv.HoTen
HAVING COUNT(l.MaLichPhong) >= ALL (
    SELECT COUNT(MaLichPhong)
    FROM dbo.LichPhongThucHanh
    WHERE TrangThai <> 2
    GROUP BY MaNhanVien
);`
  },
  {
    id: 'bao-sql-8',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 8,
    title: 'Tính tổng số tiết và tỷ trọng (%) từng môn học trên tổng thời lượng của mỗi phòng',
    technique: 'Window Function SUM(...) OVER (PARTITION BY)',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 8)',
    webFeature: 'DashBoard → Thống Kê',
    webMenu: 'bao-cao',
    sql: `SELECT p.TenPhong, mh.TenMonHoc,
       SUM(l.TongThoiGian) AS SoTietMon,
       CAST(SUM(l.TongThoiGian) * 100.0 / SUM(SUM(l.TongThoiGian)) OVER (PARTITION BY p.MaPhong) AS DECIMAL(5,2)) AS TyLePhanTram
FROM dbo.LichPhongThucHanh l
INNER JOIN dbo.PhongThucHanh p ON l.MaPhong = p.MaPhong
INNER JOIN dbo.BanDangKy dk ON l.MaDangKy = dk.MaDangKy
INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
WHERE l.TrangThai = 1
GROUP BY p.MaPhong, p.TenPhong, mh.MaMonHoc, mh.TenMonHoc;`
  },
  {
    id: 'bao-sql-9',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 9,
    title: 'Lớp chưa từng có buổi nào bị hủy/dời (TrangThai=2) nhưng đã hoàn thành >= 2 buổi',
    technique: 'NOT EXISTS + Subquery COUNT >= 2',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 9)',
    webFeature: 'Danh Mục Đào Tạo / Báo Cáo',
    webMenu: 'danh-muc',
    sql: `SELECT lh.MaLop, lh.TenLop
FROM dbo.LopHoc lh
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.BanDangKy dk
    INNER JOIN dbo.LichPhongThucHanh l ON dk.MaDangKy = l.MaDangKy
    WHERE dk.MaLop = lh.MaLop AND l.TrangThai = 2
)
AND (
    SELECT COUNT(l.MaLichPhong)
    FROM dbo.BanDangKy dk
    INNER JOIN dbo.LichPhongThucHanh l ON dk.MaDangKy = l.MaDangKy
    WHERE dk.MaLop = lh.MaLop AND l.TrangThai = 1
) >= 2;`
  },
  {
    id: 'bao-sql-10',
    author: 'Vũ Ngọc Bảo',
    group: 'Truy vấn SQL phức tạp',
    number: 10,
    title: 'Thống kê theo ngày trong tháng 11/2026: số phòng, tổng tiết, nhân viên trực (lọc >= 2 phòng)',
    technique: 'CTE + COUNT(DISTINCT) + Lọc mật độ cao điểm',
    file: 'database/02_NgocBao_10Cau_TruyVanPhucTap.sql (Bảo - Câu 10)',
    webFeature: 'DashBoard → Bộ lọc Từ ngày / Đến ngày',
    webMenu: 'bao-cao',
    sql: `WITH ThongKeNgay AS (
    SELECT l.Ngay,
           COUNT(DISTINCT l.MaPhong) AS SoPhong,
           SUM(l.TongThoiGian) AS TongTiet,
           COUNT(DISTINCT l.MaNhanVien) AS SoNhanVienTruc
    FROM dbo.LichPhongThucHanh l
    WHERE l.Ngay BETWEEN '2026-11-01' AND '2026-11-30'
      AND l.TrangThai <> 2
    GROUP BY l.Ngay
)
SELECT Ngay, SoPhong, TongTiet, SoNhanVienTruc
FROM ThongKeNgay
WHERE SoPhong >= 2
ORDER BY Ngay;`
  },

  // =========================================================================
  // VŨ NGỌC BẢO - 10 CÂU LẬP TRÌNH T-SQL (Mục 3.2.2: Câu 11 – Câu 20)
  // =========================================================================
  {
    id: 'bao-tsql-11',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 11,
    title: 'Trigger trg_KiemTraXepLich: Chặn phòng bảo trì, thiếu sức chứa hoặc trùng lịch',
    technique: 'TRIGGER AFTER INSERT, UPDATE + RAISERROR + ROLLBACK',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (trg_KiemTraXepLich)',
    webFeature: 'Xếp Lịch Chi Tiết / Xem Lịch → Dời lịch',
    webMenu: 'xep-lich',
    sql: `CREATE OR ALTER TRIGGER dbo.trg_KiemTraXepLich
ON dbo.LichPhongThucHanh
AFTER INSERT, UPDATE
AS ...`,
    runSql: `BEGIN TRY
    BEGIN TRAN;
    INSERT INTO dbo.LichPhongThucHanh (MaLichPhong, Ngay, TietBatDau, TietKetThuc, TrangThai, MaDangKy, MaPhong, MaNhanVien)
    VALUES (N'LP_DEMO_BT', '2026-02-01', 1, 3, 0, N'BDK001', N'PH04', N'NV001');
    ROLLBACK TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    SELECT N'Trigger trg_KiemTraXepLich đã chặn thành công (Rollback an toàn)' AS TrangThaiKiemThu,
           ERROR_MESSAGE() AS ThongBaoTuTrigger;
END CATCH;`
  },
  {
    id: 'bao-tsql-12',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 12,
    title: 'Trigger trg_GhiLogThayDoiLich: Tự động lưu vết sửa/dời lịch vào LichSuThayDoiLich',
    technique: 'TRIGGER AFTER UPDATE (inserted ⋈ deleted)',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (trg_GhiLogThayDoiLich)',
    webFeature: 'Lịch Sử Thay Đổi',
    webMenu: 'lich-su',
    sql: `CREATE OR ALTER TRIGGER dbo.trg_GhiLogThayDoiLich
ON dbo.LichPhongThucHanh
AFTER UPDATE
AS ...`,
    runSql: `SELECT TOP 10 ls.MaLichSu, ls.MaLichPhong, tk.TenDangNhap, ls.HanhDong, ls.NoiDungCu, ls.NoiDungMoi, ls.ThoiGian
FROM dbo.LichSuThayDoiLich ls
LEFT JOIN dbo.TaiKhoan tk ON ls.MaTaiKhoan = tk.MaTaiKhoan
ORDER BY ls.MaLichSu DESC;`
  },
  {
    id: 'bao-tsql-13',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 13,
    title: 'SP sp_PheDuyetBanDangKy: Kiểm tra quyền Trưởng TT và tiến độ xếp buổi trước khi duyệt',
    technique: 'STORED PROCEDURE + Kiểm tra phân quyền & điều kiện đủ buổi',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (sp_PheDuyetBanDangKy)',
    webFeature: 'Duyệt Lịch (Trưởng trung tâm)',
    webMenu: 'duyet-lich',
    sql: `CREATE OR ALTER PROCEDURE dbo.sp_PheDuyetBanDangKy ...`,
    runSql: `BEGIN TRY
    BEGIN TRAN;
    EXEC dbo.sp_PheDuyetBanDangKy @MaDangKy = N'BDK003', @MaTaiKhoanDuyet = N'TK000', @TrangThaiDuyet = 1;
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    SELECT N'SP sp_PheDuyetBanDangKy đã kiểm tra đúng điều kiện chưa đủ buổi' AS TrangThaiKiemThu,
           ERROR_MESSAGE() AS ThongBaoTuSP;
END CATCH;`
  },
  {
    id: 'bao-tsql-14',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 14,
    title: 'SP sp_SinhLichTuDong: Sinh hàng loạt buổi thực hành theo tuần trong Transaction',
    technique: 'STORED PROCEDURE + WHILE + TRY...CATCH TRANSACTION',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (sp_SinhLichTuDong)',
    webFeature: 'Xếp Lịch Chi Tiết → Sinh lịch chi tiết',
    webMenu: 'xep-lich',
    sql: `CREATE OR ALTER PROCEDURE dbo.sp_SinhLichTuDong ...`,
    runSql: `SELECT l.MaLichPhong, l.MaDangKy, CONVERT(VARCHAR(10), l.Ngay, 103) AS Ngay, l.TietBatDau, l.TietKetThuc, l.MaPhong, l.MaNhanVien, l.TrangThai
FROM dbo.LichPhongThucHanh l
ORDER BY l.MaDangKy, l.Ngay;`
  },
  {
    id: 'bao-tsql-15',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 15,
    title: 'SP sp_DoiLichThucHanh: Dời buổi chưa diễn ra sang phòng/ngày/tiết mới',
    technique: 'STORED PROCEDURE + Kích hoạt Trigger chống trùng & ghi log',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (sp_DoiLichThucHanh)',
    webFeature: 'Xem Lịch → Điều chỉnh / Dời lịch',
    webMenu: 'xem-lich',
    sql: `CREATE OR ALTER PROCEDURE dbo.sp_DoiLichThucHanh ...`,
    runSql: `SELECT l.MaLichPhong, CONVERT(VARCHAR(10), l.Ngay, 103) AS Ngay, l.TietBatDau, l.TietKetThuc, l.MaPhong, l.TrangThai, l.GhiChu
FROM dbo.LichPhongThucHanh l
WHERE l.TrangThai = 0
ORDER BY l.Ngay;`
  },
  {
    id: 'bao-tsql-16',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 16,
    title: 'SP sp_TimPhongPhuHopChoDangKy: Gợi ý phòng trống vừa vặn nhất theo quân số & tiết',
    technique: 'STORED PROCEDURE + CROSS JOIN + ORDER BY (SucChua - QuanSo)',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (sp_TimPhongPhuHopChoDangKy)',
    webFeature: 'Xếp Lịch Chi Tiết → Nút "Gợi ý phòng phù hợp"',
    webMenu: 'xep-lich',
    sql: `EXEC dbo.sp_TimPhongPhuHopChoDangKy @MaDangKy = N'BDK003', @NgayThucHanh = '2026-01-07';`,
    runSql: `EXEC dbo.sp_TimPhongPhuHopChoDangKy @MaDangKy = N'BDK003', @NgayThucHanh = '2026-01-07';`
  },
  {
    id: 'bao-tsql-17',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 17,
    title: 'Scalar Function fn_TinhTyLeSuDungPhong: Tỷ lệ (%) sử dụng phòng trên 312 tiết/tháng',
    technique: 'SCALAR FUNCTION (RETURNS DECIMAL(5,2))',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (fn_TinhTyLeSuDungPhong)',
    webFeature: 'DashBoard → Tỷ Lệ Sử Dụng Phòng',
    webMenu: 'bao-cao',
    sql: `SELECT MaPhong, TenPhong,
       dbo.fn_TinhTyLeSuDungPhong(MaPhong, 1, 2026) AS TyLeSuDungThang1_PhanTram
FROM dbo.PhongThucHanh;`,
    runSql: `SELECT MaPhong, TenPhong,
       dbo.fn_TinhTyLeSuDungPhong(MaPhong, 1, 2026) AS TyLeSuDungThang1_PhanTram
FROM dbo.PhongThucHanh;`
  },
  {
    id: 'bao-tsql-18',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 18,
    title: 'Inline TVF fn_LichTuanGiaoVien: Xuất thời khóa biểu theo tuần của giáo viên',
    technique: 'INLINE TABLE-VALUED FUNCTION (RETURNS TABLE)',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (fn_LichTuanGiaoVien)',
    webFeature: 'Xem Lịch → Lọc theo Từ ngày / Đến ngày',
    webMenu: 'xem-lich',
    sql: `SELECT * FROM dbo.fn_LichTuanGiaoVien(N'GV001', '2026-01-01', '2026-01-31');`,
    runSql: `SELECT * FROM dbo.fn_LichTuanGiaoVien(N'GV001', '2026-01-01', '2026-01-31');`
  },
  {
    id: 'bao-tsql-19',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 19,
    title: 'SP sp_ChuyenPhongKhiBaoTri: Chuyển toàn bộ lịch sắp tới của phòng bảo trì sang phòng thay thế',
    technique: 'STORED PROCEDURE + Transaction đồng bộ phòng & lịch',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (sp_ChuyenPhongKhiBaoTri)',
    webFeature: 'Quản Lý Phòng → Nút "Bảo trì & Chuyển lịch"',
    webMenu: 'phong-thuc-hanh',
    sql: `CREATE OR ALTER PROCEDURE dbo.sp_ChuyenPhongKhiBaoTri ...`,
    runSql: `BEGIN TRY
    BEGIN TRAN;
    EXEC dbo.sp_ChuyenPhongKhiBaoTri @MaPhongBaoTri = N'PH01', @MaPhongThayThe = N'PH02', @TuNgay = '2026-01-15';
    SELECT l.MaLichPhong, CONVERT(VARCHAR(10), l.Ngay, 103) AS Ngay, l.MaPhong AS PhongSauChuyenThu, l.GhiChu
    FROM dbo.LichPhongThucHanh l WHERE l.MaPhong = N'PH02';
    ROLLBACK TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    SELECT ERROR_MESSAGE() AS ThongBaoLoi;
END CATCH;`
  },
  {
    id: 'bao-tsql-20',
    author: 'Vũ Ngọc Bảo',
    group: 'Lập trình T-SQL',
    number: 20,
    title: 'SP sp_BaoCaoTongHopHocKy: Xuất thống kê tổng hợp theo Bộ môn & Phòng thực hành',
    technique: 'STORED PROCEDURE trả về 2 bảng kết quả tổng hợp',
    file: 'database/04_NgocBao_10Cau_LapTrinhTSQL.sql (sp_BaoCaoTongHopHocKy)',
    webFeature: 'DashBoard → Tab "Tổng Hợp Bộ Môn (Học Kỳ)"',
    webMenu: 'bao-cao',
    sql: `EXEC dbo.sp_BaoCaoTongHopHocKy @NamHoc = N'2025-2026', @HocKy = N'1';`,
    runSql: `EXEC dbo.sp_BaoCaoTongHopHocKy @NamHoc = N'2025-2026', @HocKy = N'1';`
  },

  // =========================================================================
  // NGUYỄN VŨ THÁI DƯƠNG - 10 CÂU TRUY VẤN SQL PHỨC TẠP (Mục 3.2.3: Câu 1 – 10)
  // =========================================================================
  {
    id: 'duong-sql-1',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 1,
    title: "Tìm nhân viên rảnh trực ngày '2026-11-15' từ tiết 1 đến tiết 5",
    technique: 'Truy vấn con tương quan NOT EXISTS',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 1)',
    webFeature: 'Quản Lý Nhân Viên / Xem Lịch',
    webMenu: 'xem-lich',
    sql: `SELECT nv.MaNhanVien, nv.HoTen, nv.SoDienThoai
FROM dbo.NhanVien nv
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.LichPhongThucHanh l
    WHERE l.MaNhanVien = nv.MaNhanVien
      AND l.Ngay = '2026-11-15'
      AND l.TrangThai <> 2
      AND l.TietBatDau <= 5 AND l.TietKetThuc >= 1
);`
  },
  {
    id: 'duong-sql-2',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 2,
    title: "Tìm giáo viên đã đăng ký được duyệt TẤT CẢ các môn chứa 'Lập trình' (Phép chia)",
    technique: 'Phép chia quan hệ (2 lần NOT EXISTS + LIKE)',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 2)',
    webFeature: 'Quản Lý Giáo Viên / Bản Đăng Ký',
    webMenu: 'ql-giao-vien',
    sql: `SELECT gv.MaGiaoVien, gv.HoTen
FROM dbo.GiaoVien gv
WHERE NOT EXISTS (
    SELECT mh.MaMonHoc
    FROM dbo.MonHoc mh
    WHERE mh.TenMonHoc LIKE N'%Lập trình%'
      AND NOT EXISTS (
          SELECT 1
          FROM dbo.BanDangKy dk
          WHERE dk.MaGiaoVien = gv.MaGiaoVien
            AND dk.MaMonHoc = mh.MaMonHoc
            AND dk.TrangThai = 1
      )
);`
  },
  {
    id: 'duong-sql-3',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 3,
    title: 'Tìm các cặp bản đăng ký khác nhau của cùng 1 giáo viên trong cùng năm học & học kỳ',
    technique: 'SELF JOIN (BanDangKy dk1 ⋈ dk2)',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 3)',
    webFeature: 'Duyệt Lịch / Xem Bản Đăng Ký',
    webMenu: 'duyet-lich',
    sql: `SELECT dk1.MaGiaoVien, dk1.NamHoc, dk1.HocKy,
       dk1.MaDangKy AS MaDK1, dk2.MaDangKy AS MaDK2
FROM dbo.BanDangKy dk1
INNER JOIN dbo.BanDangKy dk2
    ON dk1.MaGiaoVien = dk2.MaGiaoVien
   AND dk1.NamHoc = dk2.NamHoc
   AND dk1.HocKy = dk2.HocKy
   AND dk1.MaDangKy < dk2.MaDangKy;`
  },
  {
    id: 'duong-sql-4',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 4,
    title: 'Tìm 3 phòng thực hành có tổng số tiết đã sử dụng cao nhất năm 2026',
    technique: 'TOP 3 + GROUP BY + ORDER BY DESC',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 4)',
    webFeature: 'DashBoard → Tỷ Lệ Sử Dụng Phòng',
    webMenu: 'bao-cao',
    sql: `SELECT TOP 3 p.MaPhong, p.TenPhong,
       SUM(l.TongThoiGian) AS TongSoTiet
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
WHERE l.TrangThai = 1 AND YEAR(l.Ngay) = 2026
GROUP BY p.MaPhong, p.TenPhong
ORDER BY TongSoTiet DESC;`
  },
  {
    id: 'duong-sql-5',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 5,
    title: "Tìm lớp học thực hành cả hai môn 'Cơ sở dữ liệu' & 'Mạng máy tính' năm '2026-2027'",
    technique: 'Phép giao tập hợp INTERSECT',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 5)',
    webFeature: 'Danh Mục Đào Tạo / Lớp Học',
    webMenu: 'danh-muc',
    sql: `SELECT lh.MaLop, lh.TenLop
FROM dbo.LopHoc lh
INNER JOIN dbo.BanDangKy dk ON lh.MaLop = dk.MaLop
INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
WHERE mh.TenMonHoc = N'Cơ sở dữ liệu' AND dk.NamHoc = N'2026-2027' AND dk.TrangThai = 1
INTERSECT
SELECT lh.MaLop, lh.TenLop
FROM dbo.LopHoc lh
INNER JOIN dbo.BanDangKy dk ON lh.MaLop = dk.MaLop
INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
WHERE mh.TenMonHoc = N'Mạng máy tính' AND dk.NamHoc = N'2026-2027' AND dk.TrangThai = 1;`
  },
  {
    id: 'duong-sql-6',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 6,
    title: 'Tìm phòng đang sẵn sàng nhưng chưa có lịch nào trong tháng 12/2026',
    technique: 'Phép trừ tập hợp EXCEPT',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 6)',
    webFeature: 'Quản Lý Phòng',
    webMenu: 'phong-thuc-hanh',
    sql: `SELECT MaPhong, TenPhong, ViTri, SucChua
FROM dbo.PhongThucHanh
WHERE TrangThai = 1
EXCEPT
SELECT p.MaPhong, p.TenPhong, p.ViTri, p.SucChua
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
WHERE l.Ngay BETWEEN '2026-12-01' AND '2026-12-31'
  AND l.TrangThai <> 2;`
  },
  {
    id: 'duong-sql-7',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 7,
    title: 'Tìm môn học có tổng số tiết thực hành đã hoàn thành cao nhất hệ thống',
    technique: 'GROUP BY + HAVING SUM >= ALL',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 7)',
    webFeature: 'DashBoard → Thống Kê',
    webMenu: 'bao-cao',
    sql: `SELECT mh.MaMonHoc, mh.TenMonHoc, SUM(l.TongThoiGian) AS TongTietHoanThanh
FROM dbo.MonHoc mh
INNER JOIN dbo.BanDangKy dk ON mh.MaMonHoc = dk.MaMonHoc
INNER JOIN dbo.LichPhongThucHanh l ON dk.MaDangKy = l.MaDangKy
WHERE l.TrangThai = 1
GROUP BY mh.MaMonHoc, mh.TenMonHoc
HAVING SUM(l.TongThoiGian) >= ALL (
    SELECT SUM(l2.TongThoiGian)
    FROM dbo.BanDangKy dk2
    INNER JOIN dbo.LichPhongThucHanh l2 ON dk2.MaDangKy = l2.MaDangKy
    WHERE l2.TrangThai = 1
    GROUP BY dk2.MaMonHoc
);`
  },
  {
    id: 'duong-sql-8',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 8,
    title: 'Thống kê số tiết theo phòng & tháng năm 2026, kèm tổng phòng và tổng toàn viện',
    technique: 'GROUP BY ... WITH ROLLUP + GROUPING()',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 8)',
    webFeature: 'DashBoard → Báo cáo tổng hợp',
    webMenu: 'bao-cao',
    sql: `SELECT CASE WHEN GROUPING(p.TenPhong) = 1 THEN N'Tổng toàn viện' ELSE p.TenPhong END AS TenPhong,
       CASE WHEN GROUPING(MONTH(l.Ngay)) = 1 THEN N'Tổng phòng'
            ELSE N'Tháng ' + CAST(MONTH(l.Ngay) AS NVARCHAR(2)) END AS Thang,
       SUM(l.TongThoiGian) AS TongSoTiet
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
WHERE l.TrangThai = 1 AND YEAR(l.Ngay) = 2026
GROUP BY p.TenPhong, MONTH(l.Ngay) WITH ROLLUP;`
  },
  {
    id: 'duong-sql-9',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 9,
    title: 'Giáo viên thuộc bộ môn có >= 2 giáo viên và đã có ít nhất 1 đơn được duyệt',
    technique: 'Subquery IN + EXISTS',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 9)',
    webFeature: 'Quản Lý Giáo Viên',
    webMenu: 'ql-giao-vien',
    sql: `SELECT gv.MaGiaoVien, gv.HoTen, bm.TenBoMon
FROM dbo.GiaoVien gv
INNER JOIN dbo.BoMon bm ON gv.MaBoMon = bm.MaBoMon
WHERE gv.MaBoMon IN (
    SELECT MaBoMon FROM dbo.GiaoVien GROUP BY MaBoMon HAVING COUNT(MaGiaoVien) >= 2
)
AND EXISTS (
    SELECT 1 FROM dbo.BanDangKy dk WHERE dk.MaGiaoVien = gv.MaGiaoVien AND dk.TrangThai = 1
);`
  },
  {
    id: 'duong-sql-10',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Truy vấn SQL phức tạp',
    number: 10,
    title: 'Khung nhìn vw_ThongKeBuoiPhong & tìm phòng có số buổi lớn hơn trung bình',
    technique: 'VIEW + Subquery so sánh AVG()',
    file: 'database/03_ThaiDuong_10Cau_TruyVanPhucTap.sql (Dương - Câu 10)',
    webFeature: 'DashBoard → Tỷ Lệ Sử Dụng Phòng',
    webMenu: 'bao-cao',
    sql: `SELECT MaPhong, TenPhong, SoBuoi
FROM dbo.vw_ThongKeBuoiPhong
WHERE SoBuoi > (SELECT AVG(CAST(SoBuoi AS FLOAT)) FROM dbo.vw_ThongKeBuoiPhong);`
  },

  // =========================================================================
  // NGUYỄN VŨ THÁI DƯƠNG - 10 CÂU LẬP TRÌNH T-SQL (Mục 3.2.4: Câu 11 – 20)
  // =========================================================================
  {
    id: 'duong-tsql-11',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 11,
    title: 'Trigger trg_KiemTraSoHuuTaiKhoan: Tài khoản GV/NV phải gắn đúng 1 hồ sơ tương ứng',
    technique: 'TRIGGER AFTER INSERT, UPDATE + ROLLBACK TRAN',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (trg_KiemTraSoHuuTaiKhoan)',
    webFeature: 'Quản Lý Tài Khoản',
    webMenu: 'ql-tai-khoan',
    sql: `CREATE OR ALTER TRIGGER dbo.trg_KiemTraSoHuuTaiKhoan
ON dbo.TaiKhoan
AFTER INSERT, UPDATE
AS ...`,
    runSql: `BEGIN TRY
    BEGIN TRAN;
    INSERT INTO dbo.TaiKhoan (MaTaiKhoan, TenDangNhap, MatKhau, VaiTro, MaGiaoVien, MaNhanVien)
    VALUES (N'TK_DEMO', N'gv_khong_hoso', N'123', N'GiaoVien', NULL, NULL);
    ROLLBACK TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    SELECT N'Trigger trg_KiemTraSoHuuTaiKhoan đã chặn thành công (Rollback an toàn)' AS TrangThaiKiemThu,
           ERROR_MESSAGE() AS ThongBaoTuTrigger;
END CATCH;`
  },
  {
    id: 'duong-tsql-12',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 12,
    title: 'Trigger trg_XoaBanDangKy: Tự động xóa lịch chi tiết liên quan trước khi xóa bản đăng ký',
    technique: 'TRIGGER INSTEAD OF DELETE (cascade deleted)',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (trg_XoaBanDangKy)',
    webFeature: 'Xem Bản Đăng Ký → Xóa bản đăng ký',
    webMenu: 'ban-dang-ky',
    sql: `CREATE OR ALTER TRIGGER dbo.trg_XoaBanDangKy
ON dbo.BanDangKy
INSTEAD OF DELETE
AS ...`,
    runSql: `SELECT OBJECT_NAME(parent_id) AS BangApDung, name AS TenTrigger, is_instead_of_trigger AS LaInsteadOf
FROM sys.triggers
WHERE name = N'trg_XoaBanDangKy';`
  },
  {
    id: 'duong-tsql-13',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 13,
    title: 'Con trỏ cur_ThongKePhong: Duyệt tuần tự từng phòng để thống kê số buổi đã học',
    technique: 'CURSOR + WHILE @@FETCH_STATUS = 0 + PRINT',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (cur_ThongKePhong)',
    webFeature: 'Khai Thác SQL (40 Câu) / SSMS Messages',
    webMenu: 'sql-showcase',
    sql: `DECLARE @MaPhong NVARCHAR(10), @TenPhong NVARCHAR(50), @SoBuoi INT;
DECLARE cur_ThongKePhong CURSOR FOR SELECT MaPhong, TenPhong FROM dbo.PhongThucHanh;
OPEN cur_ThongKePhong;
FETCH NEXT FROM cur_ThongKePhong INTO @MaPhong, @TenPhong;
WHILE @@FETCH_STATUS = 0
BEGIN
    SELECT @SoBuoi = COUNT(MaLichPhong) FROM dbo.LichPhongThucHanh WHERE MaPhong = @MaPhong AND TrangThai = 1;
    PRINT @MaPhong + ' - ' + @TenPhong + N': ' + CAST(@SoBuoi AS VARCHAR(10)) + N' buổi đã học';
    FETCH NEXT FROM cur_ThongKePhong INTO @MaPhong, @TenPhong;
END;
CLOSE cur_ThongKePhong; DEALLOCATE cur_ThongKePhong;`,
    runSql: `DECLARE @Out TABLE (MaPhong NVARCHAR(10), TenPhong NVARCHAR(50), KetQuaCursor NVARCHAR(200));
DECLARE @MaPhong NVARCHAR(10), @TenPhong NVARCHAR(50), @SoBuoi INT;
DECLARE cur_DemoWeb CURSOR LOCAL FAST_FORWARD FOR SELECT MaPhong, TenPhong FROM dbo.PhongThucHanh ORDER BY MaPhong;
OPEN cur_DemoWeb;
FETCH NEXT FROM cur_DemoWeb INTO @MaPhong, @TenPhong;
WHILE @@FETCH_STATUS = 0
BEGIN
    SELECT @SoBuoi = COUNT(MaLichPhong) FROM dbo.LichPhongThucHanh WHERE MaPhong = @MaPhong AND TrangThai = 1;
    INSERT INTO @Out VALUES (@MaPhong, @TenPhong, @MaPhong + N' - ' + @TenPhong + N': ' + CAST(@SoBuoi AS NVARCHAR(10)) + N' buổi đã học');
    FETCH NEXT FROM cur_DemoWeb INTO @MaPhong, @TenPhong;
END;
CLOSE cur_DemoWeb; DEALLOCATE cur_DemoWeb;
SELECT * FROM @Out;`
  },
  {
    id: 'duong-tsql-14',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 14,
    title: 'SP sp_DangKyThucHanhAnToan: Chặn giáo viên đăng ký trùng thứ & khung tiết trong kỳ',
    technique: 'STORED PROCEDURE + Kiểm tra trùng đơn của GV',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (sp_DangKyThucHanhAnToan)',
    webFeature: 'Đặt Lịch (Giáo viên)',
    webMenu: 'dat-lich',
    sql: `CREATE OR ALTER PROCEDURE dbo.sp_DangKyThucHanhAnToan ...`,
    runSql: `BEGIN TRY
    BEGIN TRAN;
    -- Thử đăng ký trùng lịch với BDK001 (GV001, 2025-2026 HK1, Thứ 2, Tiết 1-3)
    EXEC dbo.sp_DangKyThucHanhAnToan N'BDK_DEMO', N'2025-2026', N'1', 2, 4, 3, '2026-01-12', '2026-01-26', 2, N'GV001', N'L001', N'MH03';
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK TRAN;
    SELECT N'SP sp_DangKyThucHanhAnToan đã chặn trùng thành công' AS TrangThaiKiemThu,
           ERROR_MESSAGE() AS ThongBaoTuSP;
END CATCH;`
  },
  {
    id: 'duong-tsql-15',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 15,
    title: 'SP sp_XacNhanHoanThanhTheoNgay: Xác nhận hoàn thành hàng loạt ca trực trong ngày',
    technique: 'STORED PROCEDURE + @@ROWCOUNT',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (sp_XacNhanHoanThanhTheoNgay)',
    webFeature: 'Xem Lịch (Nhân viên) → Nút "Xác nhận hoàn thành theo ngày"',
    webMenu: 'xem-lich',
    sql: `CREATE OR ALTER PROCEDURE dbo.sp_XacNhanHoanThanhTheoNgay ...`,
    runSql: `BEGIN TRAN;
EXEC dbo.sp_XacNhanHoanThanhTheoNgay @NgayXacNhan = '2026-01-06', @MaNhanVien = N'NV001';
ROLLBACK TRAN;`
  },
  {
    id: 'duong-tsql-16',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 16,
    title: 'SP sp_ThongKePhongThang: Thủ tục tham số OUTPUT trả số buổi & tổng tiết theo tháng',
    technique: 'STORED PROCEDURE với tham số OUTPUT',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (sp_ThongKePhongThang)',
    webFeature: 'DashBoard → Tỷ Lệ Sử Dụng Phòng',
    webMenu: 'bao-cao',
    sql: `DECLARE @SoBuoi INT, @TongTiet INT;
EXEC dbo.sp_ThongKePhongThang N'PH01', 1, 2026, @SoBuoi OUTPUT, @TongTiet OUTPUT;
SELECT @SoBuoi AS SoBuoi, @TongTiet AS TongTiet;`,
    runSql: `DECLARE @SoBuoi INT, @TongTiet INT;
EXEC dbo.sp_ThongKePhongThang @MaPhong = N'PH01', @Thang = 1, @Nam = 2026, @SoBuoi = @SoBuoi OUTPUT, @TongTiet = @TongTiet OUTPUT;
SELECT N'PH01' AS MaPhong, 1 AS Thang, 2026 AS Nam, @SoBuoi AS SoBuoiDaHoc, @TongTiet AS TongSoTiet;`
  },
  {
    id: 'duong-tsql-17',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 17,
    title: 'SP sp_TraCuuLichPhong: Tra cứu lịch phòng linh hoạt bằng tham số mặc định NULL',
    technique: 'STORED PROCEDURE + Tham số mặc định NULL',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (sp_TraCuuLichPhong)',
    webFeature: 'Xem Lịch (Bộ lọc Phòng TH & Ngày)',
    webMenu: 'xem-lich',
    sql: `EXEC dbo.sp_TraCuuLichPhong @MaPhong = N'PH01', @NgayXem = NULL;`,
    runSql: `EXEC dbo.sp_TraCuuLichPhong @MaPhong = N'PH01', @NgayXem = NULL;`
  },
  {
    id: 'duong-tsql-18',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 18,
    title: 'Scalar Function fn_SoTietConLaiCuaDangKy: Tính tổng số tiết chưa diễn ra của từng đơn',
    technique: 'SCALAR FUNCTION (RETURNS INT)',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (fn_SoTietConLaiCuaDangKy)',
    webFeature: 'Xem Bản Đăng Ký → Mục "Số tiết còn lại (chưa diễn ra)"',
    webMenu: 'ban-dang-ky',
    sql: `SELECT MaDangKy, TongSoBuoi, dbo.fn_SoTietConLaiCuaDangKy(MaDangKy) AS SoTietChuaDienRa
FROM dbo.BanDangKy;`,
    runSql: `SELECT MaDangKy, TongSoBuoi, dbo.fn_SoTietConLaiCuaDangKy(MaDangKy) AS SoTietChuaDienRa
FROM dbo.BanDangKy;`
  },
  {
    id: 'duong-tsql-19',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 19,
    title: 'Inline TVF fn_ChiTietLichPhongTheoNgay: Tra cứu lịch chi tiết của 1 phòng trong ngày',
    technique: 'INLINE TABLE-VALUED FUNCTION (RETURNS TABLE)',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (fn_ChiTietLichPhongTheoNgay)',
    webFeature: 'Xem Lịch → Lọc theo Phòng & Ngày',
    webMenu: 'xem-lich',
    sql: `SELECT * FROM dbo.fn_ChiTietLichPhongTheoNgay(N'PH01', '2026-01-05');`,
    runSql: `SELECT * FROM dbo.fn_ChiTietLichPhongTheoNgay(N'PH01', '2026-01-05');`
  },
  {
    id: 'duong-tsql-20',
    author: 'Nguyễn Vũ Thái Dương',
    group: 'Lập trình T-SQL',
    number: 20,
    title: 'Multi-Statement TVF fn_ThongKeBuoiTheoPhong: Thống kê 1 hoặc tất cả phòng',
    technique: 'MULTI-STATEMENT TVF (RETURNS @BangThongKe TABLE + IF...ELSE)',
    file: 'database/05_ThaiDuong_10Cau_LapTrinhTSQL.sql (fn_ThongKeBuoiTheoPhong)',
    webFeature: 'DashBoard → Tỷ Lệ Sử Dụng Phòng',
    webMenu: 'bao-cao',
    sql: `SELECT * FROM dbo.fn_ThongKeBuoiTheoPhong(NULL);`,
    runSql: `SELECT * FROM dbo.fn_ThongKeBuoiTheoPhong(NULL);`
  }
];

module.exports = { SQL_CATALOG };
