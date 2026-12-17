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
    assert.equal(boot.json.data.nhanVien.length, 7);
    assert.equal(boot.json.data.taiKhoan.length, 23);
    assert.equal(boot.json.data.phongThucHanh.length, 7);
    assert.equal(boot.json.data.lopHoc.length, 6);
    assert.ok(boot.json.data.banDangKy.length >= 25);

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

    // Create -> Cancel -> Delete registration directly on SQL Server (with 2 merged classes + room + shift)
    const createReg = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2026-2027',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        danh_sach_lop: ['CNTT1', 'TTNT'],
        ten_mon_hoc: 'Thiết kế web',
        ma_phong_mong_muon: 'PH02',
        ca_hoc: 'SANG',
        thu_trong_tuan: 'Thứ 3',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3,
        ngay_bat_dau: '2027-03-02',
        ngay_ket_thuc: '2027-03-16',
        tong_so_buoi: 3
      })
    });
    assert.equal(createReg.status, 201);
    const maDK = createReg.json.ma_dang_ky;
    const createdRow = createReg.json.data.banDangKy.find(r => r.ma_dang_ky === maDK);
    assert.equal(createdRow.ten_lop, 'CNTT1 + TTNT');
    assert.equal(createdRow.quan_so, 39);
    assert.equal(createdRow.ma_phong_mong_muon, 'PH02');

    // Shift validation blocks cross-shift (SANG 5-8)
    const badShift = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2026-2027',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        danh_sach_lop: ['CNTT1'],
        ten_mon_hoc: 'Thiết kế web',
        ma_phong_mong_muon: 'PH01',
        ca_hoc: 'SANG',
        thu_trong_tuan: 'Thứ 3',
        tiet_bat_dau: 5,
        tiet_ket_thuc: 8,
        ngay_bat_dau: '2027-03-02',
        ngay_ket_thuc: '2027-03-16',
        tong_so_buoi: 3
      })
    });
    assert.equal(badShift.status, 400);

    const chk = await req('/api/xep-lich/check', {
      method: 'POST',
      body: JSON.stringify({
        ma_dang_ky: maDK,
        ma_phong: 'PH02',
        ngay_bat_dau: '2027-03-02',
        ngay_ket_thuc: '2027-03-16',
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
    assert.equal(stats.json.stats.tkPhong.length, 7);

    // Date validation: SQL Trigger blocks NgayBatDau > NgayKetThuc (dd/mm/yyyy)
    const badReg = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2026-2027',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        danh_sach_lop: ['CNTT1'],
        ten_mon_hoc: 'Thiết kế web',
        ma_phong_mong_muon: 'PH01',
        ca_hoc: 'SANG',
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

    // Full revision/resubmit/reject + merged-class capacity check (CNTT1+CNTT2 = 48 SV > PH07 25 SV) + room-based staff auth
    const wfCreate = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2026-2027',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        danh_sach_lop: ['CNTT1', 'CNTT2'],
        ten_mon_hoc: 'Cơ sở dữ liệu',
        ma_phong_mong_muon: 'PH07',
        ca_hoc: 'SANG',
        thu_trong_tuan: 'Thứ 3',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3,
        ngay_bat_dau: '01/06/2027',
        ngay_ket_thuc: '15/06/2027',
        tong_so_buoi: 3
      })
    });
    assert.equal(wfCreate.status, 201);
    const wfMa = wfCreate.json.ma_dang_ky;

    // Conflict check detects merged-class capacity violation (PH07 has 25 < 48 SV) and returns conflictFields
    const badChk = await req('/api/xep-lich/check', {
      method: 'POST',
      body: JSON.stringify({
        ma_dang_ky: wfMa,
        ma_phong: 'PH07',
        ngay_bat_dau: '01/06/2027',
        ngay_ket_thuc: '15/06/2027',
        tiet_bat_dau: 1,
        tiet_ket_thuc: 3
      })
    });
    assert.equal(badChk.status, 200);
    assert.equal(badChk.json.valid, false);
    assert.ok(badChk.json.message.includes('Sức chứa phòng'));
    assert.ok(badChk.json.conflictFields.includes('ten_lop'));
    assert.ok(badChk.json.conflictFields.includes('ma_phong_mong_muon'));

    // Suggest rooms (sp_TimPhongPhuHopChoDangKy): only rooms >= 48 SV (PH06=48, PH03=50)
    const suggest = await req(`/api/xep-lich/suggest-rooms?maDangKy=${wfMa}&ngay=01/06/2027`);
    assert.equal(suggest.status, 200);
    assert.ok(Array.isArray(suggest.json.rooms) && suggest.json.rooms.every(r => r.suc_chua >= 48));
    assert.ok(Array.isArray(stats.json.stats.tkBoMon) && stats.json.stats.tkBoMon.length === 5);

    // Employee room-ownership authorization checks:
    // NV001 (nv1) owns PH01 -> MUST be blocked (403) on wfMa (registered for PH07)
    // NV007 (nv7) owns PH07 -> ALLOWED (200) on wfMa (registered for PH07)
    const nv1Headers = { 'X-Actor-Username': 'nv1', 'X-Actor-Role': 'NhanVien', 'X-Actor-MaHoSo': 'NV001' };
    const nv7Headers = { 'X-Actor-Username': 'nv7', 'X-Actor-Role': 'NhanVien', 'X-Actor-MaHoSo': 'NV007' };

    const deniedCheck = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv1Headers,
      body: JSON.stringify({ ma_dang_ky: wfMa, ma_phong: 'PH07', ngay_bat_dau: '01/06/2027', ngay_ket_thuc: '15/06/2027', tiet_bat_dau: 1, tiet_ket_thuc: 3 })
    });
    assert.equal(deniedCheck.status, 403);

    const deniedRev = await req(`/api/ban-dang-ky/${wfMa}/request-revision`, {
      method: 'POST',
      headers: nv1Headers,
      body: JSON.stringify({ truong_loi: ['ten_lop'], noi_dung_yeu_cau_sua: 'Test' })
    });
    assert.equal(deniedRev.status, 403);

    const deniedConfirmOther = await req('/api/lich-phong/confirm-day', {
      method: 'POST',
      headers: nv1Headers,
      body: JSON.stringify({ ngay: '17/12/2026', nhan_vien_phu_trach: 'NV007 - Bùi Thu Hiền' })
    });
    assert.equal(deniedConfirmOther.status, 403);

    const allowedCheck = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv7Headers,
      body: JSON.stringify({ ma_dang_ky: wfMa, ma_phong: 'PH07', ngay_bat_dau: '01/06/2027', ngay_ket_thuc: '15/06/2027', tiet_bat_dau: 1, tiet_ket_thuc: 3 })
    });
    assert.equal(allowedCheck.status, 200);

    // 1) Employee cannot request reject before requesting revision
    const earlyReject = await req(`/api/ban-dang-ky/${wfMa}/request-reject`, { method: 'POST', body: '{}' });
    assert.equal(earlyReject.status, 400);

    // 2) Employee requests revision -> GV gets CHO_GV_SUA + notification
    const reqRev = await req(`/api/ban-dang-ky/${wfMa}/request-revision`, {
      method: 'POST',
      headers: nv7Headers,
      body: JSON.stringify({
        truong_loi: ['ten_lop', 'ngay_bat_dau'],
        noi_dung_yeu_cau_sua: 'Phòng P.205 chỉ có 25 máy, không đủ 48 SV.'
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
        danh_sach_lop: ['CNTT1'],
        ten_mon_hoc: 'Cơ sở dữ liệu',
        ma_phong_mong_muon: 'PH07',
        ca_hoc: 'SANG',
        ngay_bat_dau: '01/06/2027',
        ngay_ket_thuc: '15/06/2027',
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

    // 5b) Test new V6 features: Teacher registers without periods (mixed T3 Sáng + T5 Chiều), Staff assigns per-weekday periods & uses new room slot finder
    const mixCreate = await req('/api/ban-dang-ky', {
      method: 'POST',
      body: JSON.stringify({
        nam_hoc: '2026-2027',
        hoc_ky: '2',
        giao_vien: 'Nguyễn Minh Anh',
        danh_sach_lop: ['TTNT'],
        ten_mon_hoc: 'Python cơ bản',
        ma_phong_mong_muon: 'PH07',
        thu_trong_tuan: 'Thứ 3 (Sáng), Thứ 5 (Chiều)',
        ngay_bat_dau: '01/07/2027',
        ngay_ket_thuc: '08/07/2027',
        tong_so_buoi: 3
      })
    });
    assert.equal(mixCreate.status, 201, `mixCreate failed: ${mixCreate.text}`);
    const mixMa = mixCreate.json.ma_dang_ky;
    const mixRow = mixCreate.json.data.banDangKy.find(r => r.ma_dang_ky === mixMa);
    assert.equal(mixRow.thu_trong_tuan, 'Thứ 3 (Sáng), Thứ 5 (Chiều)');

    const mixSlots = [
      { thu: 'Thứ 3', ca: 'SANG', tiet_bat_dau: 2, tiet_ket_thuc: 4 },
      { thu: 'Thứ 5', ca: 'CHIEU', tiet_bat_dau: 8, tiet_ket_thuc: 10 }
    ];
    const mixChk = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv7Headers,
      body: JSON.stringify({
        ma_dang_ky: mixMa,
        ma_phong: 'PH07',
        ngay_bat_dau: '01/07/2027',
        ngay_ket_thuc: '08/07/2027',
        slot_configs: mixSlots
      })
    });
    assert.equal(mixChk.status, 200, `mixChk failed: ${mixChk.text}`);
    assert.equal(mixChk.json.valid, true, `mixChk invalid: ${mixChk.text}`);
    assert.ok(mixChk.json.message.includes('Thứ 3 (Sáng: tiết 2-4)'));
    assert.ok(mixChk.json.message.includes('Thứ 5 (Chiều: tiết 8-10)'));

    // Cross-shift period on a single weekday slot must fail validation
    const mixBadChk = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv7Headers,
      body: JSON.stringify({
        ma_dang_ky: mixMa,
        ma_phong: 'PH07',
        ngay_bat_dau: '01/07/2027',
        ngay_ket_thuc: '08/07/2027',
        slot_configs: [{ thu: 'Thứ 3', ca: 'SANG', tiet_bat_dau: 5, tiet_ket_thuc: 8 }]
      })
    });
    assert.equal(mixBadChk.status, 200);
    assert.equal(mixBadChk.json.valid, false);

    // Exceeding TongSoBuoi must fail validation
    const overCapChk = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv7Headers,
      body: JSON.stringify({
        ma_dang_ky: mixMa,
        ma_phong: 'PH07',
        ngay_bat_dau: '01/07/2027',
        ngay_ket_thuc: '29/07/2027',
        so_buoi_can_xep: 6,
        slot_configs: mixSlots
      })
    });
    assert.equal(overCapChk.status, 200);
    assert.equal(overCapChk.json.valid, false);
    assert.ok(overCapChk.json.message.includes('chỉ còn thiếu 3 buổi'));

    // Cross-room Teacher conflict check: GV001 (Nguyễn Minh Anh) teaches BDK001/PH01 on 05/01/2026 Tiết 1-3
    const crossRoomTeacherChk = await req('/api/xep-lich/check', {
      method: 'POST',
      headers: nv7Headers,
      body: JSON.stringify({
        ma_dang_ky: mixMa,
        ma_phong: 'PH07',
        ngay_bat_dau: '05/01/2026',
        ngay_ket_thuc: '05/01/2026',
        so_buoi_can_xep: 1,
        slot_configs: [{ thu: 'Thứ 2', ca: 'SANG', tiet_bat_dau: 1, tiet_ket_thuc: 3 }]
      })
    });
    assert.equal(crossRoomTeacherChk.status, 200);
    assert.equal(crossRoomTeacherChk.json.valid, false);
    assert.ok(crossRoomTeacherChk.json.message.includes('Trùng lịch giáo viên'));

    // Staff reschedule guards: NV001 cannot move PH01 session to PH02 (403) or cross-shift 5-8 (400)
    const crossRoomMove = await req('/api/lich-phong/LP001/reschedule', {
      method: 'PUT',
      headers: nv1Headers,
      body: JSON.stringify({ ma_phong: 'PH02', ngay: '05/01/2026', tiet_bat_dau: 1, tiet_ket_thuc: 3 })
    });
    assert.equal(crossRoomMove.status, 403);

    const crossShiftMove = await req('/api/lich-phong/LP001/reschedule', {
      method: 'PUT',
      headers: nv1Headers,
      body: JSON.stringify({ ma_phong: 'PH01', ngay: '05/01/2026', tiet_bat_dau: 5, tiet_ket_thuc: 8 })
    });
    assert.equal(crossShiftMove.status, 400);

    // Notification scoping: maintenance room notifications must NOT be visible to GiaoVien
    const maintNotifs = boot.json.data.notifications.filter(n => n.text.includes('bảo trì'));
    assert.ok(maintNotifs.length > 0 && maintNotifs.every(n => Array.isArray(n.roles) && !n.roles.includes('GiaoVien')));

    // Admin cannot approve an unscheduled (0/3) registration
    const earlyApprove = await req(`/api/ban-dang-ky/${mixMa}/approve`, { method: 'POST', body: '{}' });
    assert.equal(earlyApprove.status, 400);
    assert.ok(earlyApprove.json.error.includes('Chưa thể duyệt'));

    // Cleanup mixed registration (cancel -> cannot re-reject -> delete)
    const mixCancel = await req(`/api/ban-dang-ky/${mixMa}/cancel`, { method: 'POST', body: '{}' });
    assert.equal(mixCancel.status, 200);
    const reReject = await req(`/api/ban-dang-ky/${mixMa}/reject`, { method: 'POST', body: JSON.stringify({ ly_do_tu_choi: 'Test' }) });
    assert.equal(reReject.status, 400);
    const mixDel = await req(`/api/ban-dang-ky/${mixMa}`, { method: 'DELETE' });
    assert.equal(mixDel.status, 200);

    // 5c) Test upgraded Teacher range room search (/api/phong-trong) & Staff slot finder (/api/phong-trong/slots)
    const availRange = await req('/api/phong-trong?tuNgay=21/12/2026&denNgay=30/12/2026&thu=Th%E1%BB%A9%202,Th%E1%BB%A9%204&tietBD=1&tietKT=3');
    assert.equal(availRange.status, 200, `availRange failed: ${availRange.text}`);
    assert.ok(Array.isArray(availRange.json.rooms));
    assert.ok(!availRange.json.rooms.some(r => r.ma_phong === 'PH01'), 'PH01 should be busy on Mon/Wed 1-3 in late Dec 2026');

    const slotFinder = await req('/api/phong-trong/slots?tuNgay=21/12/2026&denNgay=30/12/2026&thu=Th%E1%BB%A9%202,Th%E1%BB%A9%204&ca=SANG,CHIEU');
    assert.equal(slotFinder.status, 200, `slotFinder failed: ${slotFinder.text}`);
    assert.equal(slotFinder.json.periods.length, 12);
    assert.ok(Array.isArray(slotFinder.json.rooms) && slotFinder.json.rooms.length === 7);
    const ph01Slots = slotFinder.json.rooms.find(r => r.ma_phong === 'PH01');
    assert.ok(ph01Slots && ph01Slots.slots.length === 12);
    assert.equal(ph01Slots.slots[0].busy, true);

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
