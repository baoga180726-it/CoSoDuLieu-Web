namespace CoSoDuLieu.Views;

partial class UcBaoCaoThongKe
{
    private System.ComponentModel.IContainer components = null;

    protected override void Dispose(bool disposing)
    {
        if (disposing && (components != null))
        {
            components.Dispose();
        }
        base.Dispose(disposing);
    }

    #region Windows Form Designer generated code

    private void InitializeComponent()
    {
        this.tlpKpi = new System.Windows.Forms.TableLayoutPanel();
        this.pnlKpi1 = new System.Windows.Forms.Panel();
        this.lblKpi1Title = new System.Windows.Forms.Label();
        this.lblKpi1Value = new System.Windows.Forms.Label();
        this.pnlKpi2 = new System.Windows.Forms.Panel();
        this.lblKpi2Title = new System.Windows.Forms.Label();
        this.lblKpi2Value = new System.Windows.Forms.Label();
        this.pnlKpi3 = new System.Windows.Forms.Panel();
        this.lblKpi3Title = new System.Windows.Forms.Label();
        this.lblKpi3Value = new System.Windows.Forms.Label();
        this.pnlKpi4 = new System.Windows.Forms.Panel();
        this.lblKpi4Title = new System.Windows.Forms.Label();
        this.lblKpi4Value = new System.Windows.Forms.Label();
        this.gbFilter = new System.Windows.Forms.GroupBox();
        this.cbPhong = new System.Windows.Forms.ComboBox();
        this.lblPhong = new System.Windows.Forms.Label();
        this.dtDenNgay = new System.Windows.Forms.DateTimePicker();
        this.lblDenNgay = new System.Windows.Forms.Label();
        this.dtTuNgay = new System.Windows.Forms.DateTimePicker();
        this.lblTuNgay = new System.Windows.Forms.Label();
        this.cbNamHoc = new System.Windows.Forms.ComboBox();
        this.lblNamHoc = new System.Windows.Forms.Label();
        this.cbKy = new System.Windows.Forms.ComboBox();
        this.lblKy = new System.Windows.Forms.Label();
        this.tabThongKe = new System.Windows.Forms.TabControl();
        this.tpPhong = new System.Windows.Forms.TabPage();
        this.dgvTkPhong = new System.Windows.Forms.DataGridView();
        this.colP_MaPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colP_TenPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colP_SucChua = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colP_SoBuoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colP_DaSuDung = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colP_HuyDoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colP_TongTiet = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colP_TyLe = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.tpGiaoVien = new System.Windows.Forms.TabPage();
        this.dgvTkGiaoVien = new System.Windows.Forms.DataGridView();
        this.colGV_Ma = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGV_HoTen = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGV_BoMon = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGV_SoDon = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGV_SoBuoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGV_TongTiet = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.tpNhanVien = new System.Windows.Forms.TabPage();
        this.dgvTkNhanVien = new System.Windows.Forms.DataGridView();
        this.colNV_Ma = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNV_HoTen = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNV_TongBuoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNV_HoanThanh = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNV_ChuaDienRa = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.pnlBottom = new System.Windows.Forms.Panel();
        this.btnTongHop = new System.Windows.Forms.Button();
        this.btnXuatExcel = new System.Windows.Forms.Button();

        this.tlpKpi.SuspendLayout();
        this.pnlKpi1.SuspendLayout();
        this.pnlKpi2.SuspendLayout();
        this.pnlKpi3.SuspendLayout();
        this.pnlKpi4.SuspendLayout();
        this.gbFilter.SuspendLayout();
        this.tabThongKe.SuspendLayout();
        this.tpPhong.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvTkPhong)).BeginInit();
        this.tpGiaoVien.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvTkGiaoVien)).BeginInit();
        this.tpNhanVien.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvTkNhanVien)).BeginInit();
        this.pnlBottom.SuspendLayout();
        this.SuspendLayout();

        // tlpKpi
        this.tlpKpi.ColumnCount = 4;
        this.tlpKpi.ColumnStyles.Add(new System.Windows.Forms.ColumnStyle(System.Windows.Forms.SizeType.Percent, 25F));
        this.tlpKpi.ColumnStyles.Add(new System.Windows.Forms.ColumnStyle(System.Windows.Forms.SizeType.Percent, 25F));
        this.tlpKpi.ColumnStyles.Add(new System.Windows.Forms.ColumnStyle(System.Windows.Forms.SizeType.Percent, 25F));
        this.tlpKpi.ColumnStyles.Add(new System.Windows.Forms.ColumnStyle(System.Windows.Forms.SizeType.Percent, 25F));
        this.tlpKpi.Controls.Add(this.pnlKpi1, 0, 0);
        this.tlpKpi.Controls.Add(this.pnlKpi2, 1, 0);
        this.tlpKpi.Controls.Add(this.pnlKpi3, 2, 0);
        this.tlpKpi.Controls.Add(this.pnlKpi4, 3, 0);
        this.tlpKpi.Dock = System.Windows.Forms.DockStyle.Top;
        this.tlpKpi.Location = new System.Drawing.Point(10, 10);
        this.tlpKpi.Name = "tlpKpi";
        this.tlpKpi.Padding = new System.Windows.Forms.Padding(0, 0, 0, 6);
        this.tlpKpi.RowCount = 1;
        this.tlpKpi.RowStyles.Add(new System.Windows.Forms.RowStyle(System.Windows.Forms.SizeType.Percent, 100F));
        this.tlpKpi.Size = new System.Drawing.Size(980, 84);
        this.tlpKpi.TabIndex = 0;

        // KPI 1
        this.pnlKpi1.BackColor = System.Drawing.Color.FromArgb(14, 72, 168);
        this.pnlKpi1.Controls.Add(this.lblKpi1Title);
        this.pnlKpi1.Controls.Add(this.lblKpi1Value);
        this.pnlKpi1.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlKpi1.Margin = new System.Windows.Forms.Padding(5);
        this.pnlKpi1.Name = "pnlKpi1";
        this.pnlKpi1.Padding = new System.Windows.Forms.Padding(12, 8, 12, 8);

        this.lblKpi1Title.Dock = System.Windows.Forms.DockStyle.Fill;
        this.lblKpi1Title.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.lblKpi1Title.ForeColor = System.Drawing.Color.White;
        this.lblKpi1Title.Name = "lblKpi1Title";
        this.lblKpi1Title.Text = "Phòng thực hành sẵn sàng";

        this.lblKpi1Value.Dock = System.Windows.Forms.DockStyle.Bottom;
        this.lblKpi1Value.Font = new System.Drawing.Font("Times New Roman", 15F, System.Drawing.FontStyle.Bold);
        this.lblKpi1Value.ForeColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.lblKpi1Value.Name = "lblKpi1Value";
        this.lblKpi1Value.Size = new System.Drawing.Size(211, 28);
        this.lblKpi1Value.Text = "5 / 6 phòng";

        // KPI 2
        this.pnlKpi2.BackColor = System.Drawing.Color.FromArgb(14, 72, 168);
        this.pnlKpi2.Controls.Add(this.lblKpi2Title);
        this.pnlKpi2.Controls.Add(this.lblKpi2Value);
        this.pnlKpi2.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlKpi2.Margin = new System.Windows.Forms.Padding(5);
        this.pnlKpi2.Name = "pnlKpi2";
        this.pnlKpi2.Padding = new System.Windows.Forms.Padding(12, 8, 12, 8);

        this.lblKpi2Title.Dock = System.Windows.Forms.DockStyle.Fill;
        this.lblKpi2Title.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.lblKpi2Title.ForeColor = System.Drawing.Color.White;
        this.lblKpi2Title.Name = "lblKpi2Title";
        this.lblKpi2Title.Text = "Bản đăng ký chờ duyệt";

        this.lblKpi2Value.Dock = System.Windows.Forms.DockStyle.Bottom;
        this.lblKpi2Value.Font = new System.Drawing.Font("Times New Roman", 15F, System.Drawing.FontStyle.Bold);
        this.lblKpi2Value.ForeColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.lblKpi2Value.Name = "lblKpi2Value";
        this.lblKpi2Value.Size = new System.Drawing.Size(211, 28);
        this.lblKpi2Value.Text = "2 đơn";

        // KPI 3
        this.pnlKpi3.BackColor = System.Drawing.Color.FromArgb(14, 72, 168);
        this.pnlKpi3.Controls.Add(this.lblKpi3Title);
        this.pnlKpi3.Controls.Add(this.lblKpi3Value);
        this.pnlKpi3.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlKpi3.Margin = new System.Windows.Forms.Padding(5);
        this.pnlKpi3.Name = "pnlKpi3";
        this.pnlKpi3.Padding = new System.Windows.Forms.Padding(12, 8, 12, 8);

        this.lblKpi3Title.Dock = System.Windows.Forms.DockStyle.Fill;
        this.lblKpi3Title.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.lblKpi3Title.ForeColor = System.Drawing.Color.White;
        this.lblKpi3Title.Name = "lblKpi3Title";
        this.lblKpi3Title.Text = "Buổi thực hành kỳ này";

        this.lblKpi3Value.Dock = System.Windows.Forms.DockStyle.Bottom;
        this.lblKpi3Value.Font = new System.Drawing.Font("Times New Roman", 15F, System.Drawing.FontStyle.Bold);
        this.lblKpi3Value.ForeColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.lblKpi3Value.Name = "lblKpi3Value";
        this.lblKpi3Value.Size = new System.Drawing.Size(211, 28);
        this.lblKpi3Value.Text = "98 buổi";

        // KPI 4
        this.pnlKpi4.BackColor = System.Drawing.Color.FromArgb(14, 72, 168);
        this.pnlKpi4.Controls.Add(this.lblKpi4Title);
        this.pnlKpi4.Controls.Add(this.lblKpi4Value);
        this.pnlKpi4.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlKpi4.Margin = new System.Windows.Forms.Padding(5);
        this.pnlKpi4.Name = "pnlKpi4";
        this.pnlKpi4.Padding = new System.Windows.Forms.Padding(12, 8, 12, 8);

        this.lblKpi4Title.Dock = System.Windows.Forms.DockStyle.Fill;
        this.lblKpi4Title.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.lblKpi4Title.ForeColor = System.Drawing.Color.White;
        this.lblKpi4Title.Name = "lblKpi4Title";
        this.lblKpi4Title.Text = "Tỷ lệ sử dụng phòng TB";

        this.lblKpi4Value.Dock = System.Windows.Forms.DockStyle.Bottom;
        this.lblKpi4Value.Font = new System.Drawing.Font("Times New Roman", 15F, System.Drawing.FontStyle.Bold);
        this.lblKpi4Value.ForeColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.lblKpi4Value.Name = "lblKpi4Value";
        this.lblKpi4Value.Size = new System.Drawing.Size(211, 28);
        this.lblKpi4Value.Text = "65.4%";

        // gbFilter
        this.gbFilter.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbFilter.Controls.Add(this.cbPhong);
        this.gbFilter.Controls.Add(this.lblPhong);
        this.gbFilter.Controls.Add(this.dtDenNgay);
        this.gbFilter.Controls.Add(this.lblDenNgay);
        this.gbFilter.Controls.Add(this.dtTuNgay);
        this.gbFilter.Controls.Add(this.lblTuNgay);
        this.gbFilter.Controls.Add(this.cbNamHoc);
        this.gbFilter.Controls.Add(this.lblNamHoc);
        this.gbFilter.Controls.Add(this.cbKy);
        this.gbFilter.Controls.Add(this.lblKy);
        this.gbFilter.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbFilter.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbFilter.ForeColor = System.Drawing.Color.White;
        this.gbFilter.Location = new System.Drawing.Point(10, 94);
        this.gbFilter.Name = "gbFilter";
        this.gbFilter.Size = new System.Drawing.Size(980, 72);
        this.gbFilter.TabIndex = 1;
        this.gbFilter.TabStop = false;
        this.gbFilter.Text = "Bộ Lọc Báo Cáo Thống Kê";

        this.lblKy.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblKy.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblKy.Location = new System.Drawing.Point(14, 30);
        this.lblKy.Name = "lblKy";
        this.lblKy.Size = new System.Drawing.Size(80, 23);
        this.lblKy.Text = "Kỳ thống kê";

        this.cbKy.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbKy.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbKy.Items.AddRange(new object[] { "Theo tháng", "Theo ngày", "Theo tuần", "Theo học kỳ" });
        this.cbKy.Location = new System.Drawing.Point(96, 28);
        this.cbKy.Name = "cbKy";
        this.cbKy.Size = new System.Drawing.Size(116, 24);

        this.lblNamHoc.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNamHoc.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNamHoc.Location = new System.Drawing.Point(224, 30);
        this.lblNamHoc.Name = "lblNamHoc";
        this.lblNamHoc.Size = new System.Drawing.Size(64, 23);
        this.lblNamHoc.Text = "Năm học";

        this.cbNamHoc.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbNamHoc.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbNamHoc.Items.AddRange(new object[] { "2025-2026", "2024-2025" });
        this.cbNamHoc.Location = new System.Drawing.Point(290, 28);
        this.cbNamHoc.Name = "cbNamHoc";
        this.cbNamHoc.Size = new System.Drawing.Size(106, 24);

        this.lblTuNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTuNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTuNgay.Location = new System.Drawing.Point(408, 30);
        this.lblTuNgay.Name = "lblTuNgay";
        this.lblTuNgay.Size = new System.Drawing.Size(58, 23);
        this.lblTuNgay.Text = "Từ ngày";

        this.dtTuNgay.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtTuNgay.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtTuNgay.Location = new System.Drawing.Point(468, 28);
        this.dtTuNgay.Name = "dtTuNgay";
        this.dtTuNgay.Size = new System.Drawing.Size(112, 23);

        this.lblDenNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblDenNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblDenNgay.Location = new System.Drawing.Point(592, 30);
        this.lblDenNgay.Name = "lblDenNgay";
        this.lblDenNgay.Size = new System.Drawing.Size(64, 23);
        this.lblDenNgay.Text = "Đến ngày";

        this.dtDenNgay.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtDenNgay.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtDenNgay.Location = new System.Drawing.Point(660, 28);
        this.dtDenNgay.Name = "dtDenNgay";
        this.dtDenNgay.Size = new System.Drawing.Size(112, 23);

        this.lblPhong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblPhong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblPhong.Location = new System.Drawing.Point(784, 30);
        this.lblPhong.Name = "lblPhong";
        this.lblPhong.Size = new System.Drawing.Size(68, 23);
        this.lblPhong.Text = "Phòng TH";

        this.cbPhong.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbPhong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbPhong.Items.AddRange(new object[] { "Tất cả", "PH01", "PH02", "PH03", "PH05", "PH06" });
        this.cbPhong.Location = new System.Drawing.Point(856, 28);
        this.cbPhong.Name = "cbPhong";
        this.cbPhong.Size = new System.Drawing.Size(108, 24);

        // pnlBottom
        this.pnlBottom.Controls.Add(this.btnTongHop);
        this.pnlBottom.Controls.Add(this.btnXuatExcel);
        this.pnlBottom.Dock = System.Windows.Forms.DockStyle.Bottom;
        this.pnlBottom.Location = new System.Drawing.Point(10, 544);
        this.pnlBottom.Name = "pnlBottom";
        this.pnlBottom.Size = new System.Drawing.Size(980, 46);
        this.pnlBottom.TabIndex = 3;

        this.btnTongHop.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
        this.btnTongHop.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnTongHop.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnTongHop.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnTongHop.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnTongHop.Location = new System.Drawing.Point(650, 8);
        this.btnTongHop.Name = "btnTongHop";
        this.btnTongHop.Size = new System.Drawing.Size(140, 34);
        this.btnTongHop.Text = "Tổng hợp lại";
        this.btnTongHop.UseVisualStyleBackColor = false;

        this.btnXuatExcel.Anchor = ((System.Windows.Forms.AnchorStyles)((System.Windows.Forms.AnchorStyles.Top | System.Windows.Forms.AnchorStyles.Right)));
        this.btnXuatExcel.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnXuatExcel.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnXuatExcel.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnXuatExcel.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnXuatExcel.Location = new System.Drawing.Point(800, 8);
        this.btnXuatExcel.Name = "btnXuatExcel";
        this.btnXuatExcel.Size = new System.Drawing.Size(176, 34);
        this.btnXuatExcel.Text = "Xuất báo cáo Excel";
        this.btnXuatExcel.UseVisualStyleBackColor = false;

        // tabThongKe
        this.tabThongKe.Controls.Add(this.tpPhong);
        this.tabThongKe.Controls.Add(this.tpGiaoVien);
        this.tabThongKe.Controls.Add(this.tpNhanVien);
        this.tabThongKe.Dock = System.Windows.Forms.DockStyle.Fill;
        this.tabThongKe.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.tabThongKe.Location = new System.Drawing.Point(10, 166);
        this.tabThongKe.Name = "tabThongKe";
        this.tabThongKe.SelectedIndex = 0;
        this.tabThongKe.Size = new System.Drawing.Size(980, 378);
        this.tabThongKe.TabIndex = 2;

        // Tab Phòng
        this.tpPhong.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.tpPhong.Controls.Add(this.dgvTkPhong);
        this.tpPhong.Name = "tpPhong";
        this.tpPhong.Text = "Tỷ Lệ Sử Dụng Phòng (vw_ThongKeSuDungPhong)";

        this.dgvTkPhong.AllowUserToAddRows = false;
        this.dgvTkPhong.AllowUserToDeleteRows = false;
        this.dgvTkPhong.AutoGenerateColumns = false;
        this.dgvTkPhong.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvTkPhong.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvTkPhong.ColumnHeadersHeight = 32;
        this.dgvTkPhong.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colP_MaPhong,
            this.colP_TenPhong,
            this.colP_SucChua,
            this.colP_SoBuoi,
            this.colP_DaSuDung,
            this.colP_HuyDoi,
            this.colP_TongTiet,
            this.colP_TyLe
        });
        this.dgvTkPhong.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvTkPhong.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvTkPhong.Name = "dgvTkPhong";
        this.dgvTkPhong.ReadOnly = true;
        this.dgvTkPhong.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;

        this.colP_MaPhong.DataPropertyName = "MaPhong";
        this.colP_MaPhong.HeaderText = "MaPhong";
        this.colP_MaPhong.Name = "colP_MaPhong";
        this.colP_TenPhong.DataPropertyName = "TenPhong";
        this.colP_TenPhong.HeaderText = "TenPhong";
        this.colP_TenPhong.Name = "colP_TenPhong";
        this.colP_SucChua.DataPropertyName = "SucChua";
        this.colP_SucChua.HeaderText = "SucChua";
        this.colP_SucChua.Name = "colP_SucChua";
        this.colP_SoBuoi.DataPropertyName = "SoBuoiDaXep";
        this.colP_SoBuoi.HeaderText = "SoBuoiDaXep";
        this.colP_SoBuoi.Name = "colP_SoBuoi";
        this.colP_DaSuDung.DataPropertyName = "DaSuDung";
        this.colP_DaSuDung.HeaderText = "DaSuDung";
        this.colP_DaSuDung.Name = "colP_DaSuDung";
        this.colP_HuyDoi.DataPropertyName = "HuyDoi";
        this.colP_HuyDoi.HeaderText = "HuyDoi";
        this.colP_HuyDoi.Name = "colP_HuyDoi";
        this.colP_TongTiet.DataPropertyName = "TongSoTiet";
        this.colP_TongTiet.HeaderText = "TongSoTiet";
        this.colP_TongTiet.Name = "colP_TongTiet";
        this.colP_TyLe.DataPropertyName = "TyLeSuDung";
        this.colP_TyLe.HeaderText = "TyLeSuDung";
        this.colP_TyLe.Name = "colP_TyLe";

        // Tab Giáo viên
        this.tpGiaoVien.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.tpGiaoVien.Controls.Add(this.dgvTkGiaoVien);
        this.tpGiaoVien.Name = "tpGiaoVien";
        this.tpGiaoVien.Text = "Khối Lượng Giảng Dạy Giáo Viên";

        this.dgvTkGiaoVien.AllowUserToAddRows = false;
        this.dgvTkGiaoVien.AllowUserToDeleteRows = false;
        this.dgvTkGiaoVien.AutoGenerateColumns = false;
        this.dgvTkGiaoVien.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvTkGiaoVien.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvTkGiaoVien.ColumnHeadersHeight = 32;
        this.dgvTkGiaoVien.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colGV_Ma,
            this.colGV_HoTen,
            this.colGV_BoMon,
            this.colGV_SoDon,
            this.colGV_SoBuoi,
            this.colGV_TongTiet
        });
        this.dgvTkGiaoVien.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvTkGiaoVien.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvTkGiaoVien.Name = "dgvTkGiaoVien";
        this.dgvTkGiaoVien.ReadOnly = true;
        this.dgvTkGiaoVien.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;

        this.colGV_Ma.DataPropertyName = "MaGiaoVien";
        this.colGV_Ma.HeaderText = "MaGiaoVien";
        this.colGV_Ma.Name = "colGV_Ma";
        this.colGV_HoTen.DataPropertyName = "HoTen";
        this.colGV_HoTen.HeaderText = "HoTen";
        this.colGV_HoTen.Name = "colGV_HoTen";
        this.colGV_BoMon.DataPropertyName = "TenBoMon";
        this.colGV_BoMon.HeaderText = "TenBoMon";
        this.colGV_BoMon.Name = "colGV_BoMon";
        this.colGV_SoDon.DataPropertyName = "SoDonDangKy";
        this.colGV_SoDon.HeaderText = "SoDonDangKy";
        this.colGV_SoDon.Name = "colGV_SoDon";
        this.colGV_SoBuoi.DataPropertyName = "SoBuoiThucHanh";
        this.colGV_SoBuoi.HeaderText = "SoBuoiThucHanh";
        this.colGV_SoBuoi.Name = "colGV_SoBuoi";
        this.colGV_TongTiet.DataPropertyName = "TongSoTiet";
        this.colGV_TongTiet.HeaderText = "TongSoTiet";
        this.colGV_TongTiet.Name = "colGV_TongTiet";

        // Tab Nhân viên
        this.tpNhanVien.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.tpNhanVien.Controls.Add(this.dgvTkNhanVien);
        this.tpNhanVien.Name = "tpNhanVien";
        this.tpNhanVien.Text = "Số Buổi Phụ Trách Nhân Viên";

        this.dgvTkNhanVien.AllowUserToAddRows = false;
        this.dgvTkNhanVien.AllowUserToDeleteRows = false;
        this.dgvTkNhanVien.AutoGenerateColumns = false;
        this.dgvTkNhanVien.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvTkNhanVien.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvTkNhanVien.ColumnHeadersHeight = 32;
        this.dgvTkNhanVien.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colNV_Ma,
            this.colNV_HoTen,
            this.colNV_TongBuoi,
            this.colNV_HoanThanh,
            this.colNV_ChuaDienRa
        });
        this.dgvTkNhanVien.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvTkNhanVien.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvTkNhanVien.Name = "dgvTkNhanVien";
        this.dgvTkNhanVien.ReadOnly = true;
        this.dgvTkNhanVien.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;

        this.colNV_Ma.DataPropertyName = "MaNhanVien";
        this.colNV_Ma.HeaderText = "MaNhanVien";
        this.colNV_Ma.Name = "colNV_Ma";
        this.colNV_HoTen.DataPropertyName = "HoTen";
        this.colNV_HoTen.HeaderText = "HoTen";
        this.colNV_HoTen.Name = "colNV_HoTen";
        this.colNV_TongBuoi.DataPropertyName = "TongBuoiPhuTrach";
        this.colNV_TongBuoi.HeaderText = "TongBuoiPhuTrach";
        this.colNV_TongBuoi.Name = "colNV_TongBuoi";
        this.colNV_HoanThanh.DataPropertyName = "DaHoanThanh";
        this.colNV_HoanThanh.HeaderText = "DaHoanThanh";
        this.colNV_HoanThanh.Name = "colNV_HoanThanh";
        this.colNV_ChuaDienRa.DataPropertyName = "ChuaDienRa";
        this.colNV_ChuaDienRa.HeaderText = "ChuaDienRa";
        this.colNV_ChuaDienRa.Name = "colNV_ChuaDienRa";

        // UcBaoCaoThongKe
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.tabThongKe);
        this.Controls.Add(this.pnlBottom);
        this.Controls.Add(this.gbFilter);
        this.Controls.Add(this.tlpKpi);
        this.Name = "UcBaoCaoThongKe";
        this.Padding = new System.Windows.Forms.Padding(10);
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcBaoCaoThongKe_Load);

        this.tlpKpi.ResumeLayout(false);
        this.pnlKpi1.ResumeLayout(false);
        this.pnlKpi2.ResumeLayout(false);
        this.pnlKpi3.ResumeLayout(false);
        this.pnlKpi4.ResumeLayout(false);
        this.gbFilter.ResumeLayout(false);
        this.tabThongKe.ResumeLayout(false);
        this.tpPhong.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvTkPhong)).EndInit();
        this.tpGiaoVien.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvTkGiaoVien)).EndInit();
        this.tpNhanVien.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvTkNhanVien)).EndInit();
        this.pnlBottom.ResumeLayout(false);
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.TableLayoutPanel tlpKpi;
    private System.Windows.Forms.Panel pnlKpi1;
    private System.Windows.Forms.Label lblKpi1Title;
    private System.Windows.Forms.Label lblKpi1Value;
    private System.Windows.Forms.Panel pnlKpi2;
    private System.Windows.Forms.Label lblKpi2Title;
    private System.Windows.Forms.Label lblKpi2Value;
    private System.Windows.Forms.Panel pnlKpi3;
    private System.Windows.Forms.Label lblKpi3Title;
    private System.Windows.Forms.Label lblKpi3Value;
    private System.Windows.Forms.Panel pnlKpi4;
    private System.Windows.Forms.Label lblKpi4Title;
    private System.Windows.Forms.Label lblKpi4Value;
    private System.Windows.Forms.GroupBox gbFilter;
    private System.Windows.Forms.Label lblKy;
    private System.Windows.Forms.ComboBox cbKy;
    private System.Windows.Forms.Label lblNamHoc;
    private System.Windows.Forms.ComboBox cbNamHoc;
    private System.Windows.Forms.Label lblTuNgay;
    private System.Windows.Forms.DateTimePicker dtTuNgay;
    private System.Windows.Forms.Label lblDenNgay;
    private System.Windows.Forms.DateTimePicker dtDenNgay;
    private System.Windows.Forms.Label lblPhong;
    private System.Windows.Forms.ComboBox cbPhong;
    private System.Windows.Forms.Panel pnlBottom;
    private System.Windows.Forms.Button btnTongHop;
    private System.Windows.Forms.Button btnXuatExcel;
    private System.Windows.Forms.TabControl tabThongKe;
    private System.Windows.Forms.TabPage tpPhong;
    private System.Windows.Forms.DataGridView dgvTkPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_MaPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_TenPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_SucChua;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_SoBuoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_DaSuDung;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_HuyDoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_TongTiet;
    private System.Windows.Forms.DataGridViewTextBoxColumn colP_TyLe;
    private System.Windows.Forms.TabPage tpGiaoVien;
    private System.Windows.Forms.DataGridView dgvTkGiaoVien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGV_Ma;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGV_HoTen;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGV_BoMon;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGV_SoDon;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGV_SoBuoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGV_TongTiet;
    private System.Windows.Forms.TabPage tpNhanVien;
    private System.Windows.Forms.DataGridView dgvTkNhanVien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNV_Ma;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNV_HoTen;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNV_TongBuoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNV_HoanThanh;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNV_ChuaDienRa;
}
