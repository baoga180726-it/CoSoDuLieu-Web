using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcQuanLyGiaoVien : UserControl
{
    public UcQuanLyGiaoVien()
    {
        InitializeComponent();
    }

    private void UcQuanLyGiaoVien_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchMa.SelectedIndex = 0;
        cbSearchBoMon.SelectedIndex = 0;
        cbGioiTinh.SelectedIndex = 0;
        cbBoMon.SelectedIndex = 0;

        dgvGiaoVien.DataSource = DemoData.GetGiaoVienTable();
    }

    private void dgvGiaoVien_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvGiaoVien.CurrentRow == null) return;
        var r = dgvGiaoVien.CurrentRow;
        txtMaGV.Text = r.Cells[colMaGV.Name].Value?.ToString();
        txtHoTen.Text = r.Cells[colHoTen.Name].Value?.ToString();
        txtNgaySinh.Text = r.Cells[colNgaySinh.Name].Value?.ToString();
        var gt = r.Cells[colGioiTinh.Name].Value?.ToString() ?? "Nam";
        if (cbGioiTinh.Items.Contains(gt))
            cbGioiTinh.SelectedItem = gt;
        txtSdt.Text = r.Cells[colSoDienThoai.Name].Value?.ToString();
        txtEmail.Text = r.Cells[colEmail.Name].Value?.ToString();
    }
}
