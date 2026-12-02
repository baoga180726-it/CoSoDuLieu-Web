using CoSoDuLieu.Models;
using CoSoDuLieu.UI;
using CoSoDuLieu.Views;

namespace CoSoDuLieu.Forms;

public partial class FrmMain : Form
{
    private readonly record struct MenuEntry(string Label, string PageTitle, string IconKind, Func<UserControl> BuildView);

    private UserSession _session;
    private readonly List<Button> _menuButtons = new();
    private List<MenuEntry> _entries = new();

    public bool WantsRelogin { get; private set; }

    public FrmMain() : this(DemoData.GetSessionForRole(UserRole.GiaoVien))
    {
    }

    public FrmMain(UserSession session)
    {
        _session = session;
        InitializeComponent();
    }

    private void FrmMain_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        picLogo.BackColor = Color.Transparent;
        picLogo.Image = Theme.CreateLabLogo(160);
        btnBell.Text = "";
        btnBell.Image = UiFactory.CreateIcon("bell", Color.White, 20);
        cbRoleSwitcher.SelectedIndex = (int)_session.VaiTro;
        LoadSession(_session);
    }

    private void cbRoleSwitcher_SelectedIndexChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;
        if (cbRoleSwitcher.SelectedIndex < 0) return;

        var newRole = (UserRole)cbRoleSwitcher.SelectedIndex;
        if (newRole != _session.VaiTro)
            LoadSession(DemoData.GetSessionForRole(newRole));
    }

    private void btnBell_Click(object? sender, EventArgs e)
    {
        MessageBox.Show(
            "Thông báo mẫu:\n- Có 2 bản đăng ký mới đang chờ xử lý.\n- Phòng P.402 đang ở trạng thái bảo trì.",
            "Thông báo hệ thống",
            MessageBoxButtons.OK,
            MessageBoxIcon.Information);
    }

    private void picLogo_Click(object? sender, EventArgs e)
    {
        if (_entries.Count > 0) SelectMenu(0);
    }

    public void LoadSession(UserSession session)
    {
        _session = session;
        lblUserName.Text = _session.HoTen;
        _entries = BuildMenuForRole(_session);
        BuildSidebarButtons();
        SelectMenu(0);
    }

    private List<MenuEntry> BuildMenuForRole(UserSession session)
    {
        return session.VaiTro switch
        {
            UserRole.GiaoVien => new List<MenuEntry>
            {
                new("DashBoard", session.HoTen, "dashboard", () => new UcHoSo(session, RequestLogout)),
                new("Đặt Lịch", "Đăng Ký Sử Dụng Phòng Thực Hành", "calendar", () => new UcDatLich()),
                new("Xem Bản Đăng Ký", "Danh Sách Bản Đăng Ký Của Giáo Viên", "catalog", () => new UcBanDangKy()),
                new("Xem Lịch", "Tra Cứu Lịch Thực Hành Chi Tiết", "schedule", () => new UcXemLich(isEmployeeMode: false)),
                new("Xem Phòng", "Danh Sách Phòng Thực Hành & Phòng Trống", "room", () => new UcPhongThucHanh(canEdit: false))
            },
            UserRole.NhanVien => new List<MenuEntry>
            {
                new("DashBoard", session.HoTen, "dashboard", () => new UcHoSo(session, RequestLogout)),
                new("Xếp Lịch Chi Tiết", "Tiếp Nhận & Xếp Lịch Phòng Thực Hành", "check", () => new UcXepLich()),
                new("Xem Lịch", "Tra Cứu & Cập Nhật Trạng Thái Phòng Máy", "schedule", () => new UcXemLich(isEmployeeMode: true)),
                new("Xem Phòng", "Danh Sách Phòng Thực Hành & Phòng Trống", "room", () => new UcPhongThucHanh(canEdit: false)),
                new("Lịch Sử Thay Đổi", "Nhật Ký Thay Đổi Lịch Thực Hành", "history", () => new UcLichSuThayDoi())
            },
            _ => new List<MenuEntry>
            {
                new("DashBoard", "Báo Cáo & Thống Kê Tổng Hợp", "chart", () => new UcBaoCaoThongKe()),
                new("Duyệt Lịch", "Phê Duyệt Bản Đăng Ký Phòng Thực Hành", "check", () => new UcDuyetLich()),
                new("Quản Lý Giáo Viên", "Danh Sách Giáo Viên", "users", () => new UcQuanLyGiaoVien()),
                new("Quản Lý Nhân Viên", "Danh Sách Nhân Viên", "user", () => new UcQuanLyNhanVien()),
                new("Quản Lý Tài Khoản", "Quản Lý Tài Khoản Hệ Thống", "lock", () => new UcQuanLyTaiKhoan()),
                new("Quản Lý Phòng", "Danh Sách Phòng Thực Hành", "room", () => new UcPhongThucHanh(canEdit: true)),
                new("Danh Mục Đào Tạo", "Quản Lý Môn Học - Bộ Môn - Lớp Học", "catalog", () => new UcDanhMuc()),
                new("Lịch Sử Thay Đổi", "Nhật Ký Thay Đổi Lịch Thực Hành", "history", () => new UcLichSuThayDoi()),
                new("Tài Khoản Admin", session.HoTen, "dashboard", () => new UcHoSo(session, RequestLogout))
            }
        };
    }

    private void BuildSidebarButtons()
    {
        pnlMenu.Controls.Clear();
        _menuButtons.Clear();

        for (int i = _entries.Count - 1; i >= 0; i--)
        {
            int index = i;
            var entry = _entries[i];

            var btn = new Button
            {
                Dock = DockStyle.Top,
                Height = 48,
                FlatStyle = FlatStyle.Flat,
                BackColor = Theme.SidebarNavy,
                ForeColor = Color.White,
                Font = Theme.SidebarMenuFont,
                Text = "   " + entry.Label,
                TextAlign = ContentAlignment.MiddleLeft,
                ImageAlign = ContentAlignment.MiddleLeft,
                TextImageRelation = TextImageRelation.ImageBeforeText,
                Padding = new Padding(14, 0, 12, 0),
                Cursor = Cursors.Hand,
                Tag = entry.IconKind
            };
            btn.FlatAppearance.BorderSize = 0;
            btn.FlatAppearance.MouseOverBackColor = Theme.SidebarHover;
            btn.Image = UiFactory.CreateIcon(entry.IconKind, Color.White, 20);
            btn.Click += (_, _) => SelectMenu(index);

            pnlMenu.Controls.Add(btn);
            _menuButtons.Insert(0, btn);
        }
    }

    public void SelectMenu(int index)
    {
        if (index < 0 || index >= _entries.Count) return;

        for (int i = 0; i < _menuButtons.Count; i++)
        {
            var btn = _menuButtons[i];
            var iconKind = (string)btn.Tag!;
            bool active = i == index;

            btn.ForeColor = active ? Theme.ActiveMenuPink : Color.White;
            btn.BackColor = active ? Theme.SidebarHover : Theme.SidebarNavy;
            btn.TextAlign = active ? ContentAlignment.MiddleCenter : ContentAlignment.MiddleLeft;
            btn.TextImageRelation = active ? TextImageRelation.TextBeforeImage : TextImageRelation.ImageBeforeText;
            btn.ImageAlign = active ? ContentAlignment.MiddleRight : ContentAlignment.MiddleLeft;
            btn.Image = UiFactory.CreateIcon(iconKind, active ? Theme.ActiveMenuPink : Color.White, 20);
        }

        var selected = _entries[index];
        lblSubTitle.Text = selected.PageTitle;

        pnlContent.Controls.Clear();
        var view = selected.BuildView();
        view.Dock = DockStyle.Fill;
        pnlContent.Controls.Add(view);
    }

    private void RequestLogout()
    {
        WantsRelogin = true;
        Close();
    }
}
