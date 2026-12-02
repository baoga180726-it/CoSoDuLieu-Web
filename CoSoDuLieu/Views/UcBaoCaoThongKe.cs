using CoSoDuLieu.Models;
using CoSoDuLieu.UI;

namespace CoSoDuLieu.Views;

public partial class UcBaoCaoThongKe : UserControl
{
    public UcBaoCaoThongKe()
    {
        InitializeComponent();
    }

    private void UcBaoCaoThongKe_Load(object? sender, EventArgs e)
    {
        if (UiFactory.IsDesignMode(this)) return;

        cbKy.SelectedIndex = 0;
        cbNamHoc.SelectedIndex = 0;
        cbPhong.SelectedIndex = 0;

        dgvTkPhong.DataSource = DemoData.GetThongKePhongTable();
        dgvTkGiaoVien.DataSource = DemoData.GetThongKeGiaoVienTable();
        dgvTkNhanVien.DataSource = DemoData.GetThongKeNhanVienTable();
    }
}
