using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcBanDangKy : UserControl
{
    public UcBanDangKy()
    {
        InitializeComponent();
    }

    private void UcBanDangKy_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchMaDK.SelectedIndex = 0;
        cbSearchHocKy.SelectedIndex = 0;
        cbSearchTrangThai.SelectedIndex = 0;

        dgvBanDangKy.DataSource = DemoData.GetBanDangKyTable();
    }

    private void dgvBanDangKy_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvBanDangKy.CurrentRow == null) return;
        var r = dgvBanDangKy.CurrentRow;
        txtMaDK.Text = r.Cells[colMaDangKy.Name].Value?.ToString();
        txtLopMon.Text = $"{r.Cells[colTenLop.Name].Value} - {r.Cells[colTenMonHoc.Name].Value}";
        txtThoiGian.Text = $"{r.Cells[colTongSoBuoi.Name].Value} buổi";
        txtNgayDK.Text = r.Cells[colNgayDangKy.Name].Value?.ToString();
        txtTrangThai.Text = r.Cells[colTrangThai.Name].Value?.ToString();
        txtNgayDuyet.Text = r.Cells[colNgayDuyet.Name].Value?.ToString();
        txtLyDo.Text = r.Cells[colLyDoTuChoi.Name].Value?.ToString();
    }
}
