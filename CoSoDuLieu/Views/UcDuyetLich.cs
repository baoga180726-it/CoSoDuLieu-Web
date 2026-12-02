using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcDuyetLich : UserControl
{
    public UcDuyetLich()
    {
        InitializeComponent();
    }

    private void UcDuyetLich_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchTrangThai.SelectedIndex = 0;
        cbSearchGV.SelectedIndex = 0;
        cbSearchNamHoc.SelectedIndex = 0;
        cbSearchHocKy.SelectedIndex = 0;

        dgvDuyet.DataSource = DemoData.GetBanDangKyTable();
    }

    private void dgvDuyet_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvDuyet.CurrentRow == null) return;
        var r = dgvDuyet.CurrentRow;
        txtMaDK.Text = r.Cells[colMaDangKy.Name].Value?.ToString();
        txtGiaoVien.Text = r.Cells[colGiaoVien.Name].Value?.ToString();
        txtLopMon.Text = $"{r.Cells[colTenLop.Name].Value} - {r.Cells[colTenMonHoc.Name].Value}";
        txtTienDo.Text = $"{r.Cells[colSoBuoiDaXep.Name].Value} / {r.Cells[colTongSoBuoi.Name].Value} buổi";
        txtNgayDK.Text = r.Cells[colNgayDangKy.Name].Value?.ToString();
        txtTrangThai.Text = r.Cells[colTrangThai.Name].Value?.ToString();
    }
}
