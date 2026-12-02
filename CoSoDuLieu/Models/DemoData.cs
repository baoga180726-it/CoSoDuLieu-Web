using System.Data;

namespace CoSoDuLieu.Models;

public enum UserRole
{
    GiaoVien,
    NhanVien,
    TruongTrungTam
}

public sealed record UserSession(
    string MaTaiKhoan,
    string TenDangNhap,
    string HoTen,
    UserRole VaiTro,
    string? MaHoSo);

public static class DemoData
{
    public static UserSession GetSessionForRole(UserRole role) => role switch
    {
        UserRole.GiaoVien => new("TK001", "gv001", "Nguyễn Minh Anh", UserRole.GiaoVien, "GV001"),
        UserRole.NhanVien => new("TK011", "nv001", "Nguyễn Văn An", UserRole.NhanVien, "NV001"),
        _ => new("TK000", "admin01", "admin01", UserRole.TruongTrungTam, null)
    };

    public static DataTable GetBoMonTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaBoMon");
        dt.Columns.Add("TenBoMon");
        dt.Columns.Add("ChuyenMon");

        dt.Rows.Add("BM01", "Công nghệ phần mềm", "Phát triển phần mềm & Web");
        dt.Rows.Add("BM02", "Mạng máy tính", "Mạng & An toàn thông tin");
        dt.Rows.Add("BM03", "Khoa học máy tính", "Trí tuệ nhân tạo & Thuật toán");
        dt.Rows.Add("BM04", "Kỹ thuật máy tính", "Phần cứng & Hệ thống nhúng");
        dt.Rows.Add("BM05", "Hệ thống thông tin", "Cơ sở dữ liệu & Phân tích dữ liệu");
        return dt;
    }

    public static DataTable GetMonHocTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaMonHoc");
        dt.Columns.Add("TenMonHoc");

        dt.Rows.Add("MH01", "Lập trình C");
        dt.Rows.Add("MH02", "Lập trình C++");
        dt.Rows.Add("MH03", "Cơ sở dữ liệu");
        dt.Rows.Add("MH04", "Mạng máy tính");
        dt.Rows.Add("MH05", "Bảo trì máy tính");
        dt.Rows.Add("MH06", "Phân tích và TKGT");
        dt.Rows.Add("MH07", "AI cơ bản");
        dt.Rows.Add("MH08", "Quản trị mạng");
        dt.Rows.Add("MH09", "An toàn mạng");
        dt.Rows.Add("MH10", "Cấu trúc máy tính");
        dt.Rows.Add("MH11", "Thiết kế web");
        dt.Rows.Add("MH12", "Java cơ bản");
        dt.Rows.Add("MH13", "Python cơ bản");
        return dt;
    }

    public static DataTable GetLopHocTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaLop");
        dt.Columns.Add("TenLop");
        dt.Columns.Add("QuanSo", typeof(int));
        dt.Columns.Add("LopTruong");
        dt.Columns.Add("SoDienThoai");

        dt.Rows.Add("L001", "CNTT-K40A", 38, "Trần Văn Bình", "0912340001");
        dt.Rows.Add("L002", "CNTT-K40B", 36, "Lê Thị Chi", "0912340002");
        dt.Rows.Add("L003", "ATTT-K40", 32, "Phạm Minh Đức", "0912340003");
        dt.Rows.Add("L004", "HTTT-K41", 42, "Nguyễn Hải Đăng", "0912340004");
        dt.Rows.Add("L005", "KTPM-K41", 45, "Hoàng Anh Tuấn", "0912340005");
        return dt;
    }

    public static DataTable GetPhongThucHanhTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaPhong");
        dt.Columns.Add("TenPhong");
        dt.Columns.Add("ViTri");
        dt.Columns.Add("SucChua", typeof(int));
        dt.Columns.Add("TrangThai");

        dt.Rows.Add("PH01", "Phòng máy P.301", "Tòa H3 - Tầng 3", 40, "Sẵn sàng (1)");
        dt.Rows.Add("PH02", "Phòng máy P.302", "Tòa H3 - Tầng 3", 45, "Sẵn sàng (1)");
        dt.Rows.Add("PH03", "Phòng máy P.401", "Tòa A2 - Tầng 4", 50, "Sẵn sàng (1)");
        dt.Rows.Add("PH04", "Phòng máy P.402", "Tòa A2 - Tầng 4", 35, "Bảo trì (0)");
        dt.Rows.Add("PH05", "Phòng Lab Mạng", "Tòa H3 - Tầng 5", 40, "Sẵn sàng (1)");
        dt.Rows.Add("PH06", "Phòng Lab AI", "Tòa H1 - Tầng 2", 48, "Sẵn sàng (1)");
        return dt;
    }

    public static DataTable GetGiaoVienTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaGiaoVien");
        dt.Columns.Add("HoTen");
        dt.Columns.Add("NgaySinh");
        dt.Columns.Add("GioiTinh");
        dt.Columns.Add("SoDienThoai");
        dt.Columns.Add("Email");
        dt.Columns.Add("MaBoMon");

        dt.Rows.Add("GV001", "Nguyễn Minh Anh", "02/10/1985", "Nam", "0905000001", "gv1@gmail.com", "BM01");
        dt.Rows.Add("GV002", "Trần Thu Hà", "04/12/1988", "Nữ", "0905000002", "gv2@gmail.com", "BM05");
        dt.Rows.Add("GV003", "Lê Văn Cường", "23/05/1984", "Nam", "0905000003", "gv3@gmail.com", "BM02");
        dt.Rows.Add("GV004", "Bùi Thị Dung", "15/01/1990", "Nữ", "0905000004", "gv4@gmail.com", "BM03");
        dt.Rows.Add("GV005", "Ngô Quang Huy", "19/07/1986", "Nam", "0905000005", "gv5@gmail.com", "BM04");
        dt.Rows.Add("GV006", "Phạm Lan Hương", "10/08/1991", "Nữ", "0905000006", "gv6@gmail.com", "BM01");
        return dt;
    }

    public static DataTable GetNhanVienTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaNhanVien");
        dt.Columns.Add("HoTen");
        dt.Columns.Add("NgaySinh");
        dt.Columns.Add("GioiTinh");
        dt.Columns.Add("SoDienThoai");
        dt.Columns.Add("Email");

        dt.Rows.Add("NV001", "Nguyễn Văn An", "03/12/1985", "Nam", "0912345001", "an.nv@truong.edu");
        dt.Rows.Add("NV002", "Lê Thị Bình", "21/07/1992", "Nữ", "0912345002", "binh.lt@truong.edu");
        dt.Rows.Add("NV003", "Hoàng Mạnh Cường", "15/09/1990", "Nam", "0912345003", "cuong.hm@truong.edu");
        dt.Rows.Add("NV004", "Trần Thùy Dung", "09/11/1994", "Nữ", "0912345004", "dung.tt@truong.edu");
        dt.Rows.Add("NV005", "Phạm Đức Duy", "18/02/1989", "Nam", "0912345005", "duy.pd@truong.edu");
        return dt;
    }

    public static DataTable GetTaiKhoanTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaTaiKhoan");
        dt.Columns.Add("TenDangNhap");
        dt.Columns.Add("MatKhau");
        dt.Columns.Add("VaiTro");
        dt.Columns.Add("MaNhanVien");
        dt.Columns.Add("MaGiaoVien");
        dt.Columns.Add("NgayTao");
        dt.Columns.Add("TrangThai");

        dt.Rows.Add("TK000", "admin01", "******", "TruongTrungTam", "", "", "01/09/2024", "Hoạt động (1)");
        dt.Rows.Add("TK001", "gv001", "******", "GiaoVien", "", "GV001", "10/12/2024", "Hoạt động (1)");
        dt.Rows.Add("TK002", "gv002", "******", "GiaoVien", "", "GV002", "10/12/2024", "Hoạt động (1)");
        dt.Rows.Add("TK003", "gv003", "******", "GiaoVien", "", "GV003", "10/12/2024", "Tạm khóa (0)");
        dt.Rows.Add("TK011", "nv001", "******", "NhanVien", "NV001", "", "10/12/2024", "Hoạt động (1)");
        dt.Rows.Add("TK012", "nv002", "******", "NhanVien", "NV002", "", "10/12/2024", "Hoạt động (1)");
        return dt;
    }

    public static DataTable GetBanDangKyTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaDangKy");
        dt.Columns.Add("NamHoc");
        dt.Columns.Add("HocKy");
        dt.Columns.Add("GiáoViên");
        dt.Columns.Add("TenLop");
        dt.Columns.Add("QuanSo", typeof(int));
        dt.Columns.Add("TenMonHoc");
        dt.Columns.Add("ThuTrongTuan");
        dt.Columns.Add("TietMongMuon");
        dt.Columns.Add("NgayBatDau");
        dt.Columns.Add("NgayKetThuc");
        dt.Columns.Add("TongSoBuoi", typeof(int));
        dt.Columns.Add("SoBuoiDaXep", typeof(int));
        dt.Columns.Add("TrangThai");
        dt.Columns.Add("NgayDangKy");
        dt.Columns.Add("NgayDuyet");
        dt.Columns.Add("LyDoTuChoi");

        dt.Rows.Add("BDK001", "2025-2026", "1", "Nguyễn Minh Anh", "CNTT-K40A", 38, "Cơ sở dữ liệu", "Thứ 2", "1 - 3", "05/01/2026", "23/03/2026", 12, 12, "Đã duyệt (1)", "20/12/2025", "24/12/2025", "");
        dt.Rows.Add("BDK002", "2025-2026", "1", "Nguyễn Minh Anh", "CNTT-K40B", 36, "Lập trình C++", "Thứ 3", "7 - 9", "06/01/2026", "10/02/2026", 6, 6, "Chờ duyệt (0)", "21/12/2025", "", "");
        dt.Rows.Add("BDK003", "2025-2026", "1", "Trần Thu Hà", "HTTT-K41", 42, "Cơ sở dữ liệu", "Thứ 4", "4 - 6", "07/01/2026", "18/03/2026", 10, 0, "Chờ duyệt (0)", "22/12/2025", "", "");
        dt.Rows.Add("BDK004", "2025-2026", "1", "Lê Văn Cường", "ATTT-K40", 32, "An toàn mạng", "Thứ 5", "1 - 4", "08/01/2026", "12/02/2026", 6, 0, "Từ chối (2)", "22/12/2025", "25/12/2025", "Trùng lịch bảo trì phòng Lab Mạng");
        dt.Rows.Add("BDK005", "2025-2026", "1", "Nguyễn Minh Anh", "KTPM-K41", 45, "Thiết kế web", "Thứ 6", "7 - 9", "09/01/2026", "13/02/2026", 6, 0, "Đã hủy (3)", "23/12/2025", "", "");
        return dt;
    }

    public static DataTable GetLichPhongThucHanhTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaLichPhong");
        dt.Columns.Add("MaDangKy");
        dt.Columns.Add("Ngay");
        dt.Columns.Add("TietBatDau", typeof(int));
        dt.Columns.Add("TietKetThuc", typeof(int));
        dt.Columns.Add("TongThoiGian", typeof(int));
        dt.Columns.Add("MaPhong");
        dt.Columns.Add("TenLop");
        dt.Columns.Add("TenMonHoc");
        dt.Columns.Add("GiaoVien");
        dt.Columns.Add("NhanVienPhuTrach");
        dt.Columns.Add("TrangThai");
        dt.Columns.Add("GhiChu");

        dt.Rows.Add("LP001", "BDK001", "05/01/2026", 1, 3, 3, "PH01", "CNTT-K40A", "Cơ sở dữ liệu", "Nguyễn Minh Anh", "NV001 - Nguyễn Văn An", "Đã sử dụng (1)", "Đầy đủ máy hoạt động tốt");
        dt.Rows.Add("LP002", "BDK001", "12/01/2026", 1, 3, 3, "PH01", "CNTT-K40A", "Cơ sở dữ liệu", "Nguyễn Minh Anh", "NV001 - Nguyễn Văn An", "Đã sử dụng (1)", "");
        dt.Rows.Add("LP003", "BDK001", "19/01/2026", 1, 3, 3, "PH01", "CNTT-K40A", "Cơ sở dữ liệu", "Nguyễn Minh Anh", "NV002 - Lê Thị Bình", "Chưa diễn ra (0)", "");
        dt.Rows.Add("LP004", "BDK002", "06/01/2026", 7, 9, 3, "PH03", "CNTT-K40B", "Lập trình C++", "Nguyễn Minh Anh", "NV001 - Nguyễn Văn An", "Chưa diễn ra (0)", "Chờ Trưởng TT duyệt");
        dt.Rows.Add("LP005", "BDK002", "13/01/2026", 7, 9, 3, "PH03", "CNTT-K40B", "Lập trình C++", "Nguyễn Minh Anh", "NV003 - Hoàng Mạnh Cường", "Hủy / Dời (2)", "Dời sang tuần kế tiếp");
        return dt;
    }

    public static DataTable GetLichSuThayDoiTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaLichSu");
        dt.Columns.Add("MaLichPhong");
        dt.Columns.Add("NguoiThucHien");
        dt.Columns.Add("HanhDong");
        dt.Columns.Add("NoiDungCu");
        dt.Columns.Add("NoiDungMoi");
        dt.Columns.Add("ThoiGian");

        dt.Rows.Add("LS001", "LP001", "nv001", "Xếp lịch", "(Chưa xếp)", "PH01 | 05/01/2026 | Tiết 1-3", "23/12/2025 08:30");
        dt.Rows.Add("LS002", "LP001", "nv001", "Cập nhật trạng thái", "Chưa diễn ra (0)", "Đã sử dụng (1)", "05/01/2026 10:15");
        dt.Rows.Add("LS003", "LP005", "nv003", "Dời lịch", "PH02 | 13/01/2026 | Tiết 7-9", "PH03 | 13/01/2026 | Tiết 7-9 (Hủy/Dời)", "07/01/2026 14:20");
        return dt;
    }

    public static DataTable GetThongKePhongTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaPhong");
        dt.Columns.Add("TenPhong");
        dt.Columns.Add("SucChua", typeof(int));
        dt.Columns.Add("SoBuoiDaXep", typeof(int));
        dt.Columns.Add("DaSuDung", typeof(int));
        dt.Columns.Add("HuyDoi", typeof(int));
        dt.Columns.Add("TongSoTiet", typeof(int));
        dt.Columns.Add("TyLeSuDung");

        dt.Rows.Add("PH01", "Phòng máy P.301", 40, 24, 20, 1, 72, "78%");
        dt.Rows.Add("PH02", "Phòng máy P.302", 45, 18, 16, 0, 54, "62%");
        dt.Rows.Add("PH03", "Phòng máy P.401", 50, 26, 22, 2, 78, "84%");
        dt.Rows.Add("PH05", "Phòng Lab Mạng", 40, 14, 12, 0, 42, "48%");
        dt.Rows.Add("PH06", "Phòng Lab AI", 48, 16, 15, 1, 48, "55%");
        return dt;
    }

    public static DataTable GetThongKeGiaoVienTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaGiaoVien");
        dt.Columns.Add("HoTen");
        dt.Columns.Add("TenBoMon");
        dt.Columns.Add("SoDonDangKy", typeof(int));
        dt.Columns.Add("SoBuoiThucHanh", typeof(int));
        dt.Columns.Add("TongSoTiet", typeof(int));

        dt.Rows.Add("GV001", "Nguyễn Minh Anh", "Công nghệ phần mềm", 3, 24, 72);
        dt.Rows.Add("GV002", "Trần Thu Hà", "Hệ thống thông tin", 2, 16, 48);
        dt.Rows.Add("GV003", "Lê Văn Cường", "Mạng máy tính", 2, 14, 46);
        dt.Rows.Add("GV004", "Bùi Thị Dung", "Khoa học máy tính", 1, 10, 30);
        return dt;
    }

    public static DataTable GetThongKeNhanVienTable()
    {
        var dt = new DataTable();
        dt.Columns.Add("MaNhanVien");
        dt.Columns.Add("HoTen");
        dt.Columns.Add("TongBuoiPhuTrach", typeof(int));
        dt.Columns.Add("DaHoanThanh", typeof(int));
        dt.Columns.Add("ChuaDienRa", typeof(int));

        dt.Rows.Add("NV001", "Nguyễn Văn An", 30, 22, 8);
        dt.Rows.Add("NV002", "Lê Thị Bình", 24, 18, 6);
        dt.Rows.Add("NV003", "Hoàng Mạnh Cường", 20, 15, 5);
        dt.Rows.Add("NV004", "Trần Thùy Dung", 18, 14, 4);
        return dt;
    }
}
