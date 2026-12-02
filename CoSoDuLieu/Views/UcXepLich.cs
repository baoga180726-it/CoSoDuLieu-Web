using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcXepLich : UserControl
{
    public UcXepLich()
    {
        InitializeComponent();
    }

    private void UcXepLich_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbSearchMaDK.SelectedIndex = 0;
        cbSearchGV.SelectedIndex = 0;
        cbSearchTrangThai.SelectedIndex = 0;
        cbPhong.SelectedIndex = 0;
        cbNhanVien.SelectedIndex = 0;
        cbTietBD.SelectedIndex = 0;
        cbTietKT.SelectedIndex = 2;

        dgvBanDangKy.DataSource = DemoData.GetBanDangKyTable();
        dgvLichChiTiet.DataSource = DemoData.GetLichPhongThucHanhTable();
    }

    private void dgvBanDangKy_SelectionChanged(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this) || dgvBanDangKy.CurrentRow == null) return;
        var r = dgvBanDangKy.CurrentRow;
        txtMaDK.Text = r.Cells[colMaDangKy.Name].Value?.ToString();
        txtLopQuanSo.Text = $"{r.Cells[colTenLop.Name].Value} ({r.Cells[colQuanSo.Name].Value} SV)";
    }

    private void btnKiemTra_Click(object? sender, EventArgs e)
    {
        txtKetQuaKiemTra.Text = "Hợp lệ: Phòng sẵn sàng, đủ sức chứa, không trùng tiết.";
    }
}
