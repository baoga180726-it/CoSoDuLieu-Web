using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcLichSuThayDoi : UserControl
{
    public UcLichSuThayDoi()
    {
        InitializeComponent();
    }

    private void UcLichSuThayDoi_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchMaLP.SelectedIndex = 0;
        cbSearchNguoi.SelectedIndex = 0;
        cbSearchHanhDong.SelectedIndex = 0;

        dgvLichSu.DataSource = DemoData.GetLichSuThayDoiTable();
    }

    private void dgvLichSu_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvLichSu.CurrentRow == null) return;
        var r = dgvLichSu.CurrentRow;
        txtMaLS.Text = r.Cells[colMaLichSu.Name].Value?.ToString();
        txtMaLP.Text = r.Cells[colMaLichPhong.Name].Value?.ToString();
        txtNguoi.Text = r.Cells[colNguoiThucHien.Name].Value?.ToString();
        txtHanhDong.Text = r.Cells[colHanhDong.Name].Value?.ToString();
        txtThoiGian.Text = r.Cells[colThoiGian.Name].Value?.ToString();
        txtNoiDungCu.Text = r.Cells[colNoiDungCu.Name].Value?.ToString();
        txtNoiDungMoi.Text = r.Cells[colNoiDungMoi.Name].Value?.ToString();
    }
}
