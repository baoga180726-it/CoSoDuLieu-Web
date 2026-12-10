/* ============================================================================
   CHƯƠNG 3 - MỤC 3.2.1: 10 CÂU TRUY VẤN SQL PHỨC TẠP
   Thành viên thực hiện: VŨ NGỌC BẢO (Câu 1 – Câu 10)
   Hướng dẫn trình bày trong SSMS: Bôi đen từng câu rồi nhấn F5 (hoặc Execute).
   ============================================================================ */

USE QL_LichThucHanh_V4;
GO
SET ANSI_NULLS ON;
GO
SET QUOTED_IDENTIFIER ON;
GO

-- ============================================================================
-- BẢO - CÂU 1: Tìm các phòng thực hành đang hoạt động (TrangThai = 1),
-- đủ sức chứa cho lớp 'L001' và còn trống vào ngày '2026-11-12' từ tiết 7 đến tiết 9.
-- Kỹ thuật: Truy vấn con NOT EXISTS + kiểm tra giao khoảng tiết
-- ============================================================================
SELECT p.MaPhong, p.TenPhong, p.ViTri, p.SucChua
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
ORDER BY p.SucChua ASC;
GO

-- ============================================================================
-- BẢO - CÂU 2: Tìm các lớp học đã từng tham gia thực hành ở tất cả các phòng
-- có sức chứa lớn hơn 45 chỗ ngồi (Phép chia quan hệ - 2 lần NOT EXISTS).
-- ============================================================================
SELECT lh.MaLop, lh.TenLop, lh.QuanSo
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
);
GO

-- ============================================================================
-- BẢO - CÂU 3: Phát hiện các cặp buổi lịch khác nhau bị xếp trùng phòng,
-- trùng ngày và giao nhau về khoảng tiết học (SELF JOIN).
-- ============================================================================
SELECT l1.MaPhong, p.TenPhong, l1.Ngay,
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
INNER JOIN dbo.PhongThucHanh p ON l1.MaPhong = p.MaPhong;
GO

-- ============================================================================
-- BẢO - CÂU 4: Xếp hạng mức độ sử dụng các phòng trong năm 2026 theo tổng số
-- tiết đã học và lấy Top 3 phòng cao nhất (CTE & DENSE_RANK).
-- ============================================================================
WITH ThongKePhong AS (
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
WHERE ThuHang <= 3;
GO

-- ============================================================================
-- BẢO - CÂU 5: Tìm các phòng thực hành được sử dụng bởi giảng viên của cả hai
-- bộ môn 'Công nghệ phần mềm' và 'Hệ thống thông tin' (INTERSECT).
-- ============================================================================
SELECT p.MaPhong, p.TenPhong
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
WHERE bm.TenBoMon = N'Hệ thống thông tin';
GO

-- ============================================================================
-- BẢO - CÂU 6: Tìm các giáo viên thuộc bộ môn 'Khoa học máy tính' đã có tài khoản
-- hoạt động nhưng chưa lập bản đăng ký nào năm học '2026-2027' (EXCEPT).
-- ============================================================================
SELECT gv.MaGiaoVien, gv.HoTen, gv.Email
FROM dbo.GiaoVien gv
INNER JOIN dbo.BoMon bm ON gv.MaBoMon = bm.MaBoMon
INNER JOIN dbo.TaiKhoan tk ON gv.MaGiaoVien = tk.MaGiaoVien
WHERE bm.TenBoMon = N'Khoa học máy tính' AND tk.TrangThai = 1
EXCEPT
SELECT gv.MaGiaoVien, gv.HoTen, gv.Email
FROM dbo.GiaoVien gv
INNER JOIN dbo.BanDangKy dk ON gv.MaGiaoVien = dk.MaGiaoVien
WHERE dk.NamHoc = N'2026-2027';
GO

-- ============================================================================
-- BẢO - CÂU 7: Tìm nhân viên trực quản lý phòng máy phụ trách nhiều buổi
-- thực hành nhất trong hệ thống (HAVING COUNT >= ALL).
-- ============================================================================
SELECT nv.MaNhanVien, nv.HoTen, COUNT(l.MaLichPhong) AS TongBuoiTruc
FROM dbo.NhanVien nv
INNER JOIN dbo.LichPhongThucHanh l ON nv.MaNhanVien = l.MaNhanVien
WHERE l.TrangThai <> 2
GROUP BY nv.MaNhanVien, nv.HoTen
HAVING COUNT(l.MaLichPhong) >= ALL (
    SELECT COUNT(MaLichPhong)
    FROM dbo.LichPhongThucHanh
    WHERE TrangThai <> 2
    GROUP BY MaNhanVien
);
GO

-- ============================================================================
-- BẢO - CÂU 8: Tính tổng số tiết và tỷ trọng phần trăm (%) của từng môn học
-- trên tổng thời lượng khai thác của mỗi phòng (SUM OVER PARTITION BY).
-- ============================================================================
SELECT p.TenPhong, mh.TenMonHoc,
       SUM(l.TongThoiGian) AS SoTietMon,
       CAST(SUM(l.TongThoiGian) * 100.0 / SUM(SUM(l.TongThoiGian)) OVER (PARTITION BY p.MaPhong) AS DECIMAL(5,2)) AS TyLePhanTram
FROM dbo.LichPhongThucHanh l
INNER JOIN dbo.PhongThucHanh p ON l.MaPhong = p.MaPhong
INNER JOIN dbo.BanDangKy dk ON l.MaDangKy = dk.MaDangKy
INNER JOIN dbo.MonHoc mh ON dk.MaMonHoc = mh.MaMonHoc
WHERE l.TrangThai = 1
GROUP BY p.MaPhong, p.TenPhong, mh.MaMonHoc, mh.TenMonHoc;
GO

-- ============================================================================
-- BẢO - CÂU 9: Liệt kê các lớp học chưa từng có buổi thực hành nào bị hủy/dời
-- (TrangThai = 2) nhưng đã hoàn thành ít nhất 2 buổi.
-- ============================================================================
SELECT lh.MaLop, lh.TenLop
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
) >= 2;
GO

-- ============================================================================
-- BẢO - CÂU 10: Thống kê theo ngày trong tháng 11/2026: số phòng hoạt động,
-- tổng số tiết và số nhân viên trực (lọc ngày cao điểm >= 2 phòng).
-- ============================================================================
WITH ThongKeNgay AS (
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
ORDER BY Ngay;
GO
