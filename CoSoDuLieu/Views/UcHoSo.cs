using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcHoSo : UserControl
{
    private readonly UserSession _session;
    private readonly Action? _onLogout;

    public UcHoSo() : this(DemoData.GetSessionForRole(UserRole.GiaoVien), null)
    {
    }

    public UcHoSo(UserSession session, Action? onLogout)
    {
        _session = session;
        _onLogout = onLogout;
        InitializeComponent();
    }

    private void UcHoSo_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        if (_session.VaiTro == UserRole.NhanVien)
        {
            txtNgaySinh.Text = "03/12/1985";
            txtGioiTinh.Text = "Nam";
            txtSoDienThoai.Text = "0912345001";
            txtEmail.Text = "an.nv@truong.edu";
            lblBoMon.Visible = false;
            txtBoMon.Visible = false;
            lblMaHoSo.Text = "Mã nhân viên:";
            txtMaHoSo.Text = _session.MaHoSo ?? "NV001";
        }
        else if (_session.VaiTro == UserRole.TruongTrungTam)
        {
            lblNgaySinh.Text = "Tên đăng nhập:";
            txtNgaySinh.Text = _session.TenDangNhap;
            txtNgaySinh.ReadOnly = true;
            lblGioiTinh.Text = "Vai trò:";
            txtGioiTinh.Text = "Trưởng trung tâm";
            txtGioiTinh.ReadOnly = true;
            lblSoDienThoai.Text = "Ngày tạo:";
            txtSoDienThoai.Text = "01/09/2024";
            txtSoDienThoai.ReadOnly = true;
            lblEmail.Text = "Trạng thái:";
            txtEmail.Text = "Hoạt động (1)";
            txtEmail.ReadOnly = true;
            lblBoMon.Text = "Đơn vị:";
            txtBoMon.Text = "Viện CNTT & TT";
            lblMaHoSo.Text = "Mã tài khoản:";
            txtMaHoSo.Text = _session.MaTaiKhoan;
            btnCapNhat.Visible = false;
        }
    }

    private void btnCapNhat_Click(object? sender, EventArgs e)
    {
        MessageBox.Show(
            "Chế độ xem giao diện: đã ghi nhận thao tác cập nhật thông tin.",
            "Thông báo",
            MessageBoxButtons.OK,
            MessageBoxIcon.Information);
    }

    private void btnDangXuat_Click(object? sender, EventArgs e)
    {
        _onLogout?.Invoke();
    }
}
