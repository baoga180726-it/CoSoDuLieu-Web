using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcDanhMuc : UserControl
{
    public UcDanhMuc()
    {
        InitializeComponent();
    }

    private void UcDanhMuc_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        dgvMonHoc.DataSource = DemoData.GetMonHocTable();
        dgvBoMon.DataSource = DemoData.GetBoMonTable();
        dgvLopHoc.DataSource = DemoData.GetLopHocTable();
    }

    private void dgvMonHoc_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvMonHoc.CurrentRow == null) return;
        txtMaMonHoc.Text = dgvMonHoc.CurrentRow.Cells[colMaMonHoc.Name].Value?.ToString();
        txtTenMonHoc.Text = dgvMonHoc.CurrentRow.Cells[colTenMonHoc.Name].Value?.ToString();
    }

    private void dgvBoMon_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvBoMon.CurrentRow == null) return;
        txtMaBoMon.Text = dgvBoMon.CurrentRow.Cells[colMaBoMon.Name].Value?.ToString();
        txtTenBoMon.Text = dgvBoMon.CurrentRow.Cells[colTenBoMon.Name].Value?.ToString();
        txtChuyenMon.Text = dgvBoMon.CurrentRow.Cells[colChuyenMon.Name].Value?.ToString();
    }

    private void dgvLopHoc_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvLopHoc.CurrentRow == null) return;
        var r = dgvLopHoc.CurrentRow;
        txtMaLop.Text = r.Cells[colMaLop.Name].Value?.ToString();
        txtTenLop.Text = r.Cells[colTenLop.Name].Value?.ToString();
        txtQuanSo.Text = r.Cells[colQuanSo.Name].Value?.ToString();
        txtLopTruong.Text = r.Cells[colLopTruong.Name].Value?.ToString();
        txtSdtLop.Text = r.Cells[colSdtLop.Name].Value?.ToString();
    }
}
