using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcDatLich : UserControl
{
    public UcDatLich()
    {
        InitializeComponent();
    }

    private void UcDatLich_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchMaDK.SelectedIndex = 0;
        cbSearchMon.SelectedIndex = 0;
        cbSearchTrangThai.SelectedIndex = 0;
        cbLop.SelectedIndex = 0;
        cbMonHoc.SelectedIndex = 0;
        cbThu.SelectedIndex = 0;
        cbTietBD.SelectedIndex = 0;
        cbTietKT.SelectedIndex = 2;

        dgvBanDangKy.DataSource = DemoData.GetBanDangKyTable();
    }

    private void dgvBanDangKy_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvBanDangKy.CurrentRow == null) return;
        var r = dgvBanDangKy.CurrentRow;
        txtNamHoc.Text = r.Cells[colNamHoc.Name].Value?.ToString();
        txtHocKy.Text = r.Cells[colHocKy.Name].Value?.ToString();
        txtTongSoBuoi.Text = r.Cells[colTongSoBuoi.Name].Value?.ToString();
        txtTrangThai.Text = r.Cells[colTrangThai.Name].Value?.ToString();
    }
}
