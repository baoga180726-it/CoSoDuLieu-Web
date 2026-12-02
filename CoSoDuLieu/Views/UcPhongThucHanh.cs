using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcPhongThucHanh : UserControl
{
    private readonly bool _canEdit;

    public UcPhongThucHanh() : this(true)
    {
    }

    public UcPhongThucHanh(bool canEdit)
    {
        _canEdit = canEdit;
        InitializeComponent();
    }

    private void UcPhongThucHanh_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchTietBD.SelectedIndex = 0;
        cbSearchTietKT.SelectedIndex = 0;
        cbSearchSucChua.SelectedIndex = 0;
        cbSearchTrangThai.SelectedIndex = 0;
        cbTrangThai.SelectedIndex = 0;

        txtMaPhong.ReadOnly = !_canEdit;
        txtTenPhong.ReadOnly = !_canEdit;
        txtViTri.ReadOnly = !_canEdit;
        txtSucChua.ReadOnly = !_canEdit;
        cbTrangThai.Enabled = _canEdit;
        btnThem.Visible = _canEdit;
        btnSua.Visible = _canEdit;
        btnXoa.Visible = _canEdit;

        dgvPhong.DataSource = DemoData.GetPhongThucHanhTable();
    }

    private void dgvPhong_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvPhong.CurrentRow == null) return;
        var r = dgvPhong.CurrentRow;
        txtMaPhong.Text = r.Cells[colMaPhong.Name].Value?.ToString();
        txtTenPhong.Text = r.Cells[colTenPhong.Name].Value?.ToString();
        txtViTri.Text = r.Cells[colViTri.Name].Value?.ToString();
        txtSucChua.Text = r.Cells[colSucChua.Name].Value?.ToString();
        var st = r.Cells[colTrangThai.Name].Value?.ToString() ?? "";
        if (cbTrangThai.Items.Contains(st))
            cbTrangThai.SelectedItem = st;
    }
}
