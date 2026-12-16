const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DATA_DIR = process.env.DATA_DIR || path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'itlab.db');

function ensureDb() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL;');

  db.exec(`
    CREATE TABLE IF NOT EXISTS bo_mon (
      ma_bo_mon TEXT PRIMARY KEY,
      ten_bo_mon TEXT NOT NULL,
      chuyen_mon TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS mon_hoc (
      ma_mon_hoc TEXT PRIMARY KEY,
      ten_mon_hoc TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS lop_hoc (
      ma_lop TEXT PRIMARY KEY,
      ten_lop TEXT NOT NULL,
      quan_so INTEGER NOT NULL,
      lop_truong TEXT NOT NULL,
      so_dien_thoai TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS phong_thuc_hanh (
      ma_phong TEXT PRIMARY KEY,
      ten_phong TEXT NOT NULL,
      vi_tri TEXT NOT NULL,
      suc_chua INTEGER NOT NULL,
      trang_thai TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS giao_vien (
      ma_giao_vien TEXT PRIMARY KEY,
      ho_ten TEXT NOT NULL,
      ngay_sinh TEXT NOT NULL,
      gioi_tinh TEXT NOT NULL,
      so_dien_thoai TEXT NOT NULL,
      email TEXT NOT NULL,
      ma_bo_mon TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS nhan_vien (
      ma_nhan_vien TEXT PRIMARY KEY,
      ho_ten TEXT NOT NULL,
      ngay_sinh TEXT NOT NULL,
      gioi_tinh TEXT NOT NULL,
      so_dien_thoai TEXT NOT NULL,
      email TEXT NOT NULL,
      ma_mon_hoc_phu_trach TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS tai_khoan (
      ma_tai_khoan TEXT PRIMARY KEY,
      ten_dang_nhap TEXT NOT NULL UNIQUE,
      mat_khau TEXT NOT NULL,
      vai_tro TEXT NOT NULL,
      ma_nhan_vien TEXT NOT NULL DEFAULT '',
      ma_giao_vien TEXT NOT NULL DEFAULT '',
      ngay_tao TEXT NOT NULL,
      trang_thai TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS ban_dang_ky (
      ma_dang_ky TEXT PRIMARY KEY,
      nam_hoc TEXT NOT NULL,
      hoc_ky TEXT NOT NULL,
      giao_vien TEXT NOT NULL,
      ten_lop TEXT NOT NULL,
      quan_so INTEGER NOT NULL,
      ten_mon_hoc TEXT NOT NULL,
      thu_trong_tuan TEXT NOT NULL,
      tiet_mong_muon TEXT NOT NULL,
      ngay_bat_dau TEXT NOT NULL,
      ngay_ket_thuc TEXT NOT NULL,
      tong_so_buoi INTEGER NOT NULL,
      so_buoi_da_xep INTEGER NOT NULL DEFAULT 0,
      trang_thai TEXT NOT NULL,
      ngay_dang_ky TEXT NOT NULL,
      ngay_duyet TEXT NOT NULL DEFAULT '',
      ly_do_tu_choi TEXT NOT NULL DEFAULT '',
      trang_thai_xu_ly TEXT NOT NULL DEFAULT 'MOI',
      truong_loi TEXT NOT NULL DEFAULT '',
      noi_dung_yeu_cau_sua TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS lich_phong_thuc_hanh (
      ma_lich_phong TEXT PRIMARY KEY,
      ma_dang_ky TEXT NOT NULL,
      ngay TEXT NOT NULL,
      tiet_bat_dau INTEGER NOT NULL,
      tiet_ket_thuc INTEGER NOT NULL,
      tong_thoi_gian INTEGER NOT NULL,
      ma_phong TEXT NOT NULL,
      ten_lop TEXT NOT NULL,
      ten_mon_hoc TEXT NOT NULL,
      giao_vien TEXT NOT NULL,
      nhan_vien_phu_trach TEXT NOT NULL,
      trang_thai TEXT NOT NULL,
      ghi_chu TEXT NOT NULL DEFAULT ''
    );

    CREATE TABLE IF NOT EXISTS lich_su_thay_doi (
      ma_lich_su TEXT PRIMARY KEY,
      ma_lich_phong TEXT NOT NULL,
      nguoi_thuc_hien TEXT NOT NULL,
      hanh_dong TEXT NOT NULL,
      noi_dung_cu TEXT NOT NULL,
      noi_dung_moi TEXT NOT NULL,
      thoi_gian TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS yeu_cau_quen_mk (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ten_dang_nhap TEXT NOT NULL,
      so_dien_thoai TEXT NOT NULL,
      thoi_gian TEXT NOT NULL,
      trang_thai TEXT NOT NULL,
      ngay_xu_ly TEXT NOT NULL DEFAULT '',
      ghi_chu_admin TEXT NOT NULL DEFAULT ''
    );
  `);

  // Ensure new columns exist if opening an older DB
  const cols = db.prepare('PRAGMA table_info(yeu_cau_quen_mk)').all().map(c => c.name);
  if (!cols.includes('ngay_xu_ly')) {
    db.exec("ALTER TABLE yeu_cau_quen_mk ADD COLUMN ngay_xu_ly TEXT NOT NULL DEFAULT ''");
  }
  if (!cols.includes('ghi_chu_admin')) {
    db.exec("ALTER TABLE yeu_cau_quen_mk ADD COLUMN ghi_chu_admin TEXT NOT NULL DEFAULT ''");
  }
  const bdkCols = db.prepare('PRAGMA table_info(ban_dang_ky)').all().map(c => c.name);
  if (!bdkCols.includes('trang_thai_xu_ly')) {
    db.exec("ALTER TABLE ban_dang_ky ADD COLUMN trang_thai_xu_ly TEXT NOT NULL DEFAULT 'MOI'");
  }
  if (!bdkCols.includes('truong_loi')) {
    db.exec("ALTER TABLE ban_dang_ky ADD COLUMN truong_loi TEXT NOT NULL DEFAULT ''");
  }
  if (!bdkCols.includes('noi_dung_yeu_cau_sua')) {
    db.exec("ALTER TABLE ban_dang_ky ADD COLUMN noi_dung_yeu_cau_sua TEXT NOT NULL DEFAULT ''");
  }
  const nvCols = db.prepare('PRAGMA table_info(nhan_vien)').all().map(c => c.name);
  if (!nvCols.includes('ma_mon_hoc_phu_trach')) {
    db.exec("ALTER TABLE nhan_vien ADD COLUMN ma_mon_hoc_phu_trach TEXT NOT NULL DEFAULT ''");
  }

  const count = db.prepare('SELECT COUNT(*) AS c FROM tai_khoan').get().c;
  if (count === 0) {
    seedDatabase(db);
  }
  return db;
}

function seedDatabase(db) {
  db.exec('BEGIN');
  try {
    const insBM = db.prepare('INSERT INTO bo_mon (ma_bo_mon, ten_bo_mon, chuyen_mon) VALUES (?, ?, ?)');
    [
      ['BM01', 'Công nghệ phần mềm', 'Phát triển phần mềm & Web'],
      ['BM02', 'Mạng máy tính', 'Mạng & An toàn thông tin'],
      ['BM03', 'Khoa học máy tính', 'Trí tuệ nhân tạo & Thuật toán'],
      ['BM04', 'Kỹ thuật máy tính', 'Phần cứng & Hệ thống nhúng'],
      ['BM05', 'Hệ thống thông tin', 'Cơ sở dữ liệu & Phân tích dữ liệu']
    ].forEach(r => insBM.run(...r));

    const insMH = db.prepare('INSERT INTO mon_hoc (ma_mon_hoc, ten_mon_hoc) VALUES (?, ?)');
    [
      ['MH01', 'Lập trình C'],
      ['MH02', 'Lập trình C++'],
      ['MH03', 'Cơ sở dữ liệu'],
      ['MH04', 'Mạng máy tính'],
      ['MH05', 'Bảo trì máy tính'],
      ['MH06', 'Phân tích và TKGT'],
      ['MH07', 'AI cơ bản'],
      ['MH08', 'Quản trị mạng'],
      ['MH09', 'An toàn mạng'],
      ['MH10', 'Cấu trúc máy tính'],
      ['MH11', 'Thiết kế web'],
      ['MH12', 'Java cơ bản'],
      ['MH13', 'Python cơ bản']
    ].forEach(r => insMH.run(...r));

    const insLop = db.prepare('INSERT INTO lop_hoc (ma_lop, ten_lop, quan_so, lop_truong, so_dien_thoai) VALUES (?, ?, ?, ?, ?)');
    [
      ['L001', 'CNTT-K40A', 38, 'Trần Văn Bình', '0912340001'],
      ['L002', 'CNTT-K40B', 36, 'Lê Thị Chi', '0912340002'],
      ['L003', 'ATTT-K40', 32, 'Phạm Minh Đức', '0912340003'],
      ['L004', 'HTTT-K41', 42, 'Nguyễn Hải Đăng', '0912340004'],
      ['L005', 'KTPM-K41', 45, 'Hoàng Anh Tuấn', '0912340005']
    ].forEach(r => insLop.run(...r));

    const insPhong = db.prepare('INSERT INTO phong_thuc_hanh (ma_phong, ten_phong, vi_tri, suc_chua, trang_thai) VALUES (?, ?, ?, ?, ?)');
    [
      ['PH01', 'Phòng máy P.301', 'Tòa H3 - Tầng 3', 40, 'Sẵn sàng (1)'],
      ['PH02', 'Phòng máy P.302', 'Tòa H3 - Tầng 3', 45, 'Sẵn sàng (1)'],
      ['PH03', 'Phòng máy P.401', 'Tòa A2 - Tầng 4', 50, 'Sẵn sàng (1)'],
      ['PH04', 'Phòng máy P.402', 'Tòa A2 - Tầng 4', 35, 'Bảo trì (0)'],
      ['PH05', 'Phòng Lab Mạng', 'Tòa H3 - Tầng 5', 40, 'Sẵn sàng (1)'],
      ['PH06', 'Phòng Lab AI', 'Tòa H1 - Tầng 2', 48, 'Sẵn sàng (1)']
    ].forEach(r => insPhong.run(...r));

    // 15 Giáo viên (GV001 - GV015)
    const giaoVienRows = [
      ['GV001', 'Nguyễn Minh Anh', '02/10/1985', 'Nam', '0905000001', 'gv1@mta.edu.vn', 'BM01'],
      ['GV002', 'Trần Thu Hà', '04/12/1988', 'Nữ', '0905000002', 'gv2@mta.edu.vn', 'BM05'],
      ['GV003', 'Lê Văn Cường', '23/05/1984', 'Nam', '0905000003', 'gv3@mta.edu.vn', 'BM02'],
      ['GV004', 'Bùi Thị Dung', '15/01/1990', 'Nữ', '0905000004', 'gv4@mta.edu.vn', 'BM03'],
      ['GV005', 'Ngô Quang Huy', '19/07/1986', 'Nam', '0905000005', 'gv5@mta.edu.vn', 'BM04'],
      ['GV006', 'Phạm Lan Hương', '10/08/1991', 'Nữ', '0905000006', 'gv6@mta.edu.vn', 'BM01'],
      ['GV007', 'Vũ Đức Mạnh', '14/03/1983', 'Nam', '0905000007', 'gv7@mta.edu.vn', 'BM02'],
      ['GV008', 'Đỗ Thanh Nga', '28/11/1989', 'Nữ', '0905000008', 'gv8@mta.edu.vn', 'BM03'],
      ['GV009', 'Hoàng Tiến Dũng', '07/06/1982', 'Nam', '0905000009', 'gv9@mta.edu.vn', 'BM04'],
      ['GV010', 'Nguyễn Hải Yến', '19/09/1992', 'Nữ', '0905000010', 'gv10@mta.edu.vn', 'BM05'],
      ['GV011', 'Trịnh Xuân Bắc', '11/04/1987', 'Nam', '0905000011', 'gv11@mta.edu.vn', 'BM01'],
      ['GV012', 'Phan Thị Mai', '22/02/1993', 'Nữ', '0905000012', 'gv12@mta.edu.vn', 'BM02'],
      ['GV013', 'Đặng Quốc Bảo', '09/12/1981', 'Nam', '0905000013', 'gv13@mta.edu.vn', 'BM03'],
      ['GV014', 'Lý Ngọc Ánh', '30/05/1990', 'Nữ', '0905000014', 'gv14@mta.edu.vn', 'BM04'],
      ['GV015', 'Chu Văn Kiên', '17/08/1986', 'Nam', '0905000015', 'gv15@mta.edu.vn', 'BM05']
    ];
    const insGV = db.prepare('INSERT INTO giao_vien (ma_giao_vien, ho_ten, ngay_sinh, gioi_tinh, so_dien_thoai, email, ma_bo_mon) VALUES (?, ?, ?, ?, ?, ?, ?)');
    giaoVienRows.forEach(r => insGV.run(...r));

    // 13 Nhân viên (NV001 - NV013), mỗi nhân viên phụ trách 1 môn học (MH01 - MH13)
    const nhanVienRows = [
      ['NV001', 'Nguyễn Văn An', '03/12/1985', 'Nam', '0912345001', 'nv1@mta.edu.vn', 'MH01'],
      ['NV002', 'Lê Thị Bình', '21/07/1992', 'Nữ', '0912345002', 'nv2@mta.edu.vn', 'MH07'],
      ['NV003', 'Hoàng Mạnh Cường', '15/09/1990', 'Nam', '0912345003', 'nv3@mta.edu.vn', 'MH03'],
      ['NV004', 'Trần Thùy Dung', '09/11/1994', 'Nữ', '0912345004', 'nv4@mta.edu.vn', 'MH11'],
      ['NV005', 'Phạm Đức Duy', '18/02/1989', 'Nam', '0912345005', 'nv5@mta.edu.vn', 'MH02'],
      ['NV006', 'Võ Minh Hải', '12/06/1991', 'Nam', '0912345006', 'nv6@mta.edu.vn', 'MH04'],
      ['NV007', 'Bùi Thu Hiền', '25/04/1995', 'Nữ', '0912345007', 'nv7@mta.edu.vn', 'MH09'],
      ['NV008', 'Đinh Quang Khải', '06/10/1988', 'Nam', '0912345008', 'nv8@mta.edu.vn', 'MH05'],
      ['NV009', 'Mai Phương Linh', '14/01/1996', 'Nữ', '0912345009', 'nv9@mta.edu.vn', 'MH12'],
      ['NV010', 'Nguyễn Thành Long', '29/08/1993', 'Nam', '0912345010', 'nv10@mta.edu.vn', 'MH06'],
      ['NV011', 'Đỗ Minh Quân', '14/05/1991', 'Nam', '0912345011', 'nv11@mta.edu.vn', 'MH08'],
      ['NV012', 'Trương Thu Trang', '08/03/1995', 'Nữ', '0912345012', 'nv12@mta.edu.vn', 'MH10'],
      ['NV013', 'Phan Quang Vinh', '22/11/1992', 'Nam', '0912345013', 'nv13@mta.edu.vn', 'MH13']
    ];
    const insNV = db.prepare('INSERT INTO nhan_vien (ma_nhan_vien, ho_ten, ngay_sinh, gioi_tinh, so_dien_thoai, email, ma_mon_hoc_phu_trach) VALUES (?, ?, ?, ?, ?, ?, ?)');
    nhanVienRows.forEach(r => insNV.run(...r));

    // Tài khoản: admin (123), gv1..gv15 (pass gv1..gv15), nv1..nv10 (pass nv1..nv10)
    const insTK = db.prepare('INSERT INTO tai_khoan (ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    insTK.run('TK000', 'admin', '123', 'TruongTrungTam', '', '', '01/09/2024', 'Hoạt động (1)');
    giaoVienRows.forEach((gv, idx) => {
      const n = idx + 1;
      const maTK = `TK${String(n).padStart(3, '0')}`;
      const uname = `gv${n}`;
      insTK.run(maTK, uname, uname, 'GiaoVien', '', gv[0], '10/12/2024', 'Hoạt động (1)');
    });
    nhanVienRows.forEach((nv, idx) => {
      const n = idx + 1;
      const maTK = `TK${String(15 + n).padStart(3, '0')}`;
      const uname = `nv${n}`;
      insTK.run(maTK, uname, uname, 'NhanVien', nv[0], '', '10/12/2024', 'Hoạt động (1)');
    });

    const insBDK = db.prepare(`
      INSERT INTO ban_dang_ky (
        ma_dang_ky, nam_hoc, hoc_ky, giao_vien, ten_lop, quan_so, ten_mon_hoc,
        thu_trong_tuan, tiet_mong_muon, ngay_bat_dau, ngay_ket_thuc, tong_so_buoi,
        so_buoi_da_xep, trang_thai, ngay_dang_ky, ngay_duyet, ly_do_tu_choi
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    [
      ['BDK001', '2025-2026', '1', 'Nguyễn Minh Anh', 'CNTT-K40A', 38, 'Cơ sở dữ liệu', 'Thứ 2', '1 - 3', '05/01/2026', '23/03/2026', 12, 12, 'Đã duyệt (1)', '20/12/2025', '24/12/2025', ''],
      ['BDK002', '2025-2026', '1', 'Nguyễn Minh Anh', 'CNTT-K40B', 36, 'Lập trình C++', 'Thứ 3', '7 - 9', '06/01/2026', '10/02/2026', 6, 2, 'Chờ duyệt (0)', '21/12/2025', '', ''],
      ['BDK003', '2025-2026', '1', 'Trần Thu Hà', 'HTTT-K41', 42, 'Cơ sở dữ liệu', 'Thứ 4', '4 - 6', '07/01/2026', '18/03/2026', 10, 0, 'Chờ duyệt (0)', '22/12/2025', '', ''],
      ['BDK004', '2025-2026', '1', 'Lê Văn Cường', 'ATTT-K40', 32, 'An toàn mạng', 'Thứ 5', '1 - 4', '08/01/2026', '12/02/2026', 6, 0, 'Từ chối (2)', '22/12/2025', '25/12/2025', 'Trùng lịch bảo trì phòng Lab Mạng'],
      ['BDK005', '2025-2026', '1', 'Nguyễn Minh Anh', 'KTPM-K41', 45, 'Thiết kế web', 'Thứ 6', '7 - 9', '09/01/2026', '13/02/2026', 6, 0, 'Đã hủy (3)', '23/12/2025', '', ''],
      ['BDK006', '2025-2026', '1', 'Nguyễn Minh Anh', 'ATTT-K40', 32, 'Lập trình C', 'Thứ 5', '4 - 6', '08/01/2026', '12/02/2026', 6, 0, 'Từ chối (2)', '24/12/2025', '26/12/2025', 'Phòng P.402 đang bảo trì thiết bị']
    ].forEach(r => insBDK.run(...r));

    const insLP = db.prepare(`
      INSERT INTO lich_phong_thuc_hanh (
        ma_lich_phong, ma_dang_ky, ngay, tiet_bat_dau, tiet_ket_thuc, tong_thoi_gian,
        ma_phong, ten_lop, ten_mon_hoc, giao_vien, nhan_vien_phu_trach, trang_thai, ghi_chu
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    [
      ['LP001', 'BDK001', '05/01/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', 'Đầy đủ máy hoạt động tốt'],
      ['LP002', 'BDK001', '12/01/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP003', 'BDK001', '19/01/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP004', 'BDK002', '06/01/2026', 7, 9, 3, 'PH03', 'CNTT-K40B', 'Lập trình C++', 'Nguyễn Minh Anh', 'NV005 - Phạm Đức Duy', 'Đã sử dụng (1)', 'Chờ Trưởng TT duyệt'],
      ['LP005', 'BDK002', '13/01/2026', 7, 9, 3, 'PH03', 'CNTT-K40B', 'Lập trình C++', 'Nguyễn Minh Anh', 'NV005 - Phạm Đức Duy', 'Hủy / Dời (2)', 'Dời sang tuần kế tiếp'],
      ['LP021', 'BDK001', '26/01/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP022', 'BDK001', '02/02/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP023', 'BDK001', '09/02/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP024', 'BDK001', '16/02/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP025', 'BDK001', '23/02/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP026', 'BDK001', '02/03/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP027', 'BDK001', '09/03/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP028', 'BDK001', '16/03/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', ''],
      ['LP029', 'BDK001', '23/03/2026', 1, 3, 3, 'PH01', 'CNTT-K40A', 'Cơ sở dữ liệu', 'Nguyễn Minh Anh', 'NV003 - Hoàng Mạnh Cường', 'Đã sử dụng (1)', '']
    ].forEach(r => insLP.run(...r));

    const insLS = db.prepare(`
      INSERT INTO lich_su_thay_doi (
        ma_lich_su, ma_lich_phong, nguoi_thuc_hien, hanh_dong, noi_dung_cu, noi_dung_moi, thoi_gian
      ) VALUES (?, ?, ?, ?, ?, ?, ?)
    `);
    [
      ['LS001', 'LP001', 'nv1', 'Xếp lịch', '(Chưa xếp)', 'PH01 | 05/01/2026 | Tiết 1-3', '23/12/2025 08:30'],
      ['LS002', 'LP001', 'nv1', 'Cập nhật trạng thái', 'Chưa diễn ra (0)', 'Đã sử dụng (1)', '05/01/2026 10:15'],
      ['LS003', 'LP005', 'nv3', 'Dời lịch', 'PH02 | 13/01/2026 | Tiết 7-9', 'PH03 | 13/01/2026 | Tiết 7-9 (Hủy/Dời)', '07/01/2026 14:20']
    ].forEach(r => insLS.run(...r));

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

module.exports = { ensureDb, DB_PATH };
