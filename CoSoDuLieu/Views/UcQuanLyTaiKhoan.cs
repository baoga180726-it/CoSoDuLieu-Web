using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcQuanLyTaiKhoan : UserControl
{
    public UcQuanLyTaiKhoan()
    {
        InitializeComponent();
    }

    private void UcQuanLyTaiKhoan_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchMaTK.SelectedIndex = 0;
        cbSearchVaiTro.SelectedIndex = 0;
        cbVaiTro.SelectedIndex = 0;
        cbLienKet.SelectedIndex = 0;
        cbTrangThai.SelectedIndex = 0;

        dgvTaiKhoan.DataSource = DemoData.GetTaiKhoanTable();
    }

    private void dgvTaiKhoan_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvTaiKhoan.CurrentRow == null) return;
        var r = dgvTaiKhoan.CurrentRow;
        txtTenDangNhap.Text = r.Cells[colTenDangNhap.Name].Value?.ToString();
        txtMatKhau.Text = r.Cells[colMatKhau.Name].Value?.ToString();
        txtNgayTao.Text = r.Cells[colNgayTao.Name].Value?.ToString();
        cbVaiTro.SelectedIndex = r.Cells[colVaiTro.Name].Value?.ToString() switch
        {
            "NhanVien" => 1,
            "TruongTrungTam" => 2,
            _ => 0
        };
        var st = r.Cells[colTrangThai.Name].Value?.ToString() ?? "";
        if (cbTrangThai.Items.Contains(st))
            cbTrangThai.SelectedItem = st;
    }
}
