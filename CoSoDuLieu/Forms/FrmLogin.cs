using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Forms;

public partial class FrmLogin : Form
{
    public UserSession? LoggedInSession { get; private set; }

    public FrmLogin()
    {
        InitializeComponent();
    }

    private void FrmLogin_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        picLogo.BackColor = Color.Transparent;
        picLogo.Image = Theme.CreateLabLogo(160);
        picUser.Image = UiFactory.CreateIcon("user", Color.White, 22);
        picPass.Image = UiFactory.CreateIcon("lock", Color.White, 22);
        picForgotUser.Image = UiFactory.CreateIcon("user", Color.White, 22);
        picForgotPhone.Image = UiFactory.CreateIcon("phone", Color.White, 22);
    }

    private void btnLogin_Click(object? sender, EventArgs e)
    {
        var user = txtUser.Text.Trim().ToLowerInvariant();
        UserRole role = user switch
        {
            var u when u.StartsWith("nv") => UserRole.NhanVien,
            var u when u.StartsWith("admin") => UserRole.TruongTrungTam,
            _ => UserRole.GiaoVien
        };
        CompleteLogin(role);
    }

    private void btnDemoGiaoVien_Click(object? sender, EventArgs e) => CompleteLogin(UserRole.GiaoVien);
    private void btnDemoNhanVien_Click(object? sender, EventArgs e) => CompleteLogin(UserRole.NhanVien);
    private void btnDemoAdmin_Click(object? sender, EventArgs e) => CompleteLogin(UserRole.TruongTrungTam);

    private void lnkForgot_LinkClicked(object? sender, LinkLabelLinkClickedEventArgs e)
    {
        pnlLogin.Visible = false;
        pnlForgot.Visible = true;
    }

    private void lnkBackLogin_LinkClicked(object? sender, LinkLabelLinkClickedEventArgs e)
    {
        pnlForgot.Visible = false;
        pnlLogin.Visible = true;
    }

    private void btnConfirmForgot_Click(object? sender, EventArgs e)
    {
        MessageBox.Show(
            "Đã gửi yêu cầu cấp lại mật khẩu tới Trưởng trung tâm.\n(Demo giao diện)",
            "Thông báo",
            MessageBoxButtons.OK,
            MessageBoxIcon.Information);
        pnlForgot.Visible = false;
        pnlLogin.Visible = true;
    }

    private void CompleteLogin(UserRole role)
    {
        LoggedInSession = DemoData.GetSessionForRole(role);
        DialogResult = DialogResult.OK;
        Close();
    }
}
