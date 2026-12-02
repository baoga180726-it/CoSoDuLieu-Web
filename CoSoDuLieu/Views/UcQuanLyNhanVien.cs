using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcQuanLyNhanVien : UserControl
{
    public UcQuanLyNhanVien()
    {
        InitializeComponent();
    }

    private void UcQuanLyNhanVien_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchMa.SelectedIndex = 0;
        cbGioiTinh.SelectedIndex = 0;

        dgvNhanVien.DataSource = DemoData.GetNhanVienTable();
    }

    private void dgvNhanVien_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvNhanVien.CurrentRow == null) return;
        var r = dgvNhanVien.CurrentRow;
        txtMaNV.Text = r.Cells[colMaNV.Name].Value?.ToString();
        txtHoTen.Text = r.Cells[colHoTen.Name].Value?.ToString();
        txtNgaySinh.Text = r.Cells[colNgaySinh.Name].Value?.ToString();
        var gt = r.Cells[colGioiTinh.Name].Value?.ToString() ?? "Nam";
        if (cbGioiTinh.Items.Contains(gt))
            cbGioiTinh.SelectedItem = gt;
        txtSdt.Text = r.Cells[colSoDienThoai.Name].Value?.ToString();
        txtEmail.Text = r.Cells[colEmail.Name].Value?.ToString();
    }
}
