/* ============================================================================
   CHƯƠNG 3 - MỤC 3.2.3: 10 CÂU TRUY VẤN SQL PHỨC TẠP
   Thành viên thực hiện: NGUYỄN VŨ THÁI DƯƠNG (Câu 1 – Câu 10)
   Hướng dẫn trình bày trong SSMS: Bôi đen từng câu rồi nhấn F5 (hoặc Execute).
   ============================================================================ */

USE QL_LichThucHanh_V4;
GO
SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

-- ============================================================================
-- DƯƠNG - CÂU 1: Tìm các nhân viên rảnh trực (không có buổi phụ trách nào)
-- vào ngày '2026-11-15' từ tiết 1 đến tiết 5 (NOT EXISTS).
-- ============================================================================
SELECT nv.MaNhanVien, nv.HoTen, nv.SoDienThoai
FROM dbo.NhanVien nv
WHERE NOT EXISTS (
    SELECT 1
    FROM dbo.LichPhongThucHanh l
    WHERE l.MaNhanVien = nv.MaNhanVien
      AND l.Ngay = '2026-11-15'
      AND l.TrangThai <> 2
      AND l.TietBatDau <= 5 AND l.TietKetThuc >= 1
);
GO

-- ============================================================================
-- DƯƠNG - CÂU 2: Tìm các giáo viên đã đăng ký được duyệt cho tất cả các môn học
-- có tên chứa 'Lập trình' (Phép chia quan hệ - 2 lần NOT EXISTS).
-- ============================================================================
SELECT gv.MaGiaoVien, gv.HoTen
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
);
GO

-- ============================================================================
-- DƯƠNG - CÂU 3: Tìm các cặp bản đăng ký khác nhau của cùng một giáo viên
-- trong cùng một năm học và học kỳ (SELF JOIN).
-- ============================================================================
SELECT dk1.MaGiaoVien, dk1.NamHoc, dk1.HocKy,
       dk1.MaDangKy AS MaDK1, dk2.MaDangKy AS MaDK2
FROM dbo.BanDangKy dk1
INNER JOIN dbo.BanDangKy dk2
    ON dk1.MaGiaoVien = dk2.MaGiaoVien
   AND dk1.NamHoc = dk2.NamHoc
   AND dk1.HocKy = dk2.HocKy
   AND dk1.MaDangKy < dk2.MaDangKy;
GO

-- ============================================================================
-- DƯƠNG - CÂU 4: Tìm 3 phòng thực hành có tổng số tiết đã sử dụng (TrangThai = 1)
-- cao nhất trong năm 2026 (TOP & GROUP BY).
-- ============================================================================
SELECT TOP 3 p.MaPhong, p.TenPhong,
       SUM(l.TongThoiGian) AS TongSoTiet
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
WHERE l.TrangThai = 1 AND YEAR(l.Ngay) = 2026
GROUP BY p.MaPhong, p.TenPhong
ORDER BY TongSoTiet DESC;
GO

-- ============================================================================
-- DƯƠNG - CÂU 5: Tìm các lớp học tham gia thực hành cả hai môn 'Cơ sở dữ liệu'
-- và 'Mạng máy tính' trong năm học '2026-2027' (INTERSECT).
-- ============================================================================
SELECT lh.MaLop, lh.TenLop
FROM dbo.LopHoc lh
INNER JOIN dbo.BanDangKy dk ON lh.MaLop = dk.MaLop
INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
WHERE mh.TenMonHoc = N'Cơ sở dữ liệu' AND dk.NamHoc = N'2026-2027' AND dk.TrangThai = 1
INTERSECT
SELECT lh.MaLop, lh.TenLop
FROM dbo.LopHoc lh
INNER JOIN dbo.BanDangKy dk ON lh.MaLop = dk.MaLop
INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
WHERE mh.TenMonHoc = N'Mạng máy tính' AND dk.NamHoc = N'2026-2027' AND dk.TrangThai = 1;
GO

-- ============================================================================
-- DƯƠNG - CÂU 6: Tìm các phòng đang sẵn sàng (TrangThai = 1) nhưng chưa có
-- bất kỳ lịch nào trong tháng 12/2026 (EXCEPT).
-- ============================================================================
SELECT MaPhong, TenPhong, ViTri, SucChua
FROM dbo.PhongThucHanh
WHERE TrangThai = 1
EXCEPT
SELECT p.MaPhong, p.TenPhong, p.ViTri, p.SucChua
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
WHERE l.Ngay BETWEEN '2026-12-01' AND '2026-12-31'
  AND l.TrangThai <> 2;
GO

-- ============================================================================
-- DƯƠNG - CÂU 7: Tìm môn học có tổng số tiết thực hành đã hoàn thành
-- (TrangThai = 1) cao nhất trong hệ thống (HAVING >= ALL).
-- ============================================================================
SELECT mh.MaMonHoc, mh.TenMonHoc, SUM(l.TongThoiGian) AS TongTietHoanThanh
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
);
GO

-- ============================================================================
-- DƯƠNG - CÂU 8: Thống kê tổng số tiết đã sử dụng theo từng phòng và từng tháng
-- trong năm 2026, kèm tổng theo phòng và tổng toàn viện (ROLLUP).
-- ============================================================================
SELECT CASE WHEN GROUPING(p.TenPhong) = 1 THEN N'Tổng toàn viện' ELSE p.TenPhong END AS TenPhong,
       CASE WHEN GROUPING(MONTH(l.Ngay)) = 1 THEN N'Tổng phòng'
            ELSE N'Tháng ' + CAST(MONTH(l.Ngay) AS NVARCHAR(2)) END AS Thang,
       SUM(l.TongThoiGian) AS TongSoTiet
FROM dbo.PhongThucHanh p
INNER JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong
WHERE l.TrangThai = 1 AND YEAR(l.Ngay) = 2026
GROUP BY p.TenPhong, MONTH(l.Ngay) WITH ROLLUP;
GO

-- ============================================================================
-- DƯƠNG - CÂU 9: Liệt kê giáo viên thuộc các bộ môn có từ 2 giáo viên trở lên
-- và đã có ít nhất 1 đơn đăng ký được duyệt (IN & EXISTS).
-- ============================================================================
SELECT gv.MaGiaoVien, gv.HoTen, bm.TenBoMon
FROM dbo.GiaoVien gv
INNER JOIN dbo.BoMon bm ON gv.MaBoMon = bm.MaBoMon
WHERE gv.MaBoMon IN (
    SELECT MaBoMon FROM dbo.GiaoVien GROUP BY MaBoMon HAVING COUNT(MaGiaoVien) >= 2
)
AND EXISTS (
    SELECT 1 FROM dbo.BanDangKy dk WHERE dk.MaGiaoVien = gv.MaGiaoVien AND dk.TrangThai = 1
);
GO

-- ============================================================================
-- DƯƠNG - CÂU 10: Tạo khung nhìn vw_ThongKeBuoiPhong thống kê số buổi đã
-- hoàn thành của từng phòng và tìm các phòng có số buổi lớn hơn trung bình (VIEW).
-- ============================================================================
CREATE OR ALTER VIEW dbo.vw_ThongKeBuoiPhong AS
SELECT p.MaPhong, p.TenPhong, COUNT(l.MaLichPhong) AS SoBuoi
FROM dbo.PhongThucHanh p
LEFT JOIN dbo.LichPhongThucHanh l ON p.MaPhong = l.MaPhong AND l.TrangThai = 1
GROUP BY p.MaPhong, p.TenPhong;
GO

SELECT MaPhong, TenPhong, SoBuoi
FROM dbo.vw_ThongKeBuoiPhong
WHERE SoBuoi > (SELECT AVG(CAST(SoBuoi AS FLOAT)) FROM dbo.vw_ThongKeBuoiPhong);
GO
