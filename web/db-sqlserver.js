const fs = require('node:fs');
const path = require('node:path');
const { SQL_CATALOG } = require('./sql-catalog');

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatDateVN(d) {
  if (!d) return '';
  const dt = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(dt.getTime())) return '';
  return `${pad2(dt.getDate())}/${pad2(dt.getMonth() + 1)}/${dt.getFullYear()}`;
}

function formatDateTimeVN(d) {
  if (!d) return '';
  const dt = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(dt.getTime())) return '';
  return `${formatDateVN(dt)} ${pad2(dt.getHours())}:${pad2(dt.getMinutes())}`;
}

function parseDateFlexible(str) {
  if (!str) return null;
  if (str instanceof Date) return Number.isNaN(str.getTime()) ? null : str;
  const s = String(str).trim();
  let m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
  if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 12, 0, 0);
  m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  return null;
}

function toIsoDate(str) {
  const d = parseDateFlexible(str);
  if (!d) return null;
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
}

function toVNDate(str) {
  const d = parseDateFlexible(str);
  return d ? formatDateVN(d) : String(str || '').trim();
}

const THU_TO_INT = {
  'Thứ 2': 2, 'Thứ 3': 3, 'Thứ 4': 4, 'Thứ 5': 5, 'Thứ 6': 6, 'Thứ 7': 7, 'Chủ nhật': 8
};
const INT_TO_THU = {
  2: 'Thứ 2', 3: 'Thứ 3', 4: 'Thứ 4', 5: 'Thứ 5', 6: 'Thứ 6', 7: 'Thứ 7', 8: 'Chủ nhật'
};

function phongStatusText(v) {
  return Number(v) === 1 ? 'Sẵn sàng (1)' : 'Bảo trì (0)';
}
function phongStatusInt(s) {
  return String(s || '').includes('(0)') || String(s || '').includes('Bảo trì') ? 0 : 1;
}

function taiKhoanStatusText(v) {
  return v ? 'Hoạt động (1)' : 'Tạm khóa (0)';
}
function taiKhoanStatusBit(s) {
  return String(s || '').includes('(0)') || String(s || '').includes('Tạm khóa') ? 0 : 1;
}

function bdkStatusText(v) {
  switch (Number(v)) {
    case 1: return 'Đã duyệt (1)';
    case 2: return 'Từ chối (2)';
    case 3: return 'Đã hủy (3)';
    default: return 'Chờ duyệt (0)';
  }
}

function lichStatusText(v) {
  switch (Number(v)) {
    case 1: return 'Đã sử dụng (1)';
    case 2: return 'Hủy / Dời (2)';
    default: return 'Chưa diễn ra (0)';
  }
}
function lichStatusInt(s) {
  if (String(s || '').includes('(1)') || String(s || '').includes('Đã sử dụng')) return 1;
  if (String(s || '').includes('(2)') || String(s || '').includes('Hủy')) return 2;
  return 0;
}

const WEEKDAY_MAP = {
  'Chủ nhật': 0, 'Thứ 2': 1, 'Thứ 3': 2, 'Thứ 4': 3, 'Thứ 5': 4, 'Thứ 6': 5, 'Thứ 7': 6
};
const WEEKDAY_ORDER = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];

function parseWeekdayList(input) {
  const arr = Array.isArray(input)
    ? input
    : String(input || '').split(/[,;|]+/);
  const set = new Set();
  for (const raw of arr) {
    const s = String(raw || '').trim().replace(/\s*\([^)]*\)\s*$/, '').trim();
    if (Object.prototype.hasOwnProperty.call(WEEKDAY_MAP, s)) set.add(s);
  }
  return WEEKDAY_ORDER.filter(w => set.has(w));
}

function normalizeShiftCode(val, fallback = 'SANG') {
  const s = String(val || '').trim().toLowerCase();
  if (s.includes('chiều') || s.includes('chieu')) return 'CHIEU';
  if (s.includes('sáng') || s.includes('sang')) return 'SANG';
  return fallback;
}

function parseWeekdayShiftSlots(input, fallbackShift = 'SANG') {
  const slots = [];
  const seen = new Set();
  const pushSlot = (thuRaw, caRaw) => {
    const thu = String(thuRaw || '').trim();
    if (!Object.prototype.hasOwnProperty.call(WEEKDAY_MAP, thu)) return;
    const ca = normalizeShiftCode(caRaw, fallbackShift);
    const key = `${thu}|${ca}`;
    if (!seen.has(key)) {
      seen.add(key);
      slots.push({ thu, ca });
    }
  };
  if (Array.isArray(input)) {
    for (const item of input) {
      if (item && typeof item === 'object') {
        pushSlot(item.thu, item.ca);
      } else {
        const str = String(item || '').trim();
        const m = /^(Thứ\s*[2-7]|Chủ nhật)\s*(?:\(([^)]+)\))?$/i.exec(str);
        if (m) pushSlot(m[1].replace(/\s+/g, ' '), m[2] || fallbackShift);
      }
    }
  } else {
    const parts = String(input || '').split(/[,;|]+/);
    for (const raw of parts) {
      const str = raw.trim();
      if (!str) continue;
      const m = /^(Thứ\s*[2-7]|Chủ nhật)\s*(?:\(([^)]+)\))?$/i.exec(str);
      if (m) pushSlot(m[1].replace(/\s+/g, ' '), m[2] || fallbackShift);
    }
  }
  const orderIndex = (thu) => {
    const i = WEEKDAY_ORDER.indexOf(thu);
    return i === -1 ? 99 : i;
  };
  return slots.sort((a, b) => {
    const d = orderIndex(a.thu) - orderIndex(b.thu);
    if (d !== 0) return d;
    return (a.ca === 'SANG' ? 0 : 1) - (b.ca === 'SANG' ? 0 : 1);
  });
}

function formatWeekdayShiftSlots(slots) {
  return slots.map(s => `${s.thu} (${s.ca === 'CHIEU' ? 'Chiều' : 'Sáng'})`).join(', ');
}

function assertValidPhone10(phone, label = 'Số điện thoại') {
  const cleaned = String(phone || '').trim();
  if (!/^\d{10}$/.test(cleaned)) {
    const e = new Error(`${label} phải gồm đúng 10 chữ số (0–9), không được ít hơn hoặc nhiều hơn 10 số.`);
    e.statusCode = 400;
    throw e;
  }
  return cleaned;
}

function countSessionsInRange(ngayBatDauStr, ngayKetThucStr, thuTrongTuan, fallbackShift = 'SANG') {
  const start = parseDateFlexible(ngayBatDauStr);
  const end = parseDateFlexible(ngayKetThucStr);
  if (!start || !end || end.getTime() < start.getTime()) return 0;
  const slots = parseWeekdayShiftSlots(thuTrongTuan, fallbackShift);
  if (slots.length === 0) return 0;
  const cursor = new Date(start.getTime());
  let count = 0;
  while (cursor.getTime() <= end.getTime() && count < 120) {
    const dow = cursor.getDay();
    for (const sl of slots) {
      if (WEEKDAY_MAP[sl.thu] === dow) count++;
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return count;
}

function validateScheduleRange(ngayBatDauStr, ngayKetThucStr, thuTrongTuan, tongSoBuoi, fallbackShift = 'SANG') {
  const start = parseDateFlexible(ngayBatDauStr);
  const end = parseDateFlexible(ngayKetThucStr);
  if (!start || !end || start.getTime() > end.getTime()) return;
  const slots = parseWeekdayShiftSlots(thuTrongTuan, fallbackShift);
  if (slots.length === 0) {
    const e = new Error('Vui lòng chọn ít nhất 1 Thứ – Ca học hợp lệ!');
    e.statusCode = 400;
    throw e;
  }
  const label = formatWeekdayShiftSlots(slots);
  const maxBuoi = countSessionsInRange(start, end, slots, fallbackShift);
  if (maxBuoi <= 0) {
    const e = new Error(`Trong khoảng ${formatDateVN(start)} – ${formatDateVN(end)} không có ngày nào thuộc (${label}). Vui lòng chọn lại Thứ/Ca phù hợp!`);
    e.statusCode = 400;
    throw e;
  }
  const buoi = Number(tongSoBuoi);
  if (!Number.isInteger(buoi) || buoi < 1 || buoi > maxBuoi) {
    const e = new Error(`Khoảng ngày ${formatDateVN(start)} – ${formatDateVN(end)} chỉ có tối đa ${maxBuoi} buổi (${label}), không thể đăng ký ${tongSoBuoi} buổi.`);
    e.statusCode = 400;
    throw e;
  }
}

function generateCandidateSessionSlots(ngayBatDauStr, ngayKetThucStr, slotConfigs, tongSoBuoi) {
  const start = parseDateFlexible(ngayBatDauStr);
  const end = parseDateFlexible(ngayKetThucStr);
  if (!start || !Array.isArray(slotConfigs) || slotConfigs.length === 0) return [];
  const limitCount = Math.max(1, Number(tongSoBuoi) || 1);
  const sessions = [];
  const cursor = new Date(start.getTime());
  const maxSpanDays = end ? Math.min(400, Math.floor((end.getTime() - start.getTime()) / 86400000) + 1) : 210;
  for (let i = 0; i < maxSpanDays && sessions.length < limitCount && sessions.length < 120; i++) {
    if (end && cursor.getTime() > end.getTime()) break;
    const dow = cursor.getDay();
    for (const sc of slotConfigs) {
      if (sessions.length >= limitCount || sessions.length >= 120) break;
      if (WEEKDAY_MAP[sc.thu] === dow) {
        sessions.push({
          date: new Date(cursor.getTime()),
          thu: sc.thu,
          ca: sc.ca,
          tiet_bat_dau: Number(sc.tiet_bat_dau),
          tiet_ket_thuc: Number(sc.tiet_ket_thuc)
        });
      }
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return sessions;
}

function generateCandidateDates(ngayBatDauStr, ngayKetThucStr, thuTrongTuan, tongSoBuoi) {
  const start = parseDateFlexible(ngayBatDauStr);
  const end = parseDateFlexible(ngayKetThucStr);
  if (!start) return [];
  const list = parseWeekdayList(thuTrongTuan);
  const dowSet = new Set(list.map(w => WEEKDAY_MAP[w]));
  const limitCount = Math.max(1, Number(tongSoBuoi) || 1);
  const dates = [];
  const cursor = new Date(start.getTime());
  const maxSpanDays = end ? Math.min(400, Math.floor((end.getTime() - start.getTime()) / 86400000) + 1) : 210;
  for (let i = 0; i < maxSpanDays && dates.length < limitCount && dates.length < 120; i++) {
    if (end && cursor.getTime() > end.getTime()) break;
    if (dowSet.size === 0 || dowSet.has(cursor.getDay())) {
      dates.push(new Date(cursor.getTime()));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

async function createSqlServerStore() {
  const sql = require('mssql/msnodesqlv8');
  const database = process.env.SQLSERVER_DB || 'QL_LichThucHanh_V4';
  const servers = process.env.SQLSERVER_HOST ? [process.env.SQLSERVER_HOST] : ['.\\SQLEXPRESS', 'localhost'];
  const drivers = process.env.SQLSERVER_DRIVER
    ? [process.env.SQLSERVER_DRIVER]
    : ['ODBC Driver 17 for SQL Server', 'ODBC Driver 18 for SQL Server', 'SQL Server'];

  let pool = null;
  let lastErr = null;

  if (process.env.SQLSERVER_CONNECTION) {
    pool = await sql.connect({ connectionString: process.env.SQLSERVER_CONNECTION });
  } else {
    outer: for (const srv of servers) {
      for (const drv of drivers) {
        try {
          const cs = `Driver={${drv}};Server=${srv};Database=${database};Trusted_Connection=yes;TrustServerCertificate=yes;`;
          pool = await new sql.ConnectionPool({ connectionString: cs }).connect();
          break outer;
        } catch (err) {
          lastErr = err;
        }
      }
    }
    if (!pool) throw lastErr || new Error('Khong ket noi duoc SQL Server.');
  }

  // Ensure YeuCauQuenMatKhau and BanDangKy workflow columns exist
  await pool.request().query(`
    IF OBJECT_ID(N'dbo.YeuCauQuenMatKhau', N'U') IS NULL
    CREATE TABLE dbo.YeuCauQuenMatKhau (
      Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
      TenDangNhap NVARCHAR(50) NOT NULL,
      SoDienThoai NVARCHAR(15) NOT NULL,
      ThoiGian DATETIME NOT NULL DEFAULT(GETDATE()),
      TrangThai NVARCHAR(50) NOT NULL DEFAULT(N'Chờ xử lý'),
      NgayXuLy DATETIME NULL,
      GhiChuAdmin NVARCHAR(200) NULL
    );
    IF COL_LENGTH(N'dbo.BanDangKy', N'TrangThaiXuLy') IS NULL
      ALTER TABLE dbo.BanDangKy ADD TrangThaiXuLy NVARCHAR(30) NOT NULL CONSTRAINT DF_BanDangKy_TrangThaiXuLy_Runtime DEFAULT (N'MOI');
    IF COL_LENGTH(N'dbo.BanDangKy', N'TruongLoi') IS NULL
      ALTER TABLE dbo.BanDangKy ADD TruongLoi NVARCHAR(200) NULL;
    IF COL_LENGTH(N'dbo.BanDangKy', N'NoiDungYeuCauSua') IS NULL
      ALTER TABLE dbo.BanDangKy ADD NoiDungYeuCauSua NVARCHAR(1500) NULL;
    ELSE IF COL_LENGTH(N'dbo.BanDangKy', N'NoiDungYeuCauSua') < 3000
      ALTER TABLE dbo.BanDangKy ALTER COLUMN NoiDungYeuCauSua NVARCHAR(1500) NULL;
    IF COL_LENGTH(N'dbo.BanDangKy', N'DanhSachThu') IS NULL
      ALTER TABLE dbo.BanDangKy ADD DanhSachThu NVARCHAR(200) NULL;
    ELSE IF COL_LENGTH(N'dbo.BanDangKy', N'DanhSachThu') < 400
      ALTER TABLE dbo.BanDangKy ALTER COLUMN DanhSachThu NVARCHAR(200) NULL;
    IF COL_LENGTH(N'dbo.BanDangKy', N'MaLopGhep') IS NULL
      ALTER TABLE dbo.BanDangKy ADD MaLopGhep NVARCHAR(10) NULL;
    IF COL_LENGTH(N'dbo.BanDangKy', N'MaPhongMongMuon') IS NULL
      ALTER TABLE dbo.BanDangKy ADD MaPhongMongMuon NVARCHAR(10) NULL;
    IF COL_LENGTH(N'dbo.NhanVien', N'MaPhongPhuTrach') IS NULL
      ALTER TABLE dbo.NhanVien ADD MaPhongPhuTrach NVARCHAR(10) NULL;
  `);

  // Auto-sync 7 CRUD SPs from database/07_SP_QuanLy_DanhMuc.sql if missing or outdated
  const spCheck = await pool.request().query(`
    SELECT
      OBJECT_ID(N'dbo.sp_QuanLyPhongThucHanh', N'P') AS p1,
      OBJECT_ID(N'dbo.sp_QuanLyGiaoVien', N'P') AS p2,
      OBJECT_ID(N'dbo.sp_QuanLyNhanVien', N'P') AS p3,
      OBJECT_ID(N'dbo.sp_QuanLyTaiKhoan', N'P') AS p4,
      OBJECT_ID(N'dbo.sp_QuanLyMonHoc', N'P') AS p5,
      OBJECT_ID(N'dbo.sp_QuanLyBoMon', N'P') AS p6,
      OBJECT_ID(N'dbo.sp_QuanLyLopHoc', N'P') AS p7,
      (SELECT COUNT(*) FROM sys.parameters WHERE object_id = OBJECT_ID(N'dbo.sp_QuanLyNhanVien', N'P') AND name = N'@MaPhongPhuTrach') AS hasPhParam
  `);
  const spRow = spCheck.recordset[0] || {};
  if (!spRow.p1 || !spRow.p2 || !spRow.p3 || !spRow.p4 || !spRow.p5 || !spRow.p6 || !spRow.p7 || !spRow.hasPhParam) {
    const spFile = path.join(__dirname, '..', 'database', '07_SP_QuanLy_DanhMuc.sql');
    if (fs.existsSync(spFile)) {
      const spSql = fs.readFileSync(spFile, 'utf8');
      const batches = spSql.split(/^\s*GO\s*$/gim).map(s => s.trim()).filter(Boolean);
      for (const batch of batches) {
        if (/^USE\s+/i.test(batch)) continue;
        await pool.request().query(batch);
      }
    }
  }

  // Auto-ensure PH07 and 1-to-1 room assignment for NV001..NV007 if not yet initialized
  await pool.request().query(`
    IF NOT EXISTS (SELECT 1 FROM dbo.PhongThucHanh WHERE MaPhong = N'PH07')
      INSERT INTO dbo.PhongThucHanh (MaPhong, TenPhong, ViTri, SucChua, TrangThai)
      VALUES (N'PH07', N'Phòng máy P.205', N'Tòa H1 - Tầng 2', 25, 1);

    IF NOT EXISTS (SELECT 1 FROM dbo.NhanVien WHERE MaPhongPhuTrach IS NOT NULL)
    BEGIN
      UPDATE dbo.NhanVien SET MaPhongPhuTrach = N'PH01' WHERE MaNhanVien = N'NV001';
      UPDATE dbo.NhanVien SET MaPhongPhuTrach = N'PH02' WHERE MaNhanVien = N'NV002';
      UPDATE dbo.NhanVien SET MaPhongPhuTrach = N'PH03' WHERE MaNhanVien = N'NV003';
      UPDATE dbo.NhanVien SET MaPhongPhuTrach = N'PH04' WHERE MaNhanVien = N'NV004';
      UPDATE dbo.NhanVien SET MaPhongPhuTrach = N'PH05' WHERE MaNhanVien = N'NV005';
      UPDATE dbo.NhanVien SET MaPhongPhuTrach = N'PH06' WHERE MaNhanVien = N'NV006';
      UPDATE dbo.NhanVien SET MaPhongPhuTrach = N'PH07' WHERE MaNhanVien = N'NV007';
    END
  `);

  // Auto-upgrade sp_DuyetBanDangKy so rejecting/cancelling releases any upcoming room sessions
  await pool.request().query(`
    CREATE OR ALTER PROCEDURE dbo.sp_DuyetBanDangKy
      @MaDangKy        NVARCHAR(15),
      @TrangThai       TINYINT,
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
  `);

  async function nextId(table, col, prefix, pad = 3) {
    const r = await pool.request().query(`SELECT ${col} AS id FROM dbo.${table}`);
    let max = 0;
    const re = new RegExp(`^${prefix}(\\d+)$`, 'i');
    for (const row of r.recordset) {
      const m = re.exec(row.id || '');
      if (m) {
        const n = Number(m[1]);
        if (n > max) max = n;
      }
    }
    return `${prefix}${String(max + 1).padStart(pad, '0')}`;
  }

  async function findAccountByUsername(username) {
    const r = await pool.request()
      .input('u', sql.NVarChar(50), String(username).trim())
      .query('SELECT * FROM dbo.TaiKhoan WHERE LOWER(TenDangNhap) = LOWER(@u)');
    const row = r.recordset[0];
    if (!row) return null;
    return {
      ma_tai_khoan: row.MaTaiKhoan,
      ten_dang_nhap: row.TenDangNhap,
      mat_khau: row.MatKhau,
      vai_tro: row.VaiTro,
      ma_giao_vien: row.MaGiaoVien || '',
      ma_nhan_vien: row.MaNhanVien || '',
      ngay_tao: formatDateVN(row.NgayTao),
      trang_thai: taiKhoanStatusText(row.TrangThai)
    };
  }

  async function buildSessionFromAccount(tk) {
    let hoTen = tk.ten_dang_nhap;
    let profile = null;
    if (tk.vai_tro === 'GiaoVien' && tk.ma_giao_vien) {
      const r = await pool.request()
        .input('id', sql.NVarChar(10), tk.ma_giao_vien)
        .query(`
          SELECT g.*, b.TenBoMon
          FROM dbo.GiaoVien g LEFT JOIN dbo.BoMon b ON g.MaBoMon = b.MaBoMon
          WHERE g.MaGiaoVien = @id
        `);
      const gv = r.recordset[0];
      if (gv) {
        hoTen = gv.HoTen;
        profile = {
          ma_giao_vien: gv.MaGiaoVien,
          ho_ten: gv.HoTen,
          ngay_sinh: formatDateVN(gv.NgaySinh),
          gioi_tinh: gv.GioiTinh || 'Nam',
          so_dien_thoai: gv.SoDienThoai || '',
          email: gv.Email || '',
          ma_bo_mon: gv.MaBoMon,
          ten_bo_mon: gv.TenBoMon || ''
        };
      }
    } else if (tk.vai_tro === 'NhanVien' && tk.ma_nhan_vien) {
      const r = await pool.request()
        .input('id', sql.NVarChar(10), tk.ma_nhan_vien)
        .query(`
          SELECT n.*, COALESCE(p.TenPhong, N'') AS TenPhongPhuTrach
          FROM dbo.NhanVien n LEFT JOIN dbo.PhongThucHanh p ON n.MaPhongPhuTrach = p.MaPhong
          WHERE n.MaNhanVien = @id
        `);
      const nv = r.recordset[0];
      if (nv) {
        hoTen = nv.HoTen;
        profile = {
          ma_nhan_vien: nv.MaNhanVien,
          ho_ten: nv.HoTen,
          ngay_sinh: formatDateVN(nv.NgaySinh),
          gioi_tinh: nv.GioiTinh || 'Nam',
          so_dien_thoai: nv.SoDienThoai || '',
          email: nv.Email || '',
          ma_phong_phu_trach: nv.MaPhongPhuTrach || '',
          ten_phong_phu_trach: nv.TenPhongPhuTrach || ''
        };
      }
    } else {
      profile = {
        ma_tai_khoan: tk.ma_tai_khoan,
        ten_dang_nhap: tk.ten_dang_nhap,
        vai_tro: 'Trưởng trung tâm',
        ngay_tao: tk.ngay_tao,
        trang_thai: tk.trang_thai,
        don_vi: 'Học viện Kỹ thuật Quân sự'
      };
    }
    return {
      maTaiKhoan: tk.ma_tai_khoan,
      tenDangNhap: tk.ten_dang_nhap,
      hoTen,
      vaiTro: tk.vai_tro,
      maHoSo: tk.vai_tro === 'GiaoVien' ? tk.ma_giao_vien : (tk.vai_tro === 'NhanVien' ? tk.ma_nhan_vien : null),
      profile
    };
  }

  async function getAllSnapshot() {
    const [bm, mh, lh, ph, gv, nv, tk, bdk, lp, ls, qmk] = await Promise.all([
      pool.request().query('SELECT * FROM dbo.BoMon ORDER BY MaBoMon'),
      pool.request().query('SELECT * FROM dbo.MonHoc ORDER BY MaMonHoc'),
      pool.request().query('SELECT * FROM dbo.LopHoc ORDER BY MaLop'),
      pool.request().query('SELECT * FROM dbo.PhongThucHanh ORDER BY MaPhong'),
      pool.request().query(`
        SELECT g.*, COALESCE(b.TenBoMon, N'') AS TenBoMon
        FROM dbo.GiaoVien g LEFT JOIN dbo.BoMon b ON g.MaBoMon = b.MaBoMon
        ORDER BY g.MaGiaoVien
      `),
      pool.request().query(`
        SELECT n.*, COALESCE(p.TenPhong, N'') AS TenPhongPhuTrach
        FROM dbo.NhanVien n LEFT JOIN dbo.PhongThucHanh p ON n.MaPhongPhuTrach = p.MaPhong
        ORDER BY n.MaNhanVien
      `),
      pool.request().query('SELECT MaTaiKhoan, TenDangNhap, VaiTro, MaNhanVien, MaGiaoVien, NgayTao, TrangThai FROM dbo.TaiKhoan ORDER BY MaTaiKhoan'),
      pool.request().query(`
        SELECT b.*, gv.HoTen AS TenGiaoVien,
               lh.TenLop, lh.QuanSo,
               lh2.TenLop AS TenLopGhep, ISNULL(lh2.QuanSo, 0) AS QuanSoGhep,
               mh.TenMonHoc,
               COALESCE(pm.TenPhong, N'') AS TenPhongMongMuon,
               nvpm.MaNhanVien AS MaNVPhongMM, COALESCE(nvpm.HoTen, N'') AS TenNVPhongMM,
               (SELECT COUNT(*) FROM dbo.LichPhongThucHanh l WHERE l.MaDangKy = b.MaDangKy AND l.TrangThai <> 2) AS SoBuoiDaXep,
               (SELECT ISNULL(SUM(l.TongThoiGian), 0) FROM dbo.LichPhongThucHanh l WHERE l.MaDangKy = b.MaDangKy AND l.TrangThai = 0) AS SoTietConLai
        FROM dbo.BanDangKy b
        JOIN dbo.GiaoVien gv ON b.MaGiaoVien = gv.MaGiaoVien
        JOIN dbo.LopHoc lh   ON b.MaLop      = lh.MaLop
        LEFT JOIN dbo.LopHoc lh2 ON b.MaLopGhep = lh2.MaLop
        JOIN dbo.MonHoc mh   ON b.MaMonHoc   = mh.MaMonHoc
        LEFT JOIN dbo.PhongThucHanh pm ON b.MaPhongMongMuon = pm.MaPhong
        LEFT JOIN dbo.NhanVien nvpm ON nvpm.MaPhongPhuTrach = b.MaPhongMongMuon
        ORDER BY b.MaDangKy DESC
      `),
      pool.request().query(`
        SELECT l.*, b.NamHoc, b.HocKy,
               CASE WHEN lh2.TenLop IS NOT NULL THEN CONCAT(lh.TenLop, N' + ', lh2.TenLop) ELSE lh.TenLop END AS TenLop,
               mh.TenMonHoc, gv.HoTen AS TenGiaoVien, nv.HoTen AS TenNhanVien
        FROM dbo.LichPhongThucHanh l
        JOIN dbo.BanDangKy b ON l.MaDangKy   = b.MaDangKy
        JOIN dbo.LopHoc lh   ON b.MaLop      = lh.MaLop
        LEFT JOIN dbo.LopHoc lh2 ON b.MaLopGhep = lh2.MaLop
        JOIN dbo.MonHoc mh   ON b.MaMonHoc   = mh.MaMonHoc
        JOIN dbo.GiaoVien gv ON b.MaGiaoVien = gv.MaGiaoVien
        JOIN dbo.NhanVien nv ON l.MaNhanVien = nv.MaNhanVien
        ORDER BY l.MaLichPhong DESC
      `),
      pool.request().query(`
        SELECT ls.*, tk.TenDangNhap
        FROM dbo.LichSuThayDoiLich ls
        LEFT JOIN dbo.TaiKhoan tk ON ls.MaTaiKhoan = tk.MaTaiKhoan
        ORDER BY ls.MaLichSu DESC
      `),
      pool.request().query('SELECT * FROM dbo.YeuCauQuenMatKhau ORDER BY Id DESC')
    ]);

    const phongThucHanh = ph.recordset.map(r => ({
      ma_phong: r.MaPhong,
      ten_phong: r.TenPhong,
      vi_tri: r.ViTri || '',
      suc_chua: r.SucChua,
      trang_thai: phongStatusText(r.TrangThai)
    }));

    const banDangKy = bdk.recordset.map(r => ({
      ma_dang_ky: r.MaDangKy,
      nam_hoc: r.NamHoc,
      hoc_ky: r.HocKy,
      giao_vien: r.TenGiaoVien,
      ten_lop: r.TenLopGhep ? `${r.TenLop} + ${r.TenLopGhep}` : r.TenLop,
      danh_sach_lop: r.TenLopGhep ? [r.TenLop, r.TenLopGhep] : [r.TenLop],
      quan_so: Number(r.QuanSo || 0) + Number(r.QuanSoGhep || 0),
      ten_mon_hoc: r.TenMonHoc,
      ma_phong_mong_muon: r.MaPhongMongMuon || '',
      ten_phong_mong_muon: r.TenPhongMongMuon || '',
      nhan_vien_phong_mong_muon: r.MaNVPhongMM ? `${r.MaNVPhongMM} - ${r.TenNVPhongMM}` : '',
      thu_trong_tuan: (r.DanhSachThu && String(r.DanhSachThu).trim()) ? String(r.DanhSachThu).trim() : (INT_TO_THU[r.ThuTrongTuan] || `Thứ ${r.ThuTrongTuan}`),
      tiet_mong_muon: `${r.TietBatDauMongMuon} - ${r.TietKetThucMongMuon}`,
      ca_hoc: Number(r.TietBatDauMongMuon) <= 6 ? 'SANG' : 'CHIEU',
      ngay_bat_dau: formatDateVN(r.NgayBatDau),
      ngay_ket_thuc: formatDateVN(r.NgayKetThuc),
      tong_so_buoi: r.TongSoBuoi,
      so_buoi_da_xep: r.SoBuoiDaXep,
      so_tiet_con_lai: r.SoTietConLai || 0,
      trang_thai: bdkStatusText(r.TrangThai),
      ngay_dang_ky: formatDateVN(r.NgayDangKy),
      ngay_duyet: formatDateVN(r.NgayDuyet),
      ly_do_tu_choi: r.LyDoTuChoi || '',
      trang_thai_xu_ly: r.TrangThaiXuLy || 'MOI',
      truong_loi: r.TruongLoi ? String(r.TruongLoi).split(',').map(s => s.trim()).filter(Boolean) : [],
      noi_dung_yeu_cau_sua: r.NoiDungYeuCauSua || ''
    }));

      const lichPhong = lp.recordset.map(r => ({
      ma_lich_phong: r.MaLichPhong,
      ma_dang_ky: r.MaDangKy,
      nam_hoc: r.NamHoc || '2025-2026',
      hoc_ky: r.HocKy || '1',
      ngay: formatDateVN(r.Ngay),
      tiet_bat_dau: r.TietBatDau,
      tiet_ket_thuc: r.TietKetThuc,
      tong_thoi_gian: r.TongThoiGian,
      ma_phong: r.MaPhong,
      ten_lop: r.TenLop,
      ten_mon_hoc: r.TenMonHoc,
      giao_vien: r.TenGiaoVien,
      nhan_vien_phu_trach: `${r.MaNhanVien} - ${r.TenNhanVien}`,
      trang_thai: lichStatusText(r.TrangThai),
      ghi_chu: r.GhiChu || ''
    }));

    const yeuCauQuenMK = qmk.recordset.map(r => ({
      id: r.Id,
      ten_dang_nhap: r.TenDangNhap,
      so_dien_thoai: r.SoDienThoai,
      thoi_gian: formatDateTimeVN(r.ThoiGian),
      trang_thai: r.TrangThai,
      ngay_xu_ly: formatDateTimeVN(r.NgayXuLy),
      ghi_chu_admin: r.GhiChuAdmin || ''
    }));

    const notifications = [];
    const resetCount = yeuCauQuenMK.filter(x => x.trang_thai === 'Chờ xử lý').length;
    const pendingRegs = banDangKy.filter(x => x.trang_thai.startsWith('Chờ duyệt'));
    const pendingCount = pendingRegs.length;
    const maintRooms = phongThucHanh.filter(x => x.trang_thai.startsWith('Bảo trì'));
    const upcomingCount = lichPhong.filter(x => x.trang_thai.startsWith('Chưa diễn ra')).length;
    for (const r of pendingRegs) {
      if (r.trang_thai_xu_ly === 'CHO_GV_SUA') {
        notifications.push({
          type: 'danger',
          roles: ['GiaoVien'],
          giaoVien: r.giao_vien,
          targetMenu: 'ban-dang-ky',
          targetId: r.ma_dang_ky,
          text: `[Cần sửa đổi] Đơn ${r.ma_dang_ky} (${r.ten_mon_hoc} - ${r.ten_lop}): ${r.noi_dung_yeu_cau_sua || 'Vui lòng kiểm tra và chỉnh sửa thông tin đăng ký.'}`
        });
      } else if (r.trang_thai_xu_ly === 'DA_SUA_GUI_LAI') {
        notifications.push({
          type: 'info',
          roles: ['NhanVien'],
          maPhong: r.ma_phong_mong_muon || '',
          targetMenu: 'xep-lich',
          targetId: r.ma_dang_ky,
          text: `Giáo viên ${r.giao_vien} đã sửa và gửi lại đơn ${r.ma_dang_ky} (${r.ma_phong_mong_muon || 'phòng'}) để kiểm tra xung đột.`
        });
      } else if (r.trang_thai_xu_ly === 'CHO_ADMIN_TU_CHOI') {
        notifications.push({
          type: 'danger',
          roles: ['TruongTrungTam'],
          targetMenu: 'duyet-lich',
          targetId: r.ma_dang_ky,
          text: `Nhân viên đề nghị từ chối đơn ${r.ma_dang_ky} (${r.giao_vien}): ${r.noi_dung_yeu_cau_sua || 'Đơn vi phạm chưa được khắc phục.'}`
        });
      }
    }
    if (resetCount > 0) notifications.push({ type: 'warning', roles: ['TruongTrungTam'], targetMenu: 'ql-tai-khoan', text: `Có ${resetCount} yêu cầu cấp lại mật khẩu đang chờ Trưởng trung tâm xử lý (xem mục Quản Lý Tài Khoản).` });
    if (pendingCount > 0) {
      notifications.push({ type: 'warning', roles: ['TruongTrungTam'], targetMenu: 'duyet-lich', text: `Có ${pendingCount} bản đăng ký đang chờ xử lý / duyệt.` });
      const pendingByRoom = new Map();
      for (const r of pendingRegs) {
        if (!r.ma_phong_mong_muon) continue;
        pendingByRoom.set(r.ma_phong_mong_muon, (pendingByRoom.get(r.ma_phong_mong_muon) || 0) + 1);
      }
      for (const [mp, cnt] of pendingByRoom.entries()) {
        notifications.push({ type: 'warning', roles: ['NhanVien'], maPhong: mp, targetMenu: 'xep-lich', text: `Phòng ${mp} có ${cnt} bản đăng ký đang chờ kiểm tra / xếp lịch.` });
      }
    }
    maintRooms.forEach(r => notifications.push({ type: 'danger', roles: ['TruongTrungTam', 'NhanVien'], maPhong: r.ma_phong, text: `${r.ten_phong} (${r.ma_phong}) đang ở trạng thái bảo trì.` }));
    notifications.push({ type: 'info', text: `Hiện có ${upcomingCount} buổi thực hành sắp diễn ra trong lịch.` });

    return {
      boMon: bm.recordset.map(r => ({ ma_bo_mon: r.MaBoMon, ten_bo_mon: r.TenBoMon, chuyen_mon: r.ChuyenMon || '' })),
      monHoc: mh.recordset.map(r => ({ ma_mon_hoc: r.MaMonHoc, ten_mon_hoc: r.TenMonHoc })),
      lopHoc: lh.recordset.map(r => ({ ma_lop: r.MaLop, ten_lop: r.TenLop, quan_so: r.QuanSo, lop_truong: r.LopTruong || '', so_dien_thoai: r.SoDienThoai || '' })),
      phongThucHanh,
      giaoVien: gv.recordset.map(r => ({
        ma_giao_vien: r.MaGiaoVien, ho_ten: r.HoTen, ngay_sinh: formatDateVN(r.NgaySinh),
        gioi_tinh: r.GioiTinh || 'Nam', so_dien_thoai: r.SoDienThoai || '', email: r.Email || '',
        ma_bo_mon: r.MaBoMon, ten_bo_mon: r.TenBoMon || ''
      })),
      nhanVien: nv.recordset.map(r => ({
        ma_nhan_vien: r.MaNhanVien, ho_ten: r.HoTen, ngay_sinh: formatDateVN(r.NgaySinh),
        gioi_tinh: r.GioiTinh || 'Nam', so_dien_thoai: r.SoDienThoai || '', email: r.Email || '',
        ma_phong_phu_trach: r.MaPhongPhuTrach || '', ten_phong_phu_trach: r.TenPhongPhuTrach || ''
      })),
      taiKhoan: tk.recordset.map(r => ({
        ma_tai_khoan: r.MaTaiKhoan, ten_dang_nhap: r.TenDangNhap, vai_tro: r.VaiTro,
        ma_nhan_vien: r.MaNhanVien || '', ma_giao_vien: r.MaGiaoVien || '',
        ngay_tao: formatDateVN(r.NgayTao), trang_thai: taiKhoanStatusText(r.TrangThai)
      })),
      banDangKy,
      lichPhong,
      lichSu: ls.recordset.map(r => ({
        ma_lich_su: `LS${String(r.MaLichSu).padStart(3, '0')}`,
        ma_lich_phong: r.MaLichPhong,
        nguoi_thuc_hien: r.TenDangNhap || r.MaTaiKhoan,
        hanh_dong: r.HanhDong,
        noi_dung_cu: r.NoiDungCu || '',
        noi_dung_moi: r.NoiDungMoi || '',
        thoi_gian: formatDateTimeVN(r.ThoiGian)
      })),
      yeuCauQuenMK,
      notifications
    };
  }

  async function getRoomConflict(maPhong, isoDate, tietBD, tietKT, excludeMaLich = null) {
    const r = await pool.request()
      .input('MaPhong', sql.NVarChar(10), maPhong)
      .input('Ngay', sql.Date, isoDate)
      .input('TietBatDau', sql.Int, tietBD)
      .input('TietKetThuc', sql.Int, tietKT)
      .input('ExcludeMaLich', sql.NVarChar(20), excludeMaLich)
      .execute('dbo.sp_KiemTraXungDotPhong');
    return r.recordset[0] || null;
  }

  async function getTeacherAndClassConflict(regInfo, isoDate, tietBD, tietKT, excludeMaLich = null) {
    const r = await pool.request()
      .input('Ngay', sql.Date, isoDate)
      .input('TietBD', sql.Int, tietBD)
      .input('TietKT', sql.Int, tietKT)
      .input('ExcludeMaLich', sql.NVarChar(20), excludeMaLich)
      .input('MaGV', sql.NVarChar(10), regInfo.MaGiaoVien)
      .input('MaLop1', sql.NVarChar(10), regInfo.MaLop)
      .input('MaLop2', sql.NVarChar(10), regInfo.MaLopGhep || null)
      .query(`
        SELECT l.MaLichPhong, l.MaPhong, l.MaDangKy, l.TietBatDau, l.TietKetThuc,
               b.MaGiaoVien, gv.HoTen AS TenGV,
               b.MaLop, b.MaLopGhep,
               CASE WHEN lh2.TenLop IS NOT NULL THEN CONCAT(lh.TenLop, N' + ', lh2.TenLop) ELSE lh.TenLop END AS TenLop
        FROM dbo.LichPhongThucHanh l
        JOIN dbo.BanDangKy b ON b.MaDangKy = l.MaDangKy
        JOIN dbo.GiaoVien gv ON gv.MaGiaoVien = b.MaGiaoVien
        JOIN dbo.LopHoc lh ON lh.MaLop = b.MaLop
        LEFT JOIN dbo.LopHoc lh2 ON lh2.MaLop = b.MaLopGhep
        WHERE l.TrangThai <> 2
          AND l.Ngay = @Ngay
          AND l.TietBatDau <= @TietKT
          AND l.TietKetThuc >= @TietBD
          AND (@ExcludeMaLich IS NULL OR l.MaLichPhong <> @ExcludeMaLich)
          AND (
            b.MaGiaoVien = @MaGV
            OR b.MaLop = @MaLop1
            OR b.MaLopGhep = @MaLop1
            OR (@MaLop2 IS NOT NULL AND (b.MaLop = @MaLop2 OR b.MaLopGhep = @MaLop2))
          )
      `);
    const rows = r.recordset || [];
    const teacherConflict = rows.find(x => x.MaGiaoVien === regInfo.MaGiaoVien) || null;
    const regClasses = new Set([regInfo.MaLop, regInfo.MaLopGhep].filter(Boolean));
    const classConflict = rows.find(x => regClasses.has(x.MaLop) || (x.MaLopGhep && regClasses.has(x.MaLopGhep))) || null;
    return { teacherConflict, classConflict };
  }

  async function resolveActorAccountId(tenDangNhap) {
    if (!tenDangNhap) return 'TK000';
    const r = await pool.request().input('u', sql.NVarChar(50), tenDangNhap)
      .query('SELECT MaTaiKhoan FROM dbo.TaiKhoan WHERE LOWER(TenDangNhap) = LOWER(@u)');
    return r.recordset[0]?.MaTaiKhoan || 'TK000';
  }

  async function addAuditLog(maLichPhong, actorUsername, hanhDong, noiDungCu, noiDungMoi) {
    const maTK = await resolveActorAccountId(actorUsername);
    await pool.request()
      .input('hd', sql.NVarChar(50), hanhDong)
      .input('cu', sql.NVarChar(sql.MAX), noiDungCu)
      .input('moi', sql.NVarChar(sql.MAX), noiDungMoi)
      .input('lp', sql.NVarChar(20), maLichPhong)
      .input('tk', sql.NVarChar(20), maTK)
      .query(`
        INSERT INTO dbo.LichSuThayDoiLich (HanhDong, NoiDungCu, NoiDungMoi, ThoiGian, MaLichPhong, MaTaiKhoan)
        VALUES (@hd, @cu, @moi, GETDATE(), @lp, @tk)
      `);
  }

  async function resolveEmployeeActor(actor) {
    if (!actor || actor.role !== 'NhanVien') return null;
    let maNV = actor.maHoSo || '';
    if (!maNV && actor.username) {
      const r = await pool.request().input('u', sql.NVarChar(50), actor.username)
        .query('SELECT TOP 1 MaNhanVien FROM dbo.TaiKhoan WHERE LOWER(TenDangNhap) = LOWER(@u)');
      maNV = r.recordset[0]?.MaNhanVien || '';
    }
    if (!maNV) {
      const e = new Error('Không xác định được hồ sơ nhân viên đang đăng nhập.');
      e.statusCode = 403;
      throw e;
    }
    const nvRes = await pool.request().input('nv', sql.NVarChar(10), maNV).query(`
      SELECT n.MaNhanVien, n.HoTen, n.MaPhongPhuTrach, COALESCE(p.TenPhong, N'') AS TenPhongPhuTrach
      FROM dbo.NhanVien n LEFT JOIN dbo.PhongThucHanh p ON n.MaPhongPhuTrach = p.MaPhong
      WHERE n.MaNhanVien = @nv
    `);
    return nvRes.recordset[0] || null;
  }

  async function assertEmployeeOwnsRoom(actor, targetMaPhong) {
    const emp = await resolveEmployeeActor(actor);
    if (!emp) return; // Not an employee (Admin / Teacher / system test)
    if (!emp.MaPhongPhuTrach) {
      const e = new Error(`Nhân viên ${emp.MaNhanVien} (${emp.HoTen}) chưa được phân công phụ trách phòng học nào nên không thể thao tác.`);
      e.statusCode = 403;
      throw e;
    }
    if (!targetMaPhong || emp.MaPhongPhuTrach !== targetMaPhong) {
      const pRes = targetMaPhong
        ? await pool.request().input('mp', sql.NVarChar(10), targetMaPhong).query('SELECT TenPhong FROM dbo.PhongThucHanh WHERE MaPhong = @mp')
        : { recordset: [] };
      const targetName = pRes.recordset[0]?.TenPhong || targetMaPhong || 'chưa chọn phòng';
      const e = new Error(`Bạn phụ trách phòng "${emp.MaPhongPhuTrach} - ${emp.TenPhongPhuTrach}", không có quyền thao tác trên bản đăng ký / lịch của phòng "${targetMaPhong || 'N/A'} - ${targetName}"!`);
      e.statusCode = 403;
      throw e;
    }
  }

  function parseClassListFromBody(b) {
    let raw = [];
    if (Array.isArray(b.danh_sach_lop)) raw = b.danh_sach_lop;
    else if (typeof b.danh_sach_lop === 'string' && b.danh_sach_lop.trim()) raw = b.danh_sach_lop.split(/[,+;|]+/);
    else if (typeof b.ten_lop === 'string' && b.ten_lop.trim()) raw = b.ten_lop.split(/[,+;|]+/);
    if (b.ten_lop_ghep && String(b.ten_lop_ghep).trim()) raw.push(String(b.ten_lop_ghep).trim());
    const uniq = [...new Set(raw.map(s => String(s || '').trim()).filter(Boolean))];
    if (uniq.length === 0) {
      const e = new Error('Vui lòng chọn ít nhất 1 lớp học.');
      e.statusCode = 400; throw e;
    }
    if (uniq.length > 2) {
      const e = new Error('Mỗi bản đăng ký chỉ được phép chọn tối đa 2 lớp ghép.');
      e.statusCode = 400; throw e;
    }
    return uniq;
  }

  function validateShiftPeriods(tietBD, tietKT, caHoc) {
    if (!Number.isInteger(tietBD) || !Number.isInteger(tietKT) || tietBD < 1 || tietKT > 12 || tietKT < tietBD) {
      const e = new Error('Tiết bắt đầu và tiết kết thúc phải nằm trong 1–12 và Tiết kết thúc >= Tiết bắt đầu.');
      e.statusCode = 400; throw e;
    }
    const ca = String(caHoc || '').toUpperCase();
    if (ca === 'SANG' && (tietBD < 1 || tietKT > 6)) {
      const e = new Error('Ca sáng chỉ cho phép chọn tiết từ 1 đến 6.');
      e.statusCode = 400; throw e;
    }
    if (ca === 'CHIEU' && (tietBD < 7 || tietKT > 12)) {
      const e = new Error('Ca chiều chỉ cho phép chọn tiết từ 7 đến 12.');
      e.statusCode = 400; throw e;
    }
    if (tietBD <= 6 && tietKT >= 7) {
      const e = new Error('Tiết bắt đầu và tiết kết thúc phải nằm trong cùng 1 ca (Ca sáng: 1–6 hoặc Ca chiều: 7–12).');
      e.statusCode = 400; throw e;
    }
  }

  async function assertEmployeeSelf(actor, targetMaNV) {
    const emp = await resolveEmployeeActor(actor);
    if (!emp) return;
    if (emp.MaNhanVien !== targetMaNV) {
      const e = new Error(`Bạn chỉ được phép xác nhận hoàn thành ca trực của chính mình (${emp.MaNhanVien} - ${emp.HoTen})!`);
      e.statusCode = 403;
      throw e;
    }
  }

  function assertNotEmployee(actor, actionLabel = 'thao tác này') {
    if (actor && actor.role === 'NhanVien') {
      const e = new Error(`Nhân viên không có quyền thực hiện ${actionLabel} trực tiếp trên bản đăng ký của giáo viên.`);
      e.statusCode = 403;
      throw e;
    }
  }

  return {
    engine: 'sqlserver',
    databaseName: database,
    findAccountByUsername,
    buildSessionFromAccount,
    getAllSnapshot,

    async createForgotPassword({ tenDangNhap, soDienThoai }) {
      const phone = assertValidPhone10(soDienThoai, 'Số điện thoại liên hệ');
      const tk = await findAccountByUsername(tenDangNhap);
      if (!tk) throw new Error(`Không tìm thấy tài khoản "${tenDangNhap}".`);
      await pool.request()
        .input('u', sql.NVarChar(50), tk.ten_dang_nhap)
        .input('p', sql.NVarChar(15), phone)
        .query('INSERT INTO dbo.YeuCauQuenMatKhau (TenDangNhap, SoDienThoai) VALUES (@u, @p)');
    },

    async getForgotPasswordStatus({ tenDangNhap, soDienThoai }) {
      const r = await pool.request()
        .input('u', sql.NVarChar(50), tenDangNhap)
        .input('p', sql.NVarChar(15), soDienThoai)
        .query(`
          SELECT TOP 1 * FROM dbo.YeuCauQuenMatKhau
          WHERE LOWER(TenDangNhap) = LOWER(@u) AND SoDienThoai = @p
          ORDER BY Id DESC
        `);
      const row = r.recordset[0];
      if (!row) return null;
      return {
        id: row.Id,
        ten_dang_nhap: row.TenDangNhap,
        so_dien_thoai: row.SoDienThoai,
        thoi_gian: formatDateTimeVN(row.ThoiGian),
        trang_thai: row.TrangThai,
        ngay_xu_ly: formatDateTimeVN(row.NgayXuLy),
        ghi_chu_admin: row.GhiChuAdmin || ''
      };
    },

    async resolveForgotPassword({ id, matKhauMoi, moKhoa, ghiChuAdmin }) {
      const r = await pool.request().input('id', sql.Int, id).query('SELECT * FROM dbo.YeuCauQuenMatKhau WHERE Id = @id');
      const reqRow = r.recordset[0];
      if (!reqRow) throw new Error('Không tìm thấy yêu cầu.');
      const newPass = String(matKhauMoi || '').trim() || reqRow.TenDangNhap;
      const note = String(ghiChuAdmin || '').trim() || `Đã cấp lại mật khẩu mới (${newPass})`;

      const tx = new sql.Transaction(pool);
      await tx.begin();
      try {
        const reqTx = new sql.Request(tx);
        await reqTx
          .input('pw', sql.NVarChar(100), newPass)
          .input('u', sql.NVarChar(50), reqRow.TenDangNhap)
          .input('unlock', sql.Bit, moKhoa ? 1 : 0)
          .query(`
            UPDATE dbo.TaiKhoan
            SET MatKhau = @pw, TrangThai = CASE WHEN @unlock = 1 THEN 1 ELSE TrangThai END
            WHERE LOWER(TenDangNhap) = LOWER(@u)
          `);
        await new sql.Request(tx)
          .input('id', sql.Int, id)
          .input('note', sql.NVarChar(200), note)
          .query(`
            UPDATE dbo.YeuCauQuenMatKhau
            SET TrangThai = N'Đã cấp lại mật khẩu', NgayXuLy = GETDATE(), GhiChuAdmin = @note
            WHERE Id = @id
          `);
        await tx.commit();
      } catch (err) {
        await tx.rollback();
        throw err;
      }
      return reqRow.TenDangNhap;
    },

    async updateProfile({ vaiTro, maHoSo, hoTen, ngaySinh, gioiTinh, soDienThoai, email, maBoMon }) {
      const phone = assertValidPhone10(soDienThoai, 'Số điện thoại');
      const isoDate = toIsoDate(ngaySinh);
      if (vaiTro === 'GiaoVien' && maHoSo) {
        await pool.request()
          .input('id', sql.NVarChar(10), maHoSo)
          .input('ht', sql.NVarChar(50), hoTen)
          .input('ns', sql.Date, isoDate)
          .input('gt', sql.NVarChar(5), gioiTinh)
          .input('sdt', sql.NVarChar(15), phone)
          .input('em', sql.NVarChar(50), email)
          .input('bm', sql.NVarChar(12), maBoMon || 'BM01')
          .query(`
            UPDATE dbo.GiaoVien
            SET HoTen = @ht, NgaySinh = @ns, GioiTinh = @gt, SoDienThoai = @sdt, Email = @em, MaBoMon = @bm
            WHERE MaGiaoVien = @id
          `);
      } else if (vaiTro === 'NhanVien' && maHoSo) {
        await pool.request()
          .input('id', sql.NVarChar(10), maHoSo)
          .input('ht', sql.NVarChar(50), hoTen)
          .input('ns', sql.Date, isoDate)
          .input('gt', sql.NVarChar(5), gioiTinh)
          .input('sdt', sql.NVarChar(15), phone)
          .input('em', sql.NVarChar(50), email)
          .query(`
            UPDATE dbo.NhanVien
            SET HoTen = @ht, NgaySinh = @ns, GioiTinh = @gt, SoDienThoai = @sdt, Email = @em
            WHERE MaNhanVien = @id
          `);
      } else {
        throw new Error('Không thể cập nhật hồ sơ cho vai trò này.');
      }
      const r = await pool.request().input('id', sql.NVarChar(10), maHoSo)
        .query('SELECT TOP 1 TenDangNhap FROM dbo.TaiKhoan WHERE MaGiaoVien = @id OR MaNhanVien = @id');
      if (!r.recordset[0]) return null;
      const tk = await findAccountByUsername(r.recordset[0].TenDangNhap);
      return buildSessionFromAccount(tk);
    },

    async getAvailableRooms({ ngay, tuNgay, denNgay, thu, tietBD, tietKT, sucChua, trangThai }) {
      const startIso = toIsoDate(tuNgay || ngay);
      const endIso = toIsoDate(denNgay || tuNgay || ngay);
      let checkDates = [];
      if (startIso && endIso) {
        const thuList = parseWeekdayList(thu);
        checkDates = generateCandidateDates(startIso, endIso, thuList.length > 0 ? thuList : [], 120).map(toIsoDate);
      }
      const r = await pool.request().query('SELECT * FROM dbo.PhongThucHanh ORDER BY MaPhong');
      const rooms = [];
      for (const row of r.recordset) {
        const stText = phongStatusText(row.TrangThai);
        if (Number(row.SucChua) < sucChua) continue;
        if (trangThai && trangThai !== 'Tất cả' && stText !== trangThai) continue;
        if (Number(row.TrangThai) !== 1) continue;
        let hasConflict = false;
        for (const iso of checkDates) {
          const conflict = await getRoomConflict(row.MaPhong, iso, tietBD, tietKT);
          if (conflict) { hasConflict = true; break; }
        }
        if (hasConflict) continue;
        rooms.push({
          ma_phong: row.MaPhong, ten_phong: row.TenPhong, vi_tri: row.ViTri || '',
          suc_chua: row.SucChua, trang_thai: stText
        });
      }
      return rooms;
    },

    async getRoomPeriodAvailability({ tuNgay, denNgay, thu, ca, sucChua = 0, trangThai = '', maPhong = '' }) {
      const startIso = toIsoDate(tuNgay);
      const endIso = toIsoDate(denNgay || tuNgay);
      if (!startIso || !endIso) {
        const e = new Error('Vui lòng chọn Ngày bắt đầu và Ngày kết thúc hợp lệ.');
        e.statusCode = 400; throw e;
      }
      if (startIso > endIso) {
        const e = new Error('Ngày bắt đầu không được lớn hơn Ngày kết thúc.');
        e.statusCode = 400; throw e;
      }
      const thuList = parseWeekdayList(thu);
      const checkDates = generateCandidateDates(startIso, endIso, thuList, 120);
      if (checkDates.length === 0) {
        const e = new Error('Không có ngày nào khớp Thứ đã chọn trong khoảng ngày này.');
        e.statusCode = 400; throw e;
      }
      const caParts = String(ca || 'SANG').toUpperCase().split(/[,;|]+/).map(s => s.trim()).filter(Boolean);
      const periods = [];
      if (caParts.includes('SANG') || caParts.length === 0) {
        for (let p = 1; p <= 6; p++) periods.push(p);
      }
      if (caParts.includes('CHIEU')) {
        for (let p = 7; p <= 12; p++) periods.push(p);
      }
      if (periods.length === 0) {
        for (let p = 1; p <= 6; p++) periods.push(p);
      }

      const [phRes, lpRes] = await Promise.all([
        pool.request().query('SELECT * FROM dbo.PhongThucHanh ORDER BY MaPhong'),
        pool.request()
          .input('d1', sql.Date, startIso)
          .input('d2', sql.Date, endIso)
          .query(`
            SELECT l.MaPhong, CONVERT(VARCHAR(10), l.Ngay, 23) AS NgayIso, l.TietBatDau, l.TietKetThuc,
                   l.MaLichPhong,
                   CASE WHEN lh2.TenLop IS NOT NULL THEN CONCAT(lh.TenLop, N' + ', lh2.TenLop) ELSE lh.TenLop END AS TenLop,
                   mh.TenMonHoc
            FROM dbo.LichPhongThucHanh l
            JOIN dbo.BanDangKy b ON b.MaDangKy = l.MaDangKy
            JOIN dbo.LopHoc lh ON b.MaLop = lh.MaLop
            LEFT JOIN dbo.LopHoc lh2 ON b.MaLopGhep = lh2.MaLop
            JOIN dbo.MonHoc mh ON b.MaMonHoc = mh.MaMonHoc
            WHERE l.TrangThai <> 2 AND l.Ngay BETWEEN @d1 AND @d2
          `)
      ]);

      const checkIsoSet = new Set(checkDates.map(toIsoDate));
      const sessionsByRoom = new Map();
      for (const s of lpRes.recordset) {
        if (!checkIsoSet.has(s.NgayIso)) continue;
        if (!sessionsByRoom.has(s.MaPhong)) sessionsByRoom.set(s.MaPhong, []);
        sessionsByRoom.get(s.MaPhong).push(s);
      }

      const rooms = [];
      for (const row of phRes.recordset) {
        const stText = phongStatusText(row.TrangThai);
        if (maPhong && row.MaPhong !== maPhong) continue;
        if (Number(row.SucChua) < Number(sucChua || 0)) continue;
        if (trangThai && trangThai !== 'Tất cả' && stText !== trangThai) continue;
        const roomSessions = sessionsByRoom.get(row.MaPhong) || [];
        const slots = periods.map(tiet => {
          const hits = roomSessions.filter(s => Number(s.TietBatDau) <= tiet && Number(s.TietKetThuc) >= tiet);
          const details = hits.map(h => `${formatDateVN(h.NgayIso)}: ${h.TenLop} (${h.TenMonHoc})`);
          return { tiet, busy: hits.length > 0, details };
        });
        rooms.push({
          ma_phong: row.MaPhong,
          ten_phong: row.TenPhong,
          vi_tri: row.ViTri || '',
          suc_chua: row.SucChua,
          trang_thai: stText,
          slots
        });
      }

      return {
        dates: checkDates.map(formatDateVN),
        periods,
        rooms
      };
    },

    async createPhong(b) {
      const ma = (b.ma_phong || '').trim() || await nextId('PhongThucHanh', 'MaPhong', 'PH', 2);
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaPhong', sql.NVarChar(10), ma)
          .input('TenPhong', sql.NVarChar(50), b.ten_phong.trim())
          .input('ViTri', sql.NVarChar(30), b.vi_tri || '')
          .input('SucChua', sql.Int, Number(b.suc_chua || 40))
          .input('TrangThai', sql.TinyInt, phongStatusInt(b.trang_thai))
          .execute('dbo.sp_QuanLyPhongThucHanh');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async updatePhong(id, b) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'UPDATE')
          .input('MaPhong', sql.NVarChar(10), id)
          .input('TenPhong', sql.NVarChar(50), b.ten_phong)
          .input('ViTri', sql.NVarChar(30), b.vi_tri || '')
          .input('SucChua', sql.Int, Number(b.suc_chua || 40))
          .input('TrangThai', sql.TinyInt, phongStatusInt(b.trang_thai))
          .execute('dbo.sp_QuanLyPhongThucHanh');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async deletePhong(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'DELETE')
          .input('MaPhong', sql.NVarChar(10), id)
          .execute('dbo.sp_QuanLyPhongThucHanh');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async maintenanceTransferRoom(id, b = {}) {
      const target = String(b.ma_phong_thay_the || '').trim();
      const tuNgayIso = toIsoDate(b.tu_ngay) || toIsoDate(new Date());
      if (!target) throw new Error('Vui lòng chọn phòng thay thế.');
      if (target === id) throw new Error('Phòng thay thế phải khác phòng đang bảo trì.');
      const rTarget = await pool.request().input('mp', sql.NVarChar(10), target)
        .query('SELECT * FROM dbo.PhongThucHanh WHERE MaPhong = @mp');
      if (!rTarget.recordset[0]) throw new Error('Không tìm thấy phòng thay thế.');
      if (Number(rTarget.recordset[0].TrangThai) !== 1) {
        throw new Error(`Phòng thay thế ${target} cũng đang bảo trì, không thể chuyển lịch sang.`);
      }
      try {
        await pool.request()
          .input('MaPhongBaoTri', sql.NVarChar(10), id)
          .input('MaPhongThayThe', sql.NVarChar(10), target)
          .input('TuNgay', sql.Date, tuNgayIso)
          .execute('dbo.sp_ChuyenPhongKhiBaoTri');
      } catch (err) {
        const allMsgs = [err.message, ...(err.precedingErrors || []).map(x => x.message)].join(' | ');
        if (allMsgs.includes('Xung đột') || allMsgs.includes('Sức chứa') || allMsgs.includes('bảo trì')) {
          const e = new Error(err.precedingErrors?.[0]?.message || allMsgs);
          e.statusCode = 409;
          throw e;
        }
        throw err;
      }
      return `Đã đặt phòng ${id} sang Bảo trì và chuyển các buổi sắp tới sang ${target} (sp_ChuyenPhongKhiBaoTri).`;
    },
    async suggestRoomsForRegistration({ maDangKy, ngay, _actor }) {
      const rReg = await pool.request().input('ma', sql.NVarChar(15), maDangKy)
        .query('SELECT * FROM dbo.BanDangKy WHERE MaDangKy = @ma');
      const reg = rReg.recordset[0];
      if (!reg) throw new Error('Không tìm thấy bản đăng ký.');
      await assertEmployeeOwnsRoom(_actor, reg.MaPhongMongMuon);
      const isoNgay = toIsoDate(ngay) || toIsoDate(reg.NgayBatDau);
      const res = await pool.request()
        .input('MaDangKy', sql.NVarChar(15), maDangKy)
        .input('NgayThucHanh', sql.Date, isoNgay)
        .execute('dbo.sp_TimPhongPhuHopChoDangKy');
      return {
        ngay: formatDateVN(isoNgay),
        rooms: res.recordset.map(r => ({
          ma_phong: r.MaPhong,
          ten_phong: r.TenPhong,
          vi_tri: r.ViTri || '',
          suc_chua: r.SucChua,
          so_cho_du: r.SoChoDu
        }))
      };
    },

    async createBanDangKy(b) {
      assertNotEmployee(b._actor, 'tạo mới');
      const fallbackShift = String(b.ca_hoc || '').toUpperCase() === 'CHIEU' ? 'CHIEU' : 'SANG';
      const slots = parseWeekdayShiftSlots(b.thu_trong_tuan || 'Thứ 2 (Sáng)', fallbackShift);
      if (slots.length === 0) {
        const e = new Error('Vui lòng chọn ít nhất 1 Thứ – Ca học (Sáng hoặc Chiều)!');
        e.statusCode = 400; throw e;
      }
      const hasExplicitTiet = b.tiet_bat_dau !== undefined && b.tiet_bat_dau !== '' && b.tiet_ket_thuc !== undefined && b.tiet_ket_thuc !== '';
      const tietBD = hasExplicitTiet ? Number(b.tiet_bat_dau) : (slots[0].ca === 'CHIEU' ? 7 : 1);
      const tietKT = hasExplicitTiet ? Number(b.tiet_ket_thuc) : (slots[0].ca === 'CHIEU' ? 12 : 6);
      validateShiftPeriods(tietBD, tietKT, hasExplicitTiet ? b.ca_hoc : slots[0].ca);
      const ma = await nextId('BanDangKy', 'MaDangKy', 'BDK', 3);

      const gvRes = await pool.request().input('ht', sql.NVarChar(50), b.giao_vien || 'Nguyễn Minh Anh')
        .query('SELECT TOP 1 MaGiaoVien FROM dbo.GiaoVien WHERE HoTen = @ht');
      const classNames = parseClassListFromBody(b);
      const lop1Res = await pool.request().input('tl', sql.NVarChar(50), classNames[0])
        .query('SELECT TOP 1 MaLop FROM dbo.LopHoc WHERE TenLop = @tl');
      let maLopGhep = null;
      if (classNames[1]) {
        const lop2Res = await pool.request().input('tl2', sql.NVarChar(50), classNames[1])
          .query('SELECT TOP 1 MaLop FROM dbo.LopHoc WHERE TenLop = @tl2');
        maLopGhep = lop2Res.recordset[0]?.MaLop || null;
        if (!maLopGhep) throw new Error(`Không tìm thấy lớp ghép "${classNames[1]}".`);
      }
      const mhRes = await pool.request().input('tm', sql.NVarChar(50), b.ten_mon_hoc)
        .query('SELECT TOP 1 MaMonHoc FROM dbo.MonHoc WHERE TenMonHoc = @tm');

      const maGV = gvRes.recordset[0]?.MaGiaoVien || 'GV001';
      const maLop = lop1Res.recordset[0]?.MaLop;
      const maMH = mhRes.recordset[0]?.MaMonHoc;
      if (!maLop || !maMH) throw new Error('Vui lòng chọn Lớp và Môn học hợp lệ.');
      const maPhongMM = String(b.ma_phong_mong_muon || b.ma_phong || 'PH01').trim();
      const phRes = await pool.request().input('mp', sql.NVarChar(10), maPhongMM)
        .query('SELECT TOP 1 MaPhong FROM dbo.PhongThucHanh WHERE MaPhong = @mp');
      if (!phRes.recordset[0]) throw new Error('Vui lòng chọn Phòng thực hành hợp lệ.');
      const nbd = toIsoDate(b.ngay_bat_dau);
      const nkt = toIsoDate(b.ngay_ket_thuc);
      if (!nbd || !nkt) throw new Error('Ngày bắt đầu và ngày kết thúc không hợp lệ (định dạng dd/mm/yyyy).');
      const thuLabel = formatWeekdayShiftSlots(slots);
      const primaryThu = THU_TO_INT[slots[0].thu] || 2;
      const tongSoBuoi = Number(b.tong_so_buoi || countSessionsInRange(nbd, nkt, slots) || 1);
      validateScheduleRange(nbd, nkt, slots, tongSoBuoi);

      try {
        await pool.request()
          .input('ma', sql.NVarChar(15), ma)
          .input('nh', sql.NVarChar(15), b.nam_hoc || '2026-2027')
          .input('hk', sql.NVarChar(5), String(b.hoc_ky || '1'))
          .input('tbd', sql.Int, tietBD)
          .input('tkt', sql.Int, tietKT)
          .input('tsb', sql.Int, tongSoBuoi)
          .input('nbd', sql.Date, nbd)
          .input('nkt', sql.Date, nkt)
          .input('thu', sql.Int, primaryThu)
          .input('dst', sql.NVarChar(200), thuLabel)
          .input('gv', sql.NVarChar(10), maGV)
          .input('lop', sql.NVarChar(10), maLop)
          .input('lop2', sql.NVarChar(10), maLopGhep)
          .input('mh', sql.NVarChar(10), maMH)
          .input('ph', sql.NVarChar(10), maPhongMM)
          .query(`
            INSERT INTO dbo.BanDangKy (
              MaDangKy, NamHoc, HocKy, TietBatDauMongMuon, TietKetThucMongMuon, TongSoBuoi,
              NgayBatDau, NgayKetThuc, ThuTrongTuan, DanhSachThu, NgayDangKy, TrangThai,
              MaGiaoVien, MaLop, MaLopGhep, MaMonHoc, MaPhongMongMuon, MaTaiKhoanDuyet
            ) VALUES (@ma, @nh, @hk, @tbd, @tkt, @tsb, @nbd, @nkt, @thu, @dst, GETDATE(), 0, @gv, @lop, @lop2, @mh, @ph, NULL)
          `);
      } catch (err) {
        const allMsgs = [err.message, ...(err.precedingErrors || []).map(x => x.message)].join(' | ');
        if (allMsgs.includes('Ngày bắt đầu') || allMsgs.includes('trigger')) {
          const e = new Error('Vi phạm ràng buộc ngày: Ngày bắt đầu không được lớn hơn ngày kết thúc!');
          e.statusCode = 400;
          throw e;
        }
        throw err;
      }
      return ma;
    },

    async updateBanDangKy(id, b) {
      assertNotEmployee(b._actor, 'chỉnh sửa');
      const r = await pool.request().input('ma', sql.NVarChar(15), id).query('SELECT * FROM dbo.BanDangKy WHERE MaDangKy = @ma');
      const existing = r.recordset[0];
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      if (Number(existing.TrangThai) !== 0) {
        const e = new Error('Chỉ được sửa bản đăng ký đang ở trạng thái Chờ duyệt.');
        e.statusCode = 400; throw e;
      }
      const schedCntRes = await pool.request()
        .input('ma', sql.NVarChar(15), id)
        .query('SELECT COUNT(*) AS cnt FROM dbo.LichPhongThucHanh WHERE MaDangKy = @ma AND TrangThai <> 2');
      const schedCnt = Number(schedCntRes.recordset[0]?.cnt || 0);
      if (schedCnt > 0) {
        const e = new Error(`Đơn ${id} đã được nhân viên xếp ${schedCnt} buổi chi tiết, không thể tự sửa. Vui lòng liên hệ nhân viên hoặc hủy đơn để đặt lại.`);
        e.statusCode = 400; throw e;
      }

      const existingShift = Number(existing.TietBatDauMongMuon) >= 7 ? 'CHIEU' : 'SANG';
      const existingThuStr = (existing.DanhSachThu && String(existing.DanhSachThu).trim()) || INT_TO_THU[existing.ThuTrongTuan] || 'Thứ 2';
      const slots = parseWeekdayShiftSlots(b.thu_trong_tuan || existingThuStr, String(b.ca_hoc || existingShift).toUpperCase());
      if (slots.length === 0) {
        const e = new Error('Vui lòng chọn ít nhất 1 Thứ – Ca học (Sáng hoặc Chiều)!');
        e.statusCode = 400; throw e;
      }
      const hasExplicitTiet = b.tiet_bat_dau !== undefined && b.tiet_bat_dau !== '' && b.tiet_ket_thuc !== undefined && b.tiet_ket_thuc !== '';
      const tietBD = hasExplicitTiet ? Number(b.tiet_bat_dau) : (slots[0].ca === 'CHIEU' ? 7 : 1);
      const tietKT = hasExplicitTiet ? Number(b.tiet_ket_thuc) : (slots[0].ca === 'CHIEU' ? 12 : 6);
      validateShiftPeriods(tietBD, tietKT, hasExplicitTiet ? b.ca_hoc : slots[0].ca);

      let nextMaLop = existing.MaLop;
      let nextMaLopGhep = existing.MaLopGhep || null;
      if (b.danh_sach_lop !== undefined || b.ten_lop !== undefined) {
        const classNames = parseClassListFromBody(b);
        const lop1Res = await pool.request().input('tl', sql.NVarChar(50), classNames[0]).query('SELECT TOP 1 MaLop FROM dbo.LopHoc WHERE TenLop = @tl');
        if (!lop1Res.recordset[0]) throw new Error(`Không tìm thấy lớp "${classNames[0]}".`);
        nextMaLop = lop1Res.recordset[0].MaLop;
        if (classNames[1]) {
          const lop2Res = await pool.request().input('tl2', sql.NVarChar(50), classNames[1]).query('SELECT TOP 1 MaLop FROM dbo.LopHoc WHERE TenLop = @tl2');
          if (!lop2Res.recordset[0]) throw new Error(`Không tìm thấy lớp ghép "${classNames[1]}".`);
          nextMaLopGhep = lop2Res.recordset[0].MaLop;
        } else {
          nextMaLopGhep = null;
        }
      }
      const mhRes = await pool.request().input('tm', sql.NVarChar(50), b.ten_mon_hoc).query('SELECT TOP 1 MaMonHoc FROM dbo.MonHoc WHERE TenMonHoc = @tm');
      const nextPhongMM = String(b.ma_phong_mong_muon || existing.MaPhongMongMuon || 'PH01').trim();

      const nextNbd = b.ngay_bat_dau ? toIsoDate(b.ngay_bat_dau) : existing.NgayBatDau;
      const nextNkt = b.ngay_ket_thuc ? toIsoDate(b.ngay_ket_thuc) : existing.NgayKetThuc;
      const nextThuLabel = formatWeekdayShiftSlots(slots);
      const nextPrimaryThu = THU_TO_INT[slots[0].thu] || existing.ThuTrongTuan;
      const nextTsb = Number(b.tong_so_buoi || countSessionsInRange(nextNbd, nextNkt, slots) || existing.TongSoBuoi);
      validateScheduleRange(nextNbd, nextNkt, slots, nextTsb);

      try {
        await pool.request()
          .input('ma', sql.NVarChar(15), id)
          .input('nh', sql.NVarChar(15), b.nam_hoc || existing.NamHoc)
          .input('hk', sql.NVarChar(5), String(b.hoc_ky || existing.HocKy))
          .input('tbd', sql.Int, tietBD)
          .input('tkt', sql.Int, tietKT)
          .input('tsb', sql.Int, nextTsb)
          .input('nbd', sql.Date, nextNbd)
          .input('nkt', sql.Date, nextNkt)
          .input('thu', sql.Int, nextPrimaryThu)
          .input('dst', sql.NVarChar(200), nextThuLabel)
          .input('lop', sql.NVarChar(10), nextMaLop)
          .input('lop2', sql.NVarChar(10), nextMaLopGhep)
          .input('mh', sql.NVarChar(10), mhRes.recordset[0]?.MaMonHoc || existing.MaMonHoc)
          .input('ph', sql.NVarChar(10), nextPhongMM)
          .query(`
            UPDATE dbo.BanDangKy
            SET NamHoc = @nh, HocKy = @hk, TietBatDauMongMuon = @tbd, TietKetThucMongMuon = @tkt,
                TongSoBuoi = @tsb, NgayBatDau = @nbd, NgayKetThuc = @nkt, ThuTrongTuan = @thu, DanhSachThu = @dst,
                MaLop = @lop, MaLopGhep = @lop2, MaMonHoc = @mh, MaPhongMongMuon = @ph,
                TrangThaiXuLy = CASE WHEN TrangThaiXuLy IN (N'CHO_GV_SUA', N'CHO_ADMIN_TU_CHOI') THEN N'DA_SUA_GUI_LAI' ELSE TrangThaiXuLy END,
                TruongLoi = NULL,
                NoiDungYeuCauSua = NULL
            WHERE MaDangKy = @ma
          `);
      } catch (err) {
        const allMsgs = [err.message, ...(err.precedingErrors || []).map(x => x.message)].join(' | ');
        if (allMsgs.includes('Ngày bắt đầu') || allMsgs.includes('trigger')) {
          const e = new Error('Vi phạm ràng buộc ngày: Ngày bắt đầu không được lớn hơn ngày kết thúc!');
          e.statusCode = 400;
          throw e;
        }
        throw err;
      }
    },

    async deleteBanDangKy(id, actor) {
      assertNotEmployee(actor, 'xóa');
      const r = await pool.request().input('ma', sql.NVarChar(15), id).query('SELECT * FROM dbo.BanDangKy WHERE MaDangKy = @ma');
      const existing = r.recordset[0];
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      if (Number(existing.TrangThai) !== 2 && Number(existing.TrangThai) !== 3) {
        throw new Error('Chỉ được xóa bản đăng ký ở trạng thái Đã hủy hoặc Từ chối.');
      }
      const c = await pool.request().input('ma', sql.NVarChar(15), id).query('SELECT COUNT(*) AS cnt FROM dbo.LichPhongThucHanh WHERE MaDangKy = @ma');
      if (c.recordset[0].cnt > 0) {
        throw new Error('Bản đăng ký này đã có buổi thực hành trong lịch, không thể xóa trực tiếp.');
      }
      await pool.request().input('ma', sql.NVarChar(15), id).query('DELETE FROM dbo.BanDangKy WHERE MaDangKy = @ma');
    },

    async actionBanDangKy(id, action, reason, actor) {
      assertNotEmployee(actor, 'duyệt / từ chối / hủy');
      const r = await pool.request().input('ma', sql.NVarChar(15), id).query('SELECT * FROM dbo.BanDangKy WHERE MaDangKy = @ma');
      const existing = r.recordset[0];
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      if (Number(existing.TrangThai) !== 0) {
        const e = new Error(`Chỉ được xử lý đơn đang ở trạng thái Chờ duyệt (đơn ${id} hiện là ${bdkStatusText(existing.TrangThai)}).`);
        e.statusCode = 400;
        throw e;
      }
      const statusMap = { approve: 1, reject: 2, cancel: 3 };
      const st = statusMap[action];
      if (action === 'approve' && existing.TrangThaiXuLy === 'CHO_ADMIN_TU_CHOI') {
        const e = new Error('Đơn này đã được nhân viên gửi đề nghị từ chối (quá hạn / chưa khắc phục), không thể duyệt — chỉ được phép Từ chối.');
        e.statusCode = 400;
        throw e;
      }
      if (action === 'approve') {
        const schedRes = await pool.request()
          .input('ma', sql.NVarChar(15), id)
          .query('SELECT COUNT(*) AS cnt FROM dbo.LichPhongThucHanh WHERE MaDangKy = @ma AND TrangThai <> 2');
        const schedCount = Number(schedRes.recordset[0]?.cnt || 0);
        if (schedCount < Number(existing.TongSoBuoi)) {
          const e = new Error(`Chưa thể duyệt đơn ${id}: Nhân viên mới xếp ${schedCount} / ${existing.TongSoBuoi} buổi. Cần xếp đủ lịch trước khi phê duyệt.`);
          e.statusCode = 400;
          throw e;
        }
      }
      if (action === 'reject' && !String(reason || '').trim()) {
        const e = new Error('Vui lòng nhập lý do từ chối.');
        e.statusCode = 400;
        throw e;
      }
      await pool.request()
        .input('MaDangKy', sql.NVarChar(15), id)
        .input('TrangThai', sql.TinyInt, st)
        .input('MaTaiKhoanDuyet', sql.NVarChar(20), action === 'cancel' ? null : 'TK000')
        .input('LyDoTuChoi', sql.NVarChar(200), action === 'reject' ? String(reason).trim() : null)
        .execute('dbo.sp_DuyetBanDangKy');
    },

    async requestRevisionBanDangKy(id, b = {}) {
      const r = await pool.request().input('ma', sql.NVarChar(15), id).query('SELECT * FROM dbo.BanDangKy WHERE MaDangKy = @ma');
      const existing = r.recordset[0];
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      await assertEmployeeOwnsRoom(b._actor, existing.MaPhongMongMuon);
      if (Number(existing.TrangThai) !== 0) {
        const e = new Error('Chỉ được gửi yêu cầu sửa đổi cho đơn đang Chờ duyệt.');
        e.statusCode = 400;
        throw e;
      }
      const fields = Array.isArray(b.truong_loi)
        ? b.truong_loi.map(s => String(s).trim()).filter(Boolean).join(',')
        : String(b.truong_loi || '').trim();
      const note = String(b.noi_dung_yeu_cau_sua || '').trim() || 'Đơn đăng ký có thông tin vi phạm/xung đột, vui lòng sửa lại.';
      await pool.request()
        .input('ma', sql.NVarChar(15), id)
        .input('fl', sql.NVarChar(200), fields || 'ngay_bat_dau,ngay_ket_thuc')
        .input('nd', sql.NVarChar(1500), note)
        .query(`
          UPDATE dbo.BanDangKy
          SET TrangThaiXuLy = N'CHO_GV_SUA', TruongLoi = @fl, NoiDungYeuCauSua = @nd
          WHERE MaDangKy = @ma
        `);
    },

    async requestRejectBanDangKy(id, b = {}) {
      const r = await pool.request().input('ma', sql.NVarChar(15), id).query('SELECT * FROM dbo.BanDangKy WHERE MaDangKy = @ma');
      const existing = r.recordset[0];
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      await assertEmployeeOwnsRoom(b._actor, existing.MaPhongMongMuon);
      if (Number(existing.TrangThai) !== 0) {
        const e = new Error('Chỉ được gửi yêu cầu từ chối cho đơn đang Chờ duyệt.');
        e.statusCode = 400;
        throw e;
      }
      if ((existing.TrangThaiXuLy || 'MOI') !== 'CHO_GV_SUA') {
        const e = new Error('Chỉ được gửi yêu cầu từ chối sau khi đã gửi yêu cầu sửa đổi cho giáo viên.');
        e.statusCode = 400;
        throw e;
      }
      const note = String(b.noi_dung_yeu_cau_sua || existing.NoiDungYeuCauSua || '').trim()
        || 'Giáo viên chưa điều chỉnh lại lịch phù hợp, đề nghị Trưởng trung tâm từ chối đơn.';
      await pool.request()
        .input('ma', sql.NVarChar(15), id)
        .input('nd', sql.NVarChar(1500), note)
        .query(`
          UPDATE dbo.BanDangKy
          SET TrangThaiXuLy = N'CHO_ADMIN_TU_CHOI', NoiDungYeuCauSua = @nd
          WHERE MaDangKy = @ma
        `);
    },

    async checkScheduleConflicts(b) {
      const regRes = await pool.request().input('ma', sql.NVarChar(15), b.ma_dang_ky)
        .query(`
          SELECT b.*,
                 CASE WHEN lh2.TenLop IS NOT NULL THEN CONCAT(lh.TenLop, N' + ', lh2.TenLop) ELSE lh.TenLop END AS TenLop,
                 (lh.QuanSo + ISNULL(lh2.QuanSo, 0)) AS QuanSo
          FROM dbo.BanDangKy b
          JOIN dbo.LopHoc lh ON b.MaLop = lh.MaLop
          LEFT JOIN dbo.LopHoc lh2 ON b.MaLopGhep = lh2.MaLop
          WHERE b.MaDangKy = @ma
        `);
      const reg = regRes.recordset[0];
      if (!reg) throw new Error('Vui lòng chọn bản đăng ký.');
      await assertEmployeeOwnsRoom(b._actor, reg.MaPhongMongMuon || b.ma_phong);

      const roomRes = await pool.request().input('mp', sql.NVarChar(10), b.ma_phong)
        .query('SELECT * FROM dbo.PhongThucHanh WHERE MaPhong = @mp');
      const room = roomRes.recordset[0];
      if (!room) throw new Error('Không tìm thấy phòng thực hành.');

      const warnings = [];
      const conflictFields = new Set();
      if (Number(reg.TrangThai) === 2 || Number(reg.TrangThai) === 3) {
        warnings.push(`Đơn ${reg.MaDangKy} đang ở trạng thái ${bdkStatusText(reg.TrangThai)}, không cần xếp lịch.`);
      }
      if (Number(room.TrangThai) !== 1) {
        warnings.push(`Phòng ${room.TenPhong} đang ở trạng thái ${phongStatusText(room.TrangThai)}.`);
        conflictFields.add('ma_phong_mong_muon');
      }
      if (Number(room.SucChua) < Number(reg.QuanSo)) {
        warnings.push(`Sức chứa phòng (${room.SucChua}) nhỏ hơn quân số lớp (${reg.QuanSo} SV).`);
        conflictFields.add('ten_lop');
        conflictFields.add('ma_phong_mong_muon');
      }

      const regFallbackShift = Number(reg.TietBatDauMongMuon) >= 7 ? 'CHIEU' : 'SANG';
      const thuRaw = (reg.DanhSachThu && String(reg.DanhSachThu).trim()) ? String(reg.DanhSachThu).trim() : (INT_TO_THU[reg.ThuTrongTuan] || 'Thứ 2');
      let slotConfigs = [];
      if (Array.isArray(b.slot_configs) && b.slot_configs.length > 0) {
        slotConfigs = b.slot_configs.map(sc => ({
          thu: String(sc.thu || '').trim(),
          ca: normalizeShiftCode(sc.ca, regFallbackShift),
          tiet_bat_dau: Number(sc.tiet_bat_dau || 1),
          tiet_ket_thuc: Number(sc.tiet_ket_thuc || 3)
        })).filter(sc => Object.prototype.hasOwnProperty.call(WEEKDAY_MAP, sc.thu));
      } else {
        const parsedSlots = parseWeekdayShiftSlots(thuRaw, regFallbackShift);
        const tbd = Number(b.tiet_bat_dau || reg.TietBatDauMongMuon || 1);
        const tkt = Number(b.tiet_ket_thuc || reg.TietKetThucMongMuon || 3);
        slotConfigs = parsedSlots.map(sl => ({
          thu: sl.thu,
          ca: sl.ca,
          tiet_bat_dau: tbd,
          tiet_ket_thuc: tkt
        }));
      }

      if (slotConfigs.length === 0) {
        warnings.push('Vui lòng tick chọn ít nhất 1 Thứ – Ca để kiểm tra và xếp lịch.');
        conflictFields.add('thu_trong_tuan');
      }
      for (const sc of slotConfigs) {
        const caLabel = sc.ca === 'CHIEU' ? 'Ca chiều (7–12)' : 'Ca sáng (1–6)';
        if (sc.tiet_ket_thuc < sc.tiet_bat_dau) {
          warnings.push(`${sc.thu} (${caLabel}): Tiết kết thúc phải >= Tiết bắt đầu.`);
          conflictFields.add('thu_trong_tuan');
        } else if (sc.ca === 'SANG' && (sc.tiet_bat_dau < 1 || sc.tiet_ket_thuc > 6)) {
          warnings.push(`${sc.thu} (${caLabel}): Tiết phải nằm trong 1–6.`);
          conflictFields.add('thu_trong_tuan');
        } else if (sc.ca === 'CHIEU' && (sc.tiet_bat_dau < 7 || sc.tiet_ket_thuc > 12)) {
          warnings.push(`${sc.thu} (${caLabel}): Tiết phải nằm trong 7–12.`);
          conflictFields.add('thu_trong_tuan');
        }
      }

      const existingCntRes = await pool.request()
        .input('ma', sql.NVarChar(15), reg.MaDangKy)
        .query('SELECT COUNT(*) AS cnt FROM dbo.LichPhongThucHanh WHERE MaDangKy = @ma AND TrangThai <> 2');
      const existingCount = Number(existingCntRes.recordset[0]?.cnt || 0);
      const remainingAllowed = Math.max(0, Number(reg.TongSoBuoi) - existingCount);

      const maxPossible = countSessionsInRange(b.ngay_bat_dau || reg.NgayBatDau, b.ngay_ket_thuc || reg.NgayKetThuc, slotConfigs);
      const requestedBuoi = Number(b.so_buoi_can_xep || Math.min(maxPossible || reg.TongSoBuoi, remainingAllowed || reg.TongSoBuoi));
      if (remainingAllowed <= 0) {
        warnings.push(`Đơn ${reg.MaDangKy} đã xếp đủ ${existingCount}/${reg.TongSoBuoi} buổi, không thể sinh thêm.`);
        conflictFields.add('tong_so_buoi');
      } else if (requestedBuoi > remainingAllowed) {
        warnings.push(`Đơn ${reg.MaDangKy} chỉ còn thiếu ${remainingAllowed} buổi (đã xếp ${existingCount}/${reg.TongSoBuoi}), không thể sinh thêm ${requestedBuoi} buổi.`);
        conflictFields.add('tong_so_buoi');
      }

      const candidateSessions = generateCandidateSessionSlots(
        b.ngay_bat_dau || reg.NgayBatDau,
        b.ngay_ket_thuc || reg.NgayKetThuc,
        slotConfigs,
        Math.max(1, requestedBuoi)
      );
      const slotDesc = slotConfigs.map(s => `${s.thu} (${s.ca === 'CHIEU' ? 'Chiều' : 'Sáng'}: tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc})`).join(', ');
      if (candidateSessions.length === 0) {
        warnings.push(`Khoảng ngày đã chọn không có buổi nào thuộc (${slotDesc || thuRaw}) để xếp lịch.`);
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('thu_trong_tuan');
      } else if (requestedBuoi > candidateSessions.length) {
        warnings.push(`Khoảng ngày đã chọn chỉ có tối đa ${candidateSessions.length} buổi cho các thứ đã chọn, không đủ ${requestedBuoi} buổi yêu cầu.`);
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('tong_so_buoi');
      }

      const conflicts = [];
      const teacherConflicts = [];
      const classConflicts = [];
      for (const s of candidateSessions) {
        const iso = toIsoDate(s.date);
        const c = await getRoomConflict(room.MaPhong, iso, s.tiet_bat_dau, s.tiet_ket_thuc);
        if (c) {
          const sameReg = c.MaDangKy === reg.MaDangKy ? ' (đã xếp cho chính đơn này)' : '';
          conflicts.push(`${formatDateVN(s.date)} tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc} (${c.MaLichPhong}: ${c.TenLop}${sameReg})`);
        }
        const { teacherConflict, classConflict } = await getTeacherAndClassConflict(reg, iso, s.tiet_bat_dau, s.tiet_ket_thuc);
        if (teacherConflict && teacherConflict.MaPhong !== room.MaPhong) {
          teacherConflicts.push(`${formatDateVN(s.date)} tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc} (GV ${teacherConflict.TenGV} đang dạy ở ${teacherConflict.MaPhong} - ${teacherConflict.MaLichPhong})`);
        }
        if (classConflict && classConflict.MaPhong !== room.MaPhong) {
          classConflicts.push(`${formatDateVN(s.date)} tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc} (Lớp ${classConflict.TenLop} đang học ở ${classConflict.MaPhong} - ${classConflict.MaLichPhong})`);
        }
      }
      if (conflicts.length > 0) {
        warnings.push(`Trùng lịch phòng ${room.MaPhong} vào: ${conflicts.join(', ')}.`);
        conflictFields.add('ma_phong_mong_muon');
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('thu_trong_tuan');
      }
      if (teacherConflicts.length > 0) {
        warnings.push(`Trùng lịch giáo viên ở phòng khác: ${teacherConflicts.join(', ')}.`);
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('thu_trong_tuan');
      }
      if (classConflicts.length > 0) {
        warnings.push(`Trùng lịch lớp học ở phòng khác: ${classConflicts.join(', ')}.`);
        conflictFields.add('ten_lop');
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('thu_trong_tuan');
      }
      if (warnings.length > 0 && conflictFields.size === 0) {
        conflictFields.add('thu_trong_tuan');
      }

      const valid = warnings.length === 0;
      const message = valid
        ? `Hợp lệ: Phòng ${room.TenPhong} sẵn sàng, đủ sức chứa (${room.SucChua} >= ${reg.QuanSo}), không trùng phòng/GV/lớp cho ${candidateSessions.length} buổi (${slotDesc}).`
        : warnings.join(' ');
      return { valid, message, conflictFields: [...conflictFields], candidateDates: candidateSessions.map(s => `${formatDateVN(s.date)} (Tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc})`) };
    },

    async generateSchedule(b) {
      const regRes = await pool.request().input('ma', sql.NVarChar(15), b.ma_dang_ky)
        .query('SELECT * FROM dbo.BanDangKy WHERE MaDangKy = @ma');
      const reg = regRes.recordset[0];
      if (!reg) throw new Error('Vui lòng chọn bản đăng ký.');
      await assertEmployeeOwnsRoom(b._actor, reg.MaPhongMongMuon || b.ma_phong);
      if (Number(reg.TrangThai) === 2 || Number(reg.TrangThai) === 3) {
        throw new Error(`Không thể xếp lịch cho đơn đang ở trạng thái ${bdkStatusText(reg.TrangThai)}.`);
      }
      const startCheck = parseDateFlexible(b.ngay_bat_dau || reg.NgayBatDau);
      const endCheck = parseDateFlexible(b.ngay_ket_thuc || reg.NgayKetThuc);
      if (startCheck && endCheck && startCheck.getTime() > endCheck.getTime()) {
        throw new Error(`Vi phạm: Ngày bắt đầu (${formatDateVN(startCheck)}) lớn hơn ngày kết thúc (${formatDateVN(endCheck)}).`);
      }
      const roomRes = await pool.request().input('mp', sql.NVarChar(10), b.ma_phong)
        .query('SELECT * FROM dbo.PhongThucHanh WHERE MaPhong = @mp');
      const room = roomRes.recordset[0];
      if (!room) throw new Error('Vui lòng chọn phòng.');
      if (Number(room.TrangThai) !== 1) throw new Error(`Phòng ${room.TenPhong} đang bảo trì, không thể xếp lịch.`);

      const regFallbackShift = Number(reg.TietBatDauMongMuon) >= 7 ? 'CHIEU' : 'SANG';
      const thuRaw = (reg.DanhSachThu && String(reg.DanhSachThu).trim()) ? String(reg.DanhSachThu).trim() : (INT_TO_THU[reg.ThuTrongTuan] || 'Thứ 2');
      let slotConfigs = [];
      if (Array.isArray(b.slot_configs) && b.slot_configs.length > 0) {
        slotConfigs = b.slot_configs.map(sc => ({
          thu: String(sc.thu || '').trim(),
          ca: normalizeShiftCode(sc.ca, regFallbackShift),
          tiet_bat_dau: Number(sc.tiet_bat_dau || 1),
          tiet_ket_thuc: Number(sc.tiet_ket_thuc || 3)
        })).filter(sc => Object.prototype.hasOwnProperty.call(WEEKDAY_MAP, sc.thu));
      } else {
        const parsedSlots = parseWeekdayShiftSlots(thuRaw, regFallbackShift);
        const tbd = Number(b.tiet_bat_dau || reg.TietBatDauMongMuon || 1);
        const tkt = Number(b.tiet_ket_thuc || reg.TietKetThucMongMuon || 3);
        slotConfigs = parsedSlots.map(sl => ({
          thu: sl.thu,
          ca: sl.ca,
          tiet_bat_dau: tbd,
          tiet_ket_thuc: tkt
        }));
      }
      if (slotConfigs.length === 0) throw new Error('Vui lòng chọn ít nhất 1 Thứ – Ca để sinh lịch.');
      for (const sc of slotConfigs) {
        validateShiftPeriods(sc.tiet_bat_dau, sc.tiet_ket_thuc, sc.ca);
      }

      const existingCntRes = await pool.request()
        .input('ma', sql.NVarChar(15), reg.MaDangKy)
        .query('SELECT COUNT(*) AS cnt FROM dbo.LichPhongThucHanh WHERE MaDangKy = @ma AND TrangThai <> 2');
      const existingCount = Number(existingCntRes.recordset[0]?.cnt || 0);
      const remainingAllowed = Math.max(0, Number(reg.TongSoBuoi) - existingCount);

      const maxPossible = countSessionsInRange(b.ngay_bat_dau || reg.NgayBatDau, b.ngay_ket_thuc || reg.NgayKetThuc, slotConfigs);
      const requestedBuoi = Number(b.so_buoi_can_xep || Math.min(maxPossible || reg.TongSoBuoi, remainingAllowed || reg.TongSoBuoi));
      if (remainingAllowed <= 0) {
        const e = new Error(`Đơn ${reg.MaDangKy} đã xếp đủ ${existingCount}/${reg.TongSoBuoi} buổi, không thể sinh thêm.`);
        e.statusCode = 400; throw e;
      }
      if (requestedBuoi > remainingAllowed) {
        const e = new Error(`Đơn ${reg.MaDangKy} chỉ còn thiếu ${remainingAllowed} buổi (đã xếp ${existingCount}/${reg.TongSoBuoi}), không thể sinh thêm ${requestedBuoi} buổi.`);
        e.statusCode = 400; throw e;
      }
      const candidateSessions = generateCandidateSessionSlots(
        b.ngay_bat_dau || reg.NgayBatDau,
        b.ngay_ket_thuc || reg.NgayKetThuc,
        slotConfigs,
        requestedBuoi
      );
      if (candidateSessions.length === 0) {
        const e = new Error('Khoảng ngày đã chọn không có buổi nào khớp Thứ đã chọn để sinh lịch.');
        e.statusCode = 400; throw e;
      }
      if (requestedBuoi > candidateSessions.length) {
        const e = new Error(`Khoảng ngày đã chọn chỉ có tối đa ${candidateSessions.length} buổi, không thể sinh ${requestedBuoi} buổi.`);
        e.statusCode = 400; throw e;
      }

      for (const s of candidateSessions) {
        const iso = toIsoDate(s.date);
        const c = await getRoomConflict(room.MaPhong, iso, s.tiet_bat_dau, s.tiet_ket_thuc);
        if (c) throw new Error(`Xung đột lịch phòng vào ngày ${formatDateVN(s.date)} tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc} với ${c.MaLichPhong} (${c.TenLop}).`);
        const { teacherConflict, classConflict } = await getTeacherAndClassConflict(reg, iso, s.tiet_bat_dau, s.tiet_ket_thuc);
        if (teacherConflict) {
          const e = new Error(`Xung đột lịch giáo viên ${teacherConflict.TenGV} ngày ${formatDateVN(s.date)} tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc} (đang dạy ở ${teacherConflict.MaPhong} - ${teacherConflict.MaLichPhong}).`);
          e.statusCode = 409; throw e;
        }
        if (classConflict) {
          const e = new Error(`Xung đột lịch lớp ${classConflict.TenLop} ngày ${formatDateVN(s.date)} tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc} (đang học ở ${classConflict.MaPhong} - ${classConflict.MaLichPhong}).`);
          e.statusCode = 409; throw e;
        }
      }

      const nvByRoom = await pool.request()
        .input('mp', sql.NVarChar(10), room.MaPhong)
        .query('SELECT TOP 1 MaNhanVien FROM dbo.NhanVien WHERE MaPhongPhuTrach = @mp ORDER BY MaNhanVien');
      const maNV = nvByRoom.recordset[0]?.MaNhanVien
        || String(b.nhan_vien_phu_trach || 'NV001').split(' - ')[0].trim()
        || 'NV001';
      const createdIds = [];
      for (const s of candidateSessions) {
        const maLP = await nextId('LichPhongThucHanh', 'MaLichPhong', 'LP', 3);
        const iso = toIsoDate(s.date);
        try {
          await pool.request()
            .input('lp', sql.NVarChar(20), maLP)
            .input('ngay', sql.Date, iso)
            .input('tbd', sql.Int, s.tiet_bat_dau)
            .input('tkt', sql.Int, s.tiet_ket_thuc)
            .input('dk', sql.NVarChar(15), reg.MaDangKy)
            .input('mp', sql.NVarChar(10), room.MaPhong)
            .input('nv', sql.NVarChar(10), maNV)
            .query(`
              INSERT INTO dbo.LichPhongThucHanh (MaLichPhong, Ngay, TietBatDau, TietKetThuc, TrangThai, GhiChu, MaDangKy, MaPhong, MaNhanVien)
              VALUES (@lp, @ngay, @tbd, @tkt, 0, N'', @dk, @mp, @nv)
            `);
        } catch (err) {
          const msg = err.precedingErrors?.[0]?.message || err.message || '';
          const e = new Error(msg.includes('Sức chứa') || msg.includes('bảo trì') || msg.includes('Xung đột') ? msg : err.message);
          e.statusCode = 400;
          throw e;
        }
        createdIds.push(maLP);
        await addAuditLog(maLP, b.nguoi_thuc_hien || 'nv1', 'Xếp lịch', '(Chưa xếp)', `${room.MaPhong} | ${formatDateVN(s.date)} | Tiết ${s.tiet_bat_dau}-${s.tiet_ket_thuc}`);
      }
      return createdIds;
    },

  async confirmDaySessions(b = {}) {
    const iso = toIsoDate(b.ngay);
    const maNV = String(b.nhan_vien_phu_trach || '').split(' - ')[0].trim();
    if (!iso || !maNV) throw new Error('Vui lòng chọn Ngày và Nhân viên phụ trách.');
    await assertEmployeeSelf(b._actor, maNV);
    const r = await pool.request()
      .input('NgayXacNhan', sql.Date, iso)
      .input('MaNhanVien', sql.NVarChar(10), maNV)
      .execute('dbo.sp_XacNhanHoanThanhTheoNgay');
    const count = r.recordset?.[0]?.SoBuoiDaXacNhan || 0;
    return { count, message: `Đã xác nhận hoàn thành ${count} buổi cho nhân viên ${maNV} ngày ${formatDateVN(iso)} (sp_XacNhanHoanThanhTheoNgay).` };
  },

    async updateLichStatus(id, b) {
      const r = await pool.request().input('id', sql.NVarChar(20), id).query(`
        SELECT l.*
        FROM dbo.LichPhongThucHanh l
        WHERE l.MaLichPhong = @id
      `);
      const existing = r.recordset[0];
      if (!existing) throw new Error('Không tìm thấy lịch phòng.');
      await assertEmployeeOwnsRoom(b._actor, existing.MaPhong);
      const newSt = b.trang_thai ? lichStatusInt(b.trang_thai) : Number(existing.TrangThai);
      const newNote = b.ghi_chu !== undefined ? b.ghi_chu : (existing.GhiChu || '');

      await pool.request()
        .input('id', sql.NVarChar(20), id)
        .input('tt', sql.TinyInt, newSt)
        .input('gc', sql.NVarChar(200), newNote)
        .query('SET CONTEXT_INFO 0x01; UPDATE dbo.LichPhongThucHanh SET TrangThai = @tt, GhiChu = @gc WHERE MaLichPhong = @id; SET CONTEXT_INFO 0x0;');

      if (newSt !== Number(existing.TrangThai)) {
        await addAuditLog(id, b.nguoi_thuc_hien || 'nv1', 'Cập nhật trạng thái', lichStatusText(existing.TrangThai), lichStatusText(newSt));
      }
    },

    async rescheduleLich(id, b) {
      const r = await pool.request().input('id', sql.NVarChar(20), id).query(`
        SELECT l.*, b.MaGiaoVien, b.MaLop, b.MaLopGhep
        FROM dbo.LichPhongThucHanh l
        JOIN dbo.BanDangKy b ON b.MaDangKy = l.MaDangKy
        WHERE l.MaLichPhong = @id
      `);
      const existing = r.recordset[0];
      if (!existing) throw new Error('Không tìm thấy lịch phòng.');
      await assertEmployeeOwnsRoom(b._actor, existing.MaPhong);

      const newPhong = b.ma_phong || existing.MaPhong;
      await assertEmployeeOwnsRoom(b._actor, newPhong);
      const newIso = b.ngay ? toIsoDate(b.ngay) : toIsoDate(existing.Ngay);
      const newBD = Number(b.tiet_bat_dau || existing.TietBatDau);
      const newKT = Number(b.tiet_ket_thuc || existing.TietKetThuc);
      validateShiftPeriods(newBD, newKT);

      const conflict = await getRoomConflict(newPhong, newIso, newBD, newKT, id);
      if (conflict) {
        const err = new Error(`Phòng ${newPhong} bị trùng lịch với ${conflict.MaLichPhong} (${conflict.TenLop}) vào ${toVNDate(newIso)} tiết ${conflict.TietBatDau}-${conflict.TietKetThuc}.`);
        err.statusCode = 409;
        throw err;
      }
      const { teacherConflict, classConflict } = await getTeacherAndClassConflict(existing, newIso, newBD, newKT, id);
      if (teacherConflict) {
        const err = new Error(`Trùng lịch giáo viên ${teacherConflict.TenGV} (đang dạy ở ${teacherConflict.MaPhong}, ${teacherConflict.MaLichPhong}) vào ${toVNDate(newIso)} tiết ${teacherConflict.TietBatDau}-${teacherConflict.TietKetThuc}.`);
        err.statusCode = 409;
        throw err;
      }
      if (classConflict) {
        const err = new Error(`Trùng lịch lớp ${classConflict.TenLop} (đang học ở ${classConflict.MaPhong}, ${classConflict.MaLichPhong}) vào ${toVNDate(newIso)} tiết ${classConflict.TietBatDau}-${classConflict.TietKetThuc}.`);
        err.statusCode = 409;
        throw err;
      }

      const nvByRoom = await pool.request()
        .input('mp', sql.NVarChar(10), newPhong)
        .query('SELECT TOP 1 MaNhanVien FROM dbo.NhanVien WHERE MaPhongPhuTrach = @mp ORDER BY MaNhanVien');
      const maNV = nvByRoom.recordset[0]?.MaNhanVien || existing.MaNhanVien;
      const newSt = b.trang_thai ? lichStatusInt(b.trang_thai) : Number(existing.TrangThai);
      const newNote = b.ghi_chu !== undefined ? b.ghi_chu : (existing.GhiChu || '');

      try {
        await pool.request()
          .input('id', sql.NVarChar(20), id)
          .input('mp', sql.NVarChar(10), newPhong)
          .input('ng', sql.Date, newIso)
          .input('bd', sql.Int, newBD)
          .input('kt', sql.Int, newKT)
          .input('nv', sql.NVarChar(10), maNV)
          .input('tt', sql.TinyInt, newSt)
          .input('gc', sql.NVarChar(200), newNote)
          .query(`
            SET CONTEXT_INFO 0x01;
            UPDATE dbo.LichPhongThucHanh
            SET MaPhong = @mp, Ngay = @ng, TietBatDau = @bd, TietKetThuc = @kt,
                MaNhanVien = @nv, TrangThai = @tt, GhiChu = @gc
            WHERE MaLichPhong = @id;
            SET CONTEXT_INFO 0x0;
          `);
      } catch (err) {
        const msg = err.precedingErrors?.[0]?.message || err.message || '';
        const e = new Error(msg.includes('Sức chứa') || msg.includes('bảo trì') || msg.includes('Xung đột') ? msg : err.message);
        e.statusCode = 409;
        throw e;
      }

      const oldDesc = `${existing.MaPhong} | ${formatDateVN(existing.Ngay)} | Tiết ${existing.TietBatDau}-${existing.TietKetThuc}`;
      const newDesc = `${newPhong} | ${toVNDate(newIso)} | Tiết ${newBD}-${newKT}`;
      await addAuditLog(id, b.nguoi_thuc_hien || 'nv1', 'Dời lịch', oldDesc, newDesc);
    },

    async createGiaoVien(b) {
      const ma = (b.ma_giao_vien || '').trim() || await nextId('GiaoVien', 'MaGiaoVien', 'GV', 3);
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaGiaoVien', sql.NVarChar(10), ma)
          .input('HoTen', sql.NVarChar(50), b.ho_ten.trim())
          .input('NgaySinh', sql.Date, toIsoDate(b.ngay_sinh))
          .input('GioiTinh', sql.NVarChar(5), b.gioi_tinh || 'Nam')
          .input('SoDienThoai', sql.NVarChar(15), b.so_dien_thoai || '')
          .input('Email', sql.NVarChar(50), b.email || '')
          .input('MaBoMon', sql.NVarChar(12), b.ma_bo_mon || 'BM01')
          .execute('dbo.sp_QuanLyGiaoVien');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async updateGiaoVien(id, b) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'UPDATE')
          .input('MaGiaoVien', sql.NVarChar(10), id)
          .input('HoTen', sql.NVarChar(50), b.ho_ten)
          .input('NgaySinh', sql.Date, toIsoDate(b.ngay_sinh))
          .input('GioiTinh', sql.NVarChar(5), b.gioi_tinh || 'Nam')
          .input('SoDienThoai', sql.NVarChar(15), b.so_dien_thoai || '')
          .input('Email', sql.NVarChar(50), b.email || '')
          .input('MaBoMon', sql.NVarChar(12), b.ma_bo_mon || 'BM01')
          .execute('dbo.sp_QuanLyGiaoVien');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async deleteGiaoVien(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'DELETE')
          .input('MaGiaoVien', sql.NVarChar(10), id)
          .execute('dbo.sp_QuanLyGiaoVien');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async createGiaoVienAccount(id) {
      const r = await pool.request().input('id', sql.NVarChar(10), id).query('SELECT * FROM dbo.GiaoVien WHERE MaGiaoVien = @id');
      if (!r.recordset[0]) throw new Error('Không tìm thấy giáo viên.');
      const ex = await pool.request().input('id', sql.NVarChar(10), id).query('SELECT * FROM dbo.TaiKhoan WHERE MaGiaoVien = @id');
      if (ex.recordset[0]) {
        const err = new Error(`Giáo viên ${id} đã có tài khoản (${ex.recordset[0].TenDangNhap}).`);
        err.statusCode = 409;
        throw err;
      }
      const maTK = await nextId('TaiKhoan', 'MaTaiKhoan', 'TK', 3);
      const tenDN = id.toLowerCase();
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaTaiKhoan', sql.NVarChar(20), maTK)
          .input('TenDangNhap', sql.NVarChar(50), tenDN)
          .input('MatKhau', sql.NVarChar(100), tenDN)
          .input('VaiTro', sql.NVarChar(30), 'GiaoVien')
          .input('TrangThai', sql.Bit, 1)
          .input('MaGiaoVien', sql.NVarChar(10), id)
          .input('MaNhanVien', sql.NVarChar(10), null)
          .execute('dbo.sp_QuanLyTaiKhoan');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
      return `Đã tạo tài khoản "${tenDN}" (mật khẩu: "${tenDN}").`;
    },

    async createNhanVien(b) {
      const ma = (b.ma_nhan_vien || '').trim() || await nextId('NhanVien', 'MaNhanVien', 'NV', 3);
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaNhanVien', sql.NVarChar(10), ma)
          .input('HoTen', sql.NVarChar(50), b.ho_ten.trim())
          .input('NgaySinh', sql.Date, toIsoDate(b.ngay_sinh))
          .input('GioiTinh', sql.NVarChar(5), b.gioi_tinh || 'Nam')
          .input('SoDienThoai', sql.NVarChar(15), b.so_dien_thoai || '')
          .input('Email', sql.NVarChar(50), b.email || '')
          .input('MaPhongPhuTrach', sql.NVarChar(10), b.ma_phong_phu_trach || null)
          .execute('dbo.sp_QuanLyNhanVien');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async updateNhanVien(id, b) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'UPDATE')
          .input('MaNhanVien', sql.NVarChar(10), id)
          .input('HoTen', sql.NVarChar(50), b.ho_ten)
          .input('NgaySinh', sql.Date, toIsoDate(b.ngay_sinh))
          .input('GioiTinh', sql.NVarChar(5), b.gioi_tinh || 'Nam')
          .input('SoDienThoai', sql.NVarChar(15), b.so_dien_thoai || '')
          .input('Email', sql.NVarChar(50), b.email || '')
          .input('MaPhongPhuTrach', sql.NVarChar(10), b.ma_phong_phu_trach || null)
          .execute('dbo.sp_QuanLyNhanVien');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async deleteNhanVien(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'DELETE')
          .input('MaNhanVien', sql.NVarChar(10), id)
          .execute('dbo.sp_QuanLyNhanVien');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async createNhanVienAccount(id) {
      const r = await pool.request().input('id', sql.NVarChar(10), id).query('SELECT * FROM dbo.NhanVien WHERE MaNhanVien = @id');
      if (!r.recordset[0]) throw new Error('Không tìm thấy nhân viên.');
      const ex = await pool.request().input('id', sql.NVarChar(10), id).query('SELECT * FROM dbo.TaiKhoan WHERE MaNhanVien = @id');
      if (ex.recordset[0]) {
        const err = new Error(`Nhân viên ${id} đã có tài khoản (${ex.recordset[0].TenDangNhap}).`);
        err.statusCode = 409;
        throw err;
      }
      const maTK = await nextId('TaiKhoan', 'MaTaiKhoan', 'TK', 3);
      const tenDN = id.toLowerCase();
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaTaiKhoan', sql.NVarChar(20), maTK)
          .input('TenDangNhap', sql.NVarChar(50), tenDN)
          .input('MatKhau', sql.NVarChar(100), tenDN)
          .input('VaiTro', sql.NVarChar(30), 'NhanVien')
          .input('TrangThai', sql.Bit, 1)
          .input('MaGiaoVien', sql.NVarChar(10), null)
          .input('MaNhanVien', sql.NVarChar(10), id)
          .execute('dbo.sp_QuanLyTaiKhoan');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
      return `Đã tạo tài khoản "${tenDN}" (mật khẩu: "${tenDN}").`;
    },

    async createTaiKhoan(b) {
      const ma = (b.ma_tai_khoan || '').trim() || await nextId('TaiKhoan', 'MaTaiKhoan', 'TK', 3);
      const un = b.ten_dang_nhap.trim();
      const pw = b.mat_khau && b.mat_khau !== '******' ? b.mat_khau : un;
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaTaiKhoan', sql.NVarChar(20), ma)
          .input('TenDangNhap', sql.NVarChar(50), un)
          .input('MatKhau', sql.NVarChar(100), pw)
          .input('VaiTro', sql.NVarChar(30), b.vai_tro || 'GiaoVien')
          .input('TrangThai', sql.Bit, taiKhoanStatusBit(b.trang_thai))
          .input('MaGiaoVien', sql.NVarChar(10), b.ma_giao_vien || null)
          .input('MaNhanVien', sql.NVarChar(10), b.ma_nhan_vien || null)
          .execute('dbo.sp_QuanLyTaiKhoan');
      } catch (err) {
        const msg = err.precedingErrors?.[0]?.message || err.message || '';
        const e = new Error(msg);
        e.statusCode = 400;
        throw e;
      }
    },
    async updateTaiKhoan(id, b) {
      const r = await pool.request().input('ma', sql.NVarChar(20), id).query('SELECT * FROM dbo.TaiKhoan WHERE MaTaiKhoan = @ma');
      const ex = r.recordset[0];
      if (!ex) throw new Error('Không tìm thấy tài khoản.');
      const pw = b.mat_khau && b.mat_khau !== '******' ? b.mat_khau : ex.MatKhau;
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'UPDATE')
          .input('MaTaiKhoan', sql.NVarChar(20), id)
          .input('TenDangNhap', sql.NVarChar(50), b.ten_dang_nhap)
          .input('MatKhau', sql.NVarChar(100), pw)
          .input('VaiTro', sql.NVarChar(30), b.vai_tro)
          .input('TrangThai', sql.Bit, taiKhoanStatusBit(b.trang_thai))
          .input('MaGiaoVien', sql.NVarChar(10), b.ma_giao_vien || null)
          .input('MaNhanVien', sql.NVarChar(10), b.ma_nhan_vien || null)
          .execute('dbo.sp_QuanLyTaiKhoan');
      } catch (err) {
        const msg = err.precedingErrors?.[0]?.message || err.message || '';
        const e = new Error(msg);
        e.statusCode = 400;
        throw e;
      }
    },
    async toggleLockTaiKhoan(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'TOGGLE_LOCK')
          .input('MaTaiKhoan', sql.NVarChar(20), id)
          .execute('dbo.sp_QuanLyTaiKhoan');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async deleteTaiKhoan(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'DELETE')
          .input('MaTaiKhoan', sql.NVarChar(20), id)
          .execute('dbo.sp_QuanLyTaiKhoan');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },

    async createMonHoc(b) {
      const ma = (b.ma_mon_hoc || '').trim() || await nextId('MonHoc', 'MaMonHoc', 'MH', 2);
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaMonHoc', sql.NVarChar(10), ma)
          .input('TenMonHoc', sql.NVarChar(50), b.ten_mon_hoc)
          .execute('dbo.sp_QuanLyMonHoc');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async updateMonHoc(id, b) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'UPDATE')
          .input('MaMonHoc', sql.NVarChar(10), id)
          .input('TenMonHoc', sql.NVarChar(50), b.ten_mon_hoc)
          .execute('dbo.sp_QuanLyMonHoc');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async deleteMonHoc(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'DELETE')
          .input('MaMonHoc', sql.NVarChar(10), id)
          .execute('dbo.sp_QuanLyMonHoc');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },

    async createBoMon(b) {
      const ma = (b.ma_bo_mon || '').trim() || await nextId('BoMon', 'MaBoMon', 'BM', 2);
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaBoMon', sql.NVarChar(12), ma)
          .input('TenBoMon', sql.NVarChar(50), b.ten_bo_mon)
          .input('ChuyenMon', sql.NVarChar(100), b.chuyen_mon || '')
          .execute('dbo.sp_QuanLyBoMon');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async updateBoMon(id, b) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'UPDATE')
          .input('MaBoMon', sql.NVarChar(12), id)
          .input('TenBoMon', sql.NVarChar(50), b.ten_bo_mon)
          .input('ChuyenMon', sql.NVarChar(100), b.chuyen_mon || '')
          .execute('dbo.sp_QuanLyBoMon');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async deleteBoMon(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'DELETE')
          .input('MaBoMon', sql.NVarChar(12), id)
          .execute('dbo.sp_QuanLyBoMon');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },

    async createLopHoc(b) {
      const ma = (b.ma_lop || '').trim() || await nextId('LopHoc', 'MaLop', 'L', 3);
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'INSERT')
          .input('MaLop', sql.NVarChar(10), ma)
          .input('TenLop', sql.NVarChar(50), b.ten_lop)
          .input('QuanSo', sql.Int, Number(b.quan_so || 40))
          .input('LopTruong', sql.NVarChar(50), b.lop_truong || '')
          .input('SoDienThoai', sql.NVarChar(15), b.so_dien_thoai || '')
          .execute('dbo.sp_QuanLyLopHoc');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async updateLopHoc(id, b) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'UPDATE')
          .input('MaLop', sql.NVarChar(10), id)
          .input('TenLop', sql.NVarChar(50), b.ten_lop)
          .input('QuanSo', sql.Int, Number(b.quan_so || 40))
          .input('LopTruong', sql.NVarChar(50), b.lop_truong || '')
          .input('SoDienThoai', sql.NVarChar(15), b.so_dien_thoai || '')
          .execute('dbo.sp_QuanLyLopHoc');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },
    async deleteLopHoc(id) {
      try {
        await pool.request()
          .input('Action', sql.NVarChar(20), 'DELETE')
          .input('MaLop', sql.NVarChar(10), id)
          .execute('dbo.sp_QuanLyLopHoc');
      } catch (err) {
        const e = new Error(err.precedingErrors?.[0]?.message || err.message);
        e.statusCode = 400; throw e;
      }
    },

    async computeStats(filters = {}) {
      const snap = await getAllSnapshot();
      const { maPhong = '', ngayTu = '', ngayDen = '', namHoc = '', hocKy = '' } = filters;
      const dtTu = parseDateFlexible(ngayTu);
      const dtDen = parseDateFlexible(ngayDen);

      const allRegs = snap.banDangKy.filter(r =>
        (!namHoc || r.nam_hoc === namHoc) &&
        (!hocKy || String(r.hoc_ky) === String(hocKy))
      );

      const allSessions = snap.lichPhong.filter(s => {
        if (maPhong && s.ma_phong !== maPhong) return false;
        if (namHoc && s.nam_hoc !== namHoc) return false;
        if (hocKy && String(s.hoc_ky) !== String(hocKy)) return false;
        if (dtTu || dtDen) {
          const sd = parseDateFlexible(s.ngay);
          if (sd) {
            if (dtTu && sd.getTime() < dtTu.getTime()) return false;
            if (dtDen && sd.getTime() > dtDen.getTime()) return false;
          }
        }
        return true;
      });

      const targetRooms = maPhong ? snap.phongThucHanh.filter(r => r.ma_phong === maPhong) : snap.phongThucHanh;
      const maxSlotsPerRoom = 12;

      const tkPhong = targetRooms.map(r => {
        const list = allSessions.filter(s => s.ma_phong === r.ma_phong);
        const soBuoiDaXep = list.length;
        const daSuDung = list.filter(s => s.trang_thai.startsWith('Đã sử dụng')).length;
        const huyDoi = list.filter(s => s.trang_thai.startsWith('Hủy')).length;
        const tongSoTiet = list.reduce((acc, s) => acc + (s.trang_thai.startsWith('Hủy') ? 0 : Number(s.tong_thoi_gian || 0)), 0);
        const pct = Math.min(100, Math.round((Math.max(soBuoiDaXep - huyDoi, 0) / maxSlotsPerRoom) * 100));
        return {
          ma_phong: r.ma_phong, ten_phong: r.ten_phong, suc_chua: r.suc_chua, trang_thai: r.trang_thai,
          so_buoi_da_xep: soBuoiDaXep, da_su_dung: daSuDung, huy_doi: huyDoi, tong_so_tiet: tongSoTiet,
          ty_le_su_dung: `${pct}%`, ty_le_num: pct
        };
      });

      const tkGiaoVien = snap.giaoVien.map(gv => {
        const regs = allRegs.filter(r => r.giao_vien === gv.ho_ten);
        const sessions = allSessions.filter(s => s.giao_vien === gv.ho_ten && !s.trang_thai.startsWith('Hủy'));
        const tongTiet = sessions.reduce((acc, s) => acc + Number(s.tong_thoi_gian || 0), 0);
        return {
          ma_giao_vien: gv.ma_giao_vien, ho_ten: gv.ho_ten, ten_bo_mon: gv.ten_bo_mon,
          so_don_dang_ky: regs.length, so_buoi_thuc_hanh: sessions.length, tong_so_tiet: tongTiet
        };
      });

      const tkNhanVien = snap.nhanVien.map(nv => {
        const prefix = `${nv.ma_nhan_vien} -`;
        const sessions = allSessions.filter(s => s.nhan_vien_phu_trach.startsWith(prefix) || s.nhan_vien_phu_trach.includes(nv.ho_ten));
        return {
          ma_nhan_vien: nv.ma_nhan_vien, ho_ten: nv.ho_ten, tong_buoi_phu_trach: sessions.length,
          da_hoan_thanh: sessions.filter(s => s.trang_thai.startsWith('Đã sử dụng')).length,
          chua_dien_ra: sessions.filter(s => s.trang_thai.startsWith('Chưa diễn ra')).length
        };
      });

      const tkBoMon = snap.boMon.map(bm => {
        const gvNames = new Set(snap.giaoVien.filter(g => g.ma_bo_mon === bm.ma_bo_mon).map(g => g.ho_ten));
        const regs = allRegs.filter(r => gvNames.has(r.giao_vien));
        const doneSessions = allSessions.filter(s => gvNames.has(s.giao_vien) && s.trang_thai.startsWith('Đã sử dụng'));
        return {
          ma_bo_mon: bm.ma_bo_mon,
          ten_bo_mon: bm.ten_bo_mon,
          so_don: regs.length,
          tong_buoi: doneSessions.length,
          tong_tiet: doneSessions.reduce((a, s) => a + Number(s.tong_thoi_gian || 0), 0)
        };
      });

      const readyRooms = snap.phongThucHanh.filter(r => r.trang_thai.startsWith('Sẵn sàng')).length;
      const pendingRegs = allRegs.filter(r => r.trang_thai.startsWith('Chờ duyệt')).length;
      const activeSessions = allSessions.filter(s => !s.trang_thai.startsWith('Hủy')).length;
      const avgPct = tkPhong.length > 0 ? (tkPhong.reduce((a, b) => a + b.ty_le_num, 0) / tkPhong.length).toFixed(1) : '0.0';

      return {
        kpi: {
          phongSanSang: `${readyRooms} / ${snap.phongThucHanh.length} phòng`,
          donChoDuyet: `${pendingRegs} đơn`,
          buoiThucHanh: `${activeSessions} buổi`,
          tyLeSuDungTB: `${avgPct}%`
        },
        tkPhong,
        tkGiaoVien,
        tkNhanVien,
        tkBoMon
      };
    },

    async runSqlCatalogItem(id) {
      const item = SQL_CATALOG.find(x => x.id === id);
      if (!item) throw new Error('Không tìm thấy câu SQL trong danh mục.');
      const queryText = item.runSql || item.sql;
      const res = await pool.request().query(queryText);
      const formatCell = (v) => {
        if (v instanceof Date) return formatDateVN(v);
        if (v === null || v === undefined) return '';
        return String(v);
      };
      const recordsets = Array.isArray(res.recordsets) ? res.recordsets : (res.recordset ? [res.recordset] : []);
      const tables = recordsets.map((rs, idx) => {
        const columns = rs.length > 0
          ? Object.keys(rs[0])
          : Object.keys(rs.columns || {});
        const rows = rs.map(row => {
          const obj = {};
          for (const col of columns) obj[col] = formatCell(row[col]);
          return obj;
        });
        return { title: recordsets.length > 1 ? `Bảng kết quả #${idx + 1}` : 'Bảng kết quả SQL Server', columns, rows };
      });
      return { engine: 'sqlserver', item, tables };
    }
  };
}

module.exports = { createSqlServerStore };
