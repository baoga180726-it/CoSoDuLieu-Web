const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

const PORT = 3201;
const BASE = `http://127.0.0.1:${PORT}`;

async function req(url, options = {}) {
  const res = await fetch(`${BASE}${url}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, text, json };
}

async function run() {
  const child = spawn(process.execPath, ['server.js'], {
    cwd: __dirname,
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1', DB_ENGINE: 'sqlserver' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('SQL Server server startup timeout')), 10000);
    child.stdout.on('data', d => {
      if (d.toString().includes('dang chay tai')) {
        clearTimeout(timer);
        resolve();
      }
    });
    child.stderr.on('data', d => console.error('[STDERR]', d.toString()));
  });

  try {
    const health = await req('/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.json.engine, 'sqlserver');
    assert.equal(health.json.database, 'QL_LichThucHanh_V4');

    const boot = await req('/api/bootstrap');
    assert.equal(boot.status, 200);
    assert.equal(boot.json.data.giaoVien.length, 15);
    assert.equal(boot.json.data.nhanVien.length, 13);
    assert.equal(boot.json.data.taiKhoan.length, 29);

    const loginAdmin = await req('/api/login', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap: 'admin', matKhau: '123' })
    });
    assert.equal(loginAdmin.status, 200);
    assert.equal(loginAdmin.json.session.vaiTro, 'TruongTrungTam');

    const loginGV = await req('/api/login', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap: 'gv1', matKhau: 'gv1' })
    });
    assert.equal(loginGV.status, 200);
    assert.equal(loginGV.json.session.hoTen, 'Nguyễn Minh Anh');

    // Create -> Cancel -> Delete registration directly on SQL Server
    const createReg = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2025-2026',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        ten_lop: 'CNTT-K40A',
        ten_mon_hoc: 'Thiết kế web',
        thu_trong_tuan: 'Thứ 3',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3,
        ngay_bat_dau: '2026-03-03',
        ngay_ket_thuc: '2026-03-17',
        tong_so_buoi: 3
      })
    });
    assert.equal(createReg.status, 201);
    const maDK = createReg.json.ma_dang_ky;

    const chk = await req('/api/xep-lich/check', {
      method: 'POST',
      body: JSON.stringify({
        ma_dang_ky: maDK,
        ma_phong: 'PH02',
        ngay_bat_dau: '2026-03-03',
        ngay_ket_thuc: '2026-03-17',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3
      })
    });
    assert.equal(chk.status, 200);
    assert.equal(chk.json.valid, true);

    const cancel = await req(`/api/ban-dang-ky/${maDK}/cancel`, { method: 'POST', body: '{}' });
    assert.equal(cancel.status, 200);

    const del = await req(`/api/ban-dang-ky/${maDK}`, { method: 'DELETE' });
    assert.equal(del.status, 200);

    const stats = await req('/api/thong-ke');
    assert.equal(stats.status, 200);
    assert.equal(stats.json.stats.tkPhong.length, 6);

    // Date validation: SQL Trigger blocks NgayBatDau > NgayKetThuc (dd/mm/yyyy)
    const badReg = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2025-2026',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        ten_lop: 'CNTT-K40A',
        ten_mon_hoc: 'Thiết kế web',
        thu_trong_tuan: 'Thứ 3',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3,
        ngay_bat_dau: '15/12/2026',
        ngay_ket_thuc: '01/12/2026',
        tong_so_buoi: 3
      })
    });
    assert.equal(badReg.status, 400);
    assert.ok(badReg.json.error.includes('Ngày bắt đầu không được lớn hơn ngày kết thúc'));

    // Full revision/resubmit/reject + capacity check + suggest-rooms test on temporary BDK (HTTT-K41 = 42 SV)
    const wfCreate = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2025-2026',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        ten_lop: 'HTTT-K41',
        ten_mon_hoc: 'Cơ sở dữ liệu',
        thu_trong_tuan: 'Thứ 3',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3,
        ngay_bat_dau: '02/06/2026',
        ngay_ket_thuc: '16/06/2026',
        tong_so_buoi: 3
      })
    });
    assert.equal(wfCreate.status, 201);
    const wfMa = wfCreate.json.ma_dang_ky;

    // Conflict check detects capacity violation (PH01 has 40 < 42 SV) and returns conflictFields
    const badChk = await req('/api/xep-lich/check', {
      method: 'POST',
      body: JSON.stringify({
        ma_dang_ky: wfMa,
        ma_phong: 'PH01',
        ngay_bat_dau: '02/06/2026',
        ngay_ket_thuc: '16/06/2026',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3
      })
    });
    assert.equal(badChk.status, 200);
    assert.equal(badChk.json.valid, false);
    assert.ok(badChk.json.message.includes('Sức chứa phòng'));
    assert.ok(badChk.json.conflictFields.includes('ten_lop'));

    // Suggest rooms (sp_TimPhongPhuHopChoDangKy) & tkBoMon
    const suggest = await req(`/api/xep-lich/suggest-rooms?maDangKy=${wfMa}&ngay=02/06/2026`);
    assert.equal(suggest.status, 200);
    assert.ok(Array.isArray(suggest.json.rooms) && suggest.json.rooms.length > 0);
    assert.ok(Array.isArray(stats.json.stats.tkBoMon) && stats.json.stats.tkBoMon.length === 5);

    // Verify LP005 stays Hủy / Dời (2), past sessions are Đã sử dụng (1), and staff assigned by subject
    const lp005 = boot.json.data.lichPhong.find(l => l.ma_lich_phong === 'LP005');
    assert.ok(lp005 && lp005.trang_thai === 'Hủy / Dời (2)');
    assert.equal(lp005.nhan_vien_phu_trach, 'NV005 - Phạm Đức Duy');
    const lp015 = boot.json.data.lichPhong.find(l => l.ma_lich_phong === 'LP015');
    assert.ok(lp015 && lp015.trang_thai === 'Đã sử dụng (1)');
    assert.equal(lp015.nhan_vien_phu_trach, 'NV007 - Bùi Thu Hiền');
    const lp016 = boot.json.data.lichPhong.find(l => l.ma_lich_phong === 'LP016');
    assert.ok(lp016 && lp016.trang_thai === 'Chưa diễn ra (0)');

    // Employee subject-ownership authorization checks:
    // NV001 (nv1) owns MH01 (Lập trình C) -> MUST be blocked (403) on BDK001 (MH03) / wfMa (MH03) / LP016 (MH09)
    const nv1Headers = { 'X-Actor-Username': 'nv1', 'X-Actor-Role': 'NhanVien', 'X-Actor-MaHoSo': 'NV001' };
    const nv3Headers = { 'X-Actor-Username': 'nv3', 'X-Actor-Role': 'NhanVien', 'X-Actor-MaHoSo': 'NV003' };

    const deniedCheck = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv1Headers,
      body: JSON.stringify({ ma_dang_ky: wfMa, ma_phong: 'PH02', ngay_bat_dau: '02/06/2026', ngay_ket_thuc: '16/06/2026', tiet_bat_dau: 1, tiet_ket_thuc: 3 })
    });
    assert.equal(deniedCheck.status, 403);

    const deniedRev = await req(`/api/ban-dang-ky/${wfMa}/request-revision`, {
      method: 'POST',
      headers: nv1Headers,
      body: JSON.stringify({ truong_loi: ['ten_lop'], noi_dung_yeu_cau_sua: 'Test' })
    });
    assert.equal(deniedRev.status, 403);

    const deniedStatus = await req('/api/lich-phong/LP016/status', {
      method: 'PUT',
      headers: nv1Headers,
      body: JSON.stringify({ trang_thai: 'Đã sử dụng (1)', ghi_chu: '' })
    });
    assert.equal(deniedStatus.status, 403);

    const deniedConfirmOther = await req('/api/lich-phong/confirm-day', {
      method: 'POST',
      headers: nv1Headers,
      body: JSON.stringify({ ngay: '17/12/2026', nhan_vien_phu_trach: 'NV007 - Bùi Thu Hiền' })
    });
    assert.equal(deniedConfirmOther.status, 403);

    // NV003 (nv3) owns MH03 (Cơ sở dữ liệu) -> ALLOWED (200) on wfMa (MH03)
    const allowedCheck = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv3Headers,
      body: JSON.stringify({ ma_dang_ky: wfMa, ma_phong: 'PH02', ngay_bat_dau: '02/06/2026', ngay_ket_thuc: '16/06/2026', tiet_bat_dau: 1, tiet_ket_thuc: 3 })
    });
    assert.equal(allowedCheck.status, 200);
    assert.equal(allowedCheck.json.valid, true);

    // 1) Employee cannot request reject before requesting revision
    const earlyReject = await req(`/api/ban-dang-ky/${wfMa}/request-reject`, { method: 'POST', body: '{}' });
    assert.equal(earlyReject.status, 400);

    // 2) Employee requests revision -> GV gets CHO_GV_SUA + notification
    const reqRev = await req(`/api/ban-dang-ky/${wfMa}/request-revision`, {
      method: 'POST',
      body: JSON.stringify({
        truong_loi: ['ten_lop', 'ngay_bat_dau'],
        noi_dung_yeu_cau_sua: 'Phòng không đủ sức chứa 42 SV.'
      })
    });
    assert.equal(reqRev.status, 200);
    const revRow = reqRev.json.data.banDangKy.find(r => r.ma_dang_ky === wfMa);
    assert.equal(revRow.trang_thai_xu_ly, 'CHO_GV_SUA');
    assert.deepEqual(revRow.truong_loi, ['ten_lop', 'ngay_bat_dau']);
    assert.ok(reqRev.json.data.notifications.some(n => n.targetId === wfMa && n.roles?.includes('GiaoVien')));

    // 3) Teacher revises & resubmits -> resets back to DA_SUA_GUI_LAI so employee can send revision again
    const gvResubmit = await req(`/api/ban-dang-ky/${wfMa}`, {
      method: 'PUT',
      body: JSON.stringify({
        ten_lop: 'CNTT-K40A',
        ten_mon_hoc: 'Cơ sở dữ liệu',
        ngay_bat_dau: '02/06/2026',
        ngay_ket_thuc: '16/06/2026',
        thu_trong_tuan: 'Thứ 3',
        tong_so_buoi: 3,
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3
      })
    });
    assert.equal(gvResubmit.status, 200);
    const resubRow = gvResubmit.json.data.banDangKy.find(r => r.ma_dang_ky === wfMa);
    assert.equal(resubRow.trang_thai_xu_ly, 'DA_SUA_GUI_LAI');
    assert.deepEqual(resubRow.truong_loi, []);

    // 4) Employee requests revision again, then escalates to Admin reject request
    const reqRev2 = await req(`/api/ban-dang-ky/${wfMa}/request-revision`, {
      method: 'POST',
      body: JSON.stringify({ truong_loi: ['tiet_bat_dau'], noi_dung_yeu_cau_sua: 'Trùng tiết buổi 2.' })
    });
    assert.equal(reqRev2.status, 200);

    const reqRej = await req(`/api/ban-dang-ky/${wfMa}/request-reject`, {
      method: 'POST',
      body: JSON.stringify({ noi_dung_yeu_cau_sua: 'Quá hạn GV chưa sửa.' })
    });
    assert.equal(reqRej.status, 200);
    const rejRow = reqRej.json.data.banDangKy.find(r => r.ma_dang_ky === wfMa);
    assert.equal(rejRow.trang_thai_xu_ly, 'CHO_ADMIN_TU_CHOI');
    assert.ok(reqRej.json.data.notifications.some(n => n.targetId === wfMa && n.roles?.includes('TruongTrungTam')));

    // 5) Admin rejects and cleans up test record
    const adminReject = await req(`/api/ban-dang-ky/${wfMa}/reject`, {
      method: 'POST',
      body: JSON.stringify({ ly_do_tu_choi: 'Quá hạn GV chưa sửa.' })
    });
    assert.equal(adminReject.status, 200);
    const wfDel = await req(`/api/ban-dang-ky/${wfMa}`, { method: 'DELETE' });
    assert.equal(wfDel.status, 200);

    // 6) Verify & execute ALL 40 SQL & T-SQL catalog items against SQL Server
    const cat = await req('/api/sql-catalog');
    assert.equal(cat.status, 200);
    assert.equal(cat.json.items.length, 40);
    for (const item of cat.json.items) {
      const r = await req('/api/sql-catalog/run', {
        method: 'POST',
        body: JSON.stringify({ id: item.id })
      });
      assert.equal(r.status, 200, `Failed SQL catalog item ${item.id}: ${r.text}`);
      assert.ok(Array.isArray(r.json.tables));
    }

    console.log('ALL_SQLSERVER_TESTS_PASSED');
  } finally {
    child.kill();
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
