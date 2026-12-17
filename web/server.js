const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const { createSqliteStore } = require('./db-sqlite');
const { SQL_CATALOG } = require('./sql-catalog');

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || (process.env.PORT ? '0.0.0.0' : '127.0.0.1');
const PUBLIC_DIR = path.join(__dirname, 'public');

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

let store = null;

async function initStore() {
  const mode = (process.env.DB_ENGINE || 'auto').toLowerCase();
  if (mode !== 'sqlite') {
    try {
      const { createSqlServerStore } = require('./db-sqlserver');
      const sqlStore = await createSqlServerStore();
      console.log(`Da ket noi SQL Server (${sqlStore.databaseName})`);
      return sqlStore;
    } catch (err) {
      if (mode === 'sqlserver') throw err;
      console.warn(`Khong ket noi duoc SQL Server (${err.message}), chuyen sang SQLite.`);
    }
  }
  const sqliteStore = createSqliteStore();
  console.log(`Dang dung SQLite (${sqliteStore.databaseName})`);
  return sqliteStore;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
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

async function handleApi(req, res, pathname, searchParams) {
  const method = req.method.toUpperCase();
  const actor = {
    username: String(req.headers['x-actor-username'] || '').trim(),
    role: String(req.headers['x-actor-role'] || '').trim(),
    maHoSo: String(req.headers['x-actor-mahoso'] || '').trim()
  };

  try {
    if (pathname === '/api/health' && method === 'GET') {
      return sendJson(res, 200, { ok: true, engine: store.engine, database: store.databaseName });
    }

    if (pathname === '/api/login' && method === 'POST') {
      const { tenDangNhap = '', matKhau = '' } = await readJsonBody(req);
      const tk = await store.findAccountByUsername(tenDangNhap);
      if (!tk) return sendError(res, 401, 'Tên đăng nhập không tồn tại.');
      if (tk.mat_khau !== String(matKhau)) return sendError(res, 401, 'Mật khẩu không chính xác.');
      if (tk.trang_thai.startsWith('Tạm khóa')) return sendError(res, 403, 'Tài khoản này đang bị tạm khóa.');
      return sendJson(res, 200, { ok: true, session: await store.buildSessionFromAccount(tk) });
    }

    if (pathname === '/api/forgot-password' && method === 'POST') {
      const { tenDangNhap = '', soDienThoai = '' } = await readJsonBody(req);
      if (!tenDangNhap.trim() || !soDienThoai.trim()) {
        return sendError(res, 400, 'Vui lòng nhập đầy đủ Tên đăng nhập và Số điện thoại.');
      }
      try {
        await store.createForgotPassword({ tenDangNhap: tenDangNhap.trim(), soDienThoai: soDienThoai.trim() });
      } catch (err) {
        return sendError(res, 404, err.message);
      }
      return sendJson(res, 200, { ok: true, message: 'Đã gửi yêu cầu cấp lại mật khẩu tới Trưởng trung tâm.' });
    }

    if (pathname === '/api/forgot-password/status' && method === 'GET') {
      const tenDangNhap = (searchParams.get('tenDangNhap') || '').trim();
      const soDienThoai = (searchParams.get('soDienThoai') || '').trim();
      if (!tenDangNhap || !soDienThoai) {
        return sendError(res, 400, 'Nhập Tên đăng nhập và Số điện thoại để tra cứu.');
      }
      const request = await store.getForgotPasswordStatus({ tenDangNhap, soDienThoai });
      if (!request) return sendError(res, 404, 'Không tìm thấy yêu cầu phù hợp với thông tin đã nhập.');
      return sendJson(res, 200, { ok: true, request });
    }

    if (pathname.match(/^\/api\/forgot-password\/\d+\/resolve$/) && method === 'POST') {
      const id = Number(pathname.split('/')[3]);
      const b = await readJsonBody(req);
      const uname = await store.resolveForgotPassword({
        id,
        matKhauMoi: b.mat_khau_moi,
        moKhoa: b.mo_khoa !== false,
        ghiChuAdmin: b.ghi_chu_admin
      });
      return sendJson(res, 200, { ok: true, message: `Đã đặt lại mật khẩu cho "${uname}".`, data: await store.getAllSnapshot() });
    }

    if (pathname === '/api/bootstrap' && method === 'GET') {
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    if (pathname === '/api/profile' && method === 'PUT') {
      const body = await readJsonBody(req);
      const session = await store.updateProfile(body);
      return sendJson(res, 200, { ok: true, session, data: await store.getAllSnapshot() });
    }

    // --- PHÒNG THỰC HÀNH ---
    if (pathname === '/api/phong-trong' && method === 'GET') {
      const rooms = await store.getAvailableRooms({
        ngay: searchParams.get('ngay') || '',
        tuNgay: searchParams.get('tuNgay') || '',
        denNgay: searchParams.get('denNgay') || '',
        thu: searchParams.get('thu') || '',
        tietBD: Number(searchParams.get('tietBD') || 1),
        tietKT: Number(searchParams.get('tietKT') || 12),
        sucChua: Number(searchParams.get('sucChua') || 0),
        trangThai: searchParams.get('trangThai') || ''
      });
      return sendJson(res, 200, { ok: true, rooms });
    }
    if (pathname === '/api/phong-trong/slots' && method === 'GET') {
      const result = await store.getRoomPeriodAvailability({
        tuNgay: searchParams.get('tuNgay') || '',
        denNgay: searchParams.get('denNgay') || '',
        thu: searchParams.get('thu') || '',
        ca: searchParams.get('ca') || 'SANG',
        sucChua: Number(searchParams.get('sucChua') || 0),
        trangThai: searchParams.get('trangThai') || '',
        maPhong: searchParams.get('maPhong') || ''
      });
      return sendJson(res, 200, { ok: true, ...result });
    }

    if (pathname === '/api/phong-thuc-hanh' && method === 'POST') {
      const b = await readJsonBody(req);
      if (!b.ten_phong?.trim()) return sendError(res, 400, 'Vui lòng nhập tên phòng.');
      await store.createPhong(b);
      return sendJson(res, 201, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/phong-thuc-hanh/') && method === 'PUT') {
      await store.updatePhong(decodeURIComponent(pathname.split('/').pop()), await readJsonBody(req));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/phong-thuc-hanh/') && method === 'DELETE') {
      await store.deletePhong(decodeURIComponent(pathname.split('/').pop()));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/phong-thuc-hanh\/[^/]+\/maintenance-transfer$/) && method === 'POST') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      const message = await store.maintenanceTransferRoom(id, await readJsonBody(req));
      return sendJson(res, 200, { ok: true, message, data: await store.getAllSnapshot() });
    }

    // --- BẢN ĐĂNG KÝ ---
    if (pathname === '/api/ban-dang-ky' && method === 'POST') {
      const ma = await store.createBanDangKy({ ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 201, { ok: true, ma_dang_ky: ma, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/ban-dang-ky/') && method === 'PUT') {
      await store.updateBanDangKy(decodeURIComponent(pathname.split('/').pop()), { ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/ban-dang-ky/') && method === 'DELETE') {
      await store.deleteBanDangKy(decodeURIComponent(pathname.split('/').pop()), actor);
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/ban-dang-ky\/[^/]+\/(cancel|approve|reject)$/) && method === 'POST') {
      const parts = pathname.split('/');
      const b = await readJsonBody(req);
      await store.actionBanDangKy(decodeURIComponent(parts[3]), parts[4], b.ly_do_tu_choi, actor);
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/ban-dang-ky\/[^/]+\/request-revision$/) && method === 'POST') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      await store.requestRevisionBanDangKy(id, { ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/ban-dang-ky\/[^/]+\/request-reject$/) && method === 'POST') {
      const id = decodeURIComponent(pathname.split('/')[3]);
      await store.requestRejectBanDangKy(id, { ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    // --- XẾP LỊCH CHI TIẾT ---
    if (pathname === '/api/xep-lich/suggest-rooms' && method === 'GET') {
      const result = await store.suggestRoomsForRegistration({
        maDangKy: searchParams.get('maDangKy') || '',
        ngay: searchParams.get('ngay') || '',
        _actor: actor
      });
      return sendJson(res, 200, { ok: true, ...result });
    }
    if (pathname === '/api/xep-lich/check' && method === 'POST') {
      const resCheck = await store.checkScheduleConflicts({ ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 200, { ok: true, ...resCheck });
    }
    if (pathname === '/api/xep-lich/generate' && method === 'POST') {
      const createdIds = await store.generateSchedule({ ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 201, { ok: true, createdIds, data: await store.getAllSnapshot() });
    }

    // --- LỊCH PHÒNG ---
    if (pathname === '/api/lich-phong/confirm-day' && method === 'POST') {
      const result = await store.confirmDaySessions({ ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 200, { ok: true, ...result, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/lich-phong\/[^/]+\/status$/) && method === 'PUT') {
      await store.updateLichStatus(decodeURIComponent(pathname.split('/')[3]), { ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/lich-phong\/[^/]+\/reschedule$/) && method === 'PUT') {
      await store.rescheduleLich(decodeURIComponent(pathname.split('/')[3]), { ...(await readJsonBody(req)), _actor: actor });
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    // --- GIÁO VIÊN ---
    if (pathname === '/api/giao-vien' && method === 'POST') {
      const b = await readJsonBody(req);
      if (!b.ho_ten?.trim()) return sendError(res, 400, 'Vui lòng nhập họ tên giáo viên.');
      await store.createGiaoVien(b);
      return sendJson(res, 201, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/giao-vien\/[^/]+\/create-account$/) && method === 'POST') {
      const message = await store.createGiaoVienAccount(decodeURIComponent(pathname.split('/')[3]));
      return sendJson(res, 201, { ok: true, message, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/giao-vien/') && method === 'PUT') {
      await store.updateGiaoVien(decodeURIComponent(pathname.split('/').pop()), await readJsonBody(req));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/giao-vien/') && method === 'DELETE') {
      await store.deleteGiaoVien(decodeURIComponent(pathname.split('/').pop()));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    // --- NHÂN VIÊN ---
    if (pathname === '/api/nhan-vien' && method === 'POST') {
      const b = await readJsonBody(req);
      if (!b.ho_ten?.trim()) return sendError(res, 400, 'Vui lòng nhập họ tên nhân viên.');
      await store.createNhanVien(b);
      return sendJson(res, 201, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/nhan-vien\/[^/]+\/create-account$/) && method === 'POST') {
      const message = await store.createNhanVienAccount(decodeURIComponent(pathname.split('/')[3]));
      return sendJson(res, 201, { ok: true, message, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/nhan-vien/') && method === 'PUT') {
      await store.updateNhanVien(decodeURIComponent(pathname.split('/').pop()), await readJsonBody(req));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/nhan-vien/') && method === 'DELETE') {
      await store.deleteNhanVien(decodeURIComponent(pathname.split('/').pop()));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    // --- TÀI KHOẢN ---
    if (pathname === '/api/tai-khoan' && method === 'POST') {
      const b = await readJsonBody(req);
      if (!b.ten_dang_nhap?.trim()) return sendError(res, 400, 'Vui lòng nhập tên đăng nhập.');
      await store.createTaiKhoan(b);
      return sendJson(res, 201, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.match(/^\/api\/tai-khoan\/[^/]+\/toggle-lock$/) && method === 'POST') {
      await store.toggleLockTaiKhoan(decodeURIComponent(pathname.split('/')[3]));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/tai-khoan/') && method === 'PUT') {
      await store.updateTaiKhoan(decodeURIComponent(pathname.split('/').pop()), await readJsonBody(req));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/tai-khoan/') && method === 'DELETE') {
      await store.deleteTaiKhoan(decodeURIComponent(pathname.split('/').pop()));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    // --- DANH MỤC ---
    if (pathname === '/api/mon-hoc' && method === 'POST') {
      await store.createMonHoc(await readJsonBody(req));
      return sendJson(res, 201, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/mon-hoc/') && method === 'PUT') {
      await store.updateMonHoc(decodeURIComponent(pathname.split('/').pop()), await readJsonBody(req));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/mon-hoc/') && method === 'DELETE') {
      await store.deleteMonHoc(decodeURIComponent(pathname.split('/').pop()));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    if (pathname === '/api/bo-mon' && method === 'POST') {
      await store.createBoMon(await readJsonBody(req));
      return sendJson(res, 201, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/bo-mon/') && method === 'PUT') {
      await store.updateBoMon(decodeURIComponent(pathname.split('/').pop()), await readJsonBody(req));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/bo-mon/') && method === 'DELETE') {
      await store.deleteBoMon(decodeURIComponent(pathname.split('/').pop()));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    if (pathname === '/api/lop-hoc' && method === 'POST') {
      await store.createLopHoc(await readJsonBody(req));
      return sendJson(res, 201, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/lop-hoc/') && method === 'PUT') {
      await store.updateLopHoc(decodeURIComponent(pathname.split('/').pop()), await readJsonBody(req));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }
    if (pathname.startsWith('/api/lop-hoc/') && method === 'DELETE') {
      await store.deleteLopHoc(decodeURIComponent(pathname.split('/').pop()));
      return sendJson(res, 200, { ok: true, data: await store.getAllSnapshot() });
    }

    // --- THỐNG KÊ ---
    if (pathname === '/api/thong-ke' && method === 'GET') {
      const stats = await store.computeStats({
        maPhong: searchParams.get('maPhong') || '',
        ngayTu: searchParams.get('ngayTu') || '',
        ngayDen: searchParams.get('ngayDen') || '',
        namHoc: searchParams.get('namHoc') || '',
        hocKy: searchParams.get('hocKy') || ''
      });
      return sendJson(res, 200, { ok: true, stats });
    }

    if (pathname === '/api/thong-ke/export' && method === 'GET') {
      const stats = await store.computeStats({
        maPhong: searchParams.get('maPhong') || '',
        ngayTu: searchParams.get('ngayTu') || '',
        ngayDen: searchParams.get('ngayDen') || '',
        namHoc: searchParams.get('namHoc') || '',
        hocKy: searchParams.get('hocKy') || ''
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
        ...stats.tkNhanVien.map(r => [r.ma_nhan_vien, r.ho_ten, r.tong_buoi_phu_trach, r.da_hoan_thanh, r.chua_dien_ra].map(v => `"${String(v).replaceAll('"', '""')}"`).join(',')),
        '',
        '4. TỔNG HỢP THEO BỘ MÔN (sp_BaoCaoTongHopHocKy)',
        'Mã BM,Tên bộ môn,Số đơn,Tổng buổi hoàn thành,Tổng tiết',
        ...(stats.tkBoMon || []).map(r => [r.ma_bo_mon, r.ten_bo_mon, r.so_don, r.tong_buoi, r.tong_tiet].map(v => `"${String(v).replaceAll('"', '""')}"`).join(','))
      ];
      const csv = '\uFEFF' + lines.join('\r\n');
      res.writeHead(200, {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="BaoCaoThongKe_ITlab.csv"'
      });
      return res.end(csv);
    }

    // --- TRUNG TÂM DEMO 40 CÂU SQL / T-SQL ---
    if (pathname === '/api/sql-catalog' && method === 'GET') {
      return sendJson(res, 200, { ok: true, engine: store.engine, items: SQL_CATALOG });
    }
    if (pathname === '/api/sql-catalog/run' && method === 'POST') {
      const { id } = await readJsonBody(req);
      const result = await store.runSqlCatalogItem(id);
      return sendJson(res, 200, { ok: true, ...result });
    }

    return sendError(res, 404, 'API endpoint không tồn tại.');
  } catch (err) {
    const code = err.statusCode || (err.message?.includes('Không tìm thấy') ? 404 : (err.message?.includes('Chỉ') || err.message?.includes('Vui lòng') ? 400 : 500));
    return sendError(res, code, err.message || 'Lỗi xử lý máy chủ.');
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
        if (err2) { res.writeHead(404); return res.end('Not found'); }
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

initStore().then(s => {
  store = s;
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
}).catch(err => {
  console.error('Khong the khoi dong server:', err);
  process.exit(1);
});
