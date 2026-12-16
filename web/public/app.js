(() => {
  'use strict';

  const SESSION_KEY = 'itlab_web_session';

  const state = {
    session: null,
    snapshot: null,
    stats: null,
    activeMenu: null,
    showForgot: false,
    forgotCheckResult: null,
    showNotif: false,
    mobileMenuOpen: false,
    selectedIds: {},
    sqlCatalog: null,
    sqlCatalogResult: null,
    datLichMessage: null,
    viewFilters: {
      xemLichMaDK: '',
      availableRoomIds: null
    },
    activeTab: {
      baoCao: 'phong',
      danhMuc: 'monHoc',
      taiKhoan: 'accounts'
    }
  };

  function esc(v) {
    return String(v ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function toast(msg, type = 'info') {
    const box = document.getElementById('toast-container');
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(() => el.remove(), 3800);
  }

  function openModal(title, htmlContent) {
    const root = document.getElementById('modal-root');
    root.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-box" role="dialog" aria-modal="true">
          <div class="modal-header">
            <h3>${esc(title)}</h3>
            <button type="button" class="btn btn-sm btn-ghost" id="modal-close-btn">Đóng</button>
          </div>
          <div class="modal-body">${htmlContent}</div>
        </div>
      </div>
    `;
    root.querySelector('#modal-close-btn').onclick = closeModal;
    root.querySelector('#modal-backdrop').onclick = (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    };
  }

  function closeModal() {
    document.getElementById('modal-root').innerHTML = '';
  }

  async function api(url, options = {}) {
    const actorHeaders = state.session ? {
      'X-Actor-Username': state.session.tenDangNhap || '',
      'X-Actor-Role': state.session.vaiTro || '',
      'X-Actor-MaHoSo': state.session.maHoSo || ''
    } : {};
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...actorHeaders, ...(options.headers || {}) },
      ...options
    });
    const payload = await res.json().catch(() => ({ ok: false, error: 'Phản hồi máy chủ không hợp lệ.' }));
    if (!res.ok || payload.ok === false) {
      throw new Error(payload.error || `Lỗi HTTP ${res.status}`);
    }
    return payload;
  }

  function mtaLogoImg(size = 54) {
    return `<img src="/logo-mta.webp" alt="Logo Học viện Kỹ thuật Quân sự" class="logo-mta" style="width:${size}px;height:${size}px;" />`;
  }

  const VN_WEEKDAYS = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

  function todayVN(now = new Date()) {
    const dd = String(now.getDate()).padStart(2, '0');
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    return `${dd}/${mm}/${now.getFullYear()}`;
  }

  function formatLiveClock(now = new Date()) {
    const thu = VN_WEEKDAYS[now.getDay()];
    const hh = String(now.getHours()).padStart(2, '0');
    const mi = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');
    return `${thu}, ${todayVN(now)} • ${hh}:${mi}:${ss}`;
  }

  function getStaffForSubject(tenMonHoc, maMonHoc = '') {
    const list = state.snapshot?.nhanVien || [];
    const found = list.find(nv =>
      (maMonHoc && nv.ma_mon_hoc_phu_trach === maMonHoc) ||
      (tenMonHoc && nv.ten_mon_hoc_phu_trach === tenMonHoc)
    );
    if (found) return `${found.ma_nhan_vien} - ${found.ho_ten}`;
    return list[0] ? `${list[0].ma_nhan_vien} - ${list[0].ho_ten}` : 'Chưa phân công';
  }

  function getCurrentEmployeeSubject() {
    if (!state.session || state.session.vaiTro !== 'NhanVien') return null;
    const me = (state.snapshot?.nhanVien || []).find(nv => nv.ma_nhan_vien === state.session.maHoSo);
    return {
      ma: me?.ma_mon_hoc_phu_trach || state.session.profile?.ma_mon_hoc_phu_trach || '',
      ten: me?.ten_mon_hoc_phu_trach || state.session.profile?.ten_mon_hoc_phu_trach || ''
    };
  }

  function canEmployeeActOnSubject(tenMonHoc) {
    if (!state.session || state.session.vaiTro !== 'NhanVien') return true;
    const sub = getCurrentEmployeeSubject();
    return Boolean(sub && sub.ten && sub.ten === tenMonHoc);
  }

  const ICONS = {
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    catalog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    schedule: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    room: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    history: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"/><path d="M7 15v-4M12 15V7M17 15v-7"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
  };

  function roleLabel(role) {
    if (role === 'GiaoVien') return 'Giáo viên';
    if (role === 'NhanVien') return 'Nhân viên';
    return 'Trưởng trung tâm';
  }

  function getMenuForSession(session) {
    if (session.vaiTro === 'GiaoVien') {
      return [
        { id: 'ho-so', label: 'DashBoard', title: session.hoTen, icon: 'dashboard' },
        { id: 'dat-lich', label: 'Đặt Lịch', title: 'Đăng Ký Sử Dụng Phòng Thực Hành', icon: 'calendar' },
        { id: 'ban-dang-ky', label: 'Xem Bản Đăng Ký', title: 'Danh Sách Bản Đăng Ký Của Giáo Viên', icon: 'catalog' },
        { id: 'xem-lich', label: 'Xem Lịch', title: 'Tra Cứu Lịch Thực Hành Chi Tiết', icon: 'schedule' },
        { id: 'phong-thuc-hanh', label: 'Xem Phòng', title: 'Danh Sách Phòng Thực Hành & Phòng Trống', icon: 'room' }
      ];
    }
    if (session.vaiTro === 'NhanVien') {
      return [
        { id: 'ho-so', label: 'DashBoard', title: session.hoTen, icon: 'dashboard' },
        { id: 'xep-lich', label: 'Xếp Lịch Chi Tiết', title: 'Tiếp Nhận & Xếp Lịch Phòng Thực Hành', icon: 'check' },
        { id: 'xem-lich', label: 'Xem Lịch', title: 'Tra Cứu & Cập Nhật Trạng Thái Phòng Máy', icon: 'schedule' },
        { id: 'phong-thuc-hanh', label: 'Xem Phòng', title: 'Danh Sách Phòng Thực Hành & Phòng Trống', icon: 'room' },
        { id: 'lich-su', label: 'Lịch Sử Thay Đổi', title: 'Nhật Ký Thay Đổi Lịch Thực Hành', icon: 'history' }
      ];
    }
    return [
      { id: 'bao-cao', label: 'DashBoard', title: 'Báo Cáo & Thống Kê Tổng Hợp', icon: 'chart' },
      { id: 'duyet-lich', label: 'Duyệt Lịch', title: 'Phê Duyệt Bản Đăng Ký Phòng Thực Hành', icon: 'check' },
      { id: 'ql-giao-vien', label: 'Quản Lý Giáo Viên', title: 'Danh Sách Giáo Viên', icon: 'users' },
      { id: 'ql-nhan-vien', label: 'Quản Lý Nhân Viên', title: 'Danh Sách Nhân Viên', icon: 'user' },
      { id: 'ql-tai-khoan', label: 'Quản Lý Tài Khoản', title: 'Quản Lý Tài Khoản & Yêu Cầu Cấp Lại Mật Khẩu', icon: 'lock' },
      { id: 'phong-thuc-hanh', label: 'Quản Lý Phòng', title: 'Danh Sách Phòng Thực Hành', icon: 'room' },
      { id: 'danh-muc', label: 'Danh Mục Đào Tạo', title: 'Quản Lý Môn Học - Bộ Môn - Lớp Học', icon: 'catalog' },
      { id: 'lich-su', label: 'Lịch Sử Thay Đổi', title: 'Nhật Ký Thay Đổi Lịch Thực Hành', icon: 'history' },
      { id: 'sql-showcase', label: 'Khai Thác SQL (40 Câu)', title: 'Trình Diễn 40 Câu Truy Vấn & T-SQL (Bảo & Dương)', icon: 'catalog' },
      { id: 'ho-so', label: 'Tài Khoản Admin', title: session.hoTen, icon: 'dashboard' }
    ];
  }

  function statusBadge(text) {
    const s = String(text || '');
    if (s.includes('Đã duyệt') || s.includes('Đã sử dụng') || s.includes('Sẵn sàng') || s.includes('Hoạt động') || s.includes('Đã cấp lại')) {
      return `<span class="badge badge-success">${esc(s)}</span>`;
    }
    if (s.includes('Chờ duyệt') || s.includes('Chưa diễn ra') || s.includes('Chờ xử lý')) {
      return `<span class="badge badge-warning">${esc(s)}</span>`;
    }
    if (s.includes('Từ chối') || s.includes('Bảo trì') || s.includes('Tạm khóa') || s.includes('Đã hủy') || s.includes('Hủy')) {
      return `<span class="badge badge-danger">${esc(s)}</span>`;
    }
    return `<span class="badge badge-neutral">${esc(s)}</span>`;
  }

  function workflowBadge(r) {
    if (!r || !String(r.trang_thai || '').startsWith('Chờ duyệt')) return '';
    switch (r.trang_thai_xu_ly) {
      case 'CHO_GV_SUA':
        return '<span class="badge badge-danger" style="margin-top:3px;">! Cần sửa đổi</span>';
      case 'DA_SUA_GUI_LAI':
        return '<span class="badge badge-info" style="margin-top:3px;">↻ GV đã sửa lại</span>';
      case 'CHO_ADMIN_TU_CHOI':
        return '<span class="badge badge-danger" style="margin-top:3px;">⛔ Đề nghị từ chối</span>';
      default:
        return '';
    }
  }

  function toInputDate(vnOrIso) {
    const s = String(vnOrIso || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '';
  }

  function formatVNFromInput(isoOrVn) {
    const s = String(isoOrVn || '').trim();
    if (/^\d{2}\/\d{2}\/\d{4}$/.test(s)) return s;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    return m ? `${m[3]}/${m[2]}/${m[1]}` : '';
  }

  function parseVNDate(str) {
    const s = String(str || '').trim();
    let m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s);
    if (m) {
      const dt = new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]), 12, 0, 0);
      if (dt.getFullYear() === Number(m[3]) && dt.getMonth() === Number(m[2]) - 1 && dt.getDate() === Number(m[1])) return dt;
      return null;
    }
    m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]), 12, 0, 0);
    return null;
  }

  function parseTietRange(str) {
    const m = /(\d+)\s*-\s*(\d+)/.exec(String(str || ''));
    return m ? [Number(m[1]), Number(m[2])] : ['', ''];
  }

  function weekdayLabelFromDate(dateStr) {
    const d = parseVNDate(dateStr);
    if (!d) return '';
    const map = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    return map[d.getDay()] || '';
  }

  const WEEKDAY_CHOICES = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];

  function parseWeekdayList(input) {
    const arr = Array.isArray(input)
      ? input
      : String(input || '').split(/[,;|]+/);
    const set = new Set(arr.map(s => String(s || '').trim()).filter(s => WEEKDAY_CHOICES.includes(s)));
    return WEEKDAY_CHOICES.filter(w => set.has(w));
  }

  function validatePhone10(val, label = 'Số điện thoại') {
    const s = String(val || '').trim();
    if (!/^\d{10}$/.test(s)) {
      return `${label} phải gồm đúng 10 chữ số (0–9), không được ít hơn hoặc nhiều hơn 10 số.`;
    }
    return null;
  }

  function countSessionsBetween(startStr, endStr, thuInput) {
    const start = parseVNDate(startStr);
    const end = parseVNDate(endStr);
    if (!start || !end || end < start) return null;
    const list = parseWeekdayList(thuInput);
    if (list.length === 0) return 0;
    const dowMap = { 'Chủ nhật': 0, 'Thứ 2': 1, 'Thứ 3': 2, 'Thứ 4': 3, 'Thứ 5': 4, 'Thứ 6': 5, 'Thứ 7': 6 };
    const dowSet = new Set(list.map(w => dowMap[w]));
    const cur = new Date(start.getTime());
    let count = 0;
    while (cur <= end && count < 120) {
      if (dowSet.has(cur.getDay())) count++;
      cur.setDate(cur.getDate() + 1);
    }
    return count;
  }

  function getValidWeekdaysBetween(startStr, endStr) {
    const start = parseVNDate(startStr);
    const end = parseVNDate(endStr);
    if (!start || !end || end < start) return null;
    const map = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
    const found = [];
    const seen = new Set();
    const cur = new Date(start.getTime());
    for (let i = 0; i < 7 && cur <= end; i++) {
      const label = map[cur.getDay()];
      if (label && label !== 'Chủ nhật' && !seen.has(label)) {
        seen.add(label);
        found.push(label);
      }
      cur.setDate(cur.getDate() + 1);
    }
    return found;
  }

  function weekdayCheckboxesField({ idPrefix, name = 'thu_trong_tuan', selectedValue = '', disabled = false }) {
    const selectedSet = new Set(parseWeekdayList(selectedValue));
    const initVal = WEEKDAY_CHOICES.filter(w => selectedSet.has(w)).join(', ');
    return `
      <input type="hidden" id="${esc(idPrefix)}" name="${esc(name)}" value="${esc(initVal)}" />
      <div class="weekday-group" id="${esc(idPrefix)}-group">
        ${WEEKDAY_CHOICES.map(d => {
          const isChecked = selectedSet.has(d);
          const cls = `weekday-chip${isChecked ? ' checked' : ''}${disabled ? ' disabled' : ''}`;
          return `
            <label class="${cls}" data-thu="${esc(d)}">
              <input type="checkbox" value="${esc(d)}" ${isChecked ? 'checked' : ''} ${disabled ? 'disabled' : ''} />
              <span>${esc(d)}</span>
            </label>
          `;
        }).join('')}
      </div>
    `;
  }

  function syncRegistrationDateControls({
    tuEl, denEl, thuGroupEl, thuHiddenEl, buoiEl, hintEl,
    fromStart = false, fromCheckbox = false, notifyInvalidRange = true
  }) {
    if (!tuEl || !denEl || !thuGroupEl || !thuHiddenEl || !buoiEl) return;
    const d1 = parseVNDate(tuEl.value);
    const d2 = parseVNDate(denEl.value);
    const setHint = (text, isError = false) => {
      if (!hintEl) return;
      hintEl.textContent = text || '';
      hintEl.style.color = isError ? 'var(--rose-600)' : 'var(--slate-500)';
    };

    const chips = Array.from(thuGroupEl.querySelectorAll('.weekday-chip'));
    const syncChipClasses = () => {
      const checkedList = [];
      chips.forEach(chip => {
        const cb = chip.querySelector('input[type="checkbox"]');
        if (!cb) return;
        chip.classList.toggle('disabled', cb.disabled);
        chip.classList.toggle('checked', !cb.disabled && cb.checked);
        if (!cb.disabled && cb.checked) checkedList.push(cb.value);
      });
      const ordered = WEEKDAY_CHOICES.filter(w => checkedList.includes(w));
      thuHiddenEl.value = ordered.join(', ');
      return ordered;
    };

    if (d1 && d2 && d1 > d2) {
      chips.forEach(chip => {
        const cb = chip.querySelector('input[type="checkbox"]');
        if (cb) { cb.disabled = false; }
      });
      syncChipClasses();
      buoiEl.max = '120';
      buoiEl.value = '';
      setHint('Từ ngày không được lớn hơn Đến ngày!', true);
      if (notifyInvalidRange) toast('Lưu ý: Từ ngày không được lớn hơn Đến ngày!', 'error');
      return;
    }

    if (d1 && d2) {
      const validList = getValidWeekdaysBetween(tuEl.value, denEl.value) || [];
      const validSet = new Set(validList);

      chips.forEach(chip => {
        const cb = chip.querySelector('input[type="checkbox"]');
        if (!cb) return;
        const ok = validSet.has(cb.value);
        cb.disabled = !ok;
        if (!ok) cb.checked = false;
      });

      if (validList.length === 0) {
        syncChipClasses();
        buoiEl.value = '';
        buoiEl.max = '1';
        setHint('Khoảng ngày đã chọn chỉ rơi vào Chủ nhật (không có Thứ 2 – Thứ 7).', true);
        return;
      }

      if (!fromCheckbox) {
        let currentChecked = syncChipClasses();
        if (currentChecked.length === 0) {
          const autoThu = weekdayLabelFromDate(tuEl.value);
          const pick = validSet.has(autoThu) ? autoThu : validList[0];
          const targetCb = thuGroupEl.querySelector(`input[value="${pick}"]`);
          if (targetCb && !targetCb.disabled) targetCb.checked = true;
        }
      }

      const selectedList = syncChipClasses();
      if (selectedList.length === 0) {
        buoiEl.value = '';
        buoiEl.max = '120';
        setHint('Vui lòng tick chọn ít nhất 1 Thứ trong tuần (các thứ không có trong khoảng ngày đã bị khóa).', true);
        return;
      }

      const maxBuoi = countSessionsBetween(tuEl.value, denEl.value, selectedList);
      if (maxBuoi && maxBuoi > 0) {
        buoiEl.min = '1';
        buoiEl.max = String(maxBuoi);
        buoiEl.value = String(maxBuoi);
        setHint(`Hệ thống tự tính: ${maxBuoi} buổi (${selectedList.join(', ')}) trong khoảng ${tuEl.value} – ${denEl.value}.`);
      } else {
        buoiEl.value = '';
        buoiEl.max = '1';
        setHint('Không có buổi nào phù hợp trong khoảng ngày đã chọn.', true);
      }
      return;
    }

    chips.forEach(chip => {
      const cb = chip.querySelector('input[type="checkbox"]');
      if (cb) cb.disabled = false;
    });
    if (fromStart && d1 && !fromCheckbox) {
      const curChecked = syncChipClasses();
      if (curChecked.length === 0) {
        const autoThu = weekdayLabelFromDate(tuEl.value);
        if (autoThu && autoThu !== 'Chủ nhật') {
          const targetCb = thuGroupEl.querySelector(`input[value="${autoThu}"]`);
          if (targetCb) targetCb.checked = true;
        }
      }
    }
    syncChipClasses();
    buoiEl.max = '120';
    buoiEl.value = '';
    setHint('Chọn Từ ngày, Đến ngày và tick chọn các Thứ để hệ thống tự tính số buổi.');
  }

  function validateRegistrationSchedule({ ngay_bat_dau, ngay_ket_thuc, thu_trong_tuan, tong_so_buoi }) {
    const d1 = parseVNDate(ngay_bat_dau);
    const d2 = parseVNDate(ngay_ket_thuc);
    if (!d1 || !d2) return 'Vui lòng nhập Từ ngày và Đến ngày hợp lệ (dd/mm/yyyy).';
    if (d1 > d2) return 'Vi phạm ràng buộc ngày: Từ ngày không được lớn hơn Đến ngày!';
    const list = parseWeekdayList(thu_trong_tuan);
    if (list.length === 0) return 'Vui lòng tick chọn ít nhất 1 Thứ trong tuần phù hợp với khoảng ngày.';
    const maxBuoi = countSessionsBetween(ngay_bat_dau, ngay_ket_thuc, list);
    if (!maxBuoi || maxBuoi <= 0) {
      return `Trong khoảng ${ngay_bat_dau} – ${ngay_ket_thuc} không có ngày nào thuộc (${list.join(', ')}). Vui lòng chọn lại Thứ hoặc khoảng ngày.`;
    }
    const buoi = Number(tong_so_buoi);
    if (!Number.isInteger(buoi) || buoi < 1 || buoi > maxBuoi) {
      return `Khoảng ${ngay_bat_dau} – ${ngay_ket_thuc} có đúng ${maxBuoi} buổi (${list.join(', ')}). Vui lòng kiểm tra lại Tổng số buổi.`;
    }
    return null;
  }

  function datePickerField({ id = '', name = '', value = '', disabled = false, required = false }) {
    const vnVal = formatVNFromInput(value) || (String(value || '').trim());
    const isoVal = toInputDate(vnVal);
    return `
      <div class="date-picker-wrap">
        <input class="input date-vn-input" type="text" ${id ? `id="${esc(id)}"` : ''} ${name ? `name="${esc(name)}"` : ''} value="${esc(vnVal)}" placeholder="dd/mm/yyyy" maxlength="10" ${disabled ? 'disabled' : ''} ${required ? 'required' : ''} />
        ${disabled ? '' : `
          <input class="date-native-hidden" type="date" tabindex="-1" value="${esc(isoVal)}" />
          <button type="button" class="date-cal-btn" title="Chọn ngày (dd/mm/yyyy)" aria-label="Chọn từ lịch">📅</button>
        `}
      </div>
    `;
  }

  function wireDatePickers(root) {
    if (!root) return;
    root.querySelectorAll('.date-picker-wrap').forEach(wrap => {
      const txt = wrap.querySelector('.date-vn-input');
      const nat = wrap.querySelector('.date-native-hidden');
      const btn = wrap.querySelector('.date-cal-btn');
      if (!txt || !nat || !btn) return;

      btn.onclick = () => {
        const iso = toInputDate(txt.value);
        if (iso) nat.value = iso;
        if (typeof nat.showPicker === 'function') {
          try { nat.showPicker(); return; } catch {}
        }
        nat.click();
      };

      nat.onchange = () => {
        if (!nat.value) return;
        txt.value = formatVNFromInput(nat.value);
        txt.dispatchEvent(new Event('change', { bubbles: true }));
      };

      txt.addEventListener('blur', () => {
        const d = parseVNDate(txt.value);
        if (d) {
          const dd = String(d.getDate()).padStart(2, '0');
          const mm = String(d.getMonth() + 1).padStart(2, '0');
          txt.value = `${dd}/${mm}/${d.getFullYear()}`;
          nat.value = `${d.getFullYear()}-${mm}-${dd}`;
        }
      });
    });
  }

  async function refreshData(alsoStats = false) {
    const res = await api('/api/bootstrap');
    state.snapshot = res.data;
    if (alsoStats || state.activeMenu === 'bao-cao') {
      const st = await api('/api/thong-ke');
      state.stats = st.stats;
    }
  }

  async function setSession(session) {
    state.session = session;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
    const menus = getMenuForSession(session);
    state.activeMenu = menus[0].id;
    state.selectedIds = {};
    state.datLichMessage = null;
    state.viewFilters.availableRoomIds = null;
    state.viewFilters.xemLichMaDK = '';
    await refreshData(state.activeMenu === 'bao-cao');
    render();
  }

  function logout() {
    state.session = null;
    state.activeMenu = null;
    state.showNotif = false;
    state.showForgot = false;
    state.forgotCheckResult = null;
    sessionStorage.removeItem(SESSION_KEY);
    localStorage.removeItem(SESSION_KEY);
    render();
  }

  let lastRenderedMenu = null;

  function captureScrollPositions(root) {
    const winX = window.scrollX || document.documentElement.scrollLeft || 0;
    const winY = window.scrollY || document.documentElement.scrollTop || 0;
    const sidebar = document.querySelector('.sidebar');
    const sidebarTop = sidebar ? sidebar.scrollTop : 0;
    const page = root || document.getElementById('page-content');
    const pageTop = page ? page.scrollTop : 0;
    const pageLeft = page ? page.scrollLeft : 0;
    const innerScrolls = [];
    if (page) {
      page.querySelectorAll('.table-wrap, .sql-code-box, [data-scroll-key]').forEach((el, idx) => {
        if (el.scrollTop !== 0 || el.scrollLeft !== 0) {
          const key = el.getAttribute('data-scroll-key') || (el.id ? `#${el.id}` : null);
          innerScrolls.push({ key, idx, top: el.scrollTop, left: el.scrollLeft });
        }
      });
    }
    return { winX, winY, sidebarTop, pageTop, pageLeft, innerScrolls };
  }

  function restoreScrollPositions(snap, root) {
    if (!snap) return;
    const sidebar = document.querySelector('.sidebar');
    if (sidebar) sidebar.scrollTop = snap.sidebarTop;
    const page = root || document.getElementById('page-content');
    if (page) {
      page.scrollTop = snap.pageTop;
      page.scrollLeft = snap.pageLeft;
      if (snap.innerScrolls && snap.innerScrolls.length > 0) {
        const els = page.querySelectorAll('.table-wrap, .sql-code-box, [data-scroll-key]');
        snap.innerScrolls.forEach(item => {
          let target = null;
          if (item.key) {
            target = item.key.startsWith('#')
              ? page.querySelector(item.key)
              : page.querySelector(`[data-scroll-key="${item.key}"]`);
          }
          if (!target) target = els[item.idx];
          if (target) {
            target.scrollTop = item.top;
            target.scrollLeft = item.left;
          }
        });
      }
    }
    window.scrollTo(snap.winX, snap.winY);
  }

  // Focus-safe & scroll-safe re-rendering for page content without destroying sidebar/topbar or active typing input
  function renderPagePreserveFocus() {
    const active = document.activeElement;
    const focusInfo = active && active.id
      ? { id: active.id, start: active.selectionStart, end: active.selectionEnd }
      : null;

    const container = document.getElementById('page-content');
    if (!container) {
      render();
      return;
    }

    const scrollSnap = captureScrollPositions(container);
    renderActivePage(state.activeMenu, container);
    restoreScrollPositions(scrollSnap, container);

    if (focusInfo) {
      const target = document.getElementById(focusInfo.id);
      if (target) {
        try { target.focus({ preventScroll: true }); } catch { target.focus(); }
        if (typeof focusInfo.start === 'number' && typeof target.setSelectionRange === 'function') {
          try { target.setSelectionRange(focusInfo.start, focusInfo.end); } catch {}
        }
        window.scrollTo(scrollSnap.winX, scrollSnap.winY);
      }
    }
  }

  // --- LOGIN VIEW ---
  function renderLogin() {
    lastRenderedMenu = null;
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="login-page">
        <div class="login-card">
          <div class="login-brand">
            ${mtaLogoImg(116)}
            <h1>Hệ Thống Quản Lý Lịch Thực Hành Phòng Máy (ITlab Web)</h1>
            <p>HỌC VIỆN KỸ THUẬT QUÂN SỰ</p>
            <div class="login-badges">
              <span>Giáo viên</span>
              <span>Nhân viên</span>
              <span>Trưởng trung tâm</span>
            </div>
          </div>
          <div class="login-form-pane">
            ${state.showForgot ? `
              <h2>Quên mật khẩu</h2>
              <p class="login-subtitle">Gửi yêu cầu cấp lại mật khẩu tới Trưởng trung tâm hoặc tra cứu trạng thái xử lý.</p>
              <form id="forgot-form" class="form-grid-2">
                <div class="field form-span-2">
                  <label>Tên đăng nhập</label>
                  <input class="input" id="forgot-user" name="tenDangNhap" placeholder="Nhập tên đăng nhập (vd: gv1, nv1)" required />
                </div>
                <div class="field form-span-2">
                  <label>Số điện thoại liên hệ (đúng 10 chữ số)</label>
                  <input class="input" id="forgot-phone" name="soDienThoai" inputmode="numeric" maxlength="10" pattern="[0-9]{10}" placeholder="Nhập đúng 10 chữ số (vd: 0905000001)" required />
                </div>
                <div class="btn-row form-span-2">
                  <button type="submit" class="btn btn-primary">Gửi yêu cầu</button>
                  <button type="button" class="btn btn-cyan" id="check-forgot-btn">Tra cứu trạng thái</button>
                  <button type="button" class="btn btn-ghost" id="back-login-btn">Quay lại đăng nhập</button>
                </div>
              </form>
              ${state.forgotCheckResult ? `
                <div class="alert-box ${state.forgotCheckResult.trang_thai.includes('Đã cấp lại') ? 'valid' : ''}">
                  <strong>Trạng thái yêu cầu (${esc(state.forgotCheckResult.ten_dang_nhap)}):</strong>
                  ${esc(state.forgotCheckResult.trang_thai)}<br/>
                  <small>Gửi lúc: ${esc(state.forgotCheckResult.thoi_gian)}
                  ${state.forgotCheckResult.ngay_xu_ly ? ` | Xử lý lúc: ${esc(state.forgotCheckResult.ngay_xu_ly)}` : ''}
                  ${state.forgotCheckResult.ghi_chu_admin ? `<br/>Ghi chú: ${esc(state.forgotCheckResult.ghi_chu_admin)}` : ''}</small>
                </div>
              ` : ''}
            ` : `
              <h2>Đăng nhập hệ thống</h2>
              <p class="login-subtitle">Vui lòng nhập tên đăng nhập và mật khẩu được cấp để sử dụng hệ thống.</p>
              <form id="login-form" class="form-grid-2" autocomplete="off">
                <div class="field form-span-2">
                  <label>Tên đăng nhập</label>
                  <input class="input" name="tenDangNhap" placeholder="Nhập tên đăng nhập..." required />
                </div>
                <div class="field form-span-2">
                  <label>Mật khẩu</label>
                  <input class="input" type="password" name="matKhau" placeholder="Nhập mật khẩu..." required />
                </div>
                <div class="btn-row form-span-2" style="justify-content: space-between; align-items: center;">
                  <button type="submit" class="btn btn-primary">Đăng nhập ➜</button>
                  <button type="button" class="btn btn-ghost btn-sm" id="goto-forgot-btn">Quên mật khẩu?</button>
                </div>
              </form>
            `}
          </div>
        </div>
      </div>
    `;

    if (state.showForgot) {
      app.querySelector('#back-login-btn').onclick = () => {
        state.showForgot = false;
        state.forgotCheckResult = null;
        render();
      };
      app.querySelector('#forgot-form').onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(e.target));
        const phoneErr = validatePhone10(fd.soDienThoai, 'Số điện thoại liên hệ');
        if (phoneErr) { toast(phoneErr, 'error'); return; }
        try {
          const res = await api('/api/forgot-password', {
            method: 'POST',
            body: JSON.stringify(fd)
          });
          toast(res.message, 'success');
          state.forgotCheckResult = {
            ten_dang_nhap: fd.tenDangNhap,
            trang_thai: 'Chờ xử lý',
            thoi_gian: 'Vừa gửi',
            ngay_xu_ly: '',
            ghi_chu_admin: 'Đã gửi tới Trưởng trung tâm. Bạn có thể bấm "Tra cứu trạng thái" để theo dõi.'
          };
          render();
        } catch (err) {
          toast(err.message, 'error');
        }
      };
      app.querySelector('#check-forgot-btn').onclick = async () => {
        const u = app.querySelector('#forgot-user').value.trim();
        const p = app.querySelector('#forgot-phone').value.trim();
        try {
          const res = await api(`/api/forgot-password/status?tenDangNhap=${encodeURIComponent(u)}&soDienThoai=${encodeURIComponent(p)}`);
          state.forgotCheckResult = res.request;
          render();
        } catch (err) {
          toast(err.message, 'error');
        }
      };
    } else {
      app.querySelector('#goto-forgot-btn').onclick = () => {
        state.showForgot = true;
        render();
      };
      app.querySelector('#login-form').onsubmit = async (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        try {
          const res = await api('/api/login', {
            method: 'POST',
            body: JSON.stringify(Object.fromEntries(fd))
          });
          await setSession(res.session);
          toast(`Xin chào ${res.session.hoTen}`, 'success');
        } catch (err) {
          toast(err.message, 'error');
        }
      };
    }
  }

  // --- RENDER SHELL ---
  function render() {
    if (!state.session || !state.snapshot) {
      renderLogin();
      return;
    }

    const menus = getMenuForSession(state.session);
    const currentMenu = menus.find(m => m.id === state.activeMenu) || menus[0];
    state.activeMenu = currentMenu.id;
    const sameMenu = lastRenderedMenu === currentMenu.id;
    const scrollSnap = captureScrollPositions(document.getElementById('page-content'));

    const notifs = (state.snapshot.notifications || []).filter(n => {
      if (n.roles && !n.roles.includes(state.session.vaiTro)) return false;
      if (n.giaoVien && n.giaoVien !== state.session.hoTen) return false;
      return true;
    });
    const initials = (state.session.hoTen || 'U').split(' ').slice(-1)[0].slice(0, 2).toUpperCase();

    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="app-shell">
        <aside class="sidebar ${state.mobileMenuOpen ? 'open' : ''}">
          <div class="sidebar-brand" id="sidebar-home-btn">
            ${mtaLogoImg(44)}
            <div class="sidebar-brand-text">
              <strong>Quản Lý Phòng Máy</strong>
              <span>HV Kỹ Thuật Quân Sự</span>
            </div>
          </div>
          <div class="sidebar-user">
            <div class="user-avatar">${esc(initials)}</div>
            <div class="user-meta">
              <div class="name">${esc(state.session.hoTen)}</div>
              <div class="role">${esc(roleLabel(state.session.vaiTro))}${state.session.vaiTro === 'NhanVien' && getCurrentEmployeeSubject()?.ten ? ` • ${esc(getCurrentEmployeeSubject().ten)}` : ''}</div>
            </div>
          </div>
          <nav class="sidebar-nav">
            ${menus.map(m => `
              <button type="button" class="nav-item ${m.id === currentMenu.id ? 'active' : ''}" data-menu="${m.id}">
                ${ICONS[m.icon] || ICONS.dashboard}
                <span>${esc(m.label)}</span>
              </button>
            `).join('')}
          </nav>
        </aside>

        <div class="main-area">
          <header class="topbar">
            <div class="topbar-left">
              <button type="button" class="mobile-menu-btn" id="mobile-menu-btn">☰ Menu</button>
              <div class="topbar-title-group">
                <h1>Phần Mềm Quản Lý Lịch Thực Hành Phòng Máy</h1>
                <p>${esc(currentMenu.title)}</p>
              </div>
            </div>
            <div class="topbar-actions">
              <div class="live-clock" id="live-clock" title="Ngày giờ hiện tại của hệ thống">🕒 ${esc(formatLiveClock())}</div>
              <div class="notif-wrapper">
                <button type="button" class="icon-btn" id="notif-btn">
                  🔔 <span class="notif-dot">${notifs.length}</span>
                </button>
                ${state.showNotif ? `
                  <div class="notif-popover">
                    <h4>Thông báo hệ thống</h4>
                    ${notifs.length === 0 ? '<div class="notif-item info">Không có thông báo mới.</div>' : notifs.map((n, idx) => `
                      <div class="notif-item ${esc(n.type)}${n.targetMenu ? ' clickable' : ''}" data-notif-idx="${idx}">${esc(n.text)}</div>
                    `).join('')}
                  </div>
                ` : ''}
              </div>
              <button type="button" class="icon-btn" id="topbar-logout-btn">Đăng xuất</button>
            </div>
          </header>

          <main class="page-content" id="page-content"></main>
        </div>
      </div>
    `;

    app.querySelector('#sidebar-home-btn').onclick = () => {
      state.activeMenu = menus[0].id;
      state.mobileMenuOpen = false;
      render();
    };
    app.querySelector('#mobile-menu-btn').onclick = () => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
      render();
    };
    app.querySelectorAll('[data-menu]').forEach(btn => {
      btn.onclick = async () => {
        state.activeMenu = btn.dataset.menu;
        state.mobileMenuOpen = false;
        state.showNotif = false;
        state.datLichMessage = null;
        if (state.activeMenu === 'bao-cao' && !state.stats) {
          await refreshData(true);
        }
        if (state.activeMenu === 'sql-showcase' && !state.sqlCatalog) {
          try {
            const cat = await api('/api/sql-catalog');
            state.sqlCatalog = cat.items || [];
          } catch (err) { toast(err.message, 'error'); }
        }
        render();
      };
    });
    app.querySelector('#notif-btn').onclick = () => {
      state.showNotif = !state.showNotif;
      render();
    };
    app.querySelectorAll('[data-notif-idx]').forEach(el => {
      el.onclick = () => {
        const n = notifs[Number(el.dataset.notifIdx)];
        if (!n || !n.targetMenu) return;
        state.showNotif = false;
        state.activeMenu = n.targetMenu;
        if (n.targetId) {
          if (n.targetMenu === 'ban-dang-ky') state.selectedIds.bdk = n.targetId;
          if (n.targetMenu === 'xep-lich') {
            state.selectedIds.xepLichReg = n.targetId;
            state.selectedIds.xepCheckResult = null;
            state.selectedIds.xepDraft = null;
          }
          if (n.targetMenu === 'duyet-lich') state.selectedIds.duyetLich = n.targetId;
        }
        render();
      };
    });
    app.querySelector('#topbar-logout-btn').onclick = logout;

    const container = document.getElementById('page-content');
    renderActivePage(currentMenu.id, container);
    if (sameMenu) {
      restoreScrollPositions(scrollSnap, container);
    } else {
      const sidebar = document.querySelector('.sidebar');
      if (sidebar && scrollSnap) sidebar.scrollTop = scrollSnap.sidebarTop;
      window.scrollTo(0, 0);
    }
    lastRenderedMenu = currentMenu.id;
  }

  function renderActivePage(menuId, container) {
    switch (menuId) {
      case 'ho-so': renderHoSo(container); break;
      case 'dat-lich': renderDatLich(container); break;
      case 'ban-dang-ky': renderBanDangKy(container); break;
      case 'xem-lich': renderXemLich(container); break;
      case 'phong-thuc-hanh': renderPhongThucHanh(container); break;
      case 'xep-lich': renderXepLich(container); break;
      case 'lich-su': renderLichSu(container); break;
      case 'bao-cao': renderBaoCao(container); break;
      case 'duyet-lich': renderDuyetLich(container); break;
      case 'ql-giao-vien': renderQuanLyGiaoVien(container); break;
      case 'ql-nhan-vien': renderQuanLyNhanVien(container); break;
      case 'ql-tai-khoan': renderQuanLyTaiKhoan(container); break;
      case 'danh-muc': renderDanhMuc(container); break;
      case 'sql-showcase': renderSqlShowcase(container); break;
      default: container.innerHTML = '<div class="card"><div class="card-body">Mục không tồn tại.</div></div>';
    }
    wireDatePickers(container);
  }

  // --- 1. HỒ SƠ CÁ NHÂN ---
  function renderHoSo(container) {
    const s = state.session;
    const p = s.profile || {};
    const isAdmin = s.vaiTro === 'TruongTrungTam';
    const isGV = s.vaiTro === 'GiaoVien';

    container.innerHTML = `
      <div class="card centered-card">
        <div class="card-header">
          <h3>Thông Tin Cá Nhân (${esc(roleLabel(s.vaiTro))})</h3>
          ${statusBadge(isAdmin ? (p.trang_thai || 'Hoạt động (1)') : 'Đang hoạt động')}
        </div>
        <div class="card-body">
          <form id="hoso-form" class="form-grid-2">
            <div class="field">
              <label>${isAdmin ? 'Mã tài khoản' : (isGV ? 'Mã giáo viên' : 'Mã nhân viên')}</label>
              <input class="input" value="${esc(isAdmin ? s.maTaiKhoan : (s.maHoSo || ''))}" readonly />
            </div>
            <div class="field">
              <label>${isAdmin ? 'Tên đăng nhập' : 'Họ và tên'}</label>
              <input class="input" name="hoTen" value="${esc(isAdmin ? s.tenDangNhap : (p.ho_ten || s.hoTen))}" ${isAdmin ? 'readonly' : ''} />
            </div>
            ${isAdmin ? `
              <div class="field"><label>Vai trò</label><input class="input" value="Trưởng trung tâm" readonly /></div>
              <div class="field"><label>Ngày tạo</label><input class="input" value="${esc(p.ngay_tao || '01/09/2024')}" readonly /></div>
              <div class="field form-span-2"><label>Đơn vị</label><input class="input" value="Học viện Kỹ thuật Quân sự" readonly /></div>
            ` : `
              <div class="field">
                <label>Ngày sinh</label>
                ${datePickerField({ name: 'ngaySinh', value: p.ngay_sinh || '' })}
              </div>
              <div class="field">
                <label>Giới tính</label>
                <select class="select" name="gioiTinh">
                  <option value="Nam" ${p.gioi_tinh === 'Nam' ? 'selected' : ''}>Nam</option>
                  <option value="Nữ" ${p.gioi_tinh === 'Nữ' ? 'selected' : ''}>Nữ</option>
                </select>
              </div>
              <div class="field"><label>Số điện thoại (đúng 10 số)</label><input class="input" name="soDienThoai" inputmode="numeric" maxlength="10" pattern="[0-9]{10}" placeholder="Đúng 10 chữ số" value="${esc(p.so_dien_thoai || '')}" required /></div>
              <div class="field"><label>Email</label><input class="input" name="email" value="${esc(p.email || '')}" /></div>
              ${isGV ? `
                <div class="field form-span-2">
                  <label>Bộ môn</label>
                  <select class="select" name="maBoMon">
                    ${state.snapshot.boMon.map(b => `<option value="${esc(b.ma_bo_mon)}" ${p.ma_bo_mon === b.ma_bo_mon ? 'selected' : ''}>${esc(b.ten_bo_mon)}</option>`).join('')}
                  </select>
                </div>
              ` : `
                <div class="field form-span-2">
                  <label>Môn học phụ trách</label>
                  <input class="input" value="${esc(p.ma_mon_hoc_phu_trach ? `${p.ma_mon_hoc_phu_trach} - ${p.ten_mon_hoc_phu_trach}` : 'Chưa phân công')}" readonly />
                </div>
              `}
            `}
            <div class="btn-row form-span-2">
              ${!isAdmin ? '<button type="submit" class="btn btn-primary">Cập nhật thông tin</button>' : ''}
              <button type="button" class="btn btn-danger" id="hoso-logout-btn">Đăng xuất</button>
            </div>
          </form>
        </div>
      </div>
    `;

    container.querySelector('#hoso-logout-btn').onclick = logout;
    if (!isAdmin) {
      container.querySelector('#hoso-form').onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(e.target));
        const phoneErr = validatePhone10(fd.soDienThoai, 'Số điện thoại liên hệ');
        if (phoneErr) { toast(phoneErr, 'error'); return; }
        try {
          const res = await api('/api/profile', {
            method: 'PUT',
            body: JSON.stringify({ ...fd, vaiTro: s.vaiTro, maHoSo: s.maHoSo })
          });
          if (res.session) {
            state.session = res.session;
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(res.session));
          }
          state.snapshot = res.data;
          toast('Đã cập nhật thông tin cá nhân.', 'success');
          render();
        } catch (err) {
          toast(err.message, 'error');
        }
      };
    }
  }

  // --- 2. ĐẶT LỊCH (GIÁO VIÊN) - CHỈ HIỆN FORM ĐĂNG KÝ, RESET TRỐNG SAU THAO TÁC ---
  function renderDatLich(container) {
    container.innerHTML = `
      <div class="card centered-card">
        <div class="card-header">
          <h3>Thông Tin Đăng Ký Phòng Máy</h3>
          <span class="badge badge-info">Giáo viên: ${esc(state.session.hoTen)}</span>
        </div>
        <div class="card-body">
          ${state.datLichMessage ? `
            <div class="alert-box valid" style="margin-bottom: 14px;">
              <strong>✔ ${esc(state.datLichMessage)}</strong>
            </div>
          ` : ''}
          <form id="dl-form" class="form-grid-2">
            <div class="field">
              <label>Năm học</label>
              <input class="input" name="nam_hoc" placeholder="vd: 2025-2026" required />
            </div>
            <div class="field">
              <label>Học kỳ</label>
              <select class="select" name="hoc_ky" required>
                <option value="">-- Chọn học kỳ --</option>
                <option value="1">Học kỳ 1</option>
                <option value="2">Học kỳ 2</option>
                <option value="3">Học kỳ Hè</option>
              </select>
            </div>
            <div class="field">
              <label>Lớp</label>
              <select class="select" name="ten_lop" required>
                <option value="">-- Chọn lớp --</option>
                ${state.snapshot.lopHoc.map(l => `<option value="${esc(l.ten_lop)}">${esc(l.ten_lop)} (${l.quan_so} SV)</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Môn học</label>
              <select class="select" name="ten_mon_hoc" required>
                <option value="">-- Chọn môn học --</option>
                ${state.snapshot.monHoc.map(m => `<option value="${esc(m.ten_mon_hoc)}">${esc(m.ten_mon_hoc)}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Từ ngày (dd/mm/yyyy)</label>
              ${datePickerField({ id: 'dl-tu-ngay', name: 'ngay_bat_dau', required: true })}
            </div>
            <div class="field">
              <label>Đến ngày (dd/mm/yyyy)</label>
              ${datePickerField({ id: 'dl-den-ngay', name: 'ngay_ket_thuc', required: true })}
            </div>
            <div class="field form-span-2">
              <label>Thứ trong tuần (tick chọn 1 hoặc nhiều thứ)</label>
              ${weekdayCheckboxesField({ idPrefix: 'dl-thu', name: 'thu_trong_tuan' })}
            </div>
            <div class="field form-span-2">
              <label>Tổng số buổi (tự động tính)</label>
              <input class="input" type="number" min="1" max="120" id="dl-so-buoi" name="tong_so_buoi" placeholder="Tự động tính theo ngày & các thứ đã chọn" readonly required />
              <small id="dl-buoi-hint" style="font-size:11.5px; color:var(--slate-500);">Chọn Từ ngày, Đến ngày và tick chọn các Thứ để hệ thống tự tính số buổi.</small>
            </div>
            <div class="field">
              <label>Tiết bắt đầu (1 - 12)</label>
              <select class="select" name="tiet_bat_dau" required>
                <option value="">-- Chọn tiết BĐ --</option>
                ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}">Tiết ${n}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Tiết kết thúc (1 - 12)</label>
              <select class="select" name="tiet_ket_thuc" required>
                <option value="">-- Chọn tiết KT --</option>
                ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}">Tiết ${n}</option>`).join('')}
              </select>
            </div>
            <div class="btn-row form-span-2">
              <button type="submit" class="btn btn-cyan">Thêm mới (Gửi đơn)</button>
              <button type="button" class="btn btn-danger" id="dl-reset-btn">Hủy đơn</button>
            </div>
          </form>
        </div>
      </div>
    `;

    const form = container.querySelector('#dl-form');
    const tuNgayEl = container.querySelector('#dl-tu-ngay');
    const denNgayEl = container.querySelector('#dl-den-ngay');
    const thuHiddenEl = container.querySelector('#dl-thu');
    const thuGroupEl = container.querySelector('#dl-thu-group');
    const soBuoiEl = container.querySelector('#dl-so-buoi');
    const hintEl = container.querySelector('#dl-buoi-hint');

    const syncScheduleCalc = ({ fromStart = false, fromCheckbox = false } = {}) => {
      syncRegistrationDateControls({
        tuEl: tuNgayEl,
        denEl: denNgayEl,
        thuGroupEl,
        thuHiddenEl,
        buoiEl: soBuoiEl,
        hintEl,
        fromStart,
        fromCheckbox
      });
    };

    tuNgayEl.onchange = () => syncScheduleCalc({ fromStart: true });
    denNgayEl.onchange = () => syncScheduleCalc({ fromStart: false });
    thuGroupEl.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.onchange = () => syncScheduleCalc({ fromCheckbox: true });
    });

    container.querySelector('#dl-reset-btn').onclick = () => {
      form.reset();
      state.datLichMessage = null;
      toast('Đã làm trống toàn bộ thông tin để nhập đơn mới.');
      renderPagePreserveFocus();
    };

    form.onsubmit = async (e) => {
      e.preventDefault();
      const payload = { ...Object.fromEntries(new FormData(form)), giao_vien: state.session.hoTen };
      const scheduleErr = validateRegistrationSchedule(payload);
      if (scheduleErr) {
        toast(scheduleErr, 'error');
        return;
      }
      try {
        const res = await api('/api/ban-dang-ky', { method: 'POST', body: JSON.stringify(payload) });
        state.snapshot = res.data;
        state.datLichMessage = `Đơn của bạn (${res.ma_dang_ky}) đã được gửi đi và đang được chờ duyệt.`;
        form.reset();
        toast('Đơn của bạn đã được gửi đi và đang được chờ duyệt.', 'success');
        renderPagePreserveFocus();
      } catch (err) {
        toast(err.message, 'error');
      }
    };
  }

  // --- 3. XEM BẢN ĐĂNG KÝ (GIÁO VIÊN: SỬA ĐƠN, CHỌN LỊCH, HỦY ĐƠN, XÓA ĐƠN ĐÃ HỦY / TỪ CHỐI) ---
  function renderBanDangKy(container) {
    const isGV = state.session.vaiTro === 'GiaoVien';
    const regs = isGV
      ? state.snapshot.banDangKy.filter(r => r.giao_vien === state.session.hoTen)
      : state.snapshot.banDangKy;

    const fMa = state.selectedIds.bdk_fMa || '';
    const fHK = state.selectedIds.bdk_fHK || '';
    const fTT = state.selectedIds.bdk_fTT || '';

    const filtered = regs.filter(r =>
      (!fMa || r.ma_dang_ky.toLowerCase().includes(fMa.toLowerCase())) &&
      (!fHK || String(r.hoc_ky) === fHK) &&
      (!fTT || r.trang_thai === fTT)
    );
    const selected = filtered.find(r => r.ma_dang_ky === state.selectedIds.bdk) || null;
    const canEditSelected = selected && selected.trang_thai.startsWith('Chờ duyệt');
    const canDeleteSelected = selected && (selected.trang_thai.startsWith('Đã hủy') || selected.trang_thai.startsWith('Từ chối'));
    const [tBD, tKT] = parseTietRange(selected?.tiet_mong_muon || '');
    const needsRevision = Boolean(
      selected &&
      selected.trang_thai.startsWith('Chờ duyệt') &&
      (selected.trang_thai_xu_ly === 'CHO_GV_SUA' || selected.trang_thai_xu_ly === 'CHO_ADMIN_TU_CHOI')
    );
    const errFields = new Set(needsRevision && Array.isArray(selected.truong_loi) ? selected.truong_loi : []);
    const errCls = (key) => (errFields.has(key) ? ' field-error-mark' : '');
    const errMark = (key) => (errFields.has(key) ? '<span class="field-error-icon" title="Mục cần sửa đổi theo góp ý của nhân viên">!</span>' : '');

    container.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Tìm Kiếm Bản Đăng Ký</h3></div>
        <div class="card-body filter-grid">
          <div class="field"><label>Mã đăng ký</label><input class="input" id="bdk-f-ma" value="${esc(fMa)}" placeholder="Nhập mã BDK..." /></div>
          <div class="field sm">
            <label>Học kỳ</label>
            <select class="select" id="bdk-f-hk">
              <option value="">Tất cả</option>
              <option value="1" ${fHK === '1' ? 'selected' : ''}>1</option>
              <option value="2" ${fHK === '2' ? 'selected' : ''}>2</option>
              <option value="3" ${fHK === '3' ? 'selected' : ''}>Hè</option>
            </select>
          </div>
          <div class="field">
            <label>Trạng thái</label>
            <select class="select" id="bdk-f-tt">
              <option value="">Tất cả</option>
              ${['Chờ duyệt (0)', 'Đã duyệt (1)', 'Từ chối (2)', 'Đã hủy (3)'].map(t => `<option value="${esc(t)}" ${fTT === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <div class="card-header"><h3>Danh Sách Bản Đăng Ký (${filtered.length})</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Mã ĐK</th><th>Lớp</th><th>Môn học</th><th>Thời gian</th><th>Tiến độ</th><th>Trạng thái</th></tr>
              </thead>
              <tbody>
                ${filtered.length === 0 ? '<tr><td colspan="6" class="empty-row">Không có bản đăng ký phù hợp.</td></tr>' :
                  filtered.map(r => `
                    <tr data-row-id="${esc(r.ma_dang_ky)}" class="${selected?.ma_dang_ky === r.ma_dang_ky ? 'selected' : ''}">
                      <td><strong>${esc(r.ma_dang_ky)}</strong></td>
                      <td>${esc(r.ten_lop)}</td>
                      <td>${esc(r.ten_mon_hoc)}</td>
                      <td>${esc(r.thu_trong_tuan)} | ${esc(r.tiet_mong_muon)}<br/><small>${esc(r.ngay_bat_dau)} - ${esc(r.ngay_ket_thuc)}</small></td>
                      <td>${r.so_buoi_da_xep} / ${r.tong_so_buoi}${r.so_tiet_con_lai ? `<br/><small>Còn ${r.so_tiet_con_lai} tiết</small>` : ''}</td>
                      <td>${statusBadge(r.trang_thai)}${workflowBadge(r) ? `<br/>${workflowBadge(r)}` : ''}</td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Chi Tiết & Chỉnh Sửa Bản Đăng Ký</h3>
            ${selected ? `<button type="button" class="btn btn-sm btn-ghost" id="bdk-clear-btn">Làm trống</button>` : ''}
          </div>
          <div class="card-body">
            ${needsRevision ? `
              <div class="alert-box invalid" style="margin-bottom: 12px;">
                <strong>⚠ Yêu cầu sửa đổi từ Nhân viên phòng máy:</strong>
                ${esc(selected.noi_dung_yeu_cau_sua || 'Thông tin đơn đăng ký bị xung đột/vi phạm.')}
                <br/><small>Vui lòng điều chỉnh các ô viền đỏ có dấu <strong>!</strong> bên dưới rồi bấm <strong>Lưu sửa đổi &amp; Gửi lại đơn</strong>.</small>
              </div>
            ` : ''}
            <form id="bdk-detail-form" class="form-grid-2">
              <div class="field"><label>Mã đăng ký</label><input class="input" value="${esc(selected?.ma_dang_ky || '')}" placeholder="Chọn 1 dòng bên trái..." readonly /></div>
              <div class="field"><label>Trạng thái</label><input class="input" value="${esc(selected?.trang_thai || '')}" readonly /></div>
              <div class="field"><label>Năm học</label><input class="input" name="nam_hoc" value="${esc(selected?.nam_hoc || '')}" ${!canEditSelected ? 'readonly' : ''} /></div>
              <div class="field">
                <label>Học kỳ</label>
                <select class="select" name="hoc_ky" ${!canEditSelected ? 'disabled' : ''}>
                  <option value="">-- Chọn học kỳ --</option>
                  <option value="1" ${String(selected?.hoc_ky || '') === '1' ? 'selected' : ''}>Học kỳ 1</option>
                  <option value="2" ${String(selected?.hoc_ky || '') === '2' ? 'selected' : ''}>Học kỳ 2</option>
                  <option value="3" ${String(selected?.hoc_ky || '') === '3' ? 'selected' : ''}>Học kỳ Hè</option>
                </select>
              </div>
              <div class="field${errCls('ten_lop')}">
                <label>Lớp ${errMark('ten_lop')}</label>
                <select class="select" name="ten_lop" ${!canEditSelected ? 'disabled' : ''}>
                  <option value="">-- Chọn lớp --</option>
                  ${state.snapshot.lopHoc.map(l => `<option value="${esc(l.ten_lop)}" ${selected?.ten_lop === l.ten_lop ? 'selected' : ''}>${esc(l.ten_lop)} (${l.quan_so} SV)</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>Môn học</label>
                <select class="select" name="ten_mon_hoc" ${!canEditSelected ? 'disabled' : ''}>
                  <option value="">-- Chọn môn học --</option>
                  ${state.snapshot.monHoc.map(m => `<option value="${esc(m.ten_mon_hoc)}" ${selected?.ten_mon_hoc === m.ten_mon_hoc ? 'selected' : ''}>${esc(m.ten_mon_hoc)}</option>`).join('')}
                </select>
              </div>
              <div class="field${errCls('ngay_bat_dau')}">
                <label>Từ ngày (dd/mm/yyyy) ${errMark('ngay_bat_dau')}</label>
                ${datePickerField({ id: 'bdk-tu-ngay', name: 'ngay_bat_dau', value: selected?.ngay_bat_dau || '', disabled: !canEditSelected })}
              </div>
              <div class="field${errCls('ngay_ket_thuc')}">
                <label>Đến ngày (dd/mm/yyyy) ${errMark('ngay_ket_thuc')}</label>
                ${datePickerField({ id: 'bdk-den-ngay', name: 'ngay_ket_thuc', value: selected?.ngay_ket_thuc || '', disabled: !canEditSelected })}
              </div>
              <div class="field form-span-2${errCls('thu_trong_tuan')}">
                <label>Thứ trong tuần (tick chọn 1 hoặc nhiều thứ) ${errMark('thu_trong_tuan')}</label>
                ${weekdayCheckboxesField({ idPrefix: 'bdk-thu', name: 'thu_trong_tuan', selectedValue: selected?.thu_trong_tuan || '', disabled: !canEditSelected })}
              </div>
              <div class="field form-span-2${errCls('tong_so_buoi')}">
                <label>Tổng số buổi (tự động tính) ${errMark('tong_so_buoi')}</label>
                <input class="input" type="number" min="1" max="120" id="bdk-so-buoi" name="tong_so_buoi" value="${esc(selected?.tong_so_buoi || '')}" readonly />
                ${canEditSelected ? '<small id="bdk-buoi-hint" style="font-size:11.5px; color:var(--slate-500);"></small>' : ''}
              </div>
              <div class="field${errCls('tiet_bat_dau')}">
                <label>Tiết bắt đầu ${errMark('tiet_bat_dau')}</label>
                <select class="select" name="tiet_bat_dau" ${!canEditSelected ? 'disabled' : ''}>
                  <option value="">-- Tiết BĐ --</option>
                  ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${tBD === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}
                </select>
              </div>
              <div class="field${errCls('tiet_ket_thuc')}">
                <label>Tiết kết thúc ${errMark('tiet_ket_thuc')}</label>
                <select class="select" name="tiet_ket_thuc" ${!canEditSelected ? 'disabled' : ''}>
                  <option value="">-- Tiết KT --</option>
                  ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${tKT === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label>Ngày đăng ký</label><input class="input" value="${esc(selected?.ngay_dang_ky || '')}" readonly /></div>
              <div class="field"><label>Ngày duyệt</label><input class="input" value="${esc(selected?.ngay_duyet || '')}" readonly /></div>
              <div class="field form-span-2"><label>Số tiết chưa diễn ra còn lại (fn_SoTietConLaiCuaDangKy)</label><input class="input" value="${selected ? `${selected.so_tiet_con_lai || 0} tiết` : ''}" readonly /></div>
              <div class="field form-span-2"><label>Lý do từ chối</label><textarea class="textarea" rows="2" readonly>${esc(selected?.ly_do_tu_choi || '')}</textarea></div>
              <div class="btn-row form-span-2">
                <button type="button" class="btn btn-primary" id="bdk-edit-btn" ${!canEditSelected ? 'disabled' : ''}>${needsRevision ? 'Lưu sửa đổi & Gửi lại đơn' : 'Sửa đơn đang chọn'}</button>
                <button type="button" class="btn btn-warning" id="bdk-cancel-btn" ${!canEditSelected ? 'disabled' : ''}>Hủy bản đăng ký</button>
                <button type="button" class="btn btn-danger" id="bdk-delete-btn" ${!canDeleteSelected ? 'disabled' : ''}>Xóa bản đăng ký</button>
                <button type="button" class="btn btn-cyan" id="bdk-view-sched-btn" ${!selected ? 'disabled' : ''}>Xem lịch đã xếp</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#bdk-f-ma').oninput = (e) => { state.selectedIds.bdk_fMa = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#bdk-f-hk').onchange = (e) => { state.selectedIds.bdk_fHK = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#bdk-f-tt').onchange = (e) => { state.selectedIds.bdk_fTT = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.bdk = tr.dataset.rowId; renderPagePreserveFocus(); };
    });

    const clearBtn = container.querySelector('#bdk-clear-btn');
    if (clearBtn) clearBtn.onclick = () => { state.selectedIds.bdk = null; renderPagePreserveFocus(); };

    if (canEditSelected) {
      const tuEl = container.querySelector('#bdk-tu-ngay');
      const denEl = container.querySelector('#bdk-den-ngay');
      const thuHiddenEl = container.querySelector('#bdk-thu');
      const thuGroupEl = container.querySelector('#bdk-thu-group');
      const buoiEl = container.querySelector('#bdk-so-buoi');
      const hintEl = container.querySelector('#bdk-buoi-hint');
      const syncBdk = ({ fromStart = false, fromCheckbox = false, notifyInvalidRange = true } = {}) => {
        syncRegistrationDateControls({
          tuEl,
          denEl,
          thuGroupEl,
          thuHiddenEl,
          buoiEl,
          hintEl,
          fromStart,
          fromCheckbox,
          notifyInvalidRange
        });
      };
      syncBdk({ fromStart: false, fromCheckbox: false, notifyInvalidRange: false });
      tuEl.onchange = () => syncBdk({ fromStart: true, notifyInvalidRange: true });
      denEl.onchange = () => syncBdk({ fromStart: false, notifyInvalidRange: true });
      thuGroupEl.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.onchange = () => syncBdk({ fromCheckbox: true, notifyInvalidRange: true });
      });
    }

    if (selected) {
      container.querySelector('#bdk-edit-btn').onclick = async () => {
        const fd = Object.fromEntries(new FormData(container.querySelector('#bdk-detail-form')));
        const scheduleErr = validateRegistrationSchedule(fd);
        if (scheduleErr) {
          toast(scheduleErr, 'error');
          return;
        }
        try {
          const res = await api(`/api/ban-dang-ky/${encodeURIComponent(selected.ma_dang_ky)}`, {
            method: 'PUT',
            body: JSON.stringify(fd)
          });
          state.snapshot = res.data;
          state.selectedIds.bdk = null;
          toast(needsRevision ? `Đã sửa và gửi lại đơn ${selected.ma_dang_ky} cho nhân viên kiểm tra.` : `Đã cập nhật ${selected.ma_dang_ky}.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };

      container.querySelector('#bdk-cancel-btn').onclick = async () => {
        try {
          const res = await api(`/api/ban-dang-ky/${encodeURIComponent(selected.ma_dang_ky)}/cancel`, { method: 'POST', body: '{}' });
          state.snapshot = res.data;
          state.selectedIds.bdk = null;
          toast(`Đã hủy ${selected.ma_dang_ky}.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };

      container.querySelector('#bdk-delete-btn').onclick = async () => {
        try {
          const res = await api(`/api/ban-dang-ky/${encodeURIComponent(selected.ma_dang_ky)}`, { method: 'DELETE' });
          state.snapshot = res.data;
          state.selectedIds.bdk = null;
          toast(`Đã xóa bản đăng ký ${selected.ma_dang_ky}.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };

      container.querySelector('#bdk-view-sched-btn').onclick = () => {
        state.viewFilters.xemLichMaDK = selected.ma_dang_ky;
        state.activeMenu = 'xem-lich';
        render();
      };
    }
  }

  // --- 4. XEM LỊCH (GIÁO VIÊN & NHÂN VIÊN) - MASTER-DETAIL THEO ĐƠN ---
  function renderXemLich(container) {
    const isEmployee = state.session.vaiTro === 'NhanVien';
    const fText = state.selectedIds.xl_fText || '';
    const fPhong = state.selectedIds.xl_fPhong || '';
    const fTT = state.selectedIds.xl_fTT || '';
    const fTu = state.selectedIds.xl_fTu || '';
    const fDen = state.selectedIds.xl_fDen || '';
    const fMaDK = state.viewFilters.xemLichMaDK || '';
    const dtTu = parseVNDate(fTu);
    const dtDen = parseVNDate(fDen);

    const filtered = state.snapshot.lichPhong.filter(l => {
      if (fMaDK && l.ma_dang_ky !== fMaDK) return false;
      if (fText) {
        const q = fText.toLowerCase();
        const hit =
          l.giao_vien.toLowerCase().includes(q) ||
          l.ten_lop.toLowerCase().includes(q) ||
          l.ten_mon_hoc.toLowerCase().includes(q) ||
          l.ma_dang_ky.toLowerCase().includes(q) ||
          l.ma_lich_phong.toLowerCase().includes(q) ||
          l.nhan_vien_phu_trach.toLowerCase().includes(q);
        if (!hit) return false;
      }
      if (fPhong && l.ma_phong !== fPhong) return false;
      if (fTT && l.trang_thai !== fTT) return false;
      if (dtTu || dtDen) {
        const dl = parseVNDate(l.ngay);
        if (dl) {
          if (dtTu && dl < dtTu) return false;
          if (dtDen && dl > dtDen) return false;
        }
      }
      return true;
    });

    // Gom các buổi đã lọc theo từng đơn đăng ký (BDK)
    const sessionsByOrder = new Map();
    for (const l of filtered) {
      if (!sessionsByOrder.has(l.ma_dang_ky)) sessionsByOrder.set(l.ma_dang_ky, []);
      sessionsByOrder.get(l.ma_dang_ky).push(l);
    }

    const orderList = state.snapshot.banDangKy.filter(r => sessionsByOrder.has(r.ma_dang_ky));
    if (fMaDK && sessionsByOrder.has(fMaDK)) {
      state.selectedIds.xemLichReg = fMaDK;
    }
    const selectedOrder = orderList.find(r => r.ma_dang_ky === state.selectedIds.xemLichReg) || orderList[0] || null;
    const orderSessions = selectedOrder ? (sessionsByOrder.get(selectedOrder.ma_dang_ky) || []) : [];
    const selected = orderSessions.find(l => l.ma_lich_phong === state.selectedIds.xemLich) || null;
    const myEmpSub = isEmployee ? getCurrentEmployeeSubject() : null;
    const canEditSession = Boolean(isEmployee && selected && canEmployeeActOnSubject(selected.ten_mon_hoc));

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Tìm Kiếm Lịch Thực Hành</h3>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            ${fMaDK ? `<button type="button" class="btn btn-sm btn-ghost" id="xl-clear-dk">Đang lọc theo ${esc(fMaDK)} ✕</button>` : ''}
            ${isEmployee ? '<button type="button" class="btn btn-sm btn-success" id="xl-confirm-day-btn">Xác nhận hoàn thành theo ngày</button>' : ''}
          </div>
        </div>
        <div class="card-body filter-grid">
          <div class="field">
            <label>${isEmployee ? 'Giáo viên / Lớp / Môn / Mã ĐK' : 'Lớp học / Giáo viên / Môn'}</label>
            <input class="input" id="xl-f-text" value="${esc(fText)}" placeholder="Nhập tên hoặc mã..." />
          </div>
          <div class="field">
            <label>Phòng TH</label>
            <select class="select" id="xl-f-phong">
              <option value="">Tất cả phòng</option>
              ${state.snapshot.phongThucHanh.map(p => `<option value="${esc(p.ma_phong)}" ${fPhong === p.ma_phong ? 'selected' : ''}>${esc(p.ma_phong)} - ${esc(p.ten_phong)}</option>`).join('')}
            </select>
          </div>
          <div class="field sm"><label>Từ ngày</label>${datePickerField({ id: 'xl-f-tu', value: fTu })}</div>
          <div class="field sm"><label>Đến ngày</label>${datePickerField({ id: 'xl-f-den', value: fDen })}</div>
          <div class="field sm">
            <label>Trạng thái</label>
            <select class="select" id="xl-f-tt">
              <option value="">Tất cả</option>
              ${['Chưa diễn ra (0)', 'Đã sử dụng (1)', 'Hủy / Dời (2)'].map(t => `<option value="${esc(t)}" ${fTT === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="split-grid">
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="card">
            <div class="card-header">
              <h3>Danh Sách Đơn Có Lịch (${orderList.length})</h3>
              <span class="badge badge-info">Bấm vào từng đơn để xem các ngày học</span>
            </div>
            <div class="table-wrap" data-scroll-key="xl-orders">
              <table class="data-table">
                <thead>
                  <tr><th>Mã ĐK</th><th>Giáo viên</th><th>Lớp / Quân số</th><th>Môn học</th><th>Đã xếp / Tổng</th><th>Trạng thái</th></tr>
                </thead>
                <tbody>
                  ${orderList.length === 0 ? '<tr><td colspan="6" class="empty-row">Không có đơn lịch thực hành phù hợp.</td></tr>' :
                    orderList.map(r => {
                      const own = isEmployee && canEmployeeActOnSubject(r.ten_mon_hoc);
                      return `
                      <tr data-xl-reg-id="${esc(r.ma_dang_ky)}" class="${selectedOrder?.ma_dang_ky === r.ma_dang_ky ? 'selected' : ''}">
                        <td><strong>${esc(r.ma_dang_ky)}</strong></td>
                        <td>${esc(r.giao_vien)}</td>
                        <td>${esc(r.ten_lop)} (${r.quan_so} SV)</td>
                        <td>${esc(r.ten_mon_hoc)}${own ? '<br/><span class="badge badge-success">Môn bạn phụ trách</span>' : ''}</td>
                        <td>${r.so_buoi_da_xep} / ${r.tong_so_buoi}${r.so_tiet_con_lai ? `<br/><small>Còn ${r.so_tiet_con_lai} tiết</small>` : ''}</td>
                        <td>${statusBadge(r.trang_thai)}</td>
                      </tr>
                    `;
                    }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3>${selectedOrder ? `Lịch Chi Tiết Theo Ngày — ${esc(selectedOrder.ma_dang_ky)} (${orderSessions.length})` : 'Lịch Chi Tiết Theo Ngày (0)'}</h3>
              ${selectedOrder ? `<span class="badge badge-info">${esc(selectedOrder.ten_lop)} • ${esc(selectedOrder.ten_mon_hoc)}</span>` : ''}
            </div>
            <div class="table-wrap" data-scroll-key="xl-sessions">
              <table class="data-table">
                <thead>
                  <tr><th>Mã LP</th><th>Ngày</th><th>Tiết</th><th>Phòng</th><th>NV phụ trách</th><th>Trạng thái</th></tr>
                </thead>
                <tbody>
                  ${orderSessions.length === 0 ? '<tr><td colspan="6" class="empty-row">Chọn một đơn ở bảng trên để bung danh sách các buổi học.</td></tr>' :
                    orderSessions.map(l => `
                      <tr data-row-id="${esc(l.ma_lich_phong)}" class="${selected?.ma_lich_phong === l.ma_lich_phong ? 'selected' : ''}">
                        <td><strong>${esc(l.ma_lich_phong)}</strong></td>
                        <td>${esc(l.ngay)}</td>
                        <td>${l.tiet_bat_dau} - ${l.tiet_ket_thuc}</td>
                        <td>${esc(l.ma_phong)}</td>
                        <td>${esc(l.nhan_vien_phu_trach)}</td>
                        <td>${statusBadge(l.trang_thai)}</td>
                      </tr>
                    `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3>Thông Tin Chi Tiết</h3></div>
          <div class="card-body">
            ${selected ? `
              ${isEmployee && !canEditSession ? `
                <div class="alert-box invalid" style="margin-bottom: 12px;">
                  🔒 Bạn phụ trách môn <strong>${esc(myEmpSub?.ten || 'Chưa phân công')}</strong>. Buổi học này thuộc môn <strong>${esc(selected.ten_mon_hoc)}</strong> (${esc(selected.nhan_vien_phu_trach)}) — bạn chỉ có quyền xem, không thể cập nhật hay dời lịch.
                </div>
              ` : ''}
              <form id="xl-form" class="form-grid-2">
                <div class="field"><label>Mã lịch phòng</label><input class="input" value="${esc(selected.ma_lich_phong)}" readonly /></div>
                <div class="field"><label>Lớp / Môn</label><input class="input" value="${esc(`${selected.ten_lop} - ${selected.ten_mon_hoc}`)}" readonly /></div>
                <div class="field">
                  <label>Phòng TH</label>
                  <select class="select" name="ma_phong" ${!canEditSession ? 'disabled' : ''}>
                    ${state.snapshot.phongThucHanh.map(p => `<option value="${esc(p.ma_phong)}" ${selected.ma_phong === p.ma_phong ? 'selected' : ''}>${esc(p.ma_phong)} - ${esc(p.ten_phong)}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Ngày học (dd/mm/yyyy)</label>
                  ${datePickerField({ name: 'ngay', value: selected.ngay || '', disabled: !canEditSession })}
                </div>
                <div class="field">
                  <label>Tiết bắt đầu</label>
                  <select class="select" name="tiet_bat_dau" ${!canEditSession ? 'disabled' : ''}>
                    ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${Number(selected.tiet_bat_dau) === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Tiết kết thúc</label>
                  <select class="select" name="tiet_ket_thuc" ${!canEditSession ? 'disabled' : ''}>
                    ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${Number(selected.tiet_ket_thuc) === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>NV phụ trách (theo môn học)</label>
                  <input class="input" value="${esc(selected.nhan_vien_phu_trach)}" readonly title="Nhân viên phụ trách được phân công cố định theo môn học" />
                </div>
                <div class="field">
                  <label>Trạng thái</label>
                  <select class="select" name="trang_thai" ${!canEditSession ? 'disabled' : ''}>
                    ${['Chưa diễn ra (0)', 'Đã sử dụng (1)', 'Hủy / Dời (2)'].map(t => `<option value="${esc(t)}" ${selected.trang_thai === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
                  </select>
                </div>
                <div class="field form-span-2">
                  <label>Ghi chú</label>
                  <textarea class="textarea" rows="2" name="ghi_chu" ${!canEditSession ? 'readonly' : ''}>${esc(selected.ghi_chu)}</textarea>
                </div>
                ${isEmployee ? `
                  <div class="btn-row form-span-2">
                    <button type="button" class="btn btn-primary" id="xl-update-status-btn" ${!canEditSession ? 'disabled title="Chỉ nhân viên phụ trách môn học này mới được cập nhật"' : ''}>Cập nhật trạng thái</button>
                    <button type="button" class="btn btn-warning" id="xl-reschedule-btn" ${!canEditSession ? 'disabled title="Chỉ nhân viên phụ trách môn học này mới được dời lịch"' : ''}>Điều chỉnh / Dời lịch</button>
                  </div>
                ` : ''}
              </form>
            ` : '<p class="alert-box">Chọn một đơn ở bảng trên rồi bấm vào buổi học cụ thể ở bảng dưới để xem hoặc cập nhật trạng thái.</p>'}
          </div>
        </div>
      </div>
    `;

    if (fMaDK) {
      container.querySelector('#xl-clear-dk').onclick = () => { state.viewFilters.xemLichMaDK = ''; renderPagePreserveFocus(); };
    }
    container.querySelector('#xl-f-text').oninput = (e) => { state.selectedIds.xl_fText = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#xl-f-phong').onchange = (e) => { state.selectedIds.xl_fPhong = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#xl-f-tu').onchange = (e) => { state.selectedIds.xl_fTu = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#xl-f-den').onchange = (e) => { state.selectedIds.xl_fDen = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#xl-f-tt').onchange = (e) => { state.selectedIds.xl_fTT = e.target.value; renderPagePreserveFocus(); };
    if (isEmployee) {
      const cBtn = container.querySelector('#xl-confirm-day-btn');
      if (cBtn) cBtn.onclick = () => {
        const myLabel = `${state.session.maHoSo || ''} - ${state.session.hoTen || ''}${myEmpSub?.ten ? ` (${myEmpSub.ten})` : ''}`;
        const myValue = `${state.session.maHoSo || ''} - ${state.session.hoTen || ''}`;
        openModal('Xác Nhận Hoàn Thành Ca Trực Theo Ngày (sp_XacNhanHoanThanhTheoNgay)', `
          <form id="confirm-day-form" class="form-grid-2">
            <div class="field"><label>Ngày xác nhận (dd/mm/yyyy)</label>${datePickerField({ id: 'cd-ngay', name: 'ngay', value: todayVN(), required: true })}</div>
            <div class="field">
              <label>Nhân viên trực (chính bạn)</label>
              <input class="input" value="${esc(myLabel)}" readonly />
              <input type="hidden" name="nhan_vien_phu_trach" value="${esc(myValue)}" />
            </div>
            <div class="btn-row form-span-2">
              <button type="submit" class="btn btn-success">Xác nhận hoàn thành các buổi môn bạn phụ trách trong ngày</button>
            </div>
          </form>
        `);
        const modalEl = document.getElementById('modal-root');
        wireDatePickers(modalEl);
        document.getElementById('confirm-day-form').onsubmit = async (e) => {
          e.preventDefault();
          const fd = Object.fromEntries(new FormData(e.target));
          fd.nguoi_thuc_hien = state.session.tenDangNhap;
          try {
            const res = await api('/api/lich-phong/confirm-day', { method: 'POST', body: JSON.stringify(fd) });
            state.snapshot = res.data;
            closeModal();
            toast(res.message, 'success');
            renderPagePreserveFocus();
          } catch (err) { toast(err.message, 'error'); }
        };
      };
    }
    container.querySelectorAll('[data-xl-reg-id]').forEach(tr => {
      tr.onclick = () => {
        state.selectedIds.xemLichReg = tr.dataset.xlRegId;
        state.selectedIds.xemLich = null;
        renderPagePreserveFocus();
      };
    });
    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => {
        state.selectedIds.xemLich = tr.dataset.rowId;
        if (selectedOrder) state.selectedIds.xemLichReg = selectedOrder.ma_dang_ky;
        renderPagePreserveFocus();
      };
    });

    if (canEditSession && selected) {
      const payload = () => ({
        ...Object.fromEntries(new FormData(container.querySelector('#xl-form'))),
        nguoi_thuc_hien: state.session.tenDangNhap
      });
      container.querySelector('#xl-update-status-btn').onclick = async () => {
        try {
          const res = await api(`/api/lich-phong/${encodeURIComponent(selected.ma_lich_phong)}/status`, {
            method: 'PUT',
            body: JSON.stringify(payload())
          });
          state.snapshot = res.data;
          toast(`Đã cập nhật trạng thái ${selected.ma_lich_phong}.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      container.querySelector('#xl-reschedule-btn').onclick = async () => {
        try {
          const res = await api(`/api/lich-phong/${encodeURIComponent(selected.ma_lich_phong)}/reschedule`, {
            method: 'PUT',
            body: JSON.stringify(payload())
          });
          state.snapshot = res.data;
          toast(`Đã điều chỉnh lịch ${selected.ma_lich_phong} và ghi nhật ký.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
    }
  }

  // --- 5. PHÒNG THỰC HÀNH ---
  function renderPhongThucHanh(container) {
    const canEdit = state.session.vaiTro === 'TruongTrungTam';
    const fNgay = state.selectedIds.ph_ngay || todayVN();
    const fBD = state.selectedIds.ph_tietBD || 1;
    const fKT = state.selectedIds.ph_tietKT || 3;
    const fSC = Number(state.selectedIds.ph_sucChua || 0);
    const fTT = state.selectedIds.ph_tt || '';

    let rooms = state.snapshot.phongThucHanh.filter(r =>
      Number(r.suc_chua) >= fSC && (!fTT || r.trang_thai === fTT)
    );
    if (Array.isArray(state.viewFilters.availableRoomIds)) {
      rooms = rooms.filter(r => state.viewFilters.availableRoomIds.includes(r.ma_phong));
    }

    const selected = rooms.find(r => r.ma_phong === state.selectedIds.phong) || null;

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Tra Cứu Phòng Thực Hành & Phòng Trống</h3>
          ${Array.isArray(state.viewFilters.availableRoomIds)
            ? '<button type="button" class="btn btn-sm btn-ghost" id="ph-reset-avail">Hiện tất cả phòng</button>'
            : ''}
        </div>
        <div class="card-body filter-grid">
          <div class="field sm"><label>Ngày kiểm tra</label>${datePickerField({ id: 'ph-f-ngay', value: fNgay })}</div>
          <div class="field sm">
            <label>Tiết BĐ</label>
            <select class="select" id="ph-f-bd">${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${Number(fBD) === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}</select>
          </div>
          <div class="field sm">
            <label>Tiết KT</label>
            <select class="select" id="ph-f-kt">${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${Number(fKT) === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}</select>
          </div>
          <div class="field sm">
            <label>Sức chứa ≥</label>
            <select class="select" id="ph-f-sc">
              ${[0, 30, 35, 40, 45].map(n => `<option value="${n}" ${fSC === n ? 'selected' : ''}>${n === 0 ? 'Tất cả' : `${n} máy`}</option>`).join('')}
            </select>
          </div>
          <div class="field sm">
            <label>Trạng thái</label>
            <select class="select" id="ph-f-tt">
              <option value="">Tất cả</option>
              <option value="Sẵn sàng (1)" ${fTT === 'Sẵn sàng (1)' ? 'selected' : ''}>Sẵn sàng (1)</option>
              <option value="Bảo trì (0)" ${fTT === 'Bảo trì (0)' ? 'selected' : ''}>Bảo trì (0)</option>
            </select>
          </div>
          <button type="button" class="btn btn-cyan" id="ph-find-avail">Tìm phòng trống theo ngày & tiết</button>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <div class="card-header"><h3>Danh Sách Phòng Thực Hành (${rooms.length})</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Mã phòng</th><th>Tên phòng</th><th>Vị trí</th><th>Sức chứa</th><th>Trạng thái</th></tr></thead>
              <tbody>
                ${rooms.length === 0 ? '<tr><td colspan="5" class="empty-row">Không có phòng trống thỏa mãn điều kiện.</td></tr>' :
                  rooms.map(r => `
                    <tr data-row-id="${esc(r.ma_phong)}" class="${selected?.ma_phong === r.ma_phong ? 'selected' : ''}">
                      <td><strong>${esc(r.ma_phong)}</strong></td>
                      <td>${esc(r.ten_phong)}</td>
                      <td>${esc(r.vi_tri)}</td>
                      <td>${r.suc_chua} máy</td>
                      <td>${statusBadge(r.trang_thai)}</td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Thông Tin Phòng</h3>
            ${canEdit && selected ? '<button type="button" class="btn btn-sm btn-ghost" id="ph-clear-btn">Làm trống</button>' : ''}
          </div>
          <div class="card-body">
            <form id="ph-form" class="form-grid-2">
              <div class="field"><label>Mã phòng</label><input class="input" name="ma_phong" value="${esc(selected?.ma_phong || '')}" placeholder="Tự sinh nếu để trống" ${!canEdit ? 'readonly' : ''} /></div>
              <div class="field"><label>Sức chứa</label><input class="input" type="number" name="suc_chua" value="${esc(selected?.suc_chua || '')}" placeholder="vd: 40" ${!canEdit ? 'readonly' : ''} /></div>
              <div class="field form-span-2"><label>Tên phòng</label><input class="input" name="ten_phong" value="${esc(selected?.ten_phong || '')}" ${!canEdit ? 'readonly' : ''} /></div>
              <div class="field form-span-2"><label>Vị trí</label><input class="input" name="vi_tri" value="${esc(selected?.vi_tri || '')}" ${!canEdit ? 'readonly' : ''} /></div>
              <div class="field form-span-2">
                <label>Trạng thái</label>
                <select class="select" name="trang_thai" ${!canEdit ? 'disabled' : ''}>
                  <option value="Sẵn sàng (1)" ${selected?.trang_thai === 'Sẵn sàng (1)' ? 'selected' : ''}>Sẵn sàng (1)</option>
                  <option value="Bảo trì (0)" ${selected?.trang_thai === 'Bảo trì (0)' ? 'selected' : ''}>Bảo trì (0)</option>
                </select>
              </div>
              ${canEdit ? `
                <div class="btn-row form-span-2">
                  <button type="button" class="btn btn-cyan" id="ph-add-btn">Thêm</button>
                  <button type="button" class="btn btn-primary" id="ph-edit-btn" ${!selected ? 'disabled' : ''}>Sửa</button>
                  <button type="button" class="btn btn-danger" id="ph-del-btn" ${!selected ? 'disabled' : ''}>Xóa</button>
                  <button type="button" class="btn btn-warning" id="ph-maint-btn" ${!selected ? 'disabled' : ''}>Bảo trì &amp; Chuyển lịch</button>
                </div>
              ` : ''}
            </form>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#ph-f-ngay').onchange = (e) => { state.selectedIds.ph_ngay = e.target.value; };
    container.querySelector('#ph-f-bd').onchange = (e) => { state.selectedIds.ph_tietBD = e.target.value; };
    container.querySelector('#ph-f-kt').onchange = (e) => { state.selectedIds.ph_tietKT = e.target.value; };
    container.querySelector('#ph-f-sc').onchange = (e) => { state.selectedIds.ph_sucChua = e.target.value; state.viewFilters.availableRoomIds = null; renderPagePreserveFocus(); };
    container.querySelector('#ph-f-tt').onchange = (e) => { state.selectedIds.ph_tt = e.target.value; state.viewFilters.availableRoomIds = null; renderPagePreserveFocus(); };

    const resetBtn = container.querySelector('#ph-reset-avail');
    if (resetBtn) resetBtn.onclick = () => { state.viewFilters.availableRoomIds = null; renderPagePreserveFocus(); };
    const clr = container.querySelector('#ph-clear-btn');
    if (clr) clr.onclick = () => { state.selectedIds.phong = null; renderPagePreserveFocus(); };

    container.querySelector('#ph-find-avail').onclick = async () => {
      const ngay = container.querySelector('#ph-f-ngay').value;
      const tietBD = container.querySelector('#ph-f-bd').value;
      const tietKT = container.querySelector('#ph-f-kt').value;
      const sucChua = container.querySelector('#ph-f-sc').value;
      try {
        const res = await api(`/api/phong-trong?ngay=${encodeURIComponent(ngay)}&tietBD=${tietBD}&tietKT=${tietKT}&sucChua=${sucChua}`);
        state.viewFilters.availableRoomIds = res.rooms.map(r => r.ma_phong);
        toast(`Tìm thấy ${res.rooms.length} phòng trống phù hợp.`, 'success');
        renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };

    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.phong = tr.dataset.rowId; renderPagePreserveFocus(); };
    });

    if (canEdit) {
      const formObj = () => Object.fromEntries(new FormData(container.querySelector('#ph-form')));
      container.querySelector('#ph-add-btn').onclick = async () => {
        try {
          const res = await api('/api/phong-thuc-hanh', { method: 'POST', body: JSON.stringify(formObj()) });
          state.snapshot = res.data; state.selectedIds.phong = null; toast('Đã thêm phòng thực hành mới.', 'success'); renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      container.querySelector('#ph-edit-btn').onclick = async () => {
        if (!selected) return;
        try {
          const res = await api(`/api/phong-thuc-hanh/${encodeURIComponent(selected.ma_phong)}`, { method: 'PUT', body: JSON.stringify(formObj()) });
          state.snapshot = res.data; state.selectedIds.phong = null; toast(`Đã cập nhật phòng ${selected.ma_phong}.`, 'success'); renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      container.querySelector('#ph-del-btn').onclick = async () => {
        if (!selected) return;
        try {
          const res = await api(`/api/phong-thuc-hanh/${encodeURIComponent(selected.ma_phong)}`, { method: 'DELETE' });
          state.snapshot = res.data; state.selectedIds.phong = null; toast(`Đã xóa phòng ${selected.ma_phong}.`, 'success'); renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      container.querySelector('#ph-maint-btn').onclick = () => {
        if (!selected) return;
        const readyOthers = state.snapshot.phongThucHanh.filter(p => p.ma_phong !== selected.ma_phong && p.trang_thai.startsWith('Sẵn sàng'));
        openModal(`Chuyển Phòng Khi Bảo Trì (${selected.ma_phong}) - sp_ChuyenPhongKhiBaoTri`, `
          <form id="maint-transfer-form" class="form-grid-2">
            <div class="field"><label>Phòng bảo trì</label><input class="input" value="${esc(`${selected.ma_phong} - ${selected.ten_phong}`)}" readonly /></div>
            <div class="field"><label>Chuyển lịch từ ngày (dd/mm/yyyy)</label>${datePickerField({ name: 'tu_ngay', value: '01/01/2026', required: true })}</div>
            <div class="field form-span-2">
              <label>Phòng thay thế (Sẵn sàng)</label>
              <select class="select" name="ma_phong_thay_the" required>
                ${readyOthers.length === 0 ? '<option value="">-- Không có phòng sẵn sàng khác --</option>' :
                  readyOthers.map(p => `<option value="${esc(p.ma_phong)}">${esc(p.ma_phong)} - ${esc(p.ten_phong)} (${p.suc_chua} máy)</option>`).join('')}
              </select>
            </div>
            <div class="btn-row form-span-2">
              <button type="submit" class="btn btn-warning" ${readyOthers.length === 0 ? 'disabled' : ''}>Đặt Bảo trì &amp; Chuyển toàn bộ lịch sắp tới</button>
            </div>
          </form>
        `);
        wireDatePickers(document.getElementById('modal-root'));
        document.getElementById('maint-transfer-form').onsubmit = async (e) => {
          e.preventDefault();
          const fd = Object.fromEntries(new FormData(e.target));
          fd.nguoi_thuc_hien = state.session.tenDangNhap;
          try {
            const res = await api(`/api/phong-thuc-hanh/${encodeURIComponent(selected.ma_phong)}/maintenance-transfer`, {
              method: 'POST', body: JSON.stringify(fd)
            });
            state.snapshot = res.data;
            closeModal();
            toast(res.message, 'success');
            renderPagePreserveFocus();
          } catch (err) { toast(err.message, 'error'); }
        };
      };
    }
  }

  // --- 6. XẾP LỊCH CHI TIẾT (NHÂN VIÊN) ---
  function renderXepLich(container) {
    const fMa = state.selectedIds.xep_fMa || '';
    const fGV = state.selectedIds.xep_fGV || '';
    const fStatus = state.selectedIds.xep_fStatus || '';

    const regs = state.snapshot.banDangKy.filter(r => {
      if (r.trang_thai.startsWith('Từ chối') || r.trang_thai.startsWith('Đã hủy')) return false;
      if (fMa && !r.ma_dang_ky.toLowerCase().includes(fMa.toLowerCase())) return false;
      if (fGV && r.giao_vien !== fGV) return false;
      if (fStatus === 'chua_du' && r.so_buoi_da_xep >= r.tong_so_buoi) return false;
      if (fStatus === 'da_du' && r.so_buoi_da_xep < r.tong_so_buoi) return false;
      return true;
    });

    const selectedReg = regs.find(r => r.ma_dang_ky === state.selectedIds.xepLichReg) || null;
    const generated = selectedReg
      ? state.snapshot.lichPhong.filter(l => l.ma_dang_ky === selectedReg.ma_dang_ky)
      : state.snapshot.lichPhong;
    const [tBD, tKT] = parseTietRange(selectedReg?.tiet_mong_muon || '1 - 3');
    const remaining = selectedReg ? Math.max(1, selectedReg.tong_so_buoi - selectedReg.so_buoi_da_xep) : '';
    const regSig = selectedReg
      ? `${selectedReg.ma_dang_ky}|${selectedReg.ngay_bat_dau}|${selectedReg.ngay_ket_thuc}|${selectedReg.tiet_mong_muon}|${selectedReg.ten_lop}|${selectedReg.tong_so_buoi}|${selectedReg.thu_trong_tuan}`
      : '';
    const autoStaff = selectedReg ? getStaffForSubject(selectedReg.ten_mon_hoc) : '';
    if (selectedReg && (!state.selectedIds.xepDraft || state.selectedIds.xepDraft._sig !== regSig)) {
      state.selectedIds.xepDraft = {
        _sig: regSig,
        ma_dang_ky: selectedReg.ma_dang_ky,
        ma_phong: state.snapshot.phongThucHanh[0]?.ma_phong || 'PH01',
        nhan_vien_phu_trach: autoStaff,
        so_buoi_can_xep: String(remaining),
        ngay_bat_dau: selectedReg.ngay_bat_dau,
        ngay_ket_thuc: selectedReg.ngay_ket_thuc,
        tiet_bat_dau: String(tBD || 1),
        tiet_ket_thuc: String(tKT || 3)
      };
      state.selectedIds.xepCheckResult = null;
    }
    const draft = state.selectedIds.xepDraft || {};
    const checkResult = state.selectedIds.xepCheckResult || null;
    const suggestResult = state.selectedIds.xepSuggest || null;
    const myEmpSub = getCurrentEmployeeSubject();
    const canEditReg = Boolean(selectedReg && canEmployeeActOnSubject(selectedReg.ten_mon_hoc));
    const canGenerate = Boolean(selectedReg && canEditReg && checkResult && checkResult.valid);
    const wf = selectedReg ? (selectedReg.trang_thai_xu_ly || 'MOI') : 'MOI';
    const showRequestRevisionBtn = Boolean(selectedReg && canEditReg && checkResult && !checkResult.valid && wf !== 'CHO_GV_SUA' && wf !== 'CHO_ADMIN_TU_CHOI');
    const showRequestRejectBtn = Boolean(selectedReg && canEditReg && wf === 'CHO_GV_SUA' && !canGenerate);
    const showWaitingAdminBtn = Boolean(selectedReg && wf === 'CHO_ADMIN_TU_CHOI' && !canGenerate);

    container.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Tìm Kiếm Bản Đăng Ký Cần Xếp Lịch</h3></div>
        <div class="card-body filter-grid">
          <div class="field"><label>Mã đăng ký</label><input class="input" id="xep-f-ma" value="${esc(fMa)}" placeholder="Nhập mã BDK..." /></div>
          <div class="field">
            <label>Giáo viên</label>
            <select class="select" id="xep-f-gv">
              <option value="">Tất cả giáo viên</option>
              ${state.snapshot.giaoVien.map(g => `<option value="${esc(g.ho_ten)}" ${fGV === g.ho_ten ? 'selected' : ''}>${esc(g.ho_ten)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Trạng thái xếp</label>
            <select class="select" id="xep-f-st">
              <option value="">Tất cả</option>
              <option value="chua_du" ${fStatus === 'chua_du' ? 'selected' : ''}>Chưa xếp đủ buổi</option>
              <option value="da_du" ${fStatus === 'da_du' ? 'selected' : ''}>Đã xếp đủ buổi</option>
            </select>
          </div>
        </div>
      </div>

      <div class="split-grid">
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="card">
            <div class="card-header"><h3>Danh Sách Bản Đăng Ký Cần Xếp (${regs.length})</h3></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Mã ĐK</th><th>Giáo viên</th><th>Lớp / Quân số</th><th>Môn học</th><th>Đã xếp / Tổng</th><th>Trạng thái</th></tr></thead>
                <tbody>
                  ${regs.length === 0 ? '<tr><td colspan="6" class="empty-row">Không có bản đăng ký cần xếp lịch.</td></tr>' :
                    regs.map(r => {
                      const own = canEmployeeActOnSubject(r.ten_mon_hoc);
                      return `
                      <tr data-reg-id="${esc(r.ma_dang_ky)}" class="${selectedReg?.ma_dang_ky === r.ma_dang_ky ? 'selected' : ''}">
                        <td><strong>${esc(r.ma_dang_ky)}</strong></td>
                        <td>${esc(r.giao_vien)}</td>
                        <td>${esc(r.ten_lop)} (${r.quan_so} SV)</td>
                        <td>${esc(r.ten_mon_hoc)}${own ? '<br/><span class="badge badge-success">Môn bạn phụ trách</span>' : ''}</td>
                        <td>${r.so_buoi_da_xep} / ${r.tong_so_buoi}${r.so_tiet_con_lai ? `<br/><small>Còn ${r.so_tiet_con_lai} tiết</small>` : ''}</td>
                        <td>${statusBadge(r.trang_thai)}${workflowBadge(r) ? `<br/>${workflowBadge(r)}` : ''}</td>
                      </tr>
                    `;
                    }).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-header"><h3>Lịch Chi Tiết Theo Ngày Đã Sinh (${generated.length})</h3></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Mã LP</th><th>Ngày</th><th>Tiết</th><th>Phòng</th><th>NV phụ trách</th><th>Trạng thái</th></tr></thead>
                <tbody>
                  ${generated.length === 0 ? '<tr><td colspan="6" class="empty-row">Chưa có buổi nào được sinh.</td></tr>' :
                    generated.map(l => `
                      <tr>
                        <td><strong>${esc(l.ma_lich_phong)}</strong></td>
                        <td>${esc(l.ngay)}</td>
                        <td>${l.tiet_bat_dau} - ${l.tiet_ket_thuc}</td>
                        <td>${esc(l.ma_phong)}</td>
                        <td>${esc(l.nhan_vien_phu_trach)}</td>
                        <td>${statusBadge(l.trang_thai)}</td>
                      </tr>
                    `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Phân Bổ Phòng & Sinh Lịch</h3>
            ${selectedReg ? '<button type="button" class="btn btn-sm btn-ghost" id="xep-clear-btn">Làm trống</button>' : ''}
          </div>
          <div class="card-body">
            ${selectedReg ? `
              ${!canEditReg ? `
                <div class="alert-box invalid" style="margin-bottom: 12px;">
                  🔒 Bạn phụ trách môn <strong>${esc(myEmpSub?.ten || 'Chưa phân công')}</strong>. Đơn <strong>${esc(selectedReg.ma_dang_ky)}</strong> thuộc môn <strong>${esc(selectedReg.ten_mon_hoc)}</strong> (do ${esc(autoStaff)} phụ trách) — bạn chỉ có quyền xem, không thể xếp lịch hay thao tác.
                </div>
              ` : ''}
              <form id="xep-form" class="form-grid-2">
                <div class="field"><label>Mã đăng ký</label><input class="input" name="ma_dang_ky" value="${esc(selectedReg.ma_dang_ky)}" readonly /></div>
                <div class="field"><label>Lớp / Quân số</label><input class="input" value="${esc(`${selectedReg.ten_lop} (${selectedReg.quan_so} SV)`)}" readonly /></div>
                <div class="field form-span-2">
                  <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                    <label>Phòng phù hợp</label>
                    <button type="button" class="btn btn-sm btn-cyan" id="xep-suggest-btn" ${!canEditReg ? 'disabled title="Chỉ nhân viên phụ trách môn học này mới được thao tác"' : ''}>Gợi ý phòng phù hợp</button>
                  </div>
                  <select class="select" name="ma_phong" data-xep-field="ma_phong" ${!canEditReg ? 'disabled' : ''}>
                    ${state.snapshot.phongThucHanh.map(p => `<option value="${esc(p.ma_phong)}" ${draft.ma_phong === p.ma_phong ? 'selected' : ''}>${esc(p.ma_phong)} - ${esc(p.ten_phong)} (${p.suc_chua} máy - ${p.trang_thai})</option>`).join('')}
                  </select>
                  ${suggestResult && suggestResult.ma_dang_ky === selectedReg.ma_dang_ky ? `
                    <div class="suggest-box">
                      <small><strong>Gợi ý từ SP sp_TimPhongPhuHopChoDangKy (${esc(suggestResult.ngay)}):</strong> ${suggestResult.rooms.length === 0 ? 'Không tìm thấy phòng phù hợp/trống.' : 'Bấm để chọn nhanh phòng tối ưu (dư chỗ ít nhất):'}</small>
                      ${suggestResult.rooms.length > 0 ? `
                        <div class="suggest-chips">
                          ${suggestResult.rooms.map(r => `
                            <button type="button" class="suggest-chip ${draft.ma_phong === r.ma_phong ? 'active' : ''}" data-pick-room="${esc(r.ma_phong)}" ${!canEditReg ? 'disabled' : ''}>
                              ${esc(r.ma_phong)} - ${esc(r.ten_phong)} (${r.suc_chua} máy, dư ${r.so_cho_du})
                            </button>
                          `).join('')}
                        </div>
                      ` : ''}
                    </div>
                  ` : ''}
                </div>
                <div class="field">
                  <label>NV phụ trách (theo môn học)</label>
                  <input class="input" name="nhan_vien_phu_trach" value="${esc(autoStaff)}" readonly title="Tự động phân công theo môn học của bản đăng ký" />
                </div>
                <div class="field">
                  <label>Số buổi cần sinh thêm</label>
                  <input class="input" type="number" min="1" max="30" name="so_buoi_can_xep" data-xep-field="so_buoi_can_xep" value="${esc(draft.so_buoi_can_xep ?? remaining)}" ${!canEditReg ? 'disabled' : ''} />
                </div>
                <div class="field"><label>Ngày bắt đầu (dd/mm/yyyy)</label>${datePickerField({ id: 'xep-nbd', name: 'ngay_bat_dau', value: draft.ngay_bat_dau ?? selectedReg.ngay_bat_dau, disabled: !canEditReg })}</div>
                <div class="field"><label>Đến ngày (dd/mm/yyyy)</label>${datePickerField({ id: 'xep-nkt', name: 'ngay_ket_thuc', value: draft.ngay_ket_thuc ?? selectedReg.ngay_ket_thuc, disabled: !canEditReg })}</div>
                <div class="field">
                  <label>Tiết bắt đầu</label>
                  <select class="select" name="tiet_bat_dau" data-xep-field="tiet_bat_dau" ${!canEditReg ? 'disabled' : ''}>
                    ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${Number(draft.tiet_bat_dau || tBD) === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}
                  </select>
                </div>
                <div class="field">
                  <label>Tiết kết thúc</label>
                  <select class="select" name="tiet_ket_thuc" data-xep-field="tiet_ket_thuc" ${!canEditReg ? 'disabled' : ''}>
                    ${Array.from({ length: 12 }, (_, i) => i + 1).map(n => `<option value="${n}" ${Number(draft.tiet_ket_thuc || tKT) === n ? 'selected' : ''}>Tiết ${n}</option>`).join('')}
                  </select>
                </div>
                <div class="field form-span-2">
                  <label>Kết quả kiểm tra xung đột</label>
                  <div class="alert-box ${checkResult ? (checkResult.valid ? 'valid' : 'invalid') : ''}">
                    ${esc(checkResult ? checkResult.message : 'Nhấn "Kiểm tra xung đột" để xác thực điều kiện (trạng thái phòng, sức chứa >= quân số, ngày hợp lệ, không trùng tiết) trước khi mở khóa nút Sinh lịch chi tiết.')}
                  </div>
                </div>
                <div class="btn-row form-span-2">
                  <button type="button" class="btn btn-warning" id="xep-check-btn" ${!canEditReg ? 'disabled title="Chỉ nhân viên phụ trách môn học này mới được thao tác"' : ''}>Kiểm tra xung đột</button>
                  <button type="button" class="btn btn-success" id="xep-gen-btn" ${!canGenerate ? 'disabled title="Phải thuộc môn bạn phụ trách và kiểm tra xung đột hợp lệ mới mở khóa"' : ''}>Sinh lịch chi tiết</button>
                  ${showRequestRevisionBtn ? '<button type="button" class="btn btn-orange" id="xep-req-revise-btn">Gửi Yêu Cầu Sửa Đổi</button>' : ''}
                  ${showRequestRejectBtn ? '<button type="button" class="btn btn-danger" id="xep-req-reject-btn">Gửi Yêu Cầu Từ Chối</button>' : ''}
                  ${showWaitingAdminBtn ? '<button type="button" class="btn btn-danger" disabled>Đã gửi yêu cầu từ chối (chờ Admin)</button>' : ''}
                </div>
              </form>
            ` : '<p class="alert-box">Chọn một bản đăng ký ở danh sách bên trái để phân bổ phòng và kiểm tra xung đột.</p>'}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#xep-f-ma').oninput = (e) => { state.selectedIds.xep_fMa = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#xep-f-gv').onchange = (e) => { state.selectedIds.xep_fGV = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#xep-f-st').onchange = (e) => { state.selectedIds.xep_fStatus = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-reg-id]').forEach(tr => {
      tr.onclick = () => {
        state.selectedIds.xepLichReg = tr.dataset.regId;
        state.selectedIds.xepCheckResult = null;
        state.selectedIds.xepDraft = null;
        renderPagePreserveFocus();
      };
    });

    const clr = container.querySelector('#xep-clear-btn');
    if (clr) clr.onclick = () => { state.selectedIds.xepLichReg = null; state.selectedIds.xepCheckResult = null; state.selectedIds.xepDraft = null; renderPagePreserveFocus(); };

    if (selectedReg && canEditReg) {
      const getPayload = () => ({
        ...Object.fromEntries(new FormData(container.querySelector('#xep-form'))),
        nguoi_thuc_hien: state.session.tenDangNhap
      });
      const onDraftChange = (field, val, resetCheck = true) => {
        if (state.selectedIds.xepDraft) state.selectedIds.xepDraft[field] = val;
        if (resetCheck && state.selectedIds.xepCheckResult) {
          state.selectedIds.xepCheckResult = null;
          renderPagePreserveFocus();
        }
      };
      container.querySelectorAll('[data-xep-field]').forEach(el => {
        const key = el.dataset.xepField;
        const reset = key !== 'nhan_vien_phu_trach';
        el.onchange = () => onDraftChange(key, el.value, reset);
        if (el.tagName === 'INPUT') {
          el.oninput = () => onDraftChange(key, el.value, reset);
        }
      });
      const nbdEl = container.querySelector('#xep-nbd');
      const nktEl = container.querySelector('#xep-nkt');
      if (nbdEl) {
        nbdEl.onchange = () => onDraftChange('ngay_bat_dau', nbdEl.value, true);
        nbdEl.oninput = () => onDraftChange('ngay_bat_dau', nbdEl.value, true);
      }
      if (nktEl) {
        nktEl.onchange = () => onDraftChange('ngay_ket_thuc', nktEl.value, true);
        nktEl.oninput = () => onDraftChange('ngay_ket_thuc', nktEl.value, true);
      }

      container.querySelectorAll('[data-pick-room]').forEach(btn => {
        btn.onclick = () => {
          onDraftChange('ma_phong', btn.dataset.pickRoom, true);
          renderPagePreserveFocus();
        };
      });
      const sugBtn = container.querySelector('#xep-suggest-btn');
      if (sugBtn) {
        sugBtn.onclick = async () => {
          try {
            const payload = getPayload();
            const res = await api(`/api/xep-lich/suggest-rooms?maDangKy=${encodeURIComponent(selectedReg.ma_dang_ky)}&ngay=${encodeURIComponent(payload.ngay_bat_dau || '')}`);
            state.selectedIds.xepSuggest = { ma_dang_ky: selectedReg.ma_dang_ky, ngay: res.ngay, rooms: res.rooms || [] };
            renderPagePreserveFocus();
          } catch (err) { toast(err.message, 'error'); }
        };
      }
      container.querySelector('#xep-check-btn').onclick = async () => {
        try {
          const payload = getPayload();
          if (state.selectedIds.xepDraft) Object.assign(state.selectedIds.xepDraft, payload);
          const res = await api('/api/xep-lich/check', { method: 'POST', body: JSON.stringify(payload) });
          state.selectedIds.xepCheckResult = res;
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      container.querySelector('#xep-gen-btn').onclick = async () => {
        if (!canGenerate) {
          toast('Vui lòng kiểm tra xung đột không vi phạm trước khi sinh lịch.', 'error');
          return;
        }
        try {
          const res = await api('/api/xep-lich/generate', { method: 'POST', body: JSON.stringify(getPayload()) });
          state.snapshot = res.data;
          state.selectedIds.xepLichReg = null;
          state.selectedIds.xepCheckResult = null;
          state.selectedIds.xepDraft = null;
          toast(`Đã sinh ${res.createdIds.length} buổi thực hành cho ${selectedReg.ma_dang_ky}.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      const reqReviseBtn = container.querySelector('#xep-req-revise-btn');
      if (reqReviseBtn) {
        reqReviseBtn.onclick = async () => {
          try {
            const res = await api(`/api/ban-dang-ky/${encodeURIComponent(selectedReg.ma_dang_ky)}/request-revision`, {
              method: 'POST',
              body: JSON.stringify({
                truong_loi: checkResult?.conflictFields || [],
                noi_dung_yeu_cau_sua: checkResult?.message || '',
                nguoi_thuc_hien: state.session.tenDangNhap
              })
            });
            state.snapshot = res.data;
            toast(`Đã gửi yêu cầu sửa đổi đơn ${selectedReg.ma_dang_ky} tới giáo viên ${selectedReg.giao_vien}.`, 'success');
            renderPagePreserveFocus();
          } catch (err) { toast(err.message, 'error'); }
        };
      }
      const reqRejectBtn = container.querySelector('#xep-req-reject-btn');
      if (reqRejectBtn) {
        reqRejectBtn.onclick = async () => {
          try {
            const res = await api(`/api/ban-dang-ky/${encodeURIComponent(selectedReg.ma_dang_ky)}/request-reject`, {
              method: 'POST',
              body: JSON.stringify({
                noi_dung_yeu_cau_sua: checkResult?.message || selectedReg.noi_dung_yeu_cau_sua || '',
                nguoi_thuc_hien: state.session.tenDangNhap
              })
            });
            state.snapshot = res.data;
            toast(`Đã gửi yêu cầu từ chối đơn ${selectedReg.ma_dang_ky} tới Trưởng trung tâm (Admin).`, 'success');
            renderPagePreserveFocus();
          } catch (err) { toast(err.message, 'error'); }
        };
      }
    }
  }

  // --- 7. LỊCH SỬ THAY ĐỔI ---
  function renderLichSu(container) {
    const fLP = state.selectedIds.ls_fLP || '';
    const fNg = state.selectedIds.ls_fNg || '';
    const fHD = state.selectedIds.ls_fHD || '';

    const logs = state.snapshot.lichSu.filter(l =>
      (!fLP || l.ma_lich_phong.toLowerCase().includes(fLP.toLowerCase())) &&
      (!fNg || l.nguoi_thuc_hien === fNg) &&
      (!fHD || l.hanh_dong === fHD)
    );
    const selected = logs.find(l => l.ma_lich_su === state.selectedIds.lichSu) || logs[0] || null;
    const uniqueActors = [...new Set(state.snapshot.lichSu.map(l => l.nguoi_thuc_hien))];
    const uniqueActions = [...new Set(state.snapshot.lichSu.map(l => l.hanh_dong))];

    container.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Tìm Kiếm Nhật Ký Thay Đổi Lịch</h3></div>
        <div class="card-body filter-grid">
          <div class="field"><label>Mã lịch phòng</label><input class="input" id="ls-f-lp" value="${esc(fLP)}" placeholder="Nhập mã LP..." /></div>
          <div class="field">
            <label>Người thực hiện</label>
            <select class="select" id="ls-f-ng">
              <option value="">Tất cả</option>
              ${uniqueActors.map(a => `<option value="${esc(a)}" ${fNg === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Hành động</label>
            <select class="select" id="ls-f-hd">
              <option value="">Tất cả</option>
              ${uniqueActions.map(a => `<option value="${esc(a)}" ${fHD === a ? 'selected' : ''}>${esc(a)}</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-primary" id="ls-refresh-btn">Làm mới nhật ký</button>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <div class="card-header"><h3>Nhật Ký Thay Đổi (${logs.length})</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Mã LS</th><th>Mã LP</th><th>Người thực hiện</th><th>Hành động</th><th>Thời gian</th></tr></thead>
              <tbody>
                ${logs.length === 0 ? '<tr><td colspan="5" class="empty-row">Chưa có nhật ký nào.</td></tr>' :
                  logs.map(l => `
                    <tr data-row-id="${esc(l.ma_lich_su)}" class="${selected?.ma_lich_su === l.ma_lich_su ? 'selected' : ''}">
                      <td><strong>${esc(l.ma_lich_su)}</strong></td>
                      <td>${esc(l.ma_lich_phong)}</td>
                      <td>${esc(l.nguoi_thuc_hien)}</td>
                      <td>${esc(l.hanh_dong)}</td>
                      <td>${esc(l.thoi_gian)}</td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3>Thông Tin Nhật Ký</h3></div>
          <div class="card-body">
            ${selected ? `
              <div class="form-grid-2">
                <div class="field"><label>Mã lịch sử</label><input class="input" value="${esc(selected.ma_lich_su)}" readonly /></div>
                <div class="field"><label>Mã lịch phòng</label><input class="input" value="${esc(selected.ma_lich_phong)}" readonly /></div>
                <div class="field"><label>Người thực hiện</label><input class="input" value="${esc(selected.nguoi_thuc_hien)}" readonly /></div>
                <div class="field"><label>Hành động</label><input class="input" value="${esc(selected.hanh_dong)}" readonly /></div>
                <div class="field form-span-2"><label>Thời gian</label><input class="input" value="${esc(selected.thoi_gian)}" readonly /></div>
                <div class="field form-span-2"><label>Nội dung cũ</label><textarea class="textarea" rows="2" readonly>${esc(selected.noi_dung_cu)}</textarea></div>
                <div class="field form-span-2"><label>Nội dung mới</label><textarea class="textarea" rows="2" readonly>${esc(selected.noi_dung_moi)}</textarea></div>
              </div>
            ` : '<p>Chọn một dòng nhật ký để xem chi tiết.</p>'}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#ls-f-lp').oninput = (e) => { state.selectedIds.ls_fLP = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#ls-f-ng').onchange = (e) => { state.selectedIds.ls_fNg = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#ls-f-hd').onchange = (e) => { state.selectedIds.ls_fHD = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#ls-refresh-btn').onclick = async () => {
      await refreshData();
      toast('Đã làm mới nhật ký từ cơ sở dữ liệu.', 'success');
      renderPagePreserveFocus();
    };
    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.lichSu = tr.dataset.rowId; renderPagePreserveFocus(); };
    });
  }

  // --- 8. BÁO CÁO & THỐNG KÊ ---
  function renderBaoCao(container) {
    const st = state.stats || {
      kpi: { phongSanSang: '-', donChoDuyet: '-', buoiThucHanh: '-', tyLeSuDungTB: '-' },
      tkPhong: [], tkGiaoVien: [], tkNhanVien: [], tkBoMon: []
    };
    const fNH = state.selectedIds.bc_fNH || '';
    const fHK = state.selectedIds.bc_fHK || '';
    const fPhong = state.selectedIds.bc_fPhong || '';
    const fTu = state.selectedIds.bc_fTu || '';
    const fDen = state.selectedIds.bc_fDen || '';
    const tab = state.activeTab.baoCao || 'phong';

    container.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Phòng thực hành sẵn sàng</div><div class="kpi-value">${esc(st.kpi.phongSanSang)}</div></div>
        <div class="kpi-card amber"><div class="kpi-label">Bản đăng ký chờ duyệt</div><div class="kpi-value">${esc(st.kpi.donChoDuyet)}</div></div>
        <div class="kpi-card cyan"><div class="kpi-label">Buổi thực hành kỳ này</div><div class="kpi-value">${esc(st.kpi.buoiThucHanh)}</div></div>
        <div class="kpi-card emerald"><div class="kpi-label">Tỷ lệ sử dụng phòng TB</div><div class="kpi-value">${esc(st.kpi.tyLeSuDungTB)}</div></div>
      </div>

      <div class="card">
        <div class="card-header"><h3>Bộ Lọc Báo Cáo Thống Kê</h3></div>
        <div class="card-body filter-grid">
          <div class="field sm">
            <label>Học kỳ</label>
            <select class="select" id="bc-f-hk">
              <option value="">Tất cả học kỳ</option>
              <option value="1" ${fHK === '1' ? 'selected' : ''}>Học kỳ 1</option>
              <option value="2" ${fHK === '2' ? 'selected' : ''}>Học kỳ 2</option>
              <option value="3" ${fHK === '3' ? 'selected' : ''}>Học kỳ Hè</option>
            </select>
          </div>
          <div class="field sm">
            <label>Năm học</label>
            <select class="select" id="bc-f-nh">
              <option value="">Tất cả năm học</option>
              <option value="2025-2026" ${fNH === '2025-2026' ? 'selected' : ''}>2025-2026</option>
              <option value="2026-2027" ${fNH === '2026-2027' ? 'selected' : ''}>2026-2027</option>
            </select>
          </div>
          <div class="field sm"><label>Từ ngày</label>${datePickerField({ id: 'bc-f-tu', value: fTu })}</div>
          <div class="field sm"><label>Đến ngày</label>${datePickerField({ id: 'bc-f-den', value: fDen })}</div>
          <div class="field">
            <label>Phòng TH</label>
            <select class="select" id="bc-f-phong">
              <option value="">Tất cả phòng</option>
              ${state.snapshot.phongThucHanh.map(p => `<option value="${esc(p.ma_phong)}" ${fPhong === p.ma_phong ? 'selected' : ''}>${esc(p.ma_phong)} - ${esc(p.ten_phong)}</option>`).join('')}
            </select>
          </div>
          <button type="button" class="btn btn-primary" id="bc-run-btn">Tổng hợp lại</button>
          <a class="btn btn-success" href="/api/thong-ke/export?maPhong=${encodeURIComponent(fPhong)}&ngayTu=${encodeURIComponent(fTu)}&ngayDen=${encodeURIComponent(fDen)}&namHoc=${encodeURIComponent(fNH)}&hocKy=${encodeURIComponent(fHK)}" target="_blank" style="text-decoration:none;">Xuất báo cáo Excel</a>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="tabs" style="border:0; padding:0;">
            <button type="button" class="tab-btn ${tab === 'phong' ? 'active' : ''}" data-bc-tab="phong">Tỷ Lệ Sử Dụng Phòng</button>
            <button type="button" class="tab-btn ${tab === 'gv' ? 'active' : ''}" data-bc-tab="gv">Khối Lượng Giảng Dạy Giáo Viên</button>
            <button type="button" class="tab-btn ${tab === 'nv' ? 'active' : ''}" data-bc-tab="nv">Số Buổi Phụ Trách Nhân Viên</button>
            <button type="button" class="tab-btn ${tab === 'bm' ? 'active' : ''}" data-bc-tab="bm">Tổng Hợp Bộ Môn (Học Kỳ)</button>
          </div>
        </div>
        <div class="table-wrap">
          ${tab === 'phong' ? `
            <table class="data-table">
              <thead><tr><th>Mã phòng</th><th>Tên phòng</th><th>Sức chứa</th><th>Buổi đã xếp</th><th>Đã sử dụng</th><th>Hủy/Dời</th><th>Tổng số tiết</th><th>Tỷ lệ sử dụng</th></tr></thead>
              <tbody>
                ${st.tkPhong.map(r => `
                  <tr>
                    <td><strong>${esc(r.ma_phong)}</strong></td>
                    <td>${esc(r.ten_phong)}</td>
                    <td>${r.suc_chua}</td>
                    <td>${r.so_buoi_da_xep}</td>
                    <td>${r.da_su_dung}</td>
                    <td>${r.huy_doi}</td>
                    <td>${r.tong_so_tiet}</td>
                    <td><span class="progress-track"><span class="progress-fill" style="width:${r.ty_le_num}%"></span></span><strong>${esc(r.ty_le_su_dung)}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          ` : tab === 'gv' ? `
            <table class="data-table">
              <thead><tr><th>Mã GV</th><th>Họ tên</th><th>Bộ môn</th><th>Số đơn đăng ký</th><th>Số buổi thực hành</th><th>Tổng số tiết</th></tr></thead>
              <tbody>
                ${st.tkGiaoVien.map(r => `
                  <tr>
                    <td><strong>${esc(r.ma_giao_vien)}</strong></td>
                    <td>${esc(r.ho_ten)}</td>
                    <td>${esc(r.ten_bo_mon)}</td>
                    <td>${r.so_don_dang_ky}</td>
                    <td>${r.so_buoi_thuc_hanh}</td>
                    <td>${r.tong_so_tiet}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          ` : tab === 'nv' ? `
            <table class="data-table">
              <thead><tr><th>Mã NV</th><th>Họ tên</th><th>Tổng buổi phụ trách</th><th>Đã hoàn thành</th><th>Chưa diễn ra</th></tr></thead>
              <tbody>
                ${st.tkNhanVien.map(r => `
                  <tr>
                    <td><strong>${esc(r.ma_nhan_vien)}</strong></td>
                    <td>${esc(r.ho_ten)}</td>
                    <td>${r.tong_buoi_phu_trach}</td>
                    <td>${r.da_hoan_thanh}</td>
                    <td>${r.chua_dien_ra}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          ` : `
            <table class="data-table">
              <thead><tr><th>Mã Bộ Môn</th><th>Tên Bộ Môn</th><th>Số Đơn Đăng Ký</th><th>Số Buổi Đã Hoàn Thành</th><th>Tổng Số Tiết</th></tr></thead>
              <tbody>
                ${(st.tkBoMon || []).map(r => `
                  <tr>
                    <td><strong>${esc(r.ma_bo_mon)}</strong></td>
                    <td>${esc(r.ten_bo_mon)}</td>
                    <td>${r.so_don}</td>
                    <td>${r.tong_buoi}</td>
                    <td><strong>${r.tong_tiet}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          `}
        </div>
      </div>
    `;

    container.querySelectorAll('[data-bc-tab]').forEach(btn => {
      btn.onclick = () => { state.activeTab.baoCao = btn.dataset.bcTab; renderPagePreserveFocus(); };
    });
    container.querySelector('#bc-run-btn').onclick = async () => {
      state.selectedIds.bc_fNH = container.querySelector('#bc-f-nh').value;
      state.selectedIds.bc_fHK = container.querySelector('#bc-f-hk').value;
      state.selectedIds.bc_fPhong = container.querySelector('#bc-f-phong').value;
      state.selectedIds.bc_fTu = container.querySelector('#bc-f-tu').value;
      state.selectedIds.bc_fDen = container.querySelector('#bc-f-den').value;
      try {
        const qs = `maPhong=${encodeURIComponent(state.selectedIds.bc_fPhong)}&ngayTu=${encodeURIComponent(state.selectedIds.bc_fTu)}&ngayDen=${encodeURIComponent(state.selectedIds.bc_fDen)}&namHoc=${encodeURIComponent(state.selectedIds.bc_fNH)}&hocKy=${encodeURIComponent(state.selectedIds.bc_fHK)}`;
        const res = await api(`/api/thong-ke?${qs}`);
        state.stats = res.stats;
        toast('Đã tổng hợp lại số liệu báo cáo.', 'success');
        renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
  }

  // --- 9. DUYỆT LỊCH (TRƯỞNG TRUNG TÂM) ---
  function renderDuyetLich(container) {
    const fTT = state.selectedIds.dl_duyet_tt || '';
    const fGV = state.selectedIds.dl_duyet_gv || '';
    const fNH = state.selectedIds.dl_duyet_nh || '';

    const regs = state.snapshot.banDangKy.filter(r =>
      (!fTT || r.trang_thai === fTT) &&
      (!fGV || r.giao_vien === fGV) &&
      (!fNH || r.nam_hoc === fNH)
    );
    const selected = regs.find(r => r.ma_dang_ky === state.selectedIds.duyetLich) || null;

    container.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Tìm Kiếm Bản Đăng Ký Duyệt</h3></div>
        <div class="card-body filter-grid">
          <div class="field">
            <label>Trạng thái</label>
            <select class="select" id="duyet-f-tt">
              <option value="">Tất cả</option>
              ${['Chờ duyệt (0)', 'Đã duyệt (1)', 'Từ chối (2)', 'Đã hủy (3)'].map(t => `<option value="${esc(t)}" ${fTT === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}
            </select>
          </div>
          <div class="field">
            <label>Giáo viên</label>
            <select class="select" id="duyet-f-gv">
              <option value="">Tất cả giáo viên</option>
              ${state.snapshot.giaoVien.map(g => `<option value="${esc(g.ho_ten)}" ${fGV === g.ho_ten ? 'selected' : ''}>${esc(g.ho_ten)}</option>`).join('')}
            </select>
          </div>
          <div class="field sm">
            <label>Năm học</label>
            <select class="select" id="duyet-f-nh">
              <option value="">Tất cả</option>
              <option value="2025-2026" ${fNH === '2025-2026' ? 'selected' : ''}>2025-2026</option>
            </select>
          </div>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <div class="card-header"><h3>Danh Sách Bản Đăng Ký (${regs.length})</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Mã ĐK</th><th>Giáo viên</th><th>Lớp / Môn</th><th>Đã xếp</th><th>Ngày ĐK</th><th>Trạng thái</th></tr></thead>
              <tbody>
                ${regs.length === 0 ? '<tr><td colspan="6" class="empty-row">Không có bản đăng ký phù hợp.</td></tr>' :
                  regs.map(r => `
                    <tr data-row-id="${esc(r.ma_dang_ky)}" class="${selected?.ma_dang_ky === r.ma_dang_ky ? 'selected' : ''}">
                      <td><strong>${esc(r.ma_dang_ky)}</strong></td>
                      <td>${esc(r.giao_vien)}</td>
                      <td>${esc(r.ten_lop)} - ${esc(r.ten_mon_hoc)}</td>
                      <td>${r.so_buoi_da_xep} / ${r.tong_so_buoi}${r.so_tiet_con_lai ? `<br/><small>Còn ${r.so_tiet_con_lai} tiết</small>` : ''}</td>
                      <td>${esc(r.ngay_dang_ky)}</td>
                      <td>${statusBadge(r.trang_thai)}${workflowBadge(r) ? `<br/>${workflowBadge(r)}` : ''}</td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header"><h3>Thông Tin Phê Duyệt</h3></div>
          <div class="card-body">
            ${selected ? (() => {
              const isEscalatedReject = selected.trang_thai_xu_ly === 'CHO_ADMIN_TU_CHOI' && selected.trang_thai.startsWith('Chờ duyệt');
              return `
              ${isEscalatedReject ? `
                <div class="alert-box invalid" style="margin-bottom: 12px;">
                  <strong>⛔ Đề nghị từ chối từ Nhân viên phòng máy:</strong>
                  ${esc(selected.noi_dung_yeu_cau_sua || 'Đơn đăng ký vi phạm và chưa được giáo viên khắc phục.')}
                  <br/><small>Nút <strong>Duyệt lịch</strong> đã bị khóa — chỉ mở nút <strong>Từ chối</strong> để Trưởng trung tâm xác nhận từ chối đơn này.</small>
                </div>
              ` : ''}
              <div class="form-grid-2">
                <div class="field"><label>Mã đăng ký</label><input class="input" value="${esc(selected.ma_dang_ky)}" readonly /></div>
                <div class="field"><label>Giáo viên</label><input class="input" value="${esc(selected.giao_vien)}" readonly /></div>
                <div class="field form-span-2"><label>Lớp / Môn</label><input class="input" value="${esc(`${selected.ten_lop} - ${selected.ten_mon_hoc}`)}" readonly /></div>
                <div class="field"><label>Đã xếp lịch</label><input class="input" value="${selected.so_buoi_da_xep} / ${selected.tong_so_buoi} buổi" readonly /></div>
                <div class="field"><label>Ngày đăng ký</label><input class="input" value="${esc(selected.ngay_dang_ky)}" readonly /></div>
                <div class="field form-span-2"><label>Trạng thái</label><input class="input" value="${esc(selected.trang_thai)}" readonly /></div>
                <div class="field form-span-2">
                  <label>Lý do từ chối (bắt buộc nếu từ chối)</label>
                  <textarea class="textarea" id="duyet-lydo" rows="2" placeholder="Nhập lý do từ chối...">${esc(selected.ly_do_tu_choi || (selected.trang_thai_xu_ly === 'CHO_ADMIN_TU_CHOI' ? selected.noi_dung_yeu_cau_sua : ''))}</textarea>
                </div>
              </div>
              <div class="btn-row">
                <button type="button" class="btn btn-success" id="duyet-approve-btn" ${isEscalatedReject ? 'disabled title="Đơn đã được nhân viên đề nghị từ chối nên không thể duyệt"' : ''}>Duyệt lịch</button>
                <button type="button" class="btn btn-danger" id="duyet-reject-btn">Từ chối</button>
                <button type="button" class="btn btn-primary" id="duyet-detail-btn">Xem lịch chi tiết đã xếp</button>
              </div>
            `;
            })() : '<p class="alert-box">Chọn một bản đăng ký ở bảng bên trái để duyệt hoặc từ chối.</p>'}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#duyet-f-tt').onchange = (e) => { state.selectedIds.dl_duyet_tt = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#duyet-f-gv').onchange = (e) => { state.selectedIds.dl_duyet_gv = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#duyet-f-nh').onchange = (e) => { state.selectedIds.dl_duyet_nh = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.duyetLich = tr.dataset.rowId; renderPagePreserveFocus(); };
    });

    if (selected) {
      container.querySelector('#duyet-approve-btn').onclick = async () => {
        try {
          const res = await api(`/api/ban-dang-ky/${encodeURIComponent(selected.ma_dang_ky)}/approve`, { method: 'POST', body: '{}' });
          state.snapshot = res.data;
          state.selectedIds.duyetLich = null;
          toast(`Đã duyệt bản đăng ký ${selected.ma_dang_ky}.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      container.querySelector('#duyet-reject-btn').onclick = async () => {
        const reason = container.querySelector('#duyet-lydo').value.trim();
        try {
          const res = await api(`/api/ban-dang-ky/${encodeURIComponent(selected.ma_dang_ky)}/reject`, {
            method: 'POST',
            body: JSON.stringify({ ly_do_tu_choi: reason })
          });
          state.snapshot = res.data;
          state.selectedIds.duyetLich = null;
          toast(`Đã từ chối bản đăng ký ${selected.ma_dang_ky}.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
      container.querySelector('#duyet-detail-btn').onclick = () => {
        const rows = state.snapshot.lichPhong.filter(l => l.ma_dang_ky === selected.ma_dang_ky);
        openModal(`Lịch Chi Tiết Đã Xếp - ${selected.ma_dang_ky}`, `
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Mã LP</th><th>Ngày</th><th>Tiết</th><th>Phòng</th><th>NV phụ trách</th><th>Trạng thái</th></tr></thead>
              <tbody>
                ${rows.length === 0 ? '<tr><td colspan="6" class="empty-row">Chưa có buổi nào được xếp cho đơn này.</td></tr>' :
                  rows.map(r => `<tr><td>${esc(r.ma_lich_phong)}</td><td>${esc(r.ngay)}</td><td>${r.tiet_bat_dau}-${r.tiet_ket_thuc}</td><td>${esc(r.ma_phong)}</td><td>${esc(r.nhan_vien_phu_trach)}</td><td>${statusBadge(r.trang_thai)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>
        `);
      };
    }
  }

  // --- 10. QUẢN LÝ GIÁO VIÊN ---
  function renderQuanLyGiaoVien(container) {
    const fMa = state.selectedIds.gv_fMa || '';
    const fTen = state.selectedIds.gv_fTen || '';
    const fBM = state.selectedIds.gv_fBM || '';

    const list = state.snapshot.giaoVien.filter(g =>
      (!fMa || g.ma_giao_vien.toLowerCase().includes(fMa.toLowerCase())) &&
      (!fTen || g.ho_ten.toLowerCase().includes(fTen.toLowerCase())) &&
      (!fBM || g.ma_bo_mon === fBM)
    );
    const selected = list.find(g => g.ma_giao_vien === state.selectedIds.gv) || null;

    container.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Tìm Kiếm Giáo Viên</h3></div>
        <div class="card-body filter-grid">
          <div class="field"><label>Mã giáo viên</label><input class="input" id="gv-f-ma" value="${esc(fMa)}" placeholder="GV..." /></div>
          <div class="field"><label>Tên giáo viên</label><input class="input" id="gv-f-ten" value="${esc(fTen)}" placeholder="Nhập họ tên..." /></div>
          <div class="field">
            <label>Bộ môn</label>
            <select class="select" id="gv-f-bm">
              <option value="">Tất cả bộ môn</option>
              ${state.snapshot.boMon.map(b => `<option value="${esc(b.ma_bo_mon)}" ${fBM === b.ma_bo_mon ? 'selected' : ''}>${esc(b.ten_bo_mon)}</option>`).join('')}
            </select>
          </div>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <div class="card-header"><h3>Danh Sách Giáo Viên (${list.length})</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Mã GV</th><th>Họ tên</th><th>Giới tính</th><th>SĐT</th><th>Email</th><th>Bộ môn</th></tr></thead>
              <tbody>
                ${list.length === 0 ? '<tr><td colspan="6" class="empty-row">Không có dữ liệu.</td></tr>' :
                  list.map(g => `
                    <tr data-row-id="${esc(g.ma_giao_vien)}" class="${selected?.ma_giao_vien === g.ma_giao_vien ? 'selected' : ''}">
                      <td><strong>${esc(g.ma_giao_vien)}</strong></td>
                      <td>${esc(g.ho_ten)}</td>
                      <td>${esc(g.gioi_tinh)}</td>
                      <td>${esc(g.so_dien_thoai)}</td>
                      <td>${esc(g.email)}</td>
                      <td>${esc(g.ten_bo_mon)}</td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Thông Tin Giáo Viên</h3>
            ${selected ? '<button type="button" class="btn btn-sm btn-ghost" id="gv-clear">Làm trống</button>' : ''}
          </div>
          <div class="card-body">
            <form id="gv-form" class="form-grid-2">
              <div class="field"><label>Mã giáo viên</label><input class="input" name="ma_giao_vien" value="${esc(selected?.ma_giao_vien || '')}" placeholder="Tự sinh nếu để trống" /></div>
              <div class="field"><label>Họ tên</label><input class="input" name="ho_ten" value="${esc(selected?.ho_ten || '')}" /></div>
              <div class="field"><label>Ngày sinh</label>${datePickerField({ name: 'ngay_sinh', value: selected?.ngay_sinh || '' })}</div>
              <div class="field">
                <label>Giới tính</label>
                <select class="select" name="gioi_tinh">
                  <option value="Nam" ${selected?.gioi_tinh === 'Nam' ? 'selected' : ''}>Nam</option>
                  <option value="Nữ" ${selected?.gioi_tinh === 'Nữ' ? 'selected' : ''}>Nữ</option>
                </select>
              </div>
              <div class="field form-span-2">
                <label>Bộ môn</label>
                <select class="select" name="ma_bo_mon">
                  ${state.snapshot.boMon.map(b => `<option value="${esc(b.ma_bo_mon)}" ${selected?.ma_bo_mon === b.ma_bo_mon ? 'selected' : ''}>${esc(b.ten_bo_mon)}</option>`).join('')}
                </select>
              </div>
              <div class="field"><label>Số điện thoại (đúng 10 số)</label><input class="input" name="so_dien_thoai" inputmode="numeric" maxlength="10" pattern="[0-9]{10}" placeholder="Đúng 10 chữ số" value="${esc(selected?.so_dien_thoai || '')}" /></div>
              <div class="field"><label>Email</label><input class="input" name="email" value="${esc(selected?.email || '')}" /></div>
              <div class="btn-row form-span-2">
                <button type="button" class="btn btn-cyan" id="gv-add">Thêm</button>
                <button type="button" class="btn btn-primary" id="gv-edit" ${!selected ? 'disabled' : ''}>Sửa</button>
                <button type="button" class="btn btn-danger" id="gv-del" ${!selected ? 'disabled' : ''}>Xóa</button>
                <button type="button" class="btn btn-warning" id="gv-acc" ${!selected ? 'disabled' : ''}>Tạo tài khoản</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#gv-f-ma').oninput = (e) => { state.selectedIds.gv_fMa = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#gv-f-ten').oninput = (e) => { state.selectedIds.gv_fTen = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#gv-f-bm').onchange = (e) => { state.selectedIds.gv_fBM = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.gv = tr.dataset.rowId; renderPagePreserveFocus(); };
    });
    const clr = container.querySelector('#gv-clear');
    if (clr) clr.onclick = () => { state.selectedIds.gv = null; renderPagePreserveFocus(); };

    const dataObj = () => Object.fromEntries(new FormData(container.querySelector('#gv-form')));
    container.querySelector('#gv-add').onclick = async () => {
      const d = dataObj();
      const phoneErr = validatePhone10(d.so_dien_thoai, 'Số điện thoại giáo viên');
      if (phoneErr) { toast(phoneErr, 'error'); return; }
      try {
        const res = await api('/api/giao-vien', { method: 'POST', body: JSON.stringify(d) });
        state.snapshot = res.data; state.selectedIds.gv = null; toast('Đã thêm giáo viên.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#gv-edit').onclick = async () => {
      if (!selected) return;
      const d = dataObj();
      const phoneErr = validatePhone10(d.so_dien_thoai, 'Số điện thoại giáo viên');
      if (phoneErr) { toast(phoneErr, 'error'); return; }
      try {
        const res = await api(`/api/giao-vien/${encodeURIComponent(selected.ma_giao_vien)}`, { method: 'PUT', body: JSON.stringify(d) });
        state.snapshot = res.data; state.selectedIds.gv = null; toast('Đã cập nhật giáo viên.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#gv-del').onclick = async () => {
      if (!selected) return;
      try {
        const res = await api(`/api/giao-vien/${encodeURIComponent(selected.ma_giao_vien)}`, { method: 'DELETE' });
        state.snapshot = res.data; state.selectedIds.gv = null; toast('Đã xóa giáo viên.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#gv-acc').onclick = async () => {
      if (!selected) return;
      try {
        const res = await api(`/api/giao-vien/${encodeURIComponent(selected.ma_giao_vien)}/create-account`, { method: 'POST', body: '{}' });
        state.snapshot = res.data; toast(res.message, 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
  }

  // --- 11. QUẢN LÝ NHÂN VIÊN ---
  function renderQuanLyNhanVien(container) {
    const fMa = state.selectedIds.nv_fMa || '';
    const fTen = state.selectedIds.nv_fTen || '';
    const list = state.snapshot.nhanVien.filter(n =>
      (!fMa || n.ma_nhan_vien.toLowerCase().includes(fMa.toLowerCase())) &&
      (!fTen || n.ho_ten.toLowerCase().includes(fTen.toLowerCase()))
    );
    const selected = list.find(n => n.ma_nhan_vien === state.selectedIds.nv) || null;

    container.innerHTML = `
      <div class="card">
        <div class="card-header"><h3>Tìm Kiếm Nhân Viên</h3></div>
        <div class="card-body filter-grid">
          <div class="field"><label>Mã nhân viên</label><input class="input" id="nv-f-ma" value="${esc(fMa)}" placeholder="NV..." /></div>
          <div class="field"><label>Tên nhân viên</label><input class="input" id="nv-f-ten" value="${esc(fTen)}" placeholder="Nhập họ tên..." /></div>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <div class="card-header"><h3>Danh Sách Nhân Viên (${list.length})</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Mã NV</th><th>Họ tên</th><th>Môn phụ trách</th><th>Ngày sinh</th><th>Giới tính</th><th>SĐT</th><th>Email</th></tr></thead>
              <tbody>
                ${list.length === 0 ? '<tr><td colspan="7" class="empty-row">Không có dữ liệu.</td></tr>' :
                  list.map(n => `
                    <tr data-row-id="${esc(n.ma_nhan_vien)}" class="${selected?.ma_nhan_vien === n.ma_nhan_vien ? 'selected' : ''}">
                      <td><strong>${esc(n.ma_nhan_vien)}</strong></td>
                      <td>${esc(n.ho_ten)}</td>
                      <td>${n.ten_mon_hoc_phu_trach ? `<span class="badge badge-info">${esc(n.ma_mon_hoc_phu_trach)} - ${esc(n.ten_mon_hoc_phu_trach)}</span>` : '<span class="badge">Chưa phân công</span>'}</td>
                      <td>${esc(n.ngay_sinh)}</td>
                      <td>${esc(n.gioi_tinh)}</td>
                      <td>${esc(n.so_dien_thoai)}</td>
                      <td>${esc(n.email)}</td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Thông Tin Nhân Viên</h3>
            ${selected ? '<button type="button" class="btn btn-sm btn-ghost" id="nv-clear">Làm trống</button>' : ''}
          </div>
          <div class="card-body">
            <form id="nv-form" class="form-grid-2">
              <div class="field"><label>Mã nhân viên</label><input class="input" name="ma_nhan_vien" value="${esc(selected?.ma_nhan_vien || '')}" placeholder="Tự sinh nếu để trống" /></div>
              <div class="field"><label>Họ tên</label><input class="input" name="ho_ten" value="${esc(selected?.ho_ten || '')}" /></div>
              <div class="field"><label>Ngày sinh</label>${datePickerField({ name: 'ngay_sinh', value: selected?.ngay_sinh || '' })}</div>
              <div class="field">
                <label>Giới tính</label>
                <select class="select" name="gioi_tinh">
                  <option value="Nam" ${selected?.gioi_tinh === 'Nam' ? 'selected' : ''}>Nam</option>
                  <option value="Nữ" ${selected?.gioi_tinh === 'Nữ' ? 'selected' : ''}>Nữ</option>
                </select>
              </div>
              <div class="field"><label>Số điện thoại (đúng 10 số)</label><input class="input" name="so_dien_thoai" inputmode="numeric" maxlength="10" pattern="[0-9]{10}" placeholder="Đúng 10 chữ số" value="${esc(selected?.so_dien_thoai || '')}" /></div>
              <div class="field"><label>Email</label><input class="input" name="email" value="${esc(selected?.email || '')}" /></div>
              <div class="field form-span-2">
                <label>Môn học phụ trách (1 nhân viên / 1 môn)</label>
                <select class="select" name="ma_mon_hoc_phu_trach">
                  <option value="">-- Chưa phân công --</option>
                  ${state.snapshot.monHoc.map(m => `<option value="${esc(m.ma_mon_hoc)}" ${selected?.ma_mon_hoc_phu_trach === m.ma_mon_hoc ? 'selected' : ''}>${esc(m.ma_mon_hoc)} - ${esc(m.ten_mon_hoc)}</option>`).join('')}
                </select>
              </div>
              <div class="btn-row form-span-2">
                <button type="button" class="btn btn-cyan" id="nv-add">Thêm</button>
                <button type="button" class="btn btn-primary" id="nv-edit" ${!selected ? 'disabled' : ''}>Sửa</button>
                <button type="button" class="btn btn-danger" id="nv-del" ${!selected ? 'disabled' : ''}>Xóa</button>
                <button type="button" class="btn btn-warning" id="nv-acc" ${!selected ? 'disabled' : ''}>Tạo tài khoản</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#nv-f-ma').oninput = (e) => { state.selectedIds.nv_fMa = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#nv-f-ten').oninput = (e) => { state.selectedIds.nv_fTen = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.nv = tr.dataset.rowId; renderPagePreserveFocus(); };
    });
    const clr = container.querySelector('#nv-clear');
    if (clr) clr.onclick = () => { state.selectedIds.nv = null; renderPagePreserveFocus(); };

    const dataObj = () => Object.fromEntries(new FormData(container.querySelector('#nv-form')));
    container.querySelector('#nv-add').onclick = async () => {
      const d = dataObj();
      const phoneErr = validatePhone10(d.so_dien_thoai, 'Số điện thoại nhân viên');
      if (phoneErr) { toast(phoneErr, 'error'); return; }
      try {
        const res = await api('/api/nhan-vien', { method: 'POST', body: JSON.stringify(d) });
        state.snapshot = res.data; state.selectedIds.nv = null; toast('Đã thêm nhân viên.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#nv-edit').onclick = async () => {
      if (!selected) return;
      const d = dataObj();
      const phoneErr = validatePhone10(d.so_dien_thoai, 'Số điện thoại nhân viên');
      if (phoneErr) { toast(phoneErr, 'error'); return; }
      try {
        const res = await api(`/api/nhan-vien/${encodeURIComponent(selected.ma_nhan_vien)}`, { method: 'PUT', body: JSON.stringify(d) });
        state.snapshot = res.data; state.selectedIds.nv = null; toast('Đã cập nhật nhân viên.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#nv-del').onclick = async () => {
      if (!selected) return;
      try {
        const res = await api(`/api/nhan-vien/${encodeURIComponent(selected.ma_nhan_vien)}`, { method: 'DELETE' });
        state.snapshot = res.data; state.selectedIds.nv = null; toast('Đã xóa nhân viên.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#nv-acc').onclick = async () => {
      if (!selected) return;
      try {
        const res = await api(`/api/nhan-vien/${encodeURIComponent(selected.ma_nhan_vien)}/create-account`, { method: 'POST', body: '{}' });
        state.snapshot = res.data; toast(res.message, 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
  }

  // --- 12. QUẢN LÝ TÀI KHOẢN + YÊU CẦU QUÊN MẬT KHẨU ---
  function renderQuanLyTaiKhoan(container) {
    const tab = state.activeTab.taiKhoan || 'accounts';
    const fMa = state.selectedIds.tk_fMa || '';
    const fVaiTro = state.selectedIds.tk_fVT || '';
    const fTenDN = state.selectedIds.tk_fTen || '';

    const list = state.snapshot.taiKhoan.filter(t =>
      (!fMa || t.ma_tai_khoan.toLowerCase().includes(fMa.toLowerCase())) &&
      (!fVaiTro || t.vai_tro === fVaiTro) &&
      (!fTenDN || t.ten_dang_nhap.toLowerCase().includes(fTenDN.toLowerCase()))
    );
    const selected = list.find(t => t.ma_tai_khoan === state.selectedIds.tk) || null;
    const requests = state.snapshot.yeuCauQuenMK || [];
    const pendingReqCount = requests.filter(r => r.trang_thai === 'Chờ xử lý').length;

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="tabs" style="border:0; padding:0;">
            <button type="button" class="tab-btn ${tab === 'accounts' ? 'active' : ''}" data-tk-tab="accounts">Danh Sách Tài Khoản (${list.length})</button>
            <button type="button" class="tab-btn ${tab === 'resets' ? 'active' : ''}" data-tk-tab="resets">
              Yêu Cầu Cấp Lại Mật Khẩu ${pendingReqCount > 0 ? `(${pendingReqCount} chờ)` : `(${requests.length})`}
            </button>
          </div>
        </div>
      </div>

      ${tab === 'resets' ? `
        <div class="card">
          <div class="card-header"><h3>Danh Sách Yêu Cầu Quên Mật Khẩu</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>ID</th><th>Tên đăng nhập</th><th>Số điện thoại</th><th>Thời gian gửi</th><th>Trạng thái</th><th>Ghi chú xử lý</th><th>Thao tác</th></tr></thead>
              <tbody>
                ${requests.length === 0 ? '<tr><td colspan="7" class="empty-row">Chưa có yêu cầu quên mật khẩu nào.</td></tr>' :
                  requests.map(r => `
                    <tr>
                      <td>#${r.id}</td>
                      <td><strong>${esc(r.ten_dang_nhap)}</strong></td>
                      <td>${esc(r.so_dien_thoai)}</td>
                      <td>${esc(r.thoi_gian)}</td>
                      <td>${statusBadge(r.trang_thai)}</td>
                      <td>${esc(r.ghi_chu_admin || '-')}</td>
                      <td>
                        <button type="button" class="btn btn-sm btn-primary" data-resolve-id="${r.id}" data-uname="${esc(r.ten_dang_nhap)}">
                          ${r.trang_thai === 'Chờ xử lý' ? 'Cấp lại mật khẩu' : 'Cấp lại lần nữa'}
                        </button>
                      </td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      ` : `
        <div class="card">
          <div class="card-header"><h3>Tìm Kiếm Tài Khoản</h3></div>
          <div class="card-body filter-grid">
            <div class="field"><label>Mã tài khoản</label><input class="input" id="tk-f-ma" value="${esc(fMa)}" placeholder="TK..." /></div>
            <div class="field">
              <label>Vai trò</label>
              <select class="select" id="tk-f-vt">
                <option value="">Tất cả vai trò</option>
                <option value="GiaoVien" ${fVaiTro === 'GiaoVien' ? 'selected' : ''}>GiaoVien</option>
                <option value="NhanVien" ${fVaiTro === 'NhanVien' ? 'selected' : ''}>NhanVien</option>
                <option value="TruongTrungTam" ${fVaiTro === 'TruongTrungTam' ? 'selected' : ''}>TruongTrungTam</option>
              </select>
            </div>
            <div class="field"><label>Tên đăng nhập</label><input class="input" id="tk-f-ten" value="${esc(fTenDN)}" placeholder="gv1..." /></div>
          </div>
        </div>

        <div class="split-grid">
          <div class="card">
            <div class="card-header"><h3>Danh Sách Tài Khoản (${list.length})</h3></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Mã TK</th><th>Tên ĐN</th><th>Vai trò</th><th>Hồ sơ gắn</th><th>Ngày tạo</th><th>Trạng thái</th></tr></thead>
                <tbody>
                  ${list.map(t => `
                    <tr data-row-id="${esc(t.ma_tai_khoan)}" class="${selected?.ma_tai_khoan === t.ma_tai_khoan ? 'selected' : ''}">
                      <td><strong>${esc(t.ma_tai_khoan)}</strong></td>
                      <td>${esc(t.ten_dang_nhap)}</td>
                      <td>${esc(t.vai_tro)}</td>
                      <td>${esc(t.ma_giao_vien || t.ma_nhan_vien || '-')}</td>
                      <td>${esc(t.ngay_tao)}</td>
                      <td>${statusBadge(t.trang_thai)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="card">
            <div class="card-header">
              <h3>Thông Tin Tài Khoản</h3>
              ${selected ? '<button type="button" class="btn btn-sm btn-ghost" id="tk-clear">Làm trống</button>' : ''}
            </div>
            <div class="card-body">
              <form id="tk-form" class="form-grid-2">
                <div class="field"><label>Mã tài khoản</label><input class="input" name="ma_tai_khoan" value="${esc(selected?.ma_tai_khoan || '')}" placeholder="Tự sinh nếu để trống" /></div>
                <div class="field"><label>Tên đăng nhập</label><input class="input" name="ten_dang_nhap" value="${esc(selected?.ten_dang_nhap || '')}" /></div>
                <div class="field"><label>Mật khẩu (để ****** nếu giữ nguyên)</label><input class="input" name="mat_khau" value="${selected ? '******' : ''}" placeholder="Nhập mật khẩu mới..." /></div>
                <div class="field">
                  <label>Vai trò</label>
                  <select class="select" name="vai_tro">
                    <option value="GiaoVien" ${selected?.vai_tro === 'GiaoVien' ? 'selected' : ''}>GiaoVien</option>
                    <option value="NhanVien" ${selected?.vai_tro === 'NhanVien' ? 'selected' : ''}>NhanVien</option>
                    <option value="TruongTrungTam" ${selected?.vai_tro === 'TruongTrungTam' ? 'selected' : ''}>TruongTrungTam</option>
                  </select>
                </div>
                <div class="field"><label>Mã giáo viên (nếu có)</label><input class="input" name="ma_giao_vien" value="${esc(selected?.ma_giao_vien || '')}" /></div>
                <div class="field"><label>Mã nhân viên (nếu có)</label><input class="input" name="ma_nhan_vien" value="${esc(selected?.ma_nhan_vien || '')}" /></div>
                <div class="field"><label>Ngày tạo</label><input class="input" name="ngay_tao" value="${esc(selected?.ngay_tao || '')}" readonly /></div>
                <div class="field">
                  <label>Trạng thái</label>
                  <select class="select" name="trang_thai">
                    <option value="Hoạt động (1)" ${selected?.trang_thai === 'Hoạt động (1)' ? 'selected' : ''}>Hoạt động (1)</option>
                    <option value="Tạm khóa (0)" ${selected?.trang_thai === 'Tạm khóa (0)' ? 'selected' : ''}>Tạm khóa (0)</option>
                  </select>
                </div>
                <div class="btn-row form-span-2">
                  <button type="button" class="btn btn-cyan" id="tk-add">Thêm</button>
                  <button type="button" class="btn btn-primary" id="tk-edit" ${!selected ? 'disabled' : ''}>Sửa</button>
                  <button type="button" class="btn btn-warning" id="tk-lock" ${!selected ? 'disabled' : ''}>Khóa / Mở khóa</button>
                  <button type="button" class="btn btn-danger" id="tk-del" ${!selected ? 'disabled' : ''}>Xóa</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      `}
    `;

    container.querySelectorAll('[data-tk-tab]').forEach(btn => {
      btn.onclick = () => { state.activeTab.taiKhoan = btn.dataset.tkTab; renderPagePreserveFocus(); };
    });

    if (tab === 'resets') {
      container.querySelectorAll('[data-resolve-id]').forEach(btn => {
        btn.onclick = () => {
          const reqId = btn.dataset.resolveId;
          const uname = btn.dataset.uname;
          openModal(`Cấp Lại Mật Khẩu Cho "${uname}"`, `
            <form id="resolve-reset-form" class="form-grid-2">
              <div class="field form-span-2">
                <label>Mật khẩu mới cấp cho ${esc(uname)}</label>
                <input class="input" name="mat_khau_moi" value="${esc(uname)}" required />
              </div>
              <div class="field form-span-2">
                <label>Ghi chú gửi người dùng</label>
                <input class="input" name="ghi_chu_admin" value="Trưởng TT đã cấp lại mật khẩu mới" />
              </div>
              <div class="field form-span-2">
                <label><input type="checkbox" name="mo_khoa" checked /> Tự động mở khóa tài khoản nếu đang Tạm khóa</label>
              </div>
              <div class="btn-row form-span-2">
                <button type="submit" class="btn btn-success">Xác nhận cấp lại</button>
              </div>
            </form>
          `);
          document.getElementById('resolve-reset-form').onsubmit = async (e) => {
            e.preventDefault();
            const fd = new FormData(e.target);
            try {
              const res = await api(`/api/forgot-password/${reqId}/resolve`, {
                method: 'POST',
                body: JSON.stringify({
                  mat_khau_moi: fd.get('mat_khau_moi'),
                  ghi_chu_admin: fd.get('ghi_chu_admin'),
                  mo_khoa: fd.get('mo_khoa') === 'on'
                })
              });
              state.snapshot = res.data;
              closeModal();
              toast(res.message, 'success');
              renderPagePreserveFocus();
            } catch (err) { toast(err.message, 'error'); }
          };
        };
      });
      return;
    }

    container.querySelector('#tk-f-ma').oninput = (e) => { state.selectedIds.tk_fMa = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#tk-f-vt').onchange = (e) => { state.selectedIds.tk_fVT = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#tk-f-ten').oninput = (e) => { state.selectedIds.tk_fTen = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-row-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.tk = tr.dataset.rowId; renderPagePreserveFocus(); };
    });
    const clr = container.querySelector('#tk-clear');
    if (clr) clr.onclick = () => { state.selectedIds.tk = null; renderPagePreserveFocus(); };

    const dataObj = () => Object.fromEntries(new FormData(container.querySelector('#tk-form')));
    container.querySelector('#tk-add').onclick = async () => {
      try {
        const res = await api('/api/tai-khoan', { method: 'POST', body: JSON.stringify(dataObj()) });
        state.snapshot = res.data; state.selectedIds.tk = null; toast('Đã tạo tài khoản mới.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#tk-edit').onclick = async () => {
      if (!selected) return;
      try {
        const res = await api(`/api/tai-khoan/${encodeURIComponent(selected.ma_tai_khoan)}`, { method: 'PUT', body: JSON.stringify(dataObj()) });
        state.snapshot = res.data; state.selectedIds.tk = null; toast('Đã cập nhật tài khoản.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#tk-lock').onclick = async () => {
      if (!selected) return;
      try {
        const res = await api(`/api/tai-khoan/${encodeURIComponent(selected.ma_tai_khoan)}/toggle-lock`, { method: 'POST', body: '{}' });
        state.snapshot = res.data; state.selectedIds.tk = null; toast('Đã đổi trạng thái khóa/mở tài khoản.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#tk-del').onclick = async () => {
      if (!selected) return;
      try {
        const res = await api(`/api/tai-khoan/${encodeURIComponent(selected.ma_tai_khoan)}`, { method: 'DELETE' });
        state.snapshot = res.data; state.selectedIds.tk = null; toast('Đã xóa tài khoản.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
  }

  // --- 13. DANH MỤC ĐÀO TẠO ---
  function renderDanhMuc(container) {
    const tab = state.activeTab.danhMuc || 'monHoc';
    const q = (state.selectedIds.dm_search || '').toLowerCase();

    const monList = state.snapshot.monHoc.filter(m => !q || m.ten_mon_hoc.toLowerCase().includes(q) || m.ma_mon_hoc.toLowerCase().includes(q));
    const bmList = state.snapshot.boMon.filter(b => !q || b.ten_bo_mon.toLowerCase().includes(q) || b.ma_bo_mon.toLowerCase().includes(q));
    const lopList = state.snapshot.lopHoc.filter(l => !q || l.ten_lop.toLowerCase().includes(q) || l.ma_lop.toLowerCase().includes(q));

    const selMon = monList.find(m => m.ma_mon_hoc === state.selectedIds.dmMon) || null;
    const selBM = bmList.find(b => b.ma_bo_mon === state.selectedIds.dmBM) || null;
    const selLop = lopList.find(l => l.ma_lop === state.selectedIds.dmLop) || null;

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="tabs" style="border:0; padding:0;">
            <button type="button" class="tab-btn ${tab === 'monHoc' ? 'active' : ''}" data-dm-tab="monHoc">Môn Học (${monList.length})</button>
            <button type="button" class="tab-btn ${tab === 'boMon' ? 'active' : ''}" data-dm-tab="boMon">Bộ Môn (${bmList.length})</button>
            <button type="button" class="tab-btn ${tab === 'lopHoc' ? 'active' : ''}" data-dm-tab="lopHoc">Lớp Học (${lopList.length})</button>
          </div>
          <input class="input" id="dm-search" value="${esc(state.selectedIds.dm_search || '')}" placeholder="Tìm nhanh theo mã hoặc tên..." style="max-width: 260px;" />
        </div>
      </div>

      ${tab === 'monHoc' ? `
        <div class="split-grid">
          <div class="card">
            <div class="card-header"><h3>Danh Sách Môn Học</h3></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Mã môn học</th><th>Tên môn học</th></tr></thead>
                <tbody>
                  ${monList.map(m => `<tr data-dm-id="${esc(m.ma_mon_hoc)}" class="${selMon?.ma_mon_hoc === m.ma_mon_hoc ? 'selected' : ''}"><td><strong>${esc(m.ma_mon_hoc)}</strong></td><td>${esc(m.ten_mon_hoc)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <div class="card-header"><h3>Thông Tin Môn Học</h3></div>
            <div class="card-body">
              <form id="dm-form" class="form-grid-2">
                <div class="field form-span-2"><label>Mã môn học</label><input class="input" name="ma_mon_hoc" value="${esc(selMon?.ma_mon_hoc || '')}" /></div>
                <div class="field form-span-2"><label>Tên môn học</label><input class="input" name="ten_mon_hoc" value="${esc(selMon?.ten_mon_hoc || '')}" /></div>
                <div class="btn-row form-span-2">
                  <button type="button" class="btn btn-cyan" id="dm-add">Thêm</button>
                  <button type="button" class="btn btn-primary" id="dm-edit" ${!selMon ? 'disabled' : ''}>Sửa</button>
                  <button type="button" class="btn btn-danger" id="dm-del" ${!selMon ? 'disabled' : ''}>Xóa</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ` : tab === 'boMon' ? `
        <div class="split-grid">
          <div class="card">
            <div class="card-header"><h3>Danh Sách Bộ Môn</h3></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Mã bộ môn</th><th>Tên bộ môn</th><th>Chuyên môn</th></tr></thead>
                <tbody>
                  ${bmList.map(b => `<tr data-dm-id="${esc(b.ma_bo_mon)}" class="${selBM?.ma_bo_mon === b.ma_bo_mon ? 'selected' : ''}"><td><strong>${esc(b.ma_bo_mon)}</strong></td><td>${esc(b.ten_bo_mon)}</td><td>${esc(b.chuyen_mon)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <div class="card-header"><h3>Thông Tin Bộ Môn</h3></div>
            <div class="card-body">
              <form id="dm-form" class="form-grid-2">
                <div class="field form-span-2"><label>Mã bộ môn</label><input class="input" name="ma_bo_mon" value="${esc(selBM?.ma_bo_mon || '')}" /></div>
                <div class="field form-span-2"><label>Tên bộ môn</label><input class="input" name="ten_bo_mon" value="${esc(selBM?.ten_bo_mon || '')}" /></div>
                <div class="field form-span-2"><label>Chuyên môn</label><input class="input" name="chuyen_mon" value="${esc(selBM?.chuyen_mon || '')}" /></div>
                <div class="btn-row form-span-2">
                  <button type="button" class="btn btn-cyan" id="dm-add">Thêm</button>
                  <button type="button" class="btn btn-primary" id="dm-edit" ${!selBM ? 'disabled' : ''}>Sửa</button>
                  <button type="button" class="btn btn-danger" id="dm-del" ${!selBM ? 'disabled' : ''}>Xóa</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ` : `
        <div class="split-grid">
          <div class="card">
            <div class="card-header"><h3>Danh Sách Lớp Học</h3></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Mã lớp</th><th>Tên lớp</th><th>Quân số</th><th>Lớp trưởng</th><th>SĐT liên hệ</th></tr></thead>
                <tbody>
                  ${lopList.map(l => `<tr data-dm-id="${esc(l.ma_lop)}" class="${selLop?.ma_lop === l.ma_lop ? 'selected' : ''}"><td><strong>${esc(l.ma_lop)}</strong></td><td>${esc(l.ten_lop)}</td><td>${l.quan_so}</td><td>${esc(l.lop_truong)}</td><td>${esc(l.so_dien_thoai)}</td></tr>`).join('')}
                </tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <div class="card-header"><h3>Thông Tin Lớp Học</h3></div>
            <div class="card-body">
              <form id="dm-form" class="form-grid-2">
                <div class="field"><label>Mã lớp</label><input class="input" name="ma_lop" value="${esc(selLop?.ma_lop || '')}" /></div>
                <div class="field"><label>Quân số</label><input class="input" type="number" name="quan_so" value="${esc(selLop?.quan_so || '')}" /></div>
                <div class="field form-span-2"><label>Tên lớp</label><input class="input" name="ten_lop" value="${esc(selLop?.ten_lop || '')}" /></div>
                <div class="field"><label>Lớp trưởng</label><input class="input" name="lop_truong" value="${esc(selLop?.lop_truong || '')}" /></div>
                <div class="field"><label>Số ĐT liên hệ (đúng 10 số)</label><input class="input" name="so_dien_thoai" inputmode="numeric" maxlength="10" pattern="[0-9]{10}" placeholder="Đúng 10 chữ số" value="${esc(selLop?.so_dien_thoai || '')}" /></div>
                <div class="btn-row form-span-2">
                  <button type="button" class="btn btn-cyan" id="dm-add">Thêm</button>
                  <button type="button" class="btn btn-primary" id="dm-edit" ${!selLop ? 'disabled' : ''}>Sửa</button>
                  <button type="button" class="btn btn-danger" id="dm-del" ${!selLop ? 'disabled' : ''}>Xóa</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      `}
    `;

    container.querySelectorAll('[data-dm-tab]').forEach(btn => {
      btn.onclick = () => { state.activeTab.danhMuc = btn.dataset.dmTab; renderPagePreserveFocus(); };
    });
    container.querySelector('#dm-search').oninput = (e) => { state.selectedIds.dm_search = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-dm-id]').forEach(tr => {
      tr.onclick = () => {
        if (tab === 'monHoc') state.selectedIds.dmMon = tr.dataset.dmId;
        else if (tab === 'boMon') state.selectedIds.dmBM = tr.dataset.dmId;
        else state.selectedIds.dmLop = tr.dataset.dmId;
        renderPagePreserveFocus();
      };
    });

    const endpoint = tab === 'monHoc' ? '/api/mon-hoc' : (tab === 'boMon' ? '/api/bo-mon' : '/api/lop-hoc');
    const selectedId = tab === 'monHoc' ? selMon?.ma_mon_hoc : (tab === 'boMon' ? selBM?.ma_bo_mon : selLop?.ma_lop);
    const dataObj = () => Object.fromEntries(new FormData(container.querySelector('#dm-form')));

    const clearDmSelection = () => {
      if (tab === 'monHoc') state.selectedIds.dmMon = null;
      else if (tab === 'boMon') state.selectedIds.dmBM = null;
      else state.selectedIds.dmLop = null;
    };

    container.querySelector('#dm-add').onclick = async () => {
      const d = dataObj();
      if (tab === 'lopHoc') {
        const phoneErr = validatePhone10(d.so_dien_thoai, 'Số ĐT liên hệ lớp');
        if (phoneErr) { toast(phoneErr, 'error'); return; }
      }
      try {
        const res = await api(endpoint, { method: 'POST', body: JSON.stringify(d) });
        state.snapshot = res.data; clearDmSelection(); toast('Đã thêm mục mới.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#dm-edit').onclick = async () => {
      if (!selectedId) return;
      const d = dataObj();
      if (tab === 'lopHoc') {
        const phoneErr = validatePhone10(d.so_dien_thoai, 'Số ĐT liên hệ lớp');
        if (phoneErr) { toast(phoneErr, 'error'); return; }
      }
      try {
        const res = await api(`${endpoint}/${encodeURIComponent(selectedId)}`, { method: 'PUT', body: JSON.stringify(d) });
        state.snapshot = res.data; clearDmSelection(); toast('Đã cập nhật mục.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
    container.querySelector('#dm-del').onclick = async () => {
      if (!selectedId) return;
      try {
        const res = await api(`${endpoint}/${encodeURIComponent(selectedId)}`, { method: 'DELETE' });
        state.snapshot = res.data; clearDmSelection(); toast('Đã xóa mục.', 'success'); renderPagePreserveFocus();
      } catch (err) { toast(err.message, 'error'); }
    };
  }

  // --- 14. TRUNG TÂM DEMO 40 CÂU SQL & T-SQL ---
  function renderSqlShowcase(container) {
    const items = state.sqlCatalog || [];
    if (!state.sqlCatalog) {
      container.innerHTML = '<div class="card"><div class="card-body">Đang tải danh mục 40 câu SQL &amp; T-SQL...</div></div>';
      api('/api/sql-catalog').then(cat => {
        state.sqlCatalog = cat.items || [];
        renderPagePreserveFocus();
      }).catch(err => toast(err.message, 'error'));
      return;
    }

    const fAuthor = state.selectedIds.sql_author || '';
    const fGroup = state.selectedIds.sql_group || '';
    const fQ = state.selectedIds.sql_q || '';

    const filtered = items.filter(it => {
      if (fAuthor && it.author !== fAuthor) return false;
      if (fGroup && it.group !== fGroup) return false;
      if (fQ) {
        const q = fQ.toLowerCase();
        const hay = `${it.title} ${it.technique} ${it.file} ${it.sql}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const selected = filtered.find(x => x.id === state.selectedIds.sqlItem) || filtered[0] || null;
    const runRes = (state.sqlCatalogResult && state.sqlCatalogResult.item?.id === selected?.id)
      ? state.sqlCatalogResult
      : null;

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <h3>Kho Trình Diễn Trọn Bộ 40 Câu SQL &amp; T-SQL (Chương 3)</h3>
          <span class="badge badge-info">${filtered.length} / ${items.length} câu</span>
        </div>
        <div class="card-body filter-grid">
          <div class="field">
            <label>Thành viên</label>
            <select class="select" id="sql-f-author">
              <option value="">Tất cả thành viên (40 câu)</option>
              <option value="Vũ Ngọc Bảo" ${fAuthor === 'Vũ Ngọc Bảo' ? 'selected' : ''}>Vũ Ngọc Bảo (20 câu)</option>
              <option value="Nguyễn Vũ Thái Dương" ${fAuthor === 'Nguyễn Vũ Thái Dương' ? 'selected' : ''}>Nguyễn Vũ Thái Dương (20 câu)</option>
            </select>
          </div>
          <div class="field">
            <label>Nhóm bài tập</label>
            <select class="select" id="sql-f-group">
              <option value="">Tất cả nhóm</option>
              <option value="Truy vấn SQL phức tạp" ${fGroup === 'Truy vấn SQL phức tạp' ? 'selected' : ''}>10 Truy vấn SQL phức tạp</option>
              <option value="Lập trình T-SQL" ${fGroup === 'Lập trình T-SQL' ? 'selected' : ''}>10 Lập trình T-SQL (Trigger / Cursor / SP / Func)</option>
            </select>
          </div>
          <div class="field">
            <label>Tìm kiếm từ khóa</label>
            <input class="input" id="sql-f-q" value="${esc(fQ)}" placeholder="Nhập tên hàm, SP, kỹ thuật (CTE, Trigger, Cursor)..." />
          </div>
        </div>
      </div>

      <div class="split-grid">
        <div class="card">
          <div class="card-header"><h3>Danh Sách Câu Hỏi (${filtered.length})</h3></div>
          <div class="table-wrap" data-scroll-key="sql-list" style="max-height: 600px; overflow-y: auto;">
            <table class="data-table">
              <thead><tr><th>Câu</th><th>Thành viên</th><th>Nội dung &amp; Kỹ thuật</th></tr></thead>
              <tbody>
                ${filtered.length === 0 ? '<tr><td colspan="3" class="empty-row">Không có câu SQL phù hợp.</td></tr>' :
                  filtered.map(it => `
                    <tr data-sql-id="${esc(it.id)}" class="${selected?.id === it.id ? 'selected' : ''}">
                      <td><strong>#${it.number}</strong><br/><small>${it.group === 'Lập trình T-SQL' ? 'T-SQL' : 'SQL'}</small></td>
                      <td>${esc(it.author.replace('Vũ ', '').replace('Nguyễn Vũ ', ''))}</td>
                      <td><strong>${esc(it.title)}</strong><br/><small style="color:var(--slate-500);">${esc(it.technique)}</small></td>
                    </tr>
                  `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <h3>Chi Tiết &amp; Chạy Thử Trên SQL Server</h3>
            ${selected?.webMenu && selected.webMenu !== 'sql-showcase' ? `<button type="button" class="btn btn-sm btn-ghost" id="sql-jump-web">Mở màn hình Web liên quan →</button>` : ''}
          </div>
          <div class="card-body">
            ${selected ? `
              <div style="display:flex; flex-direction:column; gap:10px;">
                <div><strong>Câu ${selected.number} (${esc(selected.author)} — ${esc(selected.group)}):</strong> ${esc(selected.title)}</div>
                <div style="display:flex; flex-wrap:wrap; gap:6px;">
                  <span class="badge badge-info">${esc(selected.technique)}</span>
                  <span class="badge badge-neutral">File SSMS: ${esc(selected.file)}</span>
                  <span class="badge badge-success">Web: ${esc(selected.webFeature)}</span>
                </div>
                <pre class="sql-code-box">${esc(selected.runSql || selected.sql)}</pre>
                <div class="btn-row" style="margin-top:4px;">
                  <button type="button" class="btn btn-primary" id="sql-run-btn">Chạy trực tiếp trên SQL Server</button>
                </div>
                ${runRes ? (runRes.tables || []).map((tbl, tIdx) => `
                  <div style="margin-top:8px;">
                    <div style="font-weight:700; color:var(--navy-900); margin-bottom:6px;">${esc(tbl.title)} (${tbl.rows.length} dòng)</div>
                    <div class="table-wrap" data-scroll-key="sql-result-${tIdx}" style="max-height:280px; overflow:auto; border:1px solid var(--slate-200); border-radius:8px;">
                      <table class="data-table">
                        <thead><tr>${tbl.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
                        <tbody>
                          ${tbl.rows.length === 0
                            ? `<tr><td colspan="${Math.max(1, tbl.columns.length)}" class="empty-row">Truy vấn chạy thành công (0 dòng kết quả với dữ liệu mẫu hiện tại).</td></tr>`
                            : tbl.rows.map(row => `<tr>${tbl.columns.map(c => `<td>${esc(row[c])}</td>`).join('')}</tr>`).join('')}
                        </tbody>
                      </table>
                    </div>
                  </div>
                `).join('') : '<p class="alert-box">Bấm <strong>Chạy trực tiếp trên SQL Server</strong> để thực thi câu lệnh trên CSDL thật và xem kết quả.</p>'}
              </div>
            ` : '<p class="alert-box">Chọn một câu ở danh sách bên trái.</p>'}
          </div>
        </div>
      </div>
    `;

    container.querySelector('#sql-f-author').onchange = (e) => { state.selectedIds.sql_author = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#sql-f-group').onchange = (e) => { state.selectedIds.sql_group = e.target.value; renderPagePreserveFocus(); };
    container.querySelector('#sql-f-q').oninput = (e) => { state.selectedIds.sql_q = e.target.value; renderPagePreserveFocus(); };
    container.querySelectorAll('[data-sql-id]').forEach(tr => {
      tr.onclick = () => { state.selectedIds.sqlItem = tr.dataset.sqlId; renderPagePreserveFocus(); };
    });

    if (selected) {
      const jumpBtn = container.querySelector('#sql-jump-web');
      if (jumpBtn) {
        jumpBtn.onclick = () => {
          state.activeMenu = selected.webMenu;
          render();
        };
      }
      container.querySelector('#sql-run-btn').onclick = async () => {
        try {
          const res = await api('/api/sql-catalog/run', { method: 'POST', body: JSON.stringify({ id: selected.id }) });
          state.sqlCatalogResult = res;
          toast(`Đã thực thi Câu ${selected.number} (${selected.author}) thành công.`, 'success');
          renderPagePreserveFocus();
        } catch (err) { toast(err.message, 'error'); }
      };
    }
  }

  // --- BOOTSTRAP ---
  async function init() {
    localStorage.removeItem(SESSION_KEY);
    try {
      const saved = sessionStorage.getItem(SESSION_KEY);
      if (saved) {
        state.session = JSON.parse(saved);
        const menus = getMenuForSession(state.session);
        state.activeMenu = menus[0].id;
        await refreshData(state.activeMenu === 'bao-cao');
      }
    } catch {
      sessionStorage.removeItem(SESSION_KEY);
      state.session = null;
    }
    try {
      render();
    } catch (err) {
      console.error('Render error, resetting session:', err);
      sessionStorage.removeItem(SESSION_KEY);
      state.session = null;
      renderLogin();
    }
  }

  setInterval(() => {
    const el = document.getElementById('live-clock');
    if (el) el.textContent = `🕒 ${formatLiveClock()}`;
  }, 1000);

  init();
})();
