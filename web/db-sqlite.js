const { ensureDb } = require('./db');
const { SQL_CATALOG } = require('./sql-catalog');

function pad2(n) { return String(n).padStart(2, '0'); }
function formatDateVN(date) { return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`; }
function formatDateTimeVN(date = new Date()) { return `${formatDateVN(date)} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`; }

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
function toVNDate(str) {
  const d = parseDateFlexible(str);
  return d ? formatDateVN(d) : String(str || '').trim();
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
    const s = String(raw || '').trim();
    if (Object.prototype.hasOwnProperty.call(WEEKDAY_MAP, s)) set.add(s);
  }
  return WEEKDAY_ORDER.filter(w => set.has(w));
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

function countSessionsInRange(ngayBatDauStr, ngayKetThucStr, thuTrongTuan) {
  const start = parseDateFlexible(ngayBatDauStr);
  const end = parseDateFlexible(ngayKetThucStr);
  if (!start || !end || end.getTime() < start.getTime()) return 0;
  const list = parseWeekdayList(thuTrongTuan);
  if (list.length === 0) return 0;
  const dowSet = new Set(list.map(w => WEEKDAY_MAP[w]));
  const cursor = new Date(start.getTime());
  let count = 0;
  while (cursor.getTime() <= end.getTime() && count < 120) {
    if (dowSet.has(cursor.getDay())) count++;
    cursor.setDate(cursor.getDate() + 1);
  }
  return count;
}

function validateScheduleRange(ngayBatDauStr, ngayKetThucStr, thuTrongTuan, tongSoBuoi) {
  const start = parseDateFlexible(ngayBatDauStr);
  const end = parseDateFlexible(ngayKetThucStr);
  if (!start || !end || start.getTime() > end.getTime()) return;
  const list = parseWeekdayList(thuTrongTuan);
  if (list.length === 0) {
    const e = new Error('Vui lòng chọn ít nhất 1 Thứ trong tuần hợp lệ!');
    e.statusCode = 400;
    throw e;
  }
  const label = list.join(', ');
  const maxBuoi = countSessionsInRange(start, end, list);
  if (maxBuoi <= 0) {
    const e = new Error(`Trong khoảng ${formatDateVN(start)} – ${formatDateVN(end)} không có ngày nào thuộc (${label}). Vui lòng chọn lại Thứ trong tuần phù hợp!`);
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
      dates.push(formatDateVN(cursor));
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return dates;
}

function createSqliteStore() {
  const db = ensureDb();

  function nextId(table, col, prefix, pad = 3) {
    const rows = db.prepare(`SELECT ${col} AS id FROM ${table}`).all();
    let max = 0;
    const re = new RegExp(`^${prefix}(\\d+)$`, 'i');
    for (const r of rows) {
      const m = re.exec(r.id || '');
      if (m) {
        const n = Number(m[1]);
        if (n > max) max = n;
      }
    }
    return `${prefix}${String(max + 1).padStart(pad, '0')}`;
  }

  function addAuditLog(maLichPhong, nguoiThucHien, hanhDong, noiDungCu, noiDungMoi) {
    const maLichSu = nextId('lich_su_thay_doi', 'ma_lich_su', 'LS', 3);
    db.prepare(`
      INSERT INTO lich_su_thay_doi (ma_lich_su, ma_lich_phong, nguoi_thuc_hien, hanh_dong, noi_dung_cu, noi_dung_moi, thoi_gian)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).run(maLichSu, maLichPhong, nguoiThucHien || 'system', hanhDong, noiDungCu, noiDungMoi, formatDateTimeVN());
  }

  function getRoomConflict(maPhong, ngayVN, tietBD, tietKT, excludeMaLich = null) {
    const rows = db.prepare(`
      SELECT * FROM lich_phong_thuc_hanh
      WHERE ma_phong = ? AND ngay = ? AND trang_thai NOT LIKE 'Hủy%'
        AND (? <= tiet_ket_thuc AND ? >= tiet_bat_dau)
    `).all(maPhong, ngayVN, tietBD, tietKT);
    return rows.find(r => r.ma_lich_phong !== excludeMaLich) || null;
  }

  function resolveEmployeeActor(actor) {
    if (!actor || actor.role !== 'NhanVien') return null;
    let maNV = actor.maHoSo || '';
    if (!maNV && actor.username) {
      const tk = db.prepare('SELECT ma_nhan_vien FROM tai_khoan WHERE LOWER(ten_dang_nhap) = LOWER(?)').get(actor.username);
      maNV = tk?.ma_nhan_vien || '';
    }
    if (!maNV) {
      const e = new Error('Không xác định được hồ sơ nhân viên đang đăng nhập.');
      e.statusCode = 403; throw e;
    }
    return db.prepare(`
      SELECT n.ma_nhan_vien, n.ho_ten, n.ma_phong_phu_trach, COALESCE(p.ten_phong, '') AS ten_phong_phu_trach
      FROM nhan_vien n LEFT JOIN phong_thuc_hanh p ON n.ma_phong_phu_trach = p.ma_phong
      WHERE n.ma_nhan_vien = ?
    `).get(maNV) || null;
  }

  function assertEmployeeOwnsRoom(actor, targetMaPhong) {
    const emp = resolveEmployeeActor(actor);
    if (!emp) return;
    if (!emp.ma_phong_phu_trach) {
      const e = new Error(`Nhân viên ${emp.ma_nhan_vien} (${emp.ho_ten}) chưa được phân công phụ trách phòng học nào nên không thể thao tác.`);
      e.statusCode = 403; throw e;
    }
    if (!targetMaPhong || emp.ma_phong_phu_trach !== targetMaPhong) {
      const e = new Error(`Bạn phụ trách phòng "${emp.ma_phong_phu_trach} - ${emp.ten_phong_phu_trach}", không có quyền thao tác trên bản đăng ký / lịch của phòng "${targetMaPhong || 'N/A'}"!`);
      e.statusCode = 403; throw e;
    }
  }

  function assertEmployeeSelf(actor, targetMaNV) {
    const emp = resolveEmployeeActor(actor);
    if (!emp) return;
    if (emp.ma_nhan_vien !== targetMaNV) {
      const e = new Error(`Bạn chỉ được phép xác nhận hoàn thành ca trực của chính mình (${emp.ma_nhan_vien} - ${emp.ho_ten})!`);
      e.statusCode = 403; throw e;
    }
  }

  function assertNotEmployee(actor, actionLabel = 'thao tác này') {
    if (actor && actor.role === 'NhanVien') {
      const e = new Error(`Nhân viên không có quyền thực hiện ${actionLabel} trực tiếp trên bản đăng ký của giáo viên.`);
      e.statusCode = 403; throw e;
    }
  }

  function getNotifications() {
    const pendingRegs = db.prepare("SELECT * FROM ban_dang_ky WHERE trang_thai LIKE 'Chờ duyệt%' ORDER BY ma_dang_ky DESC").all();
    const pendingCount = pendingRegs.length;
    const resetCount = db.prepare("SELECT COUNT(*) AS c FROM yeu_cau_quen_mk WHERE trang_thai = 'Chờ xử lý'").get().c;
    const maintenanceRooms = db.prepare("SELECT ma_phong, ten_phong FROM phong_thuc_hanh WHERE trang_thai LIKE 'Bảo trì%'").all();
    const upcomingCount = db.prepare("SELECT COUNT(*) AS c FROM lich_phong_thuc_hanh WHERE trang_thai LIKE 'Chưa diễn ra%'").get().c;
    const items = [];
    for (const r of pendingRegs) {
      if (r.trang_thai_xu_ly === 'CHO_GV_SUA') {
        items.push({
          type: 'danger',
          roles: ['GiaoVien'],
          giaoVien: r.giao_vien,
          targetMenu: 'ban-dang-ky',
          targetId: r.ma_dang_ky,
          text: `[Cần sửa đổi] Đơn ${r.ma_dang_ky} (${r.ten_mon_hoc} - ${r.ten_lop}): ${r.noi_dung_yeu_cau_sua || 'Vui lòng kiểm tra và chỉnh sửa thông tin đăng ký.'}`
        });
      } else if (r.trang_thai_xu_ly === 'DA_SUA_GUI_LAI') {
        items.push({
          type: 'info',
          roles: ['NhanVien'],
          targetMenu: 'xep-lich',
          targetId: r.ma_dang_ky,
          text: `Giáo viên ${r.giao_vien} đã sửa và gửi lại đơn ${r.ma_dang_ky} để kiểm tra xung đột.`
        });
      } else if (r.trang_thai_xu_ly === 'CHO_ADMIN_TU_CHOI') {
        items.push({
          type: 'danger',
          roles: ['TruongTrungTam'],
          targetMenu: 'duyet-lich',
          targetId: r.ma_dang_ky,
          text: `Nhân viên đề nghị từ chối đơn ${r.ma_dang_ky} (${r.giao_vien}): ${r.noi_dung_yeu_cau_sua || 'Đơn vi phạm chưa được khắc phục.'}`
        });
      }
    }
    if (resetCount > 0) items.push({ type: 'warning', roles: ['TruongTrungTam'], targetMenu: 'ql-tai-khoan', text: `Có ${resetCount} yêu cầu cấp lại mật khẩu đang chờ Trưởng trung tâm xử lý (xem mục Quản Lý Tài Khoản).` });
    if (pendingCount > 0) items.push({ type: 'warning', roles: ['TruongTrungTam', 'NhanVien'], text: `Có ${pendingCount} bản đăng ký đang chờ xử lý / duyệt.` });
    for (const r of maintenanceRooms) items.push({ type: 'danger', text: `${r.ten_phong} (${r.ma_phong}) đang ở trạng thái bảo trì.` });
    items.push({ type: 'info', text: `Hiện có ${upcomingCount} buổi thực hành sắp diễn ra trong lịch.` });
    return items;
  }

  function getAllSnapshot() {
    const regMeta = new Map();
    const banDangKy = db.prepare(`
      SELECT b.*,
             COALESCE((SELECT SUM(l.tong_thoi_gian) FROM lich_phong_thuc_hanh l WHERE l.ma_dang_ky = b.ma_dang_ky AND l.trang_thai LIKE 'Chưa diễn ra%'), 0) AS so_tiet_con_lai
      FROM ban_dang_ky b
      ORDER BY b.ma_dang_ky DESC
    `).all().map(r => {
      regMeta.set(r.ma_dang_ky, { nam_hoc: r.nam_hoc, hoc_ky: r.hoc_ky });
      return {
        ...r,
        so_tiet_con_lai: r.so_tiet_con_lai || 0,
        trang_thai_xu_ly: r.trang_thai_xu_ly || 'MOI',
        truong_loi: r.truong_loi ? String(r.truong_loi).split(',').map(s => s.trim()).filter(Boolean) : [],
        noi_dung_yeu_cau_sua: r.noi_dung_yeu_cau_sua || ''
      };
    });
    const lichPhong = db.prepare('SELECT * FROM lich_phong_thuc_hanh ORDER BY ma_lich_phong DESC').all().map(l => {
      const m = regMeta.get(l.ma_dang_ky) || {};
      return { ...l, nam_hoc: m.nam_hoc || '2025-2026', hoc_ky: m.hoc_ky || '1' };
    });
    return {
      boMon: db.prepare('SELECT * FROM bo_mon ORDER BY ma_bo_mon').all(),
      monHoc: db.prepare('SELECT * FROM mon_hoc ORDER BY ma_mon_hoc').all(),
      lopHoc: db.prepare('SELECT * FROM lop_hoc ORDER BY ma_lop').all(),
      phongThucHanh: db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY ma_phong').all(),
      giaoVien: db.prepare(`
        SELECT g.*, COALESCE(b.ten_bo_mon, '') AS ten_bo_mon
        FROM giao_vien g LEFT JOIN bo_mon b ON g.ma_bo_mon = b.ma_bo_mon
        ORDER BY g.ma_giao_vien
      `).all(),
      nhanVien: db.prepare(`
        SELECT n.*, COALESCE(p.ten_phong, '') AS ten_phong_phu_trach
        FROM nhan_vien n LEFT JOIN phong_thuc_hanh p ON n.ma_phong_phu_trach = p.ma_phong
        ORDER BY n.ma_nhan_vien
      `).all(),
      taiKhoan: db.prepare('SELECT ma_tai_khoan, ten_dang_nhap, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai FROM tai_khoan ORDER BY ma_tai_khoan').all(),
      banDangKy,
      lichPhong,
      lichSu: db.prepare('SELECT * FROM lich_su_thay_doi ORDER BY ma_lich_su DESC').all(),
      yeuCauQuenMK: db.prepare('SELECT * FROM yeu_cau_quen_mk ORDER BY id DESC').all(),
      notifications: getNotifications()
    };
  }

  function findAccountByUsername(username) {
    return db.prepare('SELECT * FROM tai_khoan WHERE LOWER(ten_dang_nhap) = LOWER(?)').get(String(username).trim()) || null;
  }

  function buildSessionFromAccount(tk) {
    let hoTen = tk.ten_dang_nhap;
    let profile = null;
    if (tk.vai_tro === 'GiaoVien' && tk.ma_giao_vien) {
      const gv = db.prepare(`
        SELECT g.*, b.ten_bo_mon FROM giao_vien g LEFT JOIN bo_mon b ON g.ma_bo_mon = b.ma_bo_mon
        WHERE g.ma_giao_vien = ?
      `).get(tk.ma_giao_vien);
      if (gv) { hoTen = gv.ho_ten; profile = gv; }
    } else if (tk.vai_tro === 'NhanVien' && tk.ma_nhan_vien) {
      const nv = db.prepare(`
        SELECT n.*, COALESCE(p.ten_phong, '') AS ten_phong_phu_trach
        FROM nhan_vien n LEFT JOIN phong_thuc_hanh p ON n.ma_phong_phu_trach = p.ma_phong
        WHERE n.ma_nhan_vien = ?
      `).get(tk.ma_nhan_vien);
      if (nv) { hoTen = nv.ho_ten; profile = nv; }
    } else {
      profile = {
        ma_tai_khoan: tk.ma_tai_khoan, ten_dang_nhap: tk.ten_dang_nhap,
        vai_tro: 'Trưởng trung tâm', ngay_tao: tk.ngay_tao, trang_thai: tk.trang_thai, don_vi: 'Học viện Kỹ thuật Quân sự'
      };
    }
    return {
      maTaiKhoan: tk.ma_tai_khoan, tenDangNhap: tk.ten_dang_nhap, hoTen, vaiTro: tk.vai_tro,
      maHoSo: tk.vai_tro === 'GiaoVien' ? tk.ma_giao_vien : (tk.vai_tro === 'NhanVien' ? tk.ma_nhan_vien : null),
      profile
    };
  }

  return {
    engine: 'sqlite',
    databaseName: 'itlab.db',
    async findAccountByUsername(u) { return findAccountByUsername(u); },
    async buildSessionFromAccount(tk) { return buildSessionFromAccount(tk); },
    async getAllSnapshot() { return getAllSnapshot(); },

    async createForgotPassword({ tenDangNhap, soDienThoai }) {
      const phone = assertValidPhone10(soDienThoai, 'Số điện thoại liên hệ');
      const tk = findAccountByUsername(tenDangNhap);
      if (!tk) throw new Error(`Không tìm thấy tài khoản "${tenDangNhap}".`);
      db.prepare('INSERT INTO yeu_cau_quen_mk (ten_dang_nhap, so_dien_thoai, thoi_gian, trang_thai) VALUES (?, ?, ?, ?)')
        .run(tk.ten_dang_nhap, phone, formatDateTimeVN(), 'Chờ xử lý');
    },
    async getForgotPasswordStatus({ tenDangNhap, soDienThoai }) {
      return db.prepare(`
        SELECT * FROM yeu_cau_quen_mk WHERE LOWER(ten_dang_nhap) = LOWER(?) AND so_dien_thoai = ?
        ORDER BY id DESC LIMIT 1
      `).get(tenDangNhap, soDienThoai) || null;
    },
    async resolveForgotPassword({ id, matKhauMoi, moKhoa, ghiChuAdmin }) {
      const reqRow = db.prepare('SELECT * FROM yeu_cau_quen_mk WHERE id = ?').get(id);
      if (!reqRow) throw new Error('Không tìm thấy yêu cầu.');
      const newPass = String(matKhauMoi || '').trim() || reqRow.ten_dang_nhap;
      const note = String(ghiChuAdmin || '').trim() || `Đã cấp lại mật khẩu mới (${newPass})`;
      db.exec('BEGIN');
      try {
        if (moKhoa) {
          db.prepare("UPDATE tai_khoan SET mat_khau = ?, trang_thai = 'Hoạt động (1)' WHERE LOWER(ten_dang_nhap) = LOWER(?)")
            .run(newPass, reqRow.ten_dang_nhap);
        } else {
          db.prepare('UPDATE tai_khoan SET mat_khau = ? WHERE LOWER(ten_dang_nhap) = LOWER(?)').run(newPass, reqRow.ten_dang_nhap);
        }
        db.prepare("UPDATE yeu_cau_quen_mk SET trang_thai = 'Đã cấp lại mật khẩu', ngay_xu_ly = ?, ghi_chu_admin = ? WHERE id = ?")
          .run(formatDateTimeVN(), note, id);
        db.exec('COMMIT');
      } catch (err) { db.exec('ROLLBACK'); throw err; }
      return reqRow.ten_dang_nhap;
    },

    async updateProfile({ vaiTro, maHoSo, hoTen, ngaySinh, gioiTinh, soDienThoai, email, maBoMon }) {
      const phone = assertValidPhone10(soDienThoai, 'Số điện thoại');
      if (vaiTro === 'GiaoVien' && maHoSo) {
        db.prepare('UPDATE giao_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ?, ma_bo_mon = ? WHERE ma_giao_vien = ?')
          .run(hoTen, toVNDate(ngaySinh), gioiTinh, phone, email, maBoMon || 'BM01', maHoSo);
      } else if (vaiTro === 'NhanVien' && maHoSo) {
        db.prepare('UPDATE nhan_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ? WHERE ma_nhan_vien = ?')
          .run(hoTen, toVNDate(ngaySinh), gioiTinh, phone, email, maHoSo);
      } else {
        throw new Error('Không thể cập nhật hồ sơ cho vai trò này.');
      }
      const tk = db.prepare('SELECT * FROM tai_khoan WHERE ma_giao_vien = ? OR ma_nhan_vien = ? LIMIT 1').get(maHoSo, maHoSo);
      return tk ? buildSessionFromAccount(tk) : null;
    },

    async getAvailableRooms({ ngay, tuNgay, denNgay, thu, tietBD, tietKT, sucChua, trangThai }) {
      const startStr = tuNgay || ngay;
      const endStr = denNgay || tuNgay || ngay;
      const checkDates = startStr ? generateCandidateDates(startStr, endStr, thu || '', 120) : [];
      const rooms = db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY ma_phong').all();
      return rooms.filter(r => {
        if (Number(r.suc_chua) < sucChua) return false;
        if (trangThai && trangThai !== 'Tất cả' && r.trang_thai !== trangThai) return false;
        if (!r.trang_thai.startsWith('Sẵn sàng')) return false;
        for (const d of checkDates) {
          if (getRoomConflict(r.ma_phong, d, tietBD, tietKT)) return false;
        }
        return true;
      });
    },

    async getRoomPeriodAvailability({ tuNgay, denNgay, thu, ca, sucChua = 0, trangThai = '', maPhong = '' }) {
      const checkDates = generateCandidateDates(tuNgay, denNgay || tuNgay, thu || '', 120);
      if (checkDates.length === 0) {
        const e = new Error('Không có ngày nào khớp Thứ đã chọn trong khoảng ngày này.');
        e.statusCode = 400; throw e;
      }
      const caParts = String(ca || 'SANG').toUpperCase().split(/[,;|]+/).map(s => s.trim()).filter(Boolean);
      const periods = [];
      if (caParts.includes('SANG') || caParts.length === 0) for (let p = 1; p <= 6; p++) periods.push(p);
      if (caParts.includes('CHIEU')) for (let p = 7; p <= 12; p++) periods.push(p);
      const dateSet = new Set(checkDates);
      const allSessions = db.prepare("SELECT * FROM lich_phong_thuc_hanh WHERE trang_thai NOT LIKE 'Hủy%'").all()
        .filter(s => dateSet.has(s.ngay));
      const allRooms = db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY ma_phong').all();
      const rooms = allRooms
        .filter(r => (!maPhong || r.ma_phong === maPhong) && Number(r.suc_chua) >= Number(sucChua || 0) && (!trangThai || trangThai === 'Tất cả' || r.trang_thai === trangThai))
        .map(r => {
          const rs = allSessions.filter(s => s.ma_phong === r.ma_phong);
          const slots = periods.map(tiet => {
            const hits = rs.filter(s => Number(s.tiet_bat_dau) <= tiet && Number(s.tiet_ket_thuc) >= tiet);
            return { tiet, busy: hits.length > 0, details: hits.map(h => `${h.ngay}: ${h.ten_lop} (${h.ten_mon_hoc})`) };
          });
          return { ma_phong: r.ma_phong, ten_phong: r.ten_phong, vi_tri: r.vi_tri || '', suc_chua: r.suc_chua, trang_thai: r.trang_thai, slots };
        });
      return { dates: checkDates, periods, rooms };
    },

    async createPhong(b) {
      const ma = (b.ma_phong || '').trim() || nextId('phong_thuc_hanh', 'ma_phong', 'PH', 2);
      db.prepare('INSERT INTO phong_thuc_hanh (ma_phong, ten_phong, vi_tri, suc_chua, trang_thai) VALUES (?, ?, ?, ?, ?)')
        .run(ma, b.ten_phong.trim(), b.vi_tri || '', Number(b.suc_chua || 40), b.trang_thai || 'Sẵn sàng (1)');
    },
    async updatePhong(id, b) {
      db.prepare('UPDATE phong_thuc_hanh SET ten_phong = ?, vi_tri = ?, suc_chua = ?, trang_thai = ? WHERE ma_phong = ?')
        .run(b.ten_phong, b.vi_tri, Number(b.suc_chua || 40), b.trang_thai, id);
    },
    async deletePhong(id) { db.prepare('DELETE FROM phong_thuc_hanh WHERE ma_phong = ?').run(id); },
    async maintenanceTransferRoom(id, b = {}) {
      const target = String(b.ma_phong_thay_the || '').trim();
      const dtStart = parseDateFlexible(b.tu_ngay) || new Date();
      if (!target) throw new Error('Vui lòng chọn phòng thay thế.');
      if (target === id) throw new Error('Phòng thay thế phải khác phòng đang bảo trì.');
      const tRoom = db.prepare('SELECT * FROM phong_thuc_hanh WHERE ma_phong = ?').get(target);
      if (!tRoom) throw new Error('Không tìm thấy phòng thay thế.');
      if (!tRoom.trang_thai.startsWith('Sẵn sàng')) throw new Error(`Phòng thay thế ${target} cũng đang bảo trì, không thể chuyển lịch sang.`);
      const upcoming = db.prepare("SELECT * FROM lich_phong_thuc_hanh WHERE ma_phong = ? AND trang_thai LIKE 'Chưa diễn ra%'").all(id)
        .filter(s => { const d = parseDateFlexible(s.ngay); return d && d.getTime() >= new Date(dtStart.getFullYear(), dtStart.getMonth(), dtStart.getDate()).getTime(); });
      for (const s of upcoming) {
        const reg = db.prepare('SELECT quan_so FROM ban_dang_ky WHERE ma_dang_ky = ?').get(s.ma_dang_ky);
        if (reg && Number(tRoom.suc_chua) < Number(reg.quan_so)) {
          const e = new Error(`Sức chứa phòng thay thế (${tRoom.suc_chua}) nhỏ hơn quân số lớp (${reg.quan_so} SV).`);
          e.statusCode = 409; throw e;
        }
        const c = getRoomConflict(target, s.ngay, s.tiet_bat_dau, s.tiet_ket_thuc, s.ma_lich_phong);
        if (c) {
          const e = new Error(`Phòng thay thế ${target} bị trùng lịch với ${c.ma_lich_phong} vào ${s.ngay} tiết ${c.tiet_bat_dau}-${c.tiet_ket_thuc}.`);
          e.statusCode = 409; throw e;
        }
      }
      db.exec('BEGIN');
      try {
        db.prepare("UPDATE phong_thuc_hanh SET trang_thai = 'Bảo trì (0)' WHERE ma_phong = ?").run(id);
        const upd = db.prepare('UPDATE lich_phong_thuc_hanh SET ma_phong = ?, ghi_chu = ? WHERE ma_lich_phong = ?');
        for (const s of upcoming) {
          upd.run(target, `Chuyển từ phòng ${id} do bảo trì`, s.ma_lich_phong);
          addAuditLog(s.ma_lich_phong, b.nguoi_thuc_hien || 'admin', 'Chuyển phòng bảo trì', `${id} | ${s.ngay}`, `${target} | ${s.ngay}`);
        }
        db.exec('COMMIT');
      } catch (err) { db.exec('ROLLBACK'); throw err; }
      return `Đã đặt phòng ${id} sang Bảo trì và chuyển ${upcoming.length} buổi sắp tới sang ${target}.`;
    },
    async suggestRoomsForRegistration({ maDangKy, ngay, _actor }) {
      const reg = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(maDangKy);
      if (!reg) throw new Error('Không tìm thấy bản đăng ký.');
      assertEmployeeOwnsRoom(_actor, reg.ma_phong_mong_muon);
      const ngayVN = toVNDate(ngay || reg.ngay_bat_dau);
      const m = /(\d+)\s*-\s*(\d+)/.exec(reg.tiet_mong_muon || '1 - 3');
      const tietBD = m ? Number(m[1]) : 1;
      const tietKT = m ? Number(m[2]) : 3;
      const rooms = db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY suc_chua ASC').all()
        .filter(r => r.trang_thai.startsWith('Sẵn sàng') && Number(r.suc_chua) >= Number(reg.quan_so) && !getRoomConflict(r.ma_phong, ngayVN, tietBD, tietKT))
        .map(r => ({
          ma_phong: r.ma_phong, ten_phong: r.ten_phong, vi_tri: r.vi_tri || '',
          suc_chua: r.suc_chua, so_cho_du: Number(r.suc_chua) - Number(reg.quan_so)
        }));
      return { ngay: ngayVN, rooms };
    },

    async createBanDangKy(b) {
      assertNotEmployee(b._actor, 'tạo mới');
      const ma = nextId('ban_dang_ky', 'ma_dang_ky', 'BDK', 3);
      const lop = db.prepare('SELECT * FROM lop_hoc WHERE ten_lop = ?').get(b.ten_lop);
      const quanSo = Number(b.quan_so || (lop ? lop.quan_so : 35));
      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      if (tietKT < tietBD) throw new Error('Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.');
      const dStart = parseDateFlexible(b.ngay_bat_dau);
      const dEnd = parseDateFlexible(b.ngay_ket_thuc);
      if (!dStart || !dEnd) throw new Error('Ngày bắt đầu và ngày kết thúc không hợp lệ (dd/mm/yyyy).');
      if (dStart.getTime() > dEnd.getTime()) throw new Error('Vi phạm ràng buộc ngày: Ngày bắt đầu không được lớn hơn ngày kết thúc!');
      const thuLabel = b.thu_trong_tuan || 'Thứ 2';
      const tongSoBuoi = Number(b.tong_so_buoi || 6);
      validateScheduleRange(b.ngay_bat_dau, b.ngay_ket_thuc, thuLabel, tongSoBuoi);
      db.prepare(`
        INSERT INTO ban_dang_ky (
          ma_dang_ky, nam_hoc, hoc_ky, giao_vien, ten_lop, quan_so, ten_mon_hoc,
          thu_trong_tuan, tiet_mong_muon, ngay_bat_dau, ngay_ket_thuc, tong_so_buoi,
          so_buoi_da_xep, trang_thai, ngay_dang_ky, ngay_duyet, ly_do_tu_choi
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'Chờ duyệt (0)', ?, '', '')
      `).run(
        ma, b.nam_hoc || '2025-2026', String(b.hoc_ky || '1'), b.giao_vien || 'Nguyễn Minh Anh',
        b.ten_lop, quanSo, b.ten_mon_hoc, thuLabel, `${tietBD} - ${tietKT}`,
        toVNDate(b.ngay_bat_dau), toVNDate(b.ngay_ket_thuc), tongSoBuoi, formatDateVN(new Date())
      );
      return ma;
    },
    async updateBanDangKy(id, b) {
      assertNotEmployee(b._actor, 'chỉnh sửa');
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      if (!existing.trang_thai.startsWith('Chờ duyệt')) throw new Error('Chỉ được sửa bản đăng ký đang ở trạng thái Chờ duyệt.');
      const lop = db.prepare('SELECT * FROM lop_hoc WHERE ten_lop = ?').get(b.ten_lop);
      const quanSo = Number(b.quan_so || (lop ? lop.quan_so : existing.quan_so));
      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      if (tietKT < tietBD) throw new Error('Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.');
      const dStart = parseDateFlexible(b.ngay_bat_dau || existing.ngay_bat_dau);
      const dEnd = parseDateFlexible(b.ngay_ket_thuc || existing.ngay_ket_thuc);
      if (dStart && dEnd && dStart.getTime() > dEnd.getTime()) {
        throw new Error('Vi phạm ràng buộc ngày: Ngày bắt đầu không được lớn hơn ngày kết thúc!');
      }
      const nextNbd = b.ngay_bat_dau || existing.ngay_bat_dau;
      const nextNkt = b.ngay_ket_thuc || existing.ngay_ket_thuc;
      const nextThu = b.thu_trong_tuan || existing.thu_trong_tuan;
      const nextTsb = Number(b.tong_so_buoi || existing.tong_so_buoi);
      validateScheduleRange(nextNbd, nextNkt, nextThu, nextTsb);
      const nextWorkflow = (existing.trang_thai_xu_ly === 'CHO_GV_SUA' || existing.trang_thai_xu_ly === 'CHO_ADMIN_TU_CHOI')
        ? 'DA_SUA_GUI_LAI'
        : (existing.trang_thai_xu_ly || 'MOI');
      db.prepare(`
        UPDATE ban_dang_ky SET nam_hoc = ?, hoc_ky = ?, ten_lop = ?, quan_so = ?, ten_mon_hoc = ?,
        thu_trong_tuan = ?, tiet_mong_muon = ?, ngay_bat_dau = ?, ngay_ket_thuc = ?, tong_so_buoi = ?,
        trang_thai_xu_ly = ?, truong_loi = '', noi_dung_yeu_cau_sua = ''
        WHERE ma_dang_ky = ?
      `).run(
        b.nam_hoc || existing.nam_hoc, String(b.hoc_ky || existing.hoc_ky),
        b.ten_lop || existing.ten_lop, quanSo, b.ten_mon_hoc || existing.ten_mon_hoc,
        nextThu, `${tietBD} - ${tietKT}`,
        toVNDate(nextNbd), toVNDate(nextNkt),
        nextTsb, nextWorkflow, id
      );
    },
    async deleteBanDangKy(id, actor) {
      assertNotEmployee(actor, 'xóa');
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      if (!existing.trang_thai.startsWith('Đã hủy') && !existing.trang_thai.startsWith('Từ chối')) {
        throw new Error('Chỉ được xóa bản đăng ký ở trạng thái Đã hủy hoặc Từ chối.');
      }
      const childCount = db.prepare('SELECT COUNT(*) AS c FROM lich_phong_thuc_hanh WHERE ma_dang_ky = ?').get(id).c;
      if (childCount > 0) throw new Error('Bản đăng ký này đã có buổi thực hành trong lịch, không thể xóa trực tiếp.');
      db.prepare('DELETE FROM ban_dang_ky WHERE ma_dang_ky = ?').run(id);
    },
    async actionBanDangKy(id, action, reason, actor) {
      assertNotEmployee(actor, 'duyệt / từ chối / hủy');
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      if (action === 'cancel') {
        db.prepare("UPDATE ban_dang_ky SET trang_thai = 'Đã hủy (3)', trang_thai_xu_ly = 'DA_XU_LY', truong_loi = '', noi_dung_yeu_cau_sua = '' WHERE ma_dang_ky = ?").run(id);
      } else if (action === 'approve') {
        if (existing.trang_thai_xu_ly === 'CHO_ADMIN_TU_CHOI') {
          const e = new Error('Đơn này đã được nhân viên gửi đề nghị từ chối (quá hạn / chưa khắc phục), không thể duyệt — chỉ được phép Từ chối.');
          e.statusCode = 400;
          throw e;
        }
        db.prepare("UPDATE ban_dang_ky SET trang_thai = 'Đã duyệt (1)', ngay_duyet = ?, ly_do_tu_choi = '', trang_thai_xu_ly = 'DA_XU_LY', truong_loi = '', noi_dung_yeu_cau_sua = '' WHERE ma_dang_ky = ?")
          .run(formatDateVN(new Date()), id);
      } else if (action === 'reject') {
        const r = String(reason || '').trim();
        if (!r) throw new Error('Vui lòng nhập lý do từ chối.');
        db.prepare("UPDATE ban_dang_ky SET trang_thai = 'Từ chối (2)', ngay_duyet = ?, ly_do_tu_choi = ?, trang_thai_xu_ly = 'DA_XU_LY', truong_loi = '', noi_dung_yeu_cau_sua = '' WHERE ma_dang_ky = ?")
          .run(formatDateVN(new Date()), r, id);
      }
    },
    async requestRevisionBanDangKy(id, b = {}) {
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      assertEmployeeOwnsRoom(b._actor, existing.ma_phong_mong_muon || existing.ma_phong);
      if (!existing.trang_thai.startsWith('Chờ duyệt')) {
        const e = new Error('Chỉ được gửi yêu cầu sửa đổi cho đơn đang Chờ duyệt.');
        e.statusCode = 400;
        throw e;
      }
      const fields = Array.isArray(b.truong_loi)
        ? b.truong_loi.map(s => String(s).trim()).filter(Boolean).join(',')
        : String(b.truong_loi || '').trim();
      const note = String(b.noi_dung_yeu_cau_sua || '').trim() || 'Đơn đăng ký có thông tin vi phạm/xung đột, vui lòng sửa lại.';
      db.prepare("UPDATE ban_dang_ky SET trang_thai_xu_ly = 'CHO_GV_SUA', truong_loi = ?, noi_dung_yeu_cau_sua = ? WHERE ma_dang_ky = ?")
        .run(fields || 'ngay_bat_dau,ngay_ket_thuc', note, id);
    },
    async requestRejectBanDangKy(id, b = {}) {
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) throw new Error('Không tìm thấy bản đăng ký.');
      assertEmployeeOwnsRoom(b._actor, existing.ma_phong_mong_muon || existing.ma_phong);
      if (!existing.trang_thai.startsWith('Chờ duyệt')) {
        const e = new Error('Chỉ được gửi yêu cầu từ chối cho đơn đang Chờ duyệt.');
        e.statusCode = 400;
        throw e;
      }
      if ((existing.trang_thai_xu_ly || 'MOI') !== 'CHO_GV_SUA') {
        const e = new Error('Chỉ được gửi yêu cầu từ chối sau khi đã gửi yêu cầu sửa đổi cho giáo viên.');
        e.statusCode = 400;
        throw e;
      }
      const note = String(b.noi_dung_yeu_cau_sua || existing.noi_dung_yeu_cau_sua || '').trim()
        || 'Giáo viên chưa điều chỉnh lại lịch phù hợp, đề nghị Trưởng trung tâm từ chối đơn.';
      db.prepare("UPDATE ban_dang_ky SET trang_thai_xu_ly = 'CHO_ADMIN_TU_CHOI', noi_dung_yeu_cau_sua = ? WHERE ma_dang_ky = ?")
        .run(note, id);
    },

    async checkScheduleConflicts(b) {
      const reg = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(b.ma_dang_ky);
      if (!reg) throw new Error('Vui lòng chọn bản đăng ký.');
      assertEmployeeOwnsRoom(b._actor, reg.ma_phong_mong_muon || b.ma_phong);
      const room = db.prepare('SELECT * FROM phong_thuc_hanh WHERE ma_phong = ?').get(b.ma_phong);
      if (!room) throw new Error('Không tìm thấy phòng thực hành.');
      const warnings = [];
      const conflictFields = new Set();
      if (reg.trang_thai.startsWith('Từ chối') || reg.trang_thai.startsWith('Đã hủy')) {
        warnings.push(`Đơn ${reg.ma_dang_ky} đang ở trạng thái ${reg.trang_thai}, không cần xếp lịch.`);
      }
      if (!room.trang_thai.startsWith('Sẵn sàng')) warnings.push(`Phòng ${room.ten_phong} đang ở trạng thái ${room.trang_thai}.`);
      if (Number(room.suc_chua) < Number(reg.quan_so)) {
        warnings.push(`Sức chứa phòng (${room.suc_chua}) nhỏ hơn quân số lớp (${reg.quan_so} SV).`);
        conflictFields.add('ten_lop');
      }
      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      if (tietKT < tietBD) {
        warnings.push('Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.');
        conflictFields.add('tiet_bat_dau');
        conflictFields.add('tiet_ket_thuc');
      }
      const requestedBuoi = Number(b.so_buoi_can_xep || reg.tong_so_buoi);
      const dates = generateCandidateDates(b.ngay_bat_dau || reg.ngay_bat_dau, b.ngay_ket_thuc || reg.ngay_ket_thuc, reg.thu_trong_tuan, requestedBuoi);
      if (dates.length === 0) {
        warnings.push(`Khoảng ngày đã chọn không có ngày ${reg.thu_trong_tuan} nào để xếp lịch.`);
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('thu_trong_tuan');
      } else if (requestedBuoi > dates.length) {
        warnings.push(`Khoảng ngày đã chọn chỉ có tối đa ${dates.length} buổi ${reg.thu_trong_tuan}, không đủ ${requestedBuoi} buổi yêu cầu.`);
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('tong_so_buoi');
      }
      const conflicts = [];
      for (const d of dates) {
        const c = getRoomConflict(room.ma_phong, d, tietBD, tietKT);
        if (c) conflicts.push(`${d} (${c.ma_lich_phong}: ${c.ten_lop}${c.ma_dang_ky === reg.ma_dang_ky ? ' (đã xếp cho chính đơn này)' : ''})`);
      }
      if (conflicts.length > 0) {
        warnings.push(`Trùng lịch phòng ${room.ma_phong} vào: ${conflicts.join(', ')}.`);
        conflictFields.add('ngay_bat_dau');
        conflictFields.add('ngay_ket_thuc');
        conflictFields.add('thu_trong_tuan');
        conflictFields.add('tiet_bat_dau');
        conflictFields.add('tiet_ket_thuc');
      }
      if (warnings.length > 0 && conflictFields.size === 0) {
        conflictFields.add('thu_trong_tuan');
        conflictFields.add('tiet_bat_dau');
        conflictFields.add('tiet_ket_thuc');
      }
      const valid = warnings.length === 0;
      return {
        valid,
        message: valid
          ? `Hợp lệ: Phòng ${room.ten_phong} sẵn sàng, đủ sức chứa (${room.suc_chua} >= ${reg.quan_so}), không trùng tiết cho ${dates.length} buổi.`
          : warnings.join(' '),
        conflictFields: [...conflictFields],
        candidateDates: dates
      };
    },

    async generateSchedule(b) {
      const reg = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(b.ma_dang_ky);
      if (!reg) throw new Error('Vui lòng chọn bản đăng ký.');
      assertEmployeeOwnsRoom(b._actor, reg.ma_phong_mong_muon || b.ma_phong);
      if (reg.trang_thai.startsWith('Từ chối') || reg.trang_thai.startsWith('Đã hủy')) {
        throw new Error(`Không thể xếp lịch cho đơn đang ở trạng thái ${reg.trang_thai}.`);
      }
      const dStart = parseDateFlexible(b.ngay_bat_dau || reg.ngay_bat_dau);
      const dEnd = parseDateFlexible(b.ngay_ket_thuc || reg.ngay_ket_thuc);
      if (dStart && dEnd && dStart.getTime() > dEnd.getTime()) {
        throw new Error(`Vi phạm: Ngày bắt đầu (${formatDateVN(dStart)}) lớn hơn ngày kết thúc (${formatDateVN(dEnd)}).`);
      }
      const room = db.prepare('SELECT * FROM phong_thuc_hanh WHERE ma_phong = ?').get(b.ma_phong);
      if (!room) throw new Error('Vui lòng chọn phòng.');
      if (!room.trang_thai.startsWith('Sẵn sàng')) throw new Error(`Phòng ${room.ten_phong} đang bảo trì, không thể xếp lịch.`);
      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      const tongTG = tietKT - tietBD + 1;
      if (tongTG <= 0) throw new Error('Khoảng tiết học không hợp lệ.');
      const requestedBuoi = Number(b.so_buoi_can_xep || reg.tong_so_buoi);
      const dates = generateCandidateDates(b.ngay_bat_dau || reg.ngay_bat_dau, b.ngay_ket_thuc || reg.ngay_ket_thuc, reg.thu_trong_tuan, requestedBuoi);
      if (dates.length === 0) {
        const e = new Error(`Khoảng ngày đã chọn không có ngày ${reg.thu_trong_tuan} nào để sinh lịch.`);
        e.statusCode = 400;
        throw e;
      }
      if (requestedBuoi > dates.length) {
        const e = new Error(`Khoảng ngày đã chọn chỉ có tối đa ${dates.length} buổi ${reg.thu_trong_tuan}, không thể sinh ${requestedBuoi} buổi.`);
        e.statusCode = 400;
        throw e;
      }
      for (const d of dates) {
        const c = getRoomConflict(room.ma_phong, d, tietBD, tietKT);
        if (c) { const e = new Error(`Xung đột lịch vào ngày ${d} với ${c.ma_lich_phong} (${c.ten_lop}).`); e.statusCode = 409; throw e; }
      }
      const ins = db.prepare(`
        INSERT INTO lich_phong_thuc_hanh (
          ma_lich_phong, ma_dang_ky, ngay, tiet_bat_dau, tiet_ket_thuc, tong_thoi_gian,
          ma_phong, ten_lop, ten_mon_hoc, giao_vien, nhan_vien_phu_trach, trang_thai, ghi_chu
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Chưa diễn ra (0)', '')
      `);
      const nvRow = db.prepare(`
        SELECT ma_nhan_vien, ho_ten FROM nhan_vien WHERE ma_phong_phu_trach = ? ORDER BY ma_nhan_vien LIMIT 1
      `).get(room.ma_phong);
      const assignedStaff = nvRow ? `${nvRow.ma_nhan_vien} - ${nvRow.ho_ten}` : (b.nhan_vien_phu_trach || 'NV001 - Nguyễn Văn An');
      const createdIds = [];
      db.exec('BEGIN');
      try {
        for (const d of dates) {
          const maLP = nextId('lich_phong_thuc_hanh', 'ma_lich_phong', 'LP', 3);
          ins.run(maLP, reg.ma_dang_ky, d, tietBD, tietKT, tongTG, room.ma_phong, reg.ten_lop, reg.ten_mon_hoc, reg.giao_vien, assignedStaff);
          createdIds.push(maLP);
          addAuditLog(maLP, b.nguoi_thuc_hien || 'nv1', 'Xếp lịch', '(Chưa xếp)', `${room.ma_phong} | ${d} | Tiết ${tietBD}-${tietKT}`);
        }
        const totalScheduled = db.prepare("SELECT COUNT(*) AS c FROM lich_phong_thuc_hanh WHERE ma_dang_ky = ? AND trang_thai NOT LIKE 'Hủy%'").get(reg.ma_dang_ky).c;
        db.prepare('UPDATE ban_dang_ky SET so_buoi_da_xep = ? WHERE ma_dang_ky = ?').run(totalScheduled, reg.ma_dang_ky);
        db.exec('COMMIT');
      } catch (err) { db.exec('ROLLBACK'); throw err; }
      return createdIds;
    },

    async updateLichStatus(id, b) {
      const existing = db.prepare('SELECT * FROM lich_phong_thuc_hanh WHERE ma_lich_phong = ?').get(id);
      if (!existing) throw new Error('Không tìm thấy lịch phòng.');
      assertEmployeeOwnsRoom(b._actor, existing.ma_phong_mong_muon || existing.ma_phong);
      const newStatus = b.trang_thai || existing.trang_thai;
      const newNote = b.ghi_chu !== undefined ? b.ghi_chu : existing.ghi_chu;
      db.prepare('UPDATE lich_phong_thuc_hanh SET trang_thai = ?, ghi_chu = ? WHERE ma_lich_phong = ?').run(newStatus, newNote, id);
      if (newStatus !== existing.trang_thai) addAuditLog(id, b.nguoi_thuc_hien || 'nv1', 'Cập nhật trạng thái', existing.trang_thai, newStatus);
    },
    async rescheduleLich(id, b) {
      const existing = db.prepare('SELECT * FROM lich_phong_thuc_hanh WHERE ma_lich_phong = ?').get(id);
      if (!existing) throw new Error('Không tìm thấy lịch phòng.');
      assertEmployeeOwnsRoom(b._actor, existing.ma_phong_mong_muon || existing.ma_phong);
      const newPhong = b.ma_phong || existing.ma_phong;
      const newNgay = toVNDate(b.ngay || existing.ngay);
      const newBD = Number(b.tiet_bat_dau || existing.tiet_bat_dau);
      const newKT = Number(b.tiet_ket_thuc || existing.tiet_ket_thuc);
      if (newKT < newBD) throw new Error('Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.');
      const conflict = getRoomConflict(newPhong, newNgay, newBD, newKT, id);
      if (conflict) {
        const err = new Error(`Phòng ${newPhong} bị trùng lịch với ${conflict.ma_lich_phong} (${conflict.ten_lop}) vào ${newNgay} tiết ${conflict.tiet_bat_dau}-${conflict.tiet_ket_thuc}.`);
        err.statusCode = 409; throw err;
      }
      const oldDesc = `${existing.ma_phong} | ${existing.ngay} | Tiết ${existing.tiet_bat_dau}-${existing.tiet_ket_thuc}`;
      const newDesc = `${newPhong} | ${newNgay} | Tiết ${newBD}-${newKT}`;
      db.prepare(`
        UPDATE lich_phong_thuc_hanh
        SET ma_phong = ?, ngay = ?, tiet_bat_dau = ?, tiet_ket_thuc = ?, tong_thoi_gian = ?,
            trang_thai = ?, ghi_chu = ?
        WHERE ma_lich_phong = ?
      `).run(newPhong, newNgay, newBD, newKT, newKT - newBD + 1, b.trang_thai || existing.trang_thai, b.ghi_chu !== undefined ? b.ghi_chu : existing.ghi_chu, id);
      addAuditLog(id, b.nguoi_thuc_hien || 'nv1', 'Dời lịch', oldDesc, newDesc);
    },
    async confirmDaySessions(b = {}) {
      const ngayVN = toVNDate(b.ngay);
      const maNV = String(b.nhan_vien_phu_trach || '').split(' - ')[0].trim();
      if (!ngayVN || !maNV) throw new Error('Vui lòng chọn Ngày và Nhân viên phụ trách.');
      assertEmployeeSelf(b._actor, maNV);
      const rows = db.prepare("SELECT * FROM lich_phong_thuc_hanh WHERE ngay = ? AND nhan_vien_phu_trach LIKE ? AND trang_thai LIKE 'Chưa diễn ra%'")
        .all(ngayVN, `${maNV} -%`);
      const upd = db.prepare("UPDATE lich_phong_thuc_hanh SET trang_thai = 'Đã sử dụng (1)' WHERE ma_lich_phong = ?");
      for (const s of rows) {
        upd.run(s.ma_lich_phong);
        addAuditLog(s.ma_lich_phong, b.nguoi_thuc_hien || 'nv1', 'Xác nhận hoàn thành theo ngày', 'Chưa diễn ra (0)', 'Đã sử dụng (1)');
      }
      return { count: rows.length, message: `Đã xác nhận hoàn thành ${rows.length} buổi cho nhân viên ${maNV} ngày ${ngayVN}.` };
    },

    async createGiaoVien(b) {
      const phone = assertValidPhone10(b.so_dien_thoai, 'Số điện thoại giáo viên');
      const ma = (b.ma_giao_vien || '').trim() || nextId('giao_vien', 'ma_giao_vien', 'GV', 3);
      db.prepare('INSERT INTO giao_vien (ma_giao_vien, ho_ten, ngay_sinh, gioi_tinh, so_dien_thoai, email, ma_bo_mon) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(ma, b.ho_ten.trim(), toVNDate(b.ngay_sinh), b.gioi_tinh || 'Nam', phone, b.email || '', b.ma_bo_mon || 'BM01');
    },
    async updateGiaoVien(id, b) {
      const phone = assertValidPhone10(b.so_dien_thoai, 'Số điện thoại giáo viên');
      db.prepare('UPDATE giao_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ?, ma_bo_mon = ? WHERE ma_giao_vien = ?')
        .run(b.ho_ten, toVNDate(b.ngay_sinh), b.gioi_tinh, phone, b.email, b.ma_bo_mon, id);
    },
    async deleteGiaoVien(id) { db.prepare('DELETE FROM giao_vien WHERE ma_giao_vien = ?').run(id); },
    async createGiaoVienAccount(id) {
      const gv = db.prepare('SELECT * FROM giao_vien WHERE ma_giao_vien = ?').get(id);
      if (!gv) throw new Error('Không tìm thấy giáo viên.');
      const ex = db.prepare('SELECT * FROM tai_khoan WHERE ma_giao_vien = ?').get(id);
      if (ex) { const e = new Error(`Giáo viên ${id} đã có tài khoản (${ex.ten_dang_nhap}).`); e.statusCode = 409; throw e; }
      const maTK = nextId('tai_khoan', 'ma_tai_khoan', 'TK', 3);
      const tenDN = id.toLowerCase();
      db.prepare("INSERT INTO tai_khoan (ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai) VALUES (?, ?, ?, 'GiaoVien', '', ?, ?, 'Hoạt động (1)')")
        .run(maTK, tenDN, tenDN, id, formatDateVN(new Date()));
      return `Đã tạo tài khoản "${tenDN}" (mật khẩu mặc định: "${tenDN}").`;
    },

    async createNhanVien(b) {
      const phone = assertValidPhone10(b.so_dien_thoai, 'Số điện thoại nhân viên');
      const ma = (b.ma_nhan_vien || '').trim() || nextId('nhan_vien', 'ma_nhan_vien', 'NV', 3);
      const mp = String(b.ma_phong_phu_trach || '').trim();
      if (mp && db.prepare('SELECT 1 FROM nhan_vien WHERE ma_phong_phu_trach = ?').get(mp)) {
        const e = new Error('Phòng học này đã có nhân viên khác phụ trách! Mỗi phòng học chỉ do 1 nhân viên phụ trách.');
        e.statusCode = 400; throw e;
      }
      db.prepare('INSERT INTO nhan_vien (ma_nhan_vien, ho_ten, ngay_sinh, gioi_tinh, so_dien_thoai, email, ma_phong_phu_trach) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(ma, b.ho_ten.trim(), toVNDate(b.ngay_sinh), b.gioi_tinh || 'Nam', phone, b.email || '', mp);
    },
    async updateNhanVien(id, b) {
      const phone = assertValidPhone10(b.so_dien_thoai, 'Số điện thoại nhân viên');
      const mp = String(b.ma_phong_phu_trach || '').trim();
      if (mp && db.prepare('SELECT 1 FROM nhan_vien WHERE ma_phong_phu_trach = ? AND ma_nhan_vien <> ?').get(mp, id)) {
        const e = new Error('Phòng học này đã có nhân viên khác phụ trách! Mỗi phòng học chỉ do 1 nhân viên phụ trách.');
        e.statusCode = 400; throw e;
      }
      db.prepare('UPDATE nhan_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ?, ma_phong_phu_trach = ? WHERE ma_nhan_vien = ?')
        .run(b.ho_ten, toVNDate(b.ngay_sinh), b.gioi_tinh, phone, b.email, mp, id);
    },
    async deleteNhanVien(id) { db.prepare('DELETE FROM nhan_vien WHERE ma_nhan_vien = ?').run(id); },
    async createNhanVienAccount(id) {
      const nv = db.prepare('SELECT * FROM nhan_vien WHERE ma_nhan_vien = ?').get(id);
      if (!nv) throw new Error('Không tìm thấy nhân viên.');
      const ex = db.prepare('SELECT * FROM tai_khoan WHERE ma_nhan_vien = ?').get(id);
      if (ex) { const e = new Error(`Nhân viên ${id} đã có tài khoản (${ex.ten_dang_nhap}).`); e.statusCode = 409; throw e; }
      const maTK = nextId('tai_khoan', 'ma_tai_khoan', 'TK', 3);
      const tenDN = id.toLowerCase();
      db.prepare("INSERT INTO tai_khoan (ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai) VALUES (?, ?, ?, 'NhanVien', ?, '', ?, 'Hoạt động (1)')")
        .run(maTK, tenDN, tenDN, id, formatDateVN(new Date()));
      return `Đã tạo tài khoản "${tenDN}" (mật khẩu mặc định: "${tenDN}").`;
    },

    async createTaiKhoan(b) {
      const ma = (b.ma_tai_khoan || '').trim() || nextId('tai_khoan', 'ma_tai_khoan', 'TK', 3);
      const un = b.ten_dang_nhap.trim();
      db.prepare('INSERT INTO tai_khoan (ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
        .run(ma, un, b.mat_khau && b.mat_khau !== '******' ? b.mat_khau : un, b.vai_tro || 'GiaoVien', b.ma_nhan_vien || '', b.ma_giao_vien || '', toVNDate(b.ngay_tao) || formatDateVN(new Date()), b.trang_thai || 'Hoạt động (1)');
    },
    async updateTaiKhoan(id, b) {
      const ex = db.prepare('SELECT * FROM tai_khoan WHERE ma_tai_khoan = ?').get(id);
      if (!ex) throw new Error('Không tìm thấy tài khoản.');
      const nextPass = b.mat_khau && b.mat_khau !== '******' ? b.mat_khau : ex.mat_khau;
      db.prepare('UPDATE tai_khoan SET ten_dang_nhap = ?, mat_khau = ?, vai_tro = ?, ma_nhan_vien = ?, ma_giao_vien = ?, trang_thai = ? WHERE ma_tai_khoan = ?')
        .run(b.ten_dang_nhap, nextPass, b.vai_tro, b.ma_nhan_vien || '', b.ma_giao_vien || '', b.trang_thai, id);
    },
    async toggleLockTaiKhoan(id) {
      const tk = db.prepare('SELECT * FROM tai_khoan WHERE ma_tai_khoan = ?').get(id);
      if (!tk) throw new Error('Không tìm thấy tài khoản.');
      const nextStatus = tk.trang_thai.startsWith('Hoạt động') ? 'Tạm khóa (0)' : 'Hoạt động (1)';
      db.prepare('UPDATE tai_khoan SET trang_thai = ? WHERE ma_tai_khoan = ?').run(nextStatus, id);
    },
    async deleteTaiKhoan(id) {
      if (id === 'TK000') throw new Error('Không thể xóa tài khoản quản trị mặc định.');
      db.prepare('DELETE FROM tai_khoan WHERE ma_tai_khoan = ?').run(id);
    },

    async createMonHoc(b) {
      const ma = (b.ma_mon_hoc || '').trim() || nextId('mon_hoc', 'ma_mon_hoc', 'MH', 2);
      db.prepare('INSERT INTO mon_hoc (ma_mon_hoc, ten_mon_hoc) VALUES (?, ?)').run(ma, b.ten_mon_hoc);
    },
    async updateMonHoc(id, b) { db.prepare('UPDATE mon_hoc SET ten_mon_hoc = ? WHERE ma_mon_hoc = ?').run(b.ten_mon_hoc, id); },
    async deleteMonHoc(id) { db.prepare('DELETE FROM mon_hoc WHERE ma_mon_hoc = ?').run(id); },

    async createBoMon(b) {
      const ma = (b.ma_bo_mon || '').trim() || nextId('bo_mon', 'ma_bo_mon', 'BM', 2);
      db.prepare('INSERT INTO bo_mon (ma_bo_mon, ten_bo_mon, chuyen_mon) VALUES (?, ?, ?)').run(ma, b.ten_bo_mon, b.chuyen_mon || '');
    },
    async updateBoMon(id, b) { db.prepare('UPDATE bo_mon SET ten_bo_mon = ?, chuyen_mon = ? WHERE ma_bo_mon = ?').run(b.ten_bo_mon, b.chuyen_mon || '', id); },
    async deleteBoMon(id) { db.prepare('DELETE FROM bo_mon WHERE ma_bo_mon = ?').run(id); },

    async createLopHoc(b) {
      const phone = assertValidPhone10(b.so_dien_thoai, 'Số điện thoại lớp');
      const ma = (b.ma_lop || '').trim() || nextId('lop_hoc', 'ma_lop', 'L', 3);
      db.prepare('INSERT INTO lop_hoc (ma_lop, ten_lop, quan_so, lop_truong, so_dien_thoai) VALUES (?, ?, ?, ?, ?)')
        .run(ma, b.ten_lop, Number(b.quan_so || 40), b.lop_truong || '', phone);
    },
    async updateLopHoc(id, b) {
      const phone = assertValidPhone10(b.so_dien_thoai, 'Số điện thoại lớp');
      db.prepare('UPDATE lop_hoc SET ten_lop = ?, quan_so = ?, lop_truong = ?, so_dien_thoai = ? WHERE ma_lop = ?')
        .run(b.ten_lop, Number(b.quan_so || 40), b.lop_truong || '', phone, id);
    },
    async deleteLopHoc(id) { db.prepare('DELETE FROM lop_hoc WHERE ma_lop = ?').run(id); },

    async computeStats(filters = {}) {
      const { maPhong = '', ngayTu = '', ngayDen = '', namHoc = '', hocKy = '' } = filters;
      const dtTu = parseDateFlexible(ngayTu);
      const dtDen = parseDateFlexible(ngayDen);
      const allRooms = db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY ma_phong').all();
      const allRegsRaw = db.prepare('SELECT * FROM ban_dang_ky').all();
      const regMap = new Map(allRegsRaw.map(r => [r.ma_dang_ky, r]));
      const allRegs = allRegsRaw.filter(r =>
        (!namHoc || r.nam_hoc === namHoc) &&
        (!hocKy || String(r.hoc_ky) === String(hocKy))
      );
      const allSessionsRaw = db.prepare('SELECT * FROM lich_phong_thuc_hanh').all();
      const allSessions = allSessionsRaw.filter(s => {
        const parent = regMap.get(s.ma_dang_ky) || {};
        if (maPhong && s.ma_phong !== maPhong) return false;
        if (namHoc && parent.nam_hoc !== namHoc) return false;
        if (hocKy && String(parent.hoc_ky) !== String(hocKy)) return false;
        if (dtTu || dtDen) {
          const sd = parseDateFlexible(s.ngay);
          if (sd) {
            if (dtTu && sd.getTime() < dtTu.getTime()) return false;
            if (dtDen && sd.getTime() > dtDen.getTime()) return false;
          }
        }
        return true;
      });
      const targetRooms = maPhong ? allRooms.filter(r => r.ma_phong === maPhong) : allRooms;
      const maxSlotsPerRoom = 12;
      const tkPhong = targetRooms.map(r => {
        const list = allSessions.filter(s => s.ma_phong === r.ma_phong);
        const soBuoiDaXep = list.length;
        const daSuDung = list.filter(s => s.trang_thai.startsWith('Đã sử dụng')).length;
        const huyDoi = list.filter(s => s.trang_thai.startsWith('Hủy')).length;
        const tongSoTiet = list.reduce((acc, s) => acc + (s.trang_thai.startsWith('Hủy') ? 0 : Number(s.tong_thoi_gian || 0)), 0);
        const pct = Math.min(100, Math.round((Math.max(soBuoiDaXep - huyDoi, 0) / maxSlotsPerRoom) * 100));
        return { ma_phong: r.ma_phong, ten_phong: r.ten_phong, suc_chua: r.suc_chua, trang_thai: r.trang_thai, so_buoi_da_xep: soBuoiDaXep, da_su_dung: daSuDung, huy_doi: huyDoi, tong_so_tiet: tongSoTiet, ty_le_su_dung: `${pct}%`, ty_le_num: pct };
      });
      const giaoVienList = db.prepare('SELECT g.*, COALESCE(b.ten_bo_mon, \'\') AS ten_bo_mon FROM giao_vien g LEFT JOIN bo_mon b ON g.ma_bo_mon = b.ma_bo_mon ORDER BY g.ma_giao_vien').all();
      const tkGiaoVien = giaoVienList.map(gv => {
        const regs = allRegs.filter(r => r.giao_vien === gv.ho_ten);
        const sessions = allSessions.filter(s => s.giao_vien === gv.ho_ten && !s.trang_thai.startsWith('Hủy'));
        return { ma_giao_vien: gv.ma_giao_vien, ho_ten: gv.ho_ten, ten_bo_mon: gv.ten_bo_mon, so_don_dang_ky: regs.length, so_buoi_thuc_hanh: sessions.length, tong_so_tiet: sessions.reduce((a, s) => a + Number(s.tong_thoi_gian || 0), 0) };
      });
      const nhanVienList = db.prepare('SELECT * FROM nhan_vien ORDER BY ma_nhan_vien').all();
      const tkNhanVien = nhanVienList.map(nv => {
        const prefix = `${nv.ma_nhan_vien} -`;
        const sessions = allSessions.filter(s => s.nhan_vien_phu_trach.startsWith(prefix) || s.nhan_vien_phu_trach.includes(nv.ho_ten));
        return { ma_nhan_vien: nv.ma_nhan_vien, ho_ten: nv.ho_ten, tong_buoi_phu_trach: sessions.length, da_hoan_thanh: sessions.filter(s => s.trang_thai.startsWith('Đã sử dụng')).length, chua_dien_ra: sessions.filter(s => s.trang_thai.startsWith('Chưa diễn ra')).length };
      });
      const boMonList = db.prepare('SELECT * FROM bo_mon ORDER BY ma_bo_mon').all();
      const tkBoMon = boMonList.map(bm => {
        const gvNames = new Set(giaoVienList.filter(g => g.ma_bo_mon === bm.ma_bo_mon).map(g => g.ho_ten));
        const regs = allRegs.filter(r => gvNames.has(r.giao_vien));
        const doneSessions = allSessions.filter(s => gvNames.has(s.giao_vien) && s.trang_thai.startsWith('Đã sử dụng'));
        return {
          ma_bo_mon: bm.ma_bo_mon, ten_bo_mon: bm.ten_bo_mon,
          so_don: regs.length, tong_buoi: doneSessions.length,
          tong_tiet: doneSessions.reduce((a, s) => a + Number(s.tong_thoi_gian || 0), 0)
        };
      });
      const readyRooms = allRooms.filter(r => r.trang_thai.startsWith('Sẵn sàng')).length;
      const pendingRegs = allRegs.filter(r => r.trang_thai.startsWith('Chờ duyệt')).length;
      const activeSessions = allSessions.filter(s => !s.trang_thai.startsWith('Hủy')).length;
      const avgPct = tkPhong.length > 0 ? (tkPhong.reduce((a, b) => a + b.ty_le_num, 0) / tkPhong.length).toFixed(1) : '0.0';
      return { kpi: { phongSanSang: `${readyRooms} / ${allRooms.length} phòng`, donChoDuyet: `${pendingRegs} đơn`, buoiThucHanh: `${activeSessions} buổi`, tyLeSuDungTB: `${avgPct}%` }, tkPhong, tkGiaoVien, tkNhanVien, tkBoMon };
    },
    async runSqlCatalogItem(id) {
      const item = SQL_CATALOG.find(x => x.id === id);
      if (!item) throw new Error('Không tìm thấy câu SQL trong danh mục.');
      return {
        engine: 'sqlite',
        item,
        tables: [{
          title: 'Thông báo (Chế độ SQLite dự phòng)',
          columns: ['MaCau', 'TacGia', 'KyThuat', 'GhiChu'],
          rows: [{
            MaCau: item.id,
            TacGia: item.author,
            KyThuat: item.technique,
            GhiChu: 'Câu T-SQL chuyên biệt SQL Server (xem kết quả chạy thật khi chạy Web kết nối SQL Server trên máy tính cá nhân hoặc trong SSMS).'
          }]
        }]
      };
    }
  };
}

module.exports = { createSqliteStore };
