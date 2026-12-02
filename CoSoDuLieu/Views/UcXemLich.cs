using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcXemLich : UserControl
{
    private readonly bool _isEmployeeMode;

    public UcXemLich() : this(true)
    {
    }

    public UcXemLich(bool isEmployeeMode)
    {
        _isEmployeeMode = isEmployeeMode;
        InitializeComponent();
    }

    private void UcXemLich_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchGiaoVien.SelectedIndex = 0;
        cbSearchPhong.SelectedIndex = 0;
        cbSearchTrangThai.SelectedIndex = 0;
        cbPhong.SelectedIndex = 0;
        cbTietBD.SelectedIndex = 0;
        cbTietKT.SelectedIndex = 2;
        cbNhanVien.SelectedIndex = 0;
        cbTrangThai.SelectedIndex = 0;

        cbPhong.Enabled = _isEmployeeMode;
        dtNgayHoc.Enabled = _isEmployeeMode;
        cbTietBD.Enabled = _isEmployeeMode;
        cbTietKT.Enabled = _isEmployeeMode;
        cbNhanVien.Enabled = _isEmployeeMode;
        cbTrangThai.Enabled = _isEmployeeMode;
        txtGhiChu.ReadOnly = !_isEmployeeMode;
        btnCapNhat.Visible = _isEmployeeMode;
        btnDoiLich.Visible = _isEmployeeMode;

        if (!_isEmployeeMode)
            lblSearchGiaoVien.Text = "Lớp học";

        dgvLich.DataSource = DemoData.GetLichPhongThucHanhTable();
    }

    private void dgvLich_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvLich.CurrentRow == null) return;
        var r = dgvLich.CurrentRow;
        txtMaLich.Text = r.Cells[colMaLichPhong.Name].Value?.ToString();
        txtLopMon.Text = r.Cells[colTenLop.Name].Value?.ToString();
        var st = r.Cells[colTrangThai.Name].Value?.ToString() ?? "";
        if (cbTrangThai.Items.Contains(st))
            cbTrangThai.SelectedItem = st;
    }
}
