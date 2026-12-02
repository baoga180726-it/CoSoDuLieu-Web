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
    assert.equal(boot.json.data.nhanVien.length, 10);
    assert.equal(boot.json.data.taiKhoan.length, 26);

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

    console.log('ALL_SQLSERVER_TESTS_PASSED');
  } finally {
    child.kill();
  }
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
