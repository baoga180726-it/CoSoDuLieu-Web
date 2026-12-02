const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const { ensureDb } = require('./db');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
const PUBLIC_DIR = path.join(__dirname, 'public');

const db = ensureDb();

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon'
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(body);
}

function sendError(res, status, message) {
  sendJson(res, status, { ok: false, error: message });
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', chunk => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        reject(new Error('Payload quá lớn'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw.trim()) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Dữ liệu JSON không hợp lệ'));
      }
    });
    req.on('error', reject);
  });
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatDateVN(date) {
  return `${pad2(date.getDate())}/${pad2(date.getMonth() + 1)}/${date.getFullYear()}`;
}

function formatDateTimeVN(date = new Date()) {
  return `${formatDateVN(date)} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`;
}

// Accepts DD/MM/YYYY or YYYY-MM-DD and returns Date (local noon to avoid DST shifts)
function parseDateFlexible(str) {
  if (!str) return null;
  const s = String(str).trim();
  let m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
  if (m) {
    return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 12, 0, 0);
  }
  m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (m) {
    return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
  }
  return null;
}

function toVNDate(str) {
  const d = parseDateFlexible(str);
  return d ? formatDateVN(d) : String(str || '').trim();
}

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

function buildSessionFromAccount(tk) {
  let hoTen = tk.ten_dang_nhap;
  let profile = null;
  if (tk.vai_tro === 'GiaoVien' && tk.ma_giao_vien) {
    const gv = db.prepare(`
      SELECT g.*, b.ten_bo_mon
      FROM giao_vien g
      LEFT JOIN bo_mon b ON g.ma_bo_mon = b.ma_bo_mon
      WHERE g.ma_giao_vien = ?
    `).get(tk.ma_giao_vien);
    if (gv) {
      hoTen = gv.ho_ten;
      profile = gv;
    }
  } else if (tk.vai_tro === 'NhanVien' && tk.ma_nhan_vien) {
    const nv = db.prepare('SELECT * FROM nhan_vien WHERE ma_nhan_vien = ?').get(tk.ma_nhan_vien);
    if (nv) {
      hoTen = nv.ho_ten;
      profile = nv;
    }
  } else {
    profile = {
      ma_tai_khoan: tk.ma_tai_khoan,
      ten_dang_nhap: tk.ten_dang_nhap,
      vai_tro: 'Trưởng trung tâm',
      ngay_tao: tk.ngay_tao,
      trang_thai: tk.trang_thai,
      don_vi: 'Viện CNTT & TT'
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

function getNotifications() {
  const pendingCount = db.prepare("SELECT COUNT(*) AS c FROM ban_dang_ky WHERE trang_thai LIKE 'Chờ duyệt%'").get().c;
  const resetCount = db.prepare("SELECT COUNT(*) AS c FROM yeu_cau_quen_mk WHERE trang_thai = 'Chờ xử lý'").get().c;
  const maintenanceRooms = db.prepare("SELECT ma_phong, ten_phong FROM phong_thuc_hanh WHERE trang_thai LIKE 'Bảo trì%'").all();
  const upcomingCount = db.prepare("SELECT COUNT(*) AS c FROM lich_phong_thuc_hanh WHERE trang_thai LIKE 'Chưa diễn ra%'").get().c;
  const items = [];
  if (resetCount > 0) {
    items.push({ type: 'warning', text: `Có ${resetCount} yêu cầu cấp lại mật khẩu đang chờ Trưởng trung tâm xử lý (xem mục Quản Lý Tài Khoản).` });
  }
  if (pendingCount > 0) {
    items.push({ type: 'warning', text: `Có ${pendingCount} bản đăng ký đang chờ Trưởng trung tâm duyệt.` });
  }
  for (const r of maintenanceRooms) {
    items.push({ type: 'danger', text: `${r.ten_phong} (${r.ma_phong}) đang ở trạng thái bảo trì.` });
  }
  items.push({ type: 'info', text: `Hiện có ${upcomingCount} buổi thực hành sắp diễn ra trong lịch.` });
  return items;
}

function getAllSnapshot() {
  return {
    boMon: db.prepare('SELECT * FROM bo_mon ORDER BY ma_bo_mon').all(),
    monHoc: db.prepare('SELECT * FROM mon_hoc ORDER BY ma_mon_hoc').all(),
    lopHoc: db.prepare('SELECT * FROM lop_hoc ORDER BY ma_lop').all(),
    phongThucHanh: db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY ma_phong').all(),
    giaoVien: db.prepare(`
      SELECT g.*, COALESCE(b.ten_bo_mon, '') AS ten_bo_mon
      FROM giao_vien g
      LEFT JOIN bo_mon b ON g.ma_bo_mon = b.ma_bo_mon
      ORDER BY g.ma_giao_vien
    `).all(),
    nhanVien: db.prepare('SELECT * FROM nhan_vien ORDER BY ma_nhan_vien').all(),
    taiKhoan: db.prepare('SELECT ma_tai_khoan, ten_dang_nhap, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai FROM tai_khoan ORDER BY ma_tai_khoan').all(),
    banDangKy: db.prepare('SELECT * FROM ban_dang_ky ORDER BY ma_dang_ky DESC').all(),
    lichPhong: db.prepare('SELECT * FROM lich_phong_thuc_hanh ORDER BY ma_lich_phong DESC').all(),
    lichSu: db.prepare('SELECT * FROM lich_su_thay_doi ORDER BY ma_lich_su DESC').all(),
    yeuCauQuenMK: db.prepare('SELECT * FROM yeu_cau_quen_mk ORDER BY id DESC').all(),
    notifications: getNotifications()
  };
}

function getRoomConflict(maPhong, ngayVN, tietBD, tietKT, excludeMaLich = null) {
  const rows = db.prepare(`
    SELECT * FROM lich_phong_thuc_hanh
    WHERE ma_phong = ? AND ngay = ? AND trang_thai NOT LIKE 'Hủy%'
      AND (? <= tiet_ket_thuc AND ? >= tiet_bat_dau)
  `).all(maPhong, ngayVN, tietBD, tietKT);
  return rows.find(r => r.ma_lich_phong !== excludeMaLich) || null;
}

const WEEKDAY_MAP = {
  'Chủ nhật': 0,
  'Thứ 2': 1,
  'Thứ 3': 2,
  'Thứ 4': 3,
  'Thứ 5': 4,
  'Thứ 6': 5,
  'Thứ 7': 6
};

function generateCandidateDates(ngayBatDauStr, ngayKetThucStr, thuTrongTuan, tongSoBuoi) {
  const start = parseDateFlexible(ngayBatDauStr);
  const end = parseDateFlexible(ngayKetThucStr);
  if (!start) return [];

  const targetDow = WEEKDAY_MAP[thuTrongTuan];
  const cursor = new Date(start.getTime());
  if (typeof targetDow === 'number') {
    while (cursor.getDay() !== targetDow) {
      cursor.setDate(cursor.getDate() + 1);
    }
  }

  const limitCount = Math.max(1, Number(tongSoBuoi) || 1);
  const dates = [];
  for (let i = 0; i < limitCount && i < 30; i++) {
    if (end && cursor.getTime() > end.getTime()) break;
    dates.push(formatDateVN(cursor));
    cursor.setDate(cursor.getDate() + 7);
  }
  if (dates.length === 0) {
    dates.push(formatDateVN(start));
  }
  return dates;
}

function computeStats(filters = {}) {
  const { maPhong = '', ngayTu = '', ngayDen = '' } = filters;
  const dtTu = parseDateFlexible(ngayTu);
  const dtDen = parseDateFlexible(ngayDen);

  const allRooms = db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY ma_phong').all();
  const allRegs = db.prepare('SELECT * FROM ban_dang_ky').all();
  const allSessionsRaw = db.prepare('SELECT * FROM lich_phong_thuc_hanh').all();

  const allSessions = allSessionsRaw.filter(s => {
    if (maPhong && s.ma_phong !== maPhong) return false;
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
  const maxSlotsPerRoom = 12; // baseline capacity denominator for usage %

  const tkPhong = targetRooms.map(r => {
    const list = allSessions.filter(s => s.ma_phong === r.ma_phong);
    const soBuoiDaXep = list.length;
    const daSuDung = list.filter(s => s.trang_thai.startsWith('Đã sử dụng')).length;
    const huyDoi = list.filter(s => s.trang_thai.startsWith('Hủy')).length;
    const tongSoTiet = list.reduce((acc, s) => acc + (s.trang_thai.startsWith('Hủy') ? 0 : Number(s.tong_thoi_gian || 0)), 0);
    const pct = Math.min(100, Math.round((Math.max(soBuoiDaXep - huyDoi, 0) / maxSlotsPerRoom) * 100));
    return {
      ma_phong: r.ma_phong,
      ten_phong: r.ten_phong,
      suc_chua: r.suc_chua,
      trang_thai: r.trang_thai,
      so_buoi_da_xep: soBuoiDaXep,
      da_su_dung: daSuDung,
      huy_doi: huyDoi,
      tong_so_tiet: tongSoTiet,
      ty_le_su_dung: `${pct}%`,
      ty_le_num: pct
    };
  });

  const giaoVienList = db.prepare(`
    SELECT g.*, COALESCE(b.ten_bo_mon, '') AS ten_bo_mon
    FROM giao_vien g LEFT JOIN bo_mon b ON g.ma_bo_mon = b.ma_bo_mon
    ORDER BY g.ma_giao_vien
  `).all();

  const tkGiaoVien = giaoVienList.map(gv => {
    const regs = allRegs.filter(r => r.giao_vien === gv.ho_ten);
    const sessions = allSessions.filter(s => s.giao_vien === gv.ho_ten && !s.trang_thai.startsWith('Hủy'));
    const tongTiet = sessions.reduce((acc, s) => acc + Number(s.tong_thoi_gian || 0), 0);
    return {
      ma_giao_vien: gv.ma_giao_vien,
      ho_ten: gv.ho_ten,
      ten_bo_mon: gv.ten_bo_mon,
      so_don_dang_ky: regs.length,
      so_buoi_thuc_hanh: sessions.length,
      tong_so_tiet: tongTiet
    };
  });

  const nhanVienList = db.prepare('SELECT * FROM nhan_vien ORDER BY ma_nhan_vien').all();
  const tkNhanVien = nhanVienList.map(nv => {
    const prefix = `${nv.ma_nhan_vien} -`;
    const sessions = allSessions.filter(s => s.nhan_vien_phu_trach.startsWith(prefix) || s.nhan_vien_phu_trach.includes(nv.ho_ten));
    const daHoanThanh = sessions.filter(s => s.trang_thai.startsWith('Đã sử dụng')).length;
    const chuaDienRa = sessions.filter(s => s.trang_thai.startsWith('Chưa diễn ra')).length;
    return {
      ma_nhan_vien: nv.ma_nhan_vien,
      ho_ten: nv.ho_ten,
      tong_buoi_phu_trach: sessions.length,
      da_hoan_thanh: daHoanThanh,
      chua_dien_ra: chuaDienRa
    };
  });

  const readyRooms = allRooms.filter(r => r.trang_thai.startsWith('Sẵn sàng')).length;
  const pendingRegs = allRegs.filter(r => r.trang_thai.startsWith('Chờ duyệt')).length;
  const activeSessions = allSessions.filter(s => !s.trang_thai.startsWith('Hủy')).length;
  const avgPct = tkPhong.length > 0
    ? (tkPhong.reduce((a, b) => a + b.ty_le_num, 0) / tkPhong.length).toFixed(1)
    : '0.0';

  return {
    kpi: {
      phongSanSang: `${readyRooms} / ${allRooms.length} phòng`,
      donChoDuyet: `${pendingRegs} đơn`,
      buoiThucHanh: `${activeSessions} buổi`,
      tyLeSuDungTB: `${avgPct}%`
    },
    tkPhong,
    tkGiaoVien,
    tkNhanVien
  };
}

async function handleApi(req, res, pathname, searchParams) {
  const method = req.method.toUpperCase();

  try {
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, { ok: true });
    }

    if (pathname === '/api/login' && method === 'POST') {
      const { tenDangNhap = '', matKhau = '' } = await readJsonBody(req);
      const username = String(tenDangNhap).trim().toLowerCase();
      const tk = db.prepare('SELECT * FROM tai_khoan WHERE LOWER(ten_dang_nhap) = ?').get(username);
      if (!tk) return sendError(res, 401, 'Tên đăng nhập không tồn tại.');
      if (tk.mat_khau !== String(matKhau)) return sendError(res, 401, 'Mật khẩu không chính xác.');
      if (tk.trang_thai.startsWith('Tạm khóa')) return sendError(res, 403, 'Tài khoản này đang bị tạm khóa.');
      return sendJson(res, 200, { ok: true, session: buildSessionFromAccount(tk) });
    }

    if (pathname === '/api/forgot-password' && method === 'POST') {
      const { tenDangNhap = '', soDienThoai = '' } = await readJsonBody(req);
      const uname = tenDangNhap.trim();
      const phone = soDienThoai.trim();
      if (!uname || !phone) {
        return sendError(res, 400, 'Vui lòng nhập đầy đủ Tên đăng nhập và Số điện thoại.');
      }
      const tk = db.prepare('SELECT * FROM tai_khoan WHERE LOWER(ten_dang_nhap) = LOWER(?)').get(uname);
      if (!tk) {
        return sendError(res, 404, `Không tìm thấy tài khoản "${uname}".`);
      }
      db.prepare('INSERT INTO yeu_cau_quen_mk (ten_dang_nhap, so_dien_thoai, thoi_gian, trang_thai) VALUES (?, ?, ?, ?)')
        .run(tk.ten_dang_nhap, phone, formatDateTimeVN(), 'Chờ xử lý');
      return sendJson(res, 200, { ok: true, message: 'Đã gửi yêu cầu cấp lại mật khẩu tới Trưởng trung tâm.' });
    }

    if (pathname === '/api/forgot-password/status' && method === 'GET') {
      const uname = (searchParams.get('tenDangNhap') || '').trim();
      const phone = (searchParams.get('soDienThoai') || '').trim();
      if (!uname || !phone) {
        return sendError(res, 400, 'Nhập Tên đăng nhập và Số điện thoại để tra cứu.');
      }
      const row = db.prepare(`
        SELECT * FROM yeu_cau_quen_mk
        WHERE LOWER(ten_dang_nhap) = LOWER(?) AND so_dien_thoai = ?
        ORDER BY id DESC LIMIT 1
      `).get(uname, phone);
      if (!row) return sendError(res, 404, 'Không tìm thấy yêu cầu phù hợp với thông tin đã nhập.');
      return sendJson(res, 200, { ok: true, request: row });
    }

    if (pathname.match(/^\/api\/forgot-password\/\d+\/resolve$/) && method === 'POST') {
      const id = Number(pathname.split('/')[3]);
      const reqRow = db.prepare('SELECT * FROM yeu_cau_quen_mk WHERE id = ?').get(id);
      if (!reqRow) return sendError(res, 404, 'Không tìm thấy yêu cầu.');
      const b = await readJsonBody(req);
      const newPass = String(b.mat_khau_moi || '').trim() || reqRow.ten_dang_nhap;
      const unlock = b.mo_khoa !== false;
      const note = String(b.ghi_chu_admin || '').trim() || `Đã cấp lại mật khẩu mới (${newPass})`;

      db.exec('BEGIN');
      try {
        if (unlock) {
          db.prepare("UPDATE tai_khoan SET mat_khau = ?, trang_thai = 'Hoạt động (1)' WHERE LOWER(ten_dang_nhap) = LOWER(?)")
            .run(newPass, reqRow.ten_dang_nhap);
        } else {
          db.prepare('UPDATE tai_khoan SET mat_khau = ? WHERE LOWER(ten_dang_nhap) = LOWER(?)')
            .run(newPass, reqRow.ten_dang_nhap);
        }
        db.prepare("UPDATE yeu_cau_quen_mk SET trang_thai = 'Đã cấp lại mật khẩu', ngay_xu_ly = ?, ghi_chu_admin = ? WHERE id = ?")
          .run(formatDateTimeVN(), note, id);
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
      return sendJson(res, 200, { ok: true, message: `Đã đặt lại mật khẩu cho "${reqRow.ten_dang_nhap}".`, data: getAllSnapshot() });
    }

    if (pathname === '/api/bootstrap' && method === 'GET') {
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname === '/api/profile' && method === 'PUT') {
      const body = await readJsonBody(req);
      const { vaiTro, maHoSo, hoTen, ngaySinh, gioiTinh, soDienThoai, email, maBoMon } = body;
      if (vaiTro === 'GiaoVien' && maHoSo) {
        db.prepare(`
          UPDATE giao_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ?, ma_bo_mon = ?
          WHERE ma_giao_vien = ?
        `).run(hoTen, toVNDate(ngaySinh), gioiTinh, soDienThoai, email, maBoMon || 'BM01', maHoSo);
      } else if (vaiTro === 'NhanVien' && maHoSo) {
        db.prepare(`
          UPDATE nhan_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ?
          WHERE ma_nhan_vien = ?
        `).run(hoTen, toVNDate(ngaySinh), gioiTinh, soDienThoai, email, maHoSo);
      } else {
        return sendError(res, 400, 'Không thể cập nhật hồ sơ cho vai trò này.');
      }
      const tk = db.prepare('SELECT * FROM tai_khoan WHERE ma_giao_vien = ? OR ma_nhan_vien = ? LIMIT 1').get(maHoSo, maHoSo);
      return sendJson(res, 200, {
        ok: true,
        session: tk ? buildSessionFromAccount(tk) : null,
        data: getAllSnapshot()
      });
    }

    // --- PHÒNG THỰC HÀNH & TÌM PHÒNG TRỐNG ---
    if (pathname === '/api/phong-trong' && method === 'GET') {
      const ngay = toVNDate(searchParams.get('ngay') || '');
      const tietBD = Number(searchParams.get('tietBD') || 1);
      const tietKT = Number(searchParams.get('tietKT') || 12);
      const sucChua = Number(searchParams.get('sucChua') || 0);
      const trangThai = searchParams.get('trangThai') || '';

      const rooms = db.prepare('SELECT * FROM phong_thuc_hanh ORDER BY ma_phong').all();
      const result = rooms.filter(r => {
        if (Number(r.suc_chua) < sucChua) return false;
        if (trangThai && trangThai !== 'Tất cả' && r.trang_thai !== trangThai) return false;
        if (!r.trang_thai.startsWith('Sẵn sàng')) return false;
        if (ngay) {
          const conflict = getRoomConflict(r.ma_phong, ngay, tietBD, tietKT);
          if (conflict) return false;
        }
        return true;
      });
      return sendJson(res, 200, { ok: true, rooms: result });
    }

    if (pathname === '/api/phong-thuc-hanh' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = (b.ma_phong || '').trim() || nextId('phong_thuc_hanh', 'ma_phong', 'PH', 2);
      if (!b.ten_phong?.trim()) return sendError(res, 400, 'Vui lòng nhập tên phòng.');
      db.prepare('INSERT INTO phong_thuc_hanh (ma_phong, ten_phong, vi_tri, suc_chua, trang_thai) VALUES (?, ?, ?, ?, ?)')
        .run(ma, b.ten_phong.trim(), b.vi_tri || '', Number(b.suc_chua || 40), b.trang_thai || 'Sẵn sàng (1)');
      return sendJson(res, 201, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/phong-thuc-hanh/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const b = await readJsonBody(req);
      db.prepare('UPDATE phong_thuc_hanh SET ten_phong = ?, vi_tri = ?, suc_chua = ?, trang_thai = ? WHERE ma_phong = ?')
        .run(b.ten_phong, b.vi_tri, Number(b.suc_chua || 40), b.trang_thai, id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/phong-thuc-hanh/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      db.prepare('DELETE FROM phong_thuc_hanh WHERE ma_phong = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    // --- BẢN ĐĂNG KÝ ---
    if (pathname === '/api/ban-dang-ky' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = nextId('ban_dang_ky', 'ma_dang_ky', 'BDK', 3);
      const lop = db.prepare('SELECT * FROM lop_hoc WHERE ten_lop = ?').get(b.ten_lop);
      const quanSo = Number(b.quan_so || (lop ? lop.quan_so : 35));
      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      if (tietKT < tietBD) return sendError(res, 400, 'Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.');

      db.prepare(`
        INSERT INTO ban_dang_ky (
          ma_dang_ky, nam_hoc, hoc_ky, giao_vien, ten_lop, quan_so, ten_mon_hoc,
          thu_trong_tuan, tiet_mong_muon, ngay_bat_dau, ngay_ket_thuc, tong_so_buoi,
          so_buoi_da_xep, trang_thai, ngay_dang_ky, ngay_duyet, ly_do_tu_choi
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 'Chờ duyệt (0)', ?, '', '')
      `).run(
        ma,
        b.nam_hoc || '2025-2026',
        String(b.hoc_ky || '1'),
        b.giao_vien || 'Nguyễn Minh Anh',
        b.ten_lop,
        quanSo,
        b.ten_mon_hoc,
        b.thu_trong_tuan || 'Thứ 2',
        `${tietBD} - ${tietKT}`,
        toVNDate(b.ngay_bat_dau),
        toVNDate(b.ngay_ket_thuc),
        Number(b.tong_so_buoi || 6),
        formatDateVN(new Date())
      );
      return sendJson(res, 201, { ok: true, ma_dang_ky: ma, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/ban-dang-ky/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) return sendError(res, 404, 'Không tìm thấy bản đăng ký.');
      if (!existing.trang_thai.startsWith('Chờ duyệt')) {
        return sendError(res, 400, 'Chỉ được sửa bản đăng ký đang ở trạng thái Chờ duyệt.');
      }
      const b = await readJsonBody(req);
      const lop = db.prepare('SELECT * FROM lop_hoc WHERE ten_lop = ?').get(b.ten_lop);
      const quanSo = Number(b.quan_so || (lop ? lop.quan_so : existing.quan_so));
      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      db.prepare(`
        UPDATE ban_dang_ky SET
          nam_hoc = ?, hoc_ky = ?, ten_lop = ?, quan_so = ?, ten_mon_hoc = ?,
          thu_trong_tuan = ?, tiet_mong_muon = ?, ngay_bat_dau = ?, ngay_ket_thuc = ?, tong_so_buoi = ?
        WHERE ma_dang_ky = ?
      `).run(
        b.nam_hoc || existing.nam_hoc,
        String(b.hoc_ky || existing.hoc_ky),
        b.ten_lop || existing.ten_lop,
        quanSo,
        b.ten_mon_hoc || existing.ten_mon_hoc,
        b.thu_trong_tuan || existing.thu_trong_tuan,
        `${tietBD} - ${tietKT}`,
        toVNDate(b.ngay_bat_dau || existing.ngay_bat_dau),
        toVNDate(b.ngay_ket_thuc || existing.ngay_ket_thuc),
        Number(b.tong_so_buoi || existing.tong_so_buoi),
        id
      );
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/ban-dang-ky/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) return sendError(res, 404, 'Không tìm thấy bản đăng ký.');
      if (!existing.trang_thai.startsWith('Đã hủy') && !existing.trang_thai.startsWith('Từ chối')) {
        return sendError(res, 400, 'Chỉ được xóa bản đăng ký ở trạng thái Đã hủy hoặc Từ chối.');
      }
      const childCount = db.prepare('SELECT COUNT(*) AS c FROM lich_phong_thuc_hanh WHERE ma_dang_ky = ?').get(id).c;
      if (childCount > 0) {
        return sendError(res, 400, 'Bản đăng ký này đã có buổi thực hành trong lịch, không thể xóa trực tiếp.');
      }
      db.prepare('DELETE FROM ban_dang_ky WHERE ma_dang_ky = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.match(/^\/api\/ban-dang-ky\/[^/]+\/(cancel|approve|reject)$/) && method === 'POST') {
      const parts = pathname.split('/');
      const id = decodeURIComponent(parts[3]);
      const action = parts[4];
      const existing = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(id);
      if (!existing) return sendError(res, 404, 'Không tìm thấy bản đăng ký.');
      const b = await readJsonBody(req);

      if (action === 'cancel') {
        db.prepare("UPDATE ban_dang_ky SET trang_thai = 'Đã hủy (3)' WHERE ma_dang_ky = ?").run(id);
      } else if (action === 'approve') {
        db.prepare("UPDATE ban_dang_ky SET trang_thai = 'Đã duyệt (1)', ngay_duyet = ?, ly_do_tu_choi = '' WHERE ma_dang_ky = ?")
          .run(formatDateVN(new Date()), id);
      } else if (action === 'reject') {
        const reason = String(b.ly_do_tu_choi || '').trim();
        if (!reason) return sendError(res, 400, 'Vui lòng nhập lý do từ chối.');
        db.prepare("UPDATE ban_dang_ky SET trang_thai = 'Từ chối (2)', ngay_duyet = ?, ly_do_tu_choi = ? WHERE ma_dang_ky = ?")
          .run(formatDateVN(new Date()), reason, id);
      }
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    // --- XẾP LỊCH CHI TIẾT & KIỂM TRA XUNG ĐỘT ---
    if (pathname === '/api/xep-lich/check' && method === 'POST') {
      const b = await readJsonBody(req);
      const reg = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(b.ma_dang_ky);
      if (!reg) return sendError(res, 404, 'Vui lòng chọn bản đăng ký.');
      const room = db.prepare('SELECT * FROM phong_thuc_hanh WHERE ma_phong = ?').get(b.ma_phong);
      if (!room) return sendError(res, 404, 'Không tìm thấy phòng thực hành.');

      const warnings = [];
      if (reg.trang_thai.startsWith('Từ chối') || reg.trang_thai.startsWith('Đã hủy')) {
        warnings.push(`Đơn ${reg.ma_dang_ky} đang ở trạng thái ${reg.trang_thai}, không cần xếp lịch.`);
      }
      if (!room.trang_thai.startsWith('Sẵn sàng')) {
        warnings.push(`Phòng ${room.ten_phong} đang ở trạng thái ${room.trang_thai}.`);
      }
      if (Number(room.suc_chua) < Number(reg.quan_so)) {
        warnings.push(`Sức chứa phòng (${room.suc_chua}) nhỏ hơn quân số lớp (${reg.quan_so} SV).`);
      }

      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      if (tietKT < tietBD) {
        warnings.push('Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.');
      }

      const buoiCanXep = Number(b.so_buoi_can_xep || reg.tong_so_buoi);
      const dates = generateCandidateDates(
        b.ngay_bat_dau || reg.ngay_bat_dau,
        b.ngay_ket_thuc || reg.ngay_ket_thuc,
        reg.thu_trong_tuan,
        buoiCanXep
      );

      const conflicts = [];
      for (const d of dates) {
        const c = getRoomConflict(room.ma_phong, d, tietBD, tietKT);
        if (c) {
          const sameReg = c.ma_dang_ky === reg.ma_dang_ky ? ' (đã xếp cho chính đơn này)' : '';
          conflicts.push(`${d} (${c.ma_lich_phong}: ${c.ten_lop}${sameReg})`);
        }
      }
      if (conflicts.length > 0) {
        warnings.push(`Trùng lịch phòng ${room.ma_phong} vào: ${conflicts.join(', ')}.`);
      }

      const valid = warnings.length === 0;
      const message = valid
        ? `Hợp lệ: Phòng ${room.ten_phong} sẵn sàng, đủ sức chứa (${room.suc_chua} >= ${reg.quan_so}), không trùng tiết cho ${dates.length} buổi.`
        : warnings.join(' ');
      return sendJson(res, 200, { ok: true, valid, message, candidateDates: dates });
    }

    if (pathname === '/api/xep-lich/generate' && method === 'POST') {
      const b = await readJsonBody(req);
      const reg = db.prepare('SELECT * FROM ban_dang_ky WHERE ma_dang_ky = ?').get(b.ma_dang_ky);
      if (!reg) return sendError(res, 404, 'Vui lòng chọn bản đăng ký.');
      if (reg.trang_thai.startsWith('Từ chối') || reg.trang_thai.startsWith('Đã hủy')) {
        return sendError(res, 400, `Không thể xếp lịch cho đơn đang ở trạng thái ${reg.trang_thai}.`);
      }
      const room = db.prepare('SELECT * FROM phong_thuc_hanh WHERE ma_phong = ?').get(b.ma_phong);
      if (!room) return sendError(res, 404, 'Vui lòng chọn phòng.');
      if (!room.trang_thai.startsWith('Sẵn sàng')) {
        return sendError(res, 400, `Phòng ${room.ten_phong} đang bảo trì, không thể xếp lịch.`);
      }

      const tietBD = Number(b.tiet_bat_dau || 1);
      const tietKT = Number(b.tiet_ket_thuc || 3);
      const tongTG = tietKT - tietBD + 1;
      if (tongTG <= 0) return sendError(res, 400, 'Khoảng tiết học không hợp lệ.');

      const buoiCanXep = Number(b.so_buoi_can_xep || reg.tong_so_buoi);
      const dates = generateCandidateDates(
        b.ngay_bat_dau || reg.ngay_bat_dau,
        b.ngay_ket_thuc || reg.ngay_ket_thuc,
        reg.thu_trong_tuan,
        buoiCanXep
      );

      for (const d of dates) {
        const c = getRoomConflict(room.ma_phong, d, tietBD, tietKT);
        if (c) {
          return sendError(res, 409, `Xung đột lịch vào ngày ${d} với ${c.ma_lich_phong} (${c.ten_lop}).`);
        }
      }

      const ins = db.prepare(`
        INSERT INTO lich_phong_thuc_hanh (
          ma_lich_phong, ma_dang_ky, ngay, tiet_bat_dau, tiet_ket_thuc, tong_thoi_gian,
          ma_phong, ten_lop, ten_mon_hoc, giao_vien, nhan_vien_phu_trach, trang_thai, ghi_chu
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'Chưa diễn ra (0)', '')
      `);

      const createdIds = [];
      db.exec('BEGIN');
      try {
        for (const d of dates) {
          const maLP = nextId('lich_phong_thuc_hanh', 'ma_lich_phong', 'LP', 3);
          ins.run(
            maLP,
            reg.ma_dang_ky,
            d,
            tietBD,
            tietKT,
            tongTG,
            room.ma_phong,
            reg.ten_lop,
            reg.ten_mon_hoc,
            reg.giao_vien,
            b.nhan_vien_phu_trach || 'NV001 - Nguyễn Văn An'
          );
          createdIds.push(maLP);
          addAuditLog(maLP, b.nguoi_thuc_hien || 'nv001', 'Xếp lịch', '(Chưa xếp)', `${room.ma_phong} | ${d} | Tiết ${tietBD}-${tietKT}`);
        }
        const totalScheduled = db.prepare("SELECT COUNT(*) AS c FROM lich_phong_thuc_hanh WHERE ma_dang_ky = ? AND trang_thai NOT LIKE 'Hủy%'").get(reg.ma_dang_ky).c;
        db.prepare('UPDATE ban_dang_ky SET so_buoi_da_xep = ? WHERE ma_dang_ky = ?').run(totalScheduled, reg.ma_dang_ky);
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }

      return sendJson(res, 201, { ok: true, createdIds, data: getAllSnapshot() });
    }

    // --- XEM / CẬP NHẬT / DỜI LỊCH PHÒNG ---
    if (pathname.match(/^\/api\/lich-phong\/[^/]+\/status$/) && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      const existing = db.prepare('SELECT * FROM lich_phong_thuc_hanh WHERE ma_lich_phong = ?').get(id);
      if (!existing) return sendError(res, 404, 'Không tìm thấy lịch phòng.');
      const b = await readJsonBody(req);
      const newStatus = b.trang_thai || existing.trang_thai;
      const newNote = b.ghi_chu !== undefined ? b.ghi_chu : existing.ghi_chu;
      db.prepare('UPDATE lich_phong_thuc_hanh SET trang_thai = ?, ghi_chu = ? WHERE ma_lich_phong = ?')
        .run(newStatus, newNote, id);
      if (newStatus !== existing.trang_thai) {
        addAuditLog(id, b.nguoi_thuc_hien || 'nv001', 'Cập nhật trạng thái', existing.trang_thai, newStatus);
      }
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.match(/^\/api\/lich-phong\/[^/]+\/reschedule$/) && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      const existing = db.prepare('SELECT * FROM lich_phong_thuc_hanh WHERE ma_lich_phong = ?').get(id);
      if (!existing) return sendError(res, 404, 'Không tìm thấy lịch phòng.');
      const b = await readJsonBody(req);

      const newPhong = b.ma_phong || existing.ma_phong;
      const newNgay = toVNDate(b.ngay || existing.ngay);
      const newBD = Number(b.tiet_bat_dau || existing.tiet_bat_dau);
      const newKT = Number(b.tiet_ket_thuc || existing.tiet_ket_thuc);
      if (newKT < newBD) return sendError(res, 400, 'Tiết kết thúc phải lớn hơn hoặc bằng tiết bắt đầu.');

      const conflict = getRoomConflict(newPhong, newNgay, newBD, newKT, id);
      if (conflict) {
        return sendError(res, 409, `Phòng ${newPhong} bị trùng lịch với ${conflict.ma_lich_phong} (${conflict.ten_lop}) vào ${newNgay} tiết ${conflict.tiet_bat_dau}-${conflict.tiet_ket_thuc}.`);
      }

      const oldDesc = `${existing.ma_phong} | ${existing.ngay} | Tiết ${existing.tiet_bat_dau}-${existing.tiet_ket_thuc}`;
      const newDesc = `${newPhong} | ${newNgay} | Tiết ${newBD}-${newKT}`;

      db.prepare(`
        UPDATE lich_phong_thuc_hanh
        SET ma_phong = ?, ngay = ?, tiet_bat_dau = ?, tiet_ket_thuc = ?, tong_thoi_gian = ?,
            nhan_vien_phu_trach = ?, trang_thai = ?, ghi_chu = ?
        WHERE ma_lich_phong = ?
      `).run(
        newPhong,
        newNgay,
        newBD,
        newKT,
        newKT - newBD + 1,
        b.nhan_vien_phu_trach || existing.nhan_vien_phu_trach,
        b.trang_thai || existing.trang_thai,
        b.ghi_chu !== undefined ? b.ghi_chu : existing.ghi_chu,
        id
      );

      addAuditLog(id, b.nguoi_thuc_hien || 'nv001', 'Dời lịch', oldDesc, newDesc);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    // --- GIÁO VIÊN ---
    if (pathname === '/api/giao-vien' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = (b.ma_giao_vien || '').trim() || nextId('giao_vien', 'ma_giao_vien', 'GV', 3);
      if (!b.ho_ten?.trim()) return sendError(res, 400, 'Vui lòng nhập họ tên giáo viên.');
      db.prepare('INSERT INTO giao_vien (ma_giao_vien, ho_ten, ngay_sinh, gioi_tinh, so_dien_thoai, email, ma_bo_mon) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .run(ma, b.ho_ten.trim(), toVNDate(b.ngay_sinh), b.gioi_tinh || 'Nam', b.so_dien_thoai || '', b.email || '', b.ma_bo_mon || 'BM01');
      return sendJson(res, 201, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.match(/^\/api\/giao-vien\/[^/]+\/create-account$/) && method === 'POST') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      const gv = db.prepare('SELECT * FROM giao_vien WHERE ma_giao_vien = ?').get(id);
      if (!gv) return sendError(res, 404, 'Không tìm thấy giáo viên.');
      const existing = db.prepare('SELECT * FROM tai_khoan WHERE ma_giao_vien = ?').get(id);
      if (existing) return sendError(res, 409, `Giáo viên ${id} đã có tài khoản (${existing.ten_dang_nhap}).`);
      const maTK = nextId('tai_khoan', 'ma_tai_khoan', 'TK', 3);
      const tenDN = id.toLowerCase();
      db.prepare(`
        INSERT INTO tai_khoan (ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai)
        VALUES (?, ?, '123', 'GiaoVien', '', ?, ?, 'Hoạt động (1)')
      `).run(maTK, tenDN, id, formatDateVN(new Date()));
      return sendJson(res, 201, { ok: true, message: `Đã tạo tài khoản "${tenDN}" (mật khẩu mặc định: 123).`, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/giao-vien/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const b = await readJsonBody(req);
      db.prepare('UPDATE giao_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ?, ma_bo_mon = ? WHERE ma_giao_vien = ?')
        .run(b.ho_ten, toVNDate(b.ngay_sinh), b.gioi_tinh, b.so_dien_thoai, b.email, b.ma_bo_mon, id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/giao-vien/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      db.prepare('DELETE FROM giao_vien WHERE ma_giao_vien = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    // --- NHÂN VIÊN ---
    if (pathname === '/api/nhan-vien' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = (b.ma_nhan_vien || '').trim() || nextId('nhan_vien', 'ma_nhan_vien', 'NV', 3);
      if (!b.ho_ten?.trim()) return sendError(res, 400, 'Vui lòng nhập họ tên nhân viên.');
      db.prepare('INSERT INTO nhan_vien (ma_nhan_vien, ho_ten, ngay_sinh, gioi_tinh, so_dien_thoai, email) VALUES (?, ?, ?, ?, ?, ?)')
        .run(ma, b.ho_ten.trim(), toVNDate(b.ngay_sinh), b.gioi_tinh || 'Nam', b.so_dien_thoai || '', b.email || '');
      return sendJson(res, 201, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.match(/^\/api\/nhan-vien\/[^/]+\/create-account$/) && method === 'POST') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      const nv = db.prepare('SELECT * FROM nhan_vien WHERE ma_nhan_vien = ?').get(id);
      if (!nv) return sendError(res, 404, 'Không tìm thấy nhân viên.');
      const existing = db.prepare('SELECT * FROM tai_khoan WHERE ma_nhan_vien = ?').get(id);
      if (existing) return sendError(res, 409, `Nhân viên ${id} đã có tài khoản (${existing.ten_dang_nhap}).`);
      const maTK = nextId('tai_khoan', 'ma_tai_khoan', 'TK', 3);
      const tenDN = id.toLowerCase();
      db.prepare(`
        INSERT INTO tai_khoan (ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai)
        VALUES (?, ?, '123', 'NhanVien', ?, '', ?, 'Hoạt động (1)')
      `).run(maTK, tenDN, id, formatDateVN(new Date()));
      return sendJson(res, 201, { ok: true, message: `Đã tạo tài khoản "${tenDN}" (mật khẩu mặc định: 123).`, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/nhan-vien/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const b = await readJsonBody(req);
      db.prepare('UPDATE nhan_vien SET ho_ten = ?, ngay_sinh = ?, gioi_tinh = ?, so_dien_thoai = ?, email = ? WHERE ma_nhan_vien = ?')
        .run(b.ho_ten, toVNDate(b.ngay_sinh), b.gioi_tinh, b.so_dien_thoai, b.email, id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/nhan-vien/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      db.prepare('DELETE FROM nhan_vien WHERE ma_nhan_vien = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    // --- TÀI KHOẢN ---
    if (pathname === '/api/tai-khoan' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = (b.ma_tai_khoan || '').trim() || nextId('tai_khoan', 'ma_tai_khoan', 'TK', 3);
      if (!b.ten_dang_nhap?.trim()) return sendError(res, 400, 'Vui lòng nhập tên đăng nhập.');
      db.prepare(`
        INSERT INTO tai_khoan (ma_tai_khoan, ten_dang_nhap, mat_khau, vai_tro, ma_nhan_vien, ma_giao_vien, ngay_tao, trang_thai)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        ma,
        b.ten_dang_nhap.trim(),
        b.mat_khau && b.mat_khau !== '******' ? b.mat_khau : '123',
        b.vai_tro || 'GiaoVien',
        b.ma_nhan_vien || '',
        b.ma_giao_vien || '',
        toVNDate(b.ngay_tao) || formatDateVN(new Date()),
        b.trang_thai || 'Hoạt động (1)'
      );
      return sendJson(res, 201, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.match(/^\/api\/tai-khoan\/[^/]+\/toggle-lock$/) && method === 'POST') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      const tk = db.prepare('SELECT * FROM tai_khoan WHERE ma_tai_khoan = ?').get(id);
      if (!tk) return sendError(res, 404, 'Không tìm thấy tài khoản.');
      const nextStatus = tk.trang_thai.startsWith('Hoạt động') ? 'Tạm khóa (0)' : 'Hoạt động (1)';
      db.prepare('UPDATE tai_khoan SET trang_thai = ? WHERE ma_tai_khoan = ?').run(nextStatus, id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/tai-khoan/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const b = await readJsonBody(req);
      const existing = db.prepare('SELECT * FROM tai_khoan WHERE ma_tai_khoan = ?').get(id);
      if (!existing) return sendError(res, 404, 'Không tìm thấy tài khoản.');
      const nextPass = b.mat_khau && b.mat_khau !== '******' ? b.mat_khau : existing.mat_khau;
      db.prepare(`
        UPDATE tai_khoan SET ten_dang_nhap = ?, mat_khau = ?, vai_tro = ?, ma_nhan_vien = ?, ma_giao_vien = ?, trang_thai = ?
        WHERE ma_tai_khoan = ?
      `).run(b.ten_dang_nhap, nextPass, b.vai_tro, b.ma_nhan_vien || '', b.ma_giao_vien || '', b.trang_thai, id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname.startsWith('/api/tai-khoan/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      if (id === 'TK000') return sendError(res, 400, 'Không thể xóa tài khoản quản trị mặc định.');
      db.prepare('DELETE FROM tai_khoan WHERE ma_tai_khoan = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    // --- DANH MỤC (MÔN HỌC, BỘ MÔN, LỚP HỌC) ---
    if (pathname === '/api/mon-hoc' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = (b.ma_mon_hoc || '').trim() || nextId('mon_hoc', 'ma_mon_hoc', 'MH', 2);
      db.prepare('INSERT INTO mon_hoc (ma_mon_hoc, ten_mon_hoc) VALUES (?, ?)').run(ma, b.ten_mon_hoc);
      return sendJson(res, 201, { ok: true, data: getAllSnapshot() });
    }
    if (pathname.startsWith('/api/mon-hoc/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const b = await readJsonBody(req);
      db.prepare('UPDATE mon_hoc SET ten_mon_hoc = ? WHERE ma_mon_hoc = ?').run(b.ten_mon_hoc, id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }
    if (pathname.startsWith('/api/mon-hoc/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      db.prepare('DELETE FROM mon_hoc WHERE ma_mon_hoc = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname === '/api/bo-mon' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = (b.ma_bo_mon || '').trim() || nextId('bo_mon', 'ma_bo_mon', 'BM', 2);
      db.prepare('INSERT INTO bo_mon (ma_bo_mon, ten_bo_mon, chuyen_mon) VALUES (?, ?, ?)').run(ma, b.ten_bo_mon, b.chuyen_mon || '');
      return sendJson(res, 201, { ok: true, data: getAllSnapshot() });
    }
    if (pathname.startsWith('/api/bo-mon/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const b = await readJsonBody(req);
      db.prepare('UPDATE bo_mon SET ten_bo_mon = ?, chuyen_mon = ? WHERE ma_bo_mon = ?').run(b.ten_bo_mon, b.chuyen_mon || '', id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }
    if (pathname.startsWith('/api/bo-mon/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      db.prepare('DELETE FROM bo_mon WHERE ma_bo_mon = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    if (pathname === '/api/lop-hoc' && method === 'POST') {
      const b = await readJsonBody(req);
      const ma = (b.ma_lop || '').trim() || nextId('lop_hoc', 'ma_lop', 'L', 3);
      db.prepare('INSERT INTO lop_hoc (ma_lop, ten_lop, quan_so, lop_truong, so_dien_thoai) VALUES (?, ?, ?, ?, ?)')
        .run(ma, b.ten_lop, Number(b.quan_so || 40), b.lop_truong || '', b.so_dien_thoai || '');
      return sendJson(res, 201, { ok: true, data: getAllSnapshot() });
    }
    if (pathname.startsWith('/api/lop-hoc/') && method === 'PUT') {
      const id = decodeURIComponent(pathname.split('/').pop());
      const b = await readJsonBody(req);
      db.prepare('UPDATE lop_hoc SET ten_lop = ?, quan_so = ?, lop_truong = ?, so_dien_thoai = ? WHERE ma_lop = ?')
        .run(b.ten_lop, Number(b.quan_so || 40), b.lop_truong || '', b.so_dien_thoai || '', id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }
    if (pathname.startsWith('/api/lop-hoc/') && method === 'DELETE') {
      const id = decodeURIComponent(pathname.split('/').pop());
      db.prepare('DELETE FROM lop_hoc WHERE ma_lop = ?').run(id);
      return sendJson(res, 200, { ok: true, data: getAllSnapshot() });
    }

    // --- THỐNG KÊ & XUẤT EXCEL (CSV UTF-8 BOM) ---
    if (pathname === '/api/thong-ke' && method === 'GET') {
      const stats = computeStats({
        maPhong: searchParams.get('maPhong') || '',
        ngayTu: searchParams.get('ngayTu') || '',
        ngayDen: searchParams.get('ngayDen') || ''
      });
      return sendJson(res, 200, { ok: true, stats });
    }

    if (pathname === '/api/thong-ke/export' && method === 'GET') {
      const stats = computeStats({
        maPhong: searchParams.get('maPhong') || '',
        ngayTu: searchParams.get('ngayTu') || '',
        ngayDen: searchParams.get('ngayDen') || ''
      });
      const lines = [
        'BÁO CÁO THỐNG KÊ SỬ DỤNG PHÒNG THỰC HÀNH - ITLAB',
        '',
        '1. TỶ LỆ SỬ DỤNG PHÒNG',
        'Mã phòng,Tên phòng,Sức chứa,Số buổi đã xếp,Đã sử dụng,Hủy/Dời,Tổng số tiết,Tỷ lệ sử dụng',
        ...stats.tkPhong.map(r => [r.ma_phong, r.ten_phong, r.suc_chua, r.so_buoi_da_xep, r.da_su_dung, r.huy_doi, r.tong_so_tiet, r.ty_le_su_dung].map(v => `"${String(v).replaceAll('"', '""')}"`).join(',')),
        '',
        '2. KHỐI LƯỢNG GIẢNG DẠY GIÁO VIÊN',
        'Mã GV,Họ tên,Bộ môn,Số đơn đăng ký,Số buổi thực hành,Tổng số tiết',
        ...stats.tkGiaoVien.map(r => [r.ma_giao_vien, r.ho_ten, r.ten_bo_mon, r.so_don_dang_ky, r.so_buoi_thuc_hanh, r.tong_so_tiet].map(v => `"${String(v).replaceAll('"', '""')}"`).join(',')),
        '',
        '3. SỐ BUỔI PHỤ TRÁCH NHÂN VIÊN',
        'Mã NV,Họ tên,Tổng buổi phụ trách,Đã hoàn thành,Chưa diễn ra',
        ...stats.tkNhanVien.map(r => [r.ma_nhan_vien, r.ho_ten, r.tong_buoi_phu_trach, r.da_hoan_thanh, r.chua_dien_ra].map(v => `"${String(v).replaceAll('"', '""')}"`).join(','))
      ];
      const csv = '\uFEFF' + lines.join('\r\n');
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="BaoCaoThongKe_ITlab.csv"'
      });
      return res.end(csv);
    }

    return sendError(res, 404, 'API endpoint không tồn tại.');
  } catch (err) {
    return sendError(res, 500, err.message || 'Lỗi xử lý máy chủ.');
  }
}

function serveStatic(req, res, pathname) {
  let filePath = pathname === '/' ? '/index.html' : pathname;
  filePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, '');
  const fullPath = path.join(PUBLIC_DIR, filePath);
  if (!fullPath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    return res.end('Forbidden');
  }
  fs.readFile(fullPath, (err, content) => {
    if (err) {
      fs.readFile(path.join(PUBLIC_DIR, 'index.html'), (err2, fallback) => {
        if (err2) {
          res.writeHead(404);
          return res.end('Not found');
        }
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(fallback);
      });
      return;
    }
    const ext = path.extname(fullPath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Cache-Control': 'no-cache'
    });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const parsed = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  if (parsed.pathname.startsWith('/api/')) {
    return handleApi(req, res, parsed.pathname, parsed.searchParams);
  }
  return serveStatic(req, res, parsed.pathname);
});

server.listen(PORT, HOST, () => {
  console.log(`ITlab Web Server dang chay tai: http://${HOST}:${PORT}`);
});
