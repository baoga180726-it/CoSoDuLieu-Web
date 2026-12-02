using System.Data;
using System.Reflection;
using System.Windows.Forms;
using CoSoDuLieu.Forms;
using CoSoDuLieu.Models;
using CoSoDuLieu.Views;

namespace CoSoDuLieu.Tests;

public class WinFormsDesignerAndUiTests
{
    private static string FindRepoRoot()
    {
        var dir = new DirectoryInfo(AppContext.BaseDirectory);
        while (dir != null)
        {
            if (File.Exists(Path.Combine(dir.FullName, "CoSoDuLieu.sln")))
                return dir.FullName;
            dir = dir.Parent;
        }
        throw new DirectoryNotFoundException("Không tìm thấy thư mục gốc chứa CoSoDuLieu.sln");
    }

    private static void RunInSta(Action action)
    {
        Exception? captured = null;
        var thread = new Thread(() =>
        {
            try
            {
                Application.SetHighDpiMode(HighDpiMode.SystemAware);
                action();
            }
            catch (Exception ex)
            {
                captured = ex;
            }
        });
        thread.SetApartmentState(ApartmentState.STA);
        thread.Start();
        thread.Join();

        if (captured != null)
            throw new Exception("STA UI test failed", captured);
    }

    private static IEnumerable<Control> GetAllDescendants(Control root)
    {
        foreach (Control child in root.Controls)
        {
            yield return child;
            foreach (var grandChild in GetAllDescendants(child))
                yield return grandChild;
        }
    }

    private static void ForceCreateAndLoad(Control control)
    {
        if (control is Form form)
        {
            form.ShowInTaskbar = false;
            form.Opacity = 0;
            form.Show();
            Application.DoEvents();
            form.Close();
            return;
        }

        using var host = new Form
        {
            ShowInTaskbar = false,
            Opacity = 0,
            Size = new Size(1100, 700)
        };
        control.Dock = DockStyle.Fill;
        host.Controls.Add(control);
        host.Show();
        Application.DoEvents();
        host.Close();
    }

    public static IEnumerable<object[]> AllUiTypes()
    {
        yield return new object[] { typeof(FrmLogin) };
        yield return new object[] { typeof(FrmMain) };
        yield return new object[] { typeof(UcHoSo) };
        yield return new object[] { typeof(UcDatLich) };
        yield return new object[] { typeof(UcBanDangKy) };
        yield return new object[] { typeof(UcXepLich) };
        yield return new object[] { typeof(UcXemLich) };
        yield return new object[] { typeof(UcPhongThucHanh) };
        yield return new object[] { typeof(UcLichSuThayDoi) };
        yield return new object[] { typeof(UcDuyetLich) };
        yield return new object[] { typeof(UcQuanLyGiaoVien) };
        yield return new object[] { typeof(UcQuanLyNhanVien) };
        yield return new object[] { typeof(UcQuanLyTaiKhoan) };
        yield return new object[] { typeof(UcDanhMuc) };
        yield return new object[] { typeof(UcBaoCaoThongKe) };
    }

    [Theory]
    [MemberData(nameof(AllUiTypes))]
    public void EveryFormAndUserControl_HasParameterlessConstructor_AndMatchingDesignerFile(Type uiType)
    {
        // WinForms Designer bắt buộc mọi Form/UserControl phải có constructor không tham số
        var ctor = uiType.GetConstructor(Type.EmptyTypes);
        Assert.NotNull(ctor);

        var root = FindRepoRoot();
        var subFolder = typeof(Form).IsAssignableFrom(uiType) ? "Forms" : "Views";
        var csPath = Path.Combine(root, "CoSoDuLieu", subFolder, $"{uiType.Name}.cs");
        var designerPath = Path.Combine(root, "CoSoDuLieu", subFolder, $"{uiType.Name}.Designer.cs");

        Assert.True(File.Exists(csPath), $"Thiếu file {csPath}");
        Assert.True(File.Exists(designerPath), $"Thiếu file {designerPath}");

        var designerCode = File.ReadAllText(designerPath);
        Assert.Contains($"partial class {uiType.Name}", designerCode);
        Assert.Contains("private void InitializeComponent()", designerCode);
        Assert.Contains("#region Windows Form Designer generated code", designerCode);

        // Không được gọi helper ngoài hay DemoData trong Designer.cs để Visual Studio Designer mở được [Design]
        Assert.DoesNotContain("UiFactory.", designerCode);
        Assert.DoesNotContain("Theme.", designerCode);
        Assert.DoesNotContain("DemoData.", designerCode);
    }

    [Theory]
    [MemberData(nameof(AllUiTypes))]
    public void EveryFormAndUserControl_RendersWithoutErrors_AndDataGridColumnsBindCorrectly(Type uiType)
    {
        RunInSta(() =>
        {
            using var control = (Control)Activator.CreateInstance(uiType)!;
            ForceCreateAndLoad(control);

            var grids = GetAllDescendants(control).OfType<DataGridView>().ToList();
            foreach (var grid in grids)
            {
                Assert.True(grid.Columns.Count > 0, $"{uiType.Name}.{grid.Name} chưa khai báo cột trong Designer.");
                Assert.True(grid.DataSource is DataTable, $"{uiType.Name}.{grid.Name} chưa được nạp DataTable mẫu.");

                var table = (DataTable)grid.DataSource!;
                Assert.True(table.Rows.Count > 0, $"{uiType.Name}.{grid.Name} không có dòng dữ liệu mẫu.");

                foreach (DataGridViewColumn col in grid.Columns)
                {
                    if (!string.IsNullOrEmpty(col.DataPropertyName))
                    {
                        Assert.True(
                            table.Columns.Contains(col.DataPropertyName),
                            $"{uiType.Name}.{grid.Name} cột '{col.Name}' trỏ DataPropertyName='{col.DataPropertyName}' không tồn tại trong DataTable.");
                    }
                }
            }
        });
    }

    [Theory]
    [InlineData(UserRole.GiaoVien, 5)]
    [InlineData(UserRole.NhanVien, 5)]
    [InlineData(UserRole.TruongTrungTam, 9)]
    public void MainForm_SwitchesAllRoleMenusCleanly(UserRole role, int expectedMenuCount)
    {
        RunInSta(() =>
        {
            using var main = new FrmMain(DemoData.GetSessionForRole(role));
            main.ShowInTaskbar = false;
            main.Opacity = 0;
            main.Show();
            Application.DoEvents();

            var pnlMenu = GetAllDescendants(main).OfType<Panel>().First(p => p.Name == "pnlMenu");
            var menuButtons = pnlMenu.Controls.OfType<Button>().ToList();
            Assert.Equal(expectedMenuCount, menuButtons.Count);

            for (int i = 0; i < menuButtons.Count; i++)
            {
                main.SelectMenu(i);
                Application.DoEvents();
                var pnlContent = GetAllDescendants(main).OfType<Panel>().First(p => p.Name == "pnlContent");
                Assert.Single(pnlContent.Controls);
            }

            main.Close();
        });
    }

    [Fact]
    public void DemoData_MatchesChapter1TablesAndPrimaryKeys()
    {
        Assert.True(DemoData.GetBoMonTable().Columns.Contains("MaBoMon"));
        Assert.True(DemoData.GetMonHocTable().Columns.Contains("MaMonHoc"));
        Assert.True(DemoData.GetLopHocTable().Columns.Contains("MaLop"));
        Assert.True(DemoData.GetPhongThucHanhTable().Columns.Contains("MaPhong"));
        Assert.True(DemoData.GetGiaoVienTable().Columns.Contains("MaGiaoVien"));
        Assert.True(DemoData.GetNhanVienTable().Columns.Contains("MaNhanVien"));
        Assert.True(DemoData.GetTaiKhoanTable().Columns.Contains("MaTaiKhoan"));
        Assert.True(DemoData.GetBanDangKyTable().Columns.Contains("MaDangKy"));
        Assert.True(DemoData.GetLichPhongThucHanhTable().Columns.Contains("MaLichPhong"));
        Assert.True(DemoData.GetLichSuThayDoiTable().Columns.Contains("MaLichSu"));
    }
}
