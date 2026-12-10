const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');

const PORT = 3199;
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
    env: { ...process.env, PORT: String(PORT), HOST: '127.0.0.1' },
    stdio: ['ignore', 'pipe', 'pipe']
  });

  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Server startup timeout')), 5000);
    child.stdout.on('data', d => {
      if (d.toString().includes('dang chay tai')) {
        clearTimeout(timer);
        resolve();
      }
    });
    child.stderr.on('data', d => console.error('[STDERR]', d.toString()));
  });

  try {
    // 1. Static HTML + MTA logo
    const html = await req('/');
    assert.equal(html.status, 200);
    const logo = await req('/logo-mta.webp');
    assert.equal(logo.status, 200);

    // 2. Verify 15 GV, 10 NV, and admin accounts
    const boot = await req('/api/bootstrap');
    assert.equal(boot.status, 200);
    assert.equal(boot.json.data.giaoVien.length, 15);
    assert.equal(boot.json.data.nhanVien.length, 10);
    assert.equal(boot.json.data.taiKhoan.length, 26);

    // 3. Login with gv1..gv15, nv1..nv10, admin
    const loginGV15 = await req('/api/login', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap: 'gv15', matKhau: 'gv15' })
    });
    assert.equal(loginGV15.status, 200);
    assert.equal(loginGV15.json.session.vaiTro, 'GiaoVien');

    const loginNV10 = await req('/api/login', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap: 'nv10', matKhau: 'nv10' })
    });
    assert.equal(loginNV10.status, 200);
    assert.equal(loginNV10.json.session.vaiTro, 'NhanVien');

    const loginAdmin = await req('/api/login', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap: 'admin', matKhau: '123' })
    });
    assert.equal(loginAdmin.status, 200);
    assert.equal(loginAdmin.json.session.vaiTro, 'TruongTrungTam');

    // 4. Forgot password -> status -> admin resolve -> login with new pass
    const fp = await req('/api/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap: 'gv5', soDienThoai: '0905000005' })
    });
    assert.equal(fp.status, 200);

    const fpStatus = await req('/api/forgot-password/status?tenDangNhap=gv5&soDienThoai=0905000005');
    assert.equal(fpStatus.status, 200);
    assert.equal(fpStatus.json.request.trang_thai, 'Chờ xử lý');
    const reqId = fpStatus.json.request.id;

    const resolveFp = await req(`/api/forgot-password/${reqId}/resolve`, {
      method: 'POST',
      body: JSON.stringify({ mat_khau_moi: 'newpass5', mo_khoa: true })
    });
    assert.equal(resolveFp.status, 200);

    const loginNewPass = await req('/api/login', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap: 'gv5', matKhau: 'newpass5' })
    });
    assert.equal(loginNewPass.status, 200);

    // 5. Delete ban_dang_ky rules (blocked on Approved/Pending, allowed on Cancelled/Rejected)
    const delApproved = await req('/api/ban-dang-ky/BDK001', { method: 'DELETE' });
    assert.equal(delApproved.status, 400);

    const delCancelled = await req('/api/ban-dang-ky/BDK005', { method: 'DELETE' });
    assert.equal(delCancelled.status, 200);

    // 6. Workflow test (request-revision -> GV resubmit -> request-revision -> request-reject -> admin reject)
    const wfRev = await req('/api/ban-dang-ky/BDK003/request-revision', {
      method: 'POST',
      body: JSON.stringify({ truong_loi: ['ngay_bat_dau'], noi_dung_yeu_cau_sua: 'Đổi ngày thử' })
    });
    assert.equal(wfRev.status, 200);
    assert.equal(wfRev.json.data.banDangKy.find(r => r.ma_dang_ky === 'BDK003').trang_thai_xu_ly, 'CHO_GV_SUA');

    const wfResub = await req('/api/ban-dang-ky/BDK003', {
      method: 'PUT',
      body: JSON.stringify({
        ten_lop: 'HTTT-K41',
        ten_mon_hoc: 'Cơ sở dữ liệu',
        ngay_bat_dau: '07/01/2026',
        ngay_ket_thuc: '18/03/2026',
        thu_trong_tuan: 'Thứ 4',
        tong_so_buoi: 10,
        tiet_bat_dau: 4,
        tiet_ket_thuc: 6
      })
    });
    assert.equal(wfResub.status, 200);
    assert.equal(wfResub.json.data.banDangKy.find(r => r.ma_dang_ky === 'BDK003').trang_thai_xu_ly, 'DA_SUA_GUI_LAI');

    await req('/api/ban-dang-ky/BDK003/request-revision', {
      method: 'POST',
      body: JSON.stringify({ truong_loi: ['tiet_bat_dau'], noi_dung_yeu_cau_sua: 'Trùng tiết' })
    });
    const wfEsc = await req('/api/ban-dang-ky/BDK003/request-reject', {
      method: 'POST',
      body: JSON.stringify({ noi_dung_yeu_cau_sua: 'Chờ admin từ chối' })
    });
    assert.equal(wfEsc.status, 200);
    assert.equal(wfEsc.json.data.banDangKy.find(r => r.ma_dang_ky === 'BDK003').trang_thai_xu_ly, 'CHO_ADMIN_TU_CHOI');

    console.log('ALL_UPDATED_API_TESTS_PASSED');
  } finally {
    child.kill();
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
