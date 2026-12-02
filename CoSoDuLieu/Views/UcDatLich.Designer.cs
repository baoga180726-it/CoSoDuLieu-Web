namespace CoSoDuLieu.Views;

partial class UcDatLich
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
        this.gbSearch = new System.Windows.Forms.GroupBox();
        this.cbSearchTrangThai = new System.Windows.Forms.ComboBox();
        this.lblSearchTrangThai = new System.Windows.Forms.Label();
        this.cbSearchMon = new System.Windows.Forms.ComboBox();
        this.lblSearchMon = new System.Windows.Forms.Label();
        this.cbSearchMaDK = new System.Windows.Forms.ComboBox();
        this.lblSearchMaDK = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvBanDangKy = new System.Windows.Forms.DataGridView();
        this.colMaDangKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNamHoc = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colHocKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenMonHoc = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colThu = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTiet = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTongSoBuoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTrangThai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnGui = new System.Windows.Forms.Button();
        this.btnHuy = new System.Windows.Forms.Button();
        this.btnSua = new System.Windows.Forms.Button();
        this.btnThem = new System.Windows.Forms.Button();
        this.txtTrangThai = new System.Windows.Forms.TextBox();
        this.lblTrangThai = new System.Windows.Forms.Label();
        this.txtTongSoBuoi = new System.Windows.Forms.TextBox();
        this.lblTongSoBuoi = new System.Windows.Forms.Label();
        this.cbTietKT = new System.Windows.Forms.ComboBox();
        this.lblDenTiet = new System.Windows.Forms.Label();
        this.cbTietBD = new System.Windows.Forms.ComboBox();
        this.lblTiet = new System.Windows.Forms.Label();
        this.dtNgayKT = new System.Windows.Forms.DateTimePicker();
        this.lblDenNgay = new System.Windows.Forms.Label();
        this.dtNgayBD = new System.Windows.Forms.DateTimePicker();
        this.lblNgay = new System.Windows.Forms.Label();
        this.cbThu = new System.Windows.Forms.ComboBox();
        this.lblThu = new System.Windows.Forms.Label();
        this.cbMonHoc = new System.Windows.Forms.ComboBox();
        this.lblMonHoc = new System.Windows.Forms.Label();
        this.cbLop = new System.Windows.Forms.ComboBox();
        this.lblLop = new System.Windows.Forms.Label();
        this.txtHocKy = new System.Windows.Forms.TextBox();
        this.lblHocKy = new System.Windows.Forms.Label();
        this.txtNamHoc = new System.Windows.Forms.TextBox();
        this.lblNamHoc = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvBanDangKy)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.cbSearchTrangThai);
        this.gbSearch.Controls.Add(this.lblSearchTrangThai);
        this.gbSearch.Controls.Add(this.cbSearchMon);
        this.gbSearch.Controls.Add(this.lblSearchMon);
        this.gbSearch.Controls.Add(this.cbSearchMaDK);
        this.gbSearch.Controls.Add(this.lblSearchMaDK);
        this.gbSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbSearch.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbSearch.ForeColor = System.Drawing.Color.White;
        this.gbSearch.Location = new System.Drawing.Point(0, 0);
        this.gbSearch.Name = "gbSearch";
        this.gbSearch.Size = new System.Drawing.Size(1000, 74);
        this.gbSearch.TabIndex = 0;
        this.gbSearch.TabStop = false;
        this.gbSearch.Text = "Tìm Kiếm";

        this.lblSearchMaDK.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchMaDK.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchMaDK.Location = new System.Drawing.Point(18, 32);
        this.lblSearchMaDK.Name = "lblSearchMaDK";
        this.lblSearchMaDK.Size = new System.Drawing.Size(85, 23);
        this.lblSearchMaDK.TabIndex = 0;
        this.lblSearchMaDK.Text = "Mã đăng ký";

        this.cbSearchMaDK.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchMaDK.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchMaDK.Items.AddRange(new object[] { "Tất cả", "BDK001", "BDK002", "BDK005" });
        this.cbSearchMaDK.Location = new System.Drawing.Point(108, 30);
        this.cbSearchMaDK.Name = "cbSearchMaDK";
        this.cbSearchMaDK.Size = new System.Drawing.Size(120, 24);
        this.cbSearchMaDK.TabIndex = 1;

        this.lblSearchMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchMon.Location = new System.Drawing.Point(252, 32);
        this.lblSearchMon.Name = "lblSearchMon";
        this.lblSearchMon.Size = new System.Drawing.Size(68, 23);
        this.lblSearchMon.TabIndex = 2;
        this.lblSearchMon.Text = "Môn học";

        this.cbSearchMon.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchMon.Items.AddRange(new object[] { "Tất cả", "Cơ sở dữ liệu", "Lập trình C++", "Thiết kế web" });
        this.cbSearchMon.Location = new System.Drawing.Point(324, 30);
        this.cbSearchMon.Name = "cbSearchMon";
        this.cbSearchMon.Size = new System.Drawing.Size(170, 24);
        this.cbSearchMon.TabIndex = 3;

        this.lblSearchTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTrangThai.Location = new System.Drawing.Point(518, 32);
        this.lblSearchTrangThai.Name = "lblSearchTrangThai";
        this.lblSearchTrangThai.Size = new System.Drawing.Size(76, 23);
        this.lblSearchTrangThai.TabIndex = 4;
        this.lblSearchTrangThai.Text = "Trạng thái";

        this.cbSearchTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTrangThai.Items.AddRange(new object[] { "Tất cả", "Chờ duyệt (0)", "Đã duyệt (1)", "Từ chối (2)", "Đã hủy (3)" });
        this.cbSearchTrangThai.Location = new System.Drawing.Point(598, 30);
        this.cbSearchTrangThai.Name = "cbSearchTrangThai";
        this.cbSearchTrangThai.Size = new System.Drawing.Size(150, 24);
        this.cbSearchTrangThai.TabIndex = 5;

        // pnlMain
        this.pnlMain.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.pnlMain.Controls.Add(this.pnlGridHost);
        this.pnlMain.Controls.Add(this.gbInfo);
        this.pnlMain.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlMain.Location = new System.Drawing.Point(0, 74);
        this.pnlMain.Name = "pnlMain";
        this.pnlMain.Padding = new System.Windows.Forms.Padding(10);
        this.pnlMain.Size = new System.Drawing.Size(1000, 526);
        this.pnlMain.TabIndex = 1;

        // pnlGridHost
        this.pnlGridHost.Controls.Add(this.dgvBanDangKy);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(615, 506);
        this.pnlGridHost.TabIndex = 0;

        // dgvBanDangKy
        this.dgvBanDangKy.AllowUserToAddRows = false;
        this.dgvBanDangKy.AllowUserToDeleteRows = false;
        this.dgvBanDangKy.AutoGenerateColumns = false;
        this.dgvBanDangKy.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvBanDangKy.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvBanDangKy.ColumnHeadersHeight = 32;
        this.dgvBanDangKy.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaDangKy,
            this.colNamHoc,
            this.colHocKy,
            this.colTenLop,
            this.colTenMonHoc,
            this.colThu,
            this.colTiet,
            this.colTongSoBuoi,
            this.colTrangThai
        });
        this.dgvBanDangKy.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvBanDangKy.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvBanDangKy.Location = new System.Drawing.Point(0, 6);
        this.dgvBanDangKy.MultiSelect = false;
        this.dgvBanDangKy.Name = "dgvBanDangKy";
        this.dgvBanDangKy.ReadOnly = true;
        this.dgvBanDangKy.RowHeadersWidth = 26;
        this.dgvBanDangKy.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvBanDangKy.Size = new System.Drawing.Size(605, 500);
        this.dgvBanDangKy.TabIndex = 0;
        this.dgvBanDangKy.SelectionChanged += new System.EventHandler(this.dgvBanDangKy_SelectionChanged);

        this.colMaDangKy.DataPropertyName = "MaDangKy";
        this.colMaDangKy.HeaderText = "MaDangKy";
        this.colMaDangKy.Name = "colMaDangKy";
        this.colMaDangKy.ReadOnly = true;

        this.colNamHoc.DataPropertyName = "NamHoc";
        this.colNamHoc.HeaderText = "NamHoc";
        this.colNamHoc.Name = "colNamHoc";
        this.colNamHoc.ReadOnly = true;

        this.colHocKy.DataPropertyName = "HocKy";
        this.colHocKy.HeaderText = "HocKy";
        this.colHocKy.Name = "colHocKy";
        this.colHocKy.ReadOnly = true;

        this.colTenLop.DataPropertyName = "TenLop";
        this.colTenLop.HeaderText = "TenLop";
        this.colTenLop.Name = "colTenLop";
        this.colTenLop.ReadOnly = true;

        this.colTenMonHoc.DataPropertyName = "TenMonHoc";
        this.colTenMonHoc.HeaderText = "TenMonHoc";
        this.colTenMonHoc.Name = "colTenMonHoc";
        this.colTenMonHoc.ReadOnly = true;

        this.colThu.DataPropertyName = "ThuTrongTuan";
        this.colThu.HeaderText = "Thu";
        this.colThu.Name = "colThu";
        this.colThu.ReadOnly = true;

        this.colTiet.DataPropertyName = "TietMongMuon";
        this.colTiet.HeaderText = "Tiet";
        this.colTiet.Name = "colTiet";
        this.colTiet.ReadOnly = true;

        this.colTongSoBuoi.DataPropertyName = "TongSoBuoi";
        this.colTongSoBuoi.HeaderText = "SoBuoi";
        this.colTongSoBuoi.Name = "colTongSoBuoi";
        this.colTongSoBuoi.ReadOnly = true;

        this.colTrangThai.DataPropertyName = "TrangThai";
        this.colTrangThai.HeaderText = "TrangThai";
        this.colTrangThai.Name = "colTrangThai";
        this.colTrangThai.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnGui);
        this.gbInfo.Controls.Add(this.btnHuy);
        this.gbInfo.Controls.Add(this.btnSua);
        this.gbInfo.Controls.Add(this.btnThem);
        this.gbInfo.Controls.Add(this.txtTrangThai);
        this.gbInfo.Controls.Add(this.lblTrangThai);
        this.gbInfo.Controls.Add(this.txtTongSoBuoi);
        this.gbInfo.Controls.Add(this.lblTongSoBuoi);
        this.gbInfo.Controls.Add(this.cbTietKT);
        this.gbInfo.Controls.Add(this.lblDenTiet);
        this.gbInfo.Controls.Add(this.cbTietBD);
        this.gbInfo.Controls.Add(this.lblTiet);
        this.gbInfo.Controls.Add(this.dtNgayKT);
        this.gbInfo.Controls.Add(this.lblDenNgay);
        this.gbInfo.Controls.Add(this.dtNgayBD);
        this.gbInfo.Controls.Add(this.lblNgay);
        this.gbInfo.Controls.Add(this.cbThu);
        this.gbInfo.Controls.Add(this.lblThu);
        this.gbInfo.Controls.Add(this.cbMonHoc);
        this.gbInfo.Controls.Add(this.lblMonHoc);
        this.gbInfo.Controls.Add(this.cbLop);
        this.gbInfo.Controls.Add(this.lblLop);
        this.gbInfo.Controls.Add(this.txtHocKy);
        this.gbInfo.Controls.Add(this.lblHocKy);
        this.gbInfo.Controls.Add(this.txtNamHoc);
        this.gbInfo.Controls.Add(this.lblNamHoc);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(625, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(365, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin";

        this.lblNamHoc.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNamHoc.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNamHoc.Location = new System.Drawing.Point(16, 36);
        this.lblNamHoc.Name = "lblNamHoc";
        this.lblNamHoc.Size = new System.Drawing.Size(70, 24);
        this.lblNamHoc.TabIndex = 0;
        this.lblNamHoc.Text = "Năm học";

        this.txtNamHoc.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNamHoc.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNamHoc.Location = new System.Drawing.Point(92, 34);
        this.txtNamHoc.Name = "txtNamHoc";
        this.txtNamHoc.Size = new System.Drawing.Size(100, 24);
        this.txtNamHoc.TabIndex = 1;
        this.txtNamHoc.Text = "2025-2026";

        this.lblHocKy.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblHocKy.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblHocKy.Location = new System.Drawing.Point(202, 36);
        this.lblHocKy.Name = "lblHocKy";
        this.lblHocKy.Size = new System.Drawing.Size(55, 24);
        this.lblHocKy.TabIndex = 2;
        this.lblHocKy.Text = "Học kỳ";

        this.txtHocKy.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtHocKy.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtHocKy.Location = new System.Drawing.Point(262, 34);
        this.txtHocKy.Name = "txtHocKy";
        this.txtHocKy.Size = new System.Drawing.Size(84, 24);
        this.txtHocKy.TabIndex = 3;
        this.txtHocKy.Text = "1";

        this.lblLop.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLop.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLop.Location = new System.Drawing.Point(16, 76);
        this.lblLop.Name = "lblLop";
        this.lblLop.Size = new System.Drawing.Size(105, 24);
        this.lblLop.TabIndex = 4;
        this.lblLop.Text = "Lớp";

        this.cbLop.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbLop.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbLop.Items.AddRange(new object[] { "CNTT-K40A (38)", "CNTT-K40B (36)", "ATTT-K40 (32)", "HTTT-K41 (42)", "KTPM-K41 (45)" });
        this.cbLop.Location = new System.Drawing.Point(130, 74);
        this.cbLop.Name = "cbLop";
        this.cbLop.Size = new System.Drawing.Size(216, 24);
        this.cbLop.TabIndex = 5;

        this.lblMonHoc.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMonHoc.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMonHoc.Location = new System.Drawing.Point(16, 116);
        this.lblMonHoc.Name = "lblMonHoc";
        this.lblMonHoc.Size = new System.Drawing.Size(105, 24);
        this.lblMonHoc.TabIndex = 6;
        this.lblMonHoc.Text = "Môn học";

        this.cbMonHoc.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbMonHoc.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbMonHoc.Items.AddRange(new object[] { "Cơ sở dữ liệu", "Lập trình C++", "Lập trình C", "Mạng máy tính", "Thiết kế web" });
        this.cbMonHoc.Location = new System.Drawing.Point(130, 114);
        this.cbMonHoc.Name = "cbMonHoc";
        this.cbMonHoc.Size = new System.Drawing.Size(216, 24);
        this.cbMonHoc.TabIndex = 7;

        this.lblThu.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblThu.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblThu.Location = new System.Drawing.Point(16, 156);
        this.lblThu.Name = "lblThu";
        this.lblThu.Size = new System.Drawing.Size(105, 24);
        this.lblThu.TabIndex = 8;
        this.lblThu.Text = "Thứ trong tuần";

        this.cbThu.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbThu.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbThu.Items.AddRange(new object[] { "Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ Nhật" });
        this.cbThu.Location = new System.Drawing.Point(130, 154);
        this.cbThu.Name = "cbThu";
        this.cbThu.Size = new System.Drawing.Size(216, 24);
        this.cbThu.TabIndex = 9;

        this.lblNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgay.Location = new System.Drawing.Point(16, 196);
        this.lblNgay.Name = "lblNgay";
        this.lblNgay.Size = new System.Drawing.Size(105, 24);
        this.lblNgay.TabIndex = 10;
        this.lblNgay.Text = "Ngày";

        this.dtNgayBD.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtNgayBD.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtNgayBD.Location = new System.Drawing.Point(130, 194);
        this.dtNgayBD.Name = "dtNgayBD";
        this.dtNgayBD.Size = new System.Drawing.Size(92, 23);
        this.dtNgayBD.TabIndex = 11;

        this.lblDenNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblDenNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblDenNgay.Location = new System.Drawing.Point(225, 196);
        this.lblDenNgay.Name = "lblDenNgay";
        this.lblDenNgay.Size = new System.Drawing.Size(28, 23);
        this.lblDenNgay.TabIndex = 12;
        this.lblDenNgay.Text = "đến";
        this.lblDenNgay.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        this.dtNgayKT.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtNgayKT.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtNgayKT.Location = new System.Drawing.Point(254, 194);
        this.dtNgayKT.Name = "dtNgayKT";
        this.dtNgayKT.Size = new System.Drawing.Size(92, 23);
        this.dtNgayKT.TabIndex = 13;

        this.lblTiet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTiet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTiet.Location = new System.Drawing.Point(16, 236);
        this.lblTiet.Name = "lblTiet";
        this.lblTiet.Size = new System.Drawing.Size(105, 24);
        this.lblTiet.TabIndex = 14;
        this.lblTiet.Text = "Tiết (1 - 12)";

        this.cbTietBD.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTietBD.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTietBD.Items.AddRange(new object[] { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbTietBD.Location = new System.Drawing.Point(130, 234);
        this.cbTietBD.Name = "cbTietBD";
        this.cbTietBD.Size = new System.Drawing.Size(92, 24);
        this.cbTietBD.TabIndex = 15;

        this.lblDenTiet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblDenTiet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblDenTiet.Location = new System.Drawing.Point(225, 236);
        this.lblDenTiet.Name = "lblDenTiet";
        this.lblDenTiet.Size = new System.Drawing.Size(28, 23);
        this.lblDenTiet.TabIndex = 16;
        this.lblDenTiet.Text = "đến";
        this.lblDenTiet.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        this.cbTietKT.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTietKT.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTietKT.Items.AddRange(new object[] { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbTietKT.Location = new System.Drawing.Point(254, 234);
        this.cbTietKT.Name = "cbTietKT";
        this.cbTietKT.Size = new System.Drawing.Size(92, 24);
        this.cbTietKT.TabIndex = 17;

        this.lblTongSoBuoi.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTongSoBuoi.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTongSoBuoi.Location = new System.Drawing.Point(16, 276);
        this.lblTongSoBuoi.Name = "lblTongSoBuoi";
        this.lblTongSoBuoi.Size = new System.Drawing.Size(105, 24);
        this.lblTongSoBuoi.TabIndex = 18;
        this.lblTongSoBuoi.Text = "Tổng số buổi";

        this.txtTongSoBuoi.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTongSoBuoi.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTongSoBuoi.Location = new System.Drawing.Point(130, 274);
        this.txtTongSoBuoi.Name = "txtTongSoBuoi";
        this.txtTongSoBuoi.Size = new System.Drawing.Size(216, 24);
        this.txtTongSoBuoi.TabIndex = 19;
        this.txtTongSoBuoi.Text = "6";

        this.lblTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTrangThai.Location = new System.Drawing.Point(16, 316);
        this.lblTrangThai.Name = "lblTrangThai";
        this.lblTrangThai.Size = new System.Drawing.Size(105, 24);
        this.lblTrangThai.TabIndex = 20;
        this.lblTrangThai.Text = "Trạng thái";

        this.txtTrangThai.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtTrangThai.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTrangThai.Location = new System.Drawing.Point(130, 314);
        this.txtTrangThai.Name = "txtTrangThai";
        this.txtTrangThai.ReadOnly = true;
        this.txtTrangThai.Size = new System.Drawing.Size(216, 24);
        this.txtTrangThai.TabIndex = 21;
        this.txtTrangThai.Text = "Chờ duyệt (0)";

        this.btnThem.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnThem.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnThem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnThem.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnThem.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnThem.Location = new System.Drawing.Point(34, 380);
        this.btnThem.Name = "btnThem";
        this.btnThem.Size = new System.Drawing.Size(135, 34);
        this.btnThem.TabIndex = 22;
        this.btnThem.Text = "Thêm";
        this.btnThem.UseVisualStyleBackColor = false;

        this.btnSua.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnSua.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnSua.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnSua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnSua.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnSua.Location = new System.Drawing.Point(198, 380);
        this.btnSua.Name = "btnSua";
        this.btnSua.Size = new System.Drawing.Size(135, 34);
        this.btnSua.TabIndex = 23;
        this.btnSua.Text = "Sửa";
        this.btnSua.UseVisualStyleBackColor = false;

        this.btnHuy.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnHuy.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnHuy.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnHuy.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnHuy.ForeColor = System.Drawing.Color.DarkRed;
        this.btnHuy.Location = new System.Drawing.Point(34, 428);
        this.btnHuy.Name = "btnHuy";
        this.btnHuy.Size = new System.Drawing.Size(135, 34);
        this.btnHuy.TabIndex = 24;
        this.btnHuy.Text = "Hủy";
        this.btnHuy.UseVisualStyleBackColor = false;

        this.btnGui.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnGui.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnGui.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnGui.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnGui.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnGui.Location = new System.Drawing.Point(198, 428);
        this.btnGui.Name = "btnGui";
        this.btnGui.Size = new System.Drawing.Size(135, 34);
        this.btnGui.TabIndex = 25;
        this.btnGui.Text = "Gửi";
        this.btnGui.UseVisualStyleBackColor = false;

        // UcDatLich
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcDatLich";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcDatLich_Load);

        this.gbSearch.ResumeLayout(false);
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvBanDangKy)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchMaDK;
    private System.Windows.Forms.ComboBox cbSearchMaDK;
    private System.Windows.Forms.Label lblSearchMon;
    private System.Windows.Forms.ComboBox cbSearchMon;
    private System.Windows.Forms.Label lblSearchTrangThai;
    private System.Windows.Forms.ComboBox cbSearchTrangThai;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvBanDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNamHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colHocKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenLop;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenMonHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colThu;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTiet;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTongSoBuoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTrangThai;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblNamHoc;
    private System.Windows.Forms.TextBox txtNamHoc;
    private System.Windows.Forms.Label lblHocKy;
    private System.Windows.Forms.TextBox txtHocKy;
    private System.Windows.Forms.Label lblLop;
    private System.Windows.Forms.ComboBox cbLop;
    private System.Windows.Forms.Label lblMonHoc;
    private System.Windows.Forms.ComboBox cbMonHoc;
    private System.Windows.Forms.Label lblThu;
    private System.Windows.Forms.ComboBox cbThu;
    private System.Windows.Forms.Label lblNgay;
    private System.Windows.Forms.DateTimePicker dtNgayBD;
    private System.Windows.Forms.Label lblDenNgay;
    private System.Windows.Forms.DateTimePicker dtNgayKT;
    private System.Windows.Forms.Label lblTiet;
    private System.Windows.Forms.ComboBox cbTietBD;
    private System.Windows.Forms.Label lblDenTiet;
    private System.Windows.Forms.ComboBox cbTietKT;
    private System.Windows.Forms.Label lblTongSoBuoi;
    private System.Windows.Forms.TextBox txtTongSoBuoi;
    private System.Windows.Forms.Label lblTrangThai;
    private System.Windows.Forms.TextBox txtTrangThai;
    private System.Windows.Forms.Button btnThem;
    private System.Windows.Forms.Button btnSua;
    private System.Windows.Forms.Button btnHuy;
    private System.Windows.Forms.Button btnGui;
}
