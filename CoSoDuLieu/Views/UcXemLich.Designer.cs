namespace CoSoDuLieu.Views;

partial class UcXemLich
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
        this.cbSearchPhong = new System.Windows.Forms.ComboBox();
        this.lblSearchPhong = new System.Windows.Forms.Label();
        this.dtSearchNgay = new System.Windows.Forms.DateTimePicker();
        this.lblSearchNgay = new System.Windows.Forms.Label();
        this.cbSearchGiaoVien = new System.Windows.Forms.ComboBox();
        this.lblSearchGiaoVien = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvLich = new System.Windows.Forms.DataGridView();
        this.colMaLichPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMaDangKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgay = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTietBD = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTietKT = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTongThoiGian = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMaPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTrangThai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnDoiLich = new System.Windows.Forms.Button();
        this.btnCapNhat = new System.Windows.Forms.Button();
        this.txtGhiChu = new System.Windows.Forms.TextBox();
        this.lblGhiChu = new System.Windows.Forms.Label();
        this.cbTrangThai = new System.Windows.Forms.ComboBox();
        this.lblTrangThai = new System.Windows.Forms.Label();
        this.cbNhanVien = new System.Windows.Forms.ComboBox();
        this.lblNhanVien = new System.Windows.Forms.Label();
        this.cbTietKT = new System.Windows.Forms.ComboBox();
        this.lblDenTiet = new System.Windows.Forms.Label();
        this.cbTietBD = new System.Windows.Forms.ComboBox();
        this.lblTiet = new System.Windows.Forms.Label();
        this.dtNgayHoc = new System.Windows.Forms.DateTimePicker();
        this.lblNgayHoc = new System.Windows.Forms.Label();
        this.cbPhong = new System.Windows.Forms.ComboBox();
        this.lblPhong = new System.Windows.Forms.Label();
        this.txtLopMon = new System.Windows.Forms.TextBox();
        this.lblLopMon = new System.Windows.Forms.Label();
        this.txtMaLich = new System.Windows.Forms.TextBox();
        this.lblMaLich = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvLich)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.cbSearchTrangThai);
        this.gbSearch.Controls.Add(this.lblSearchTrangThai);
        this.gbSearch.Controls.Add(this.cbSearchPhong);
        this.gbSearch.Controls.Add(this.lblSearchPhong);
        this.gbSearch.Controls.Add(this.dtSearchNgay);
        this.gbSearch.Controls.Add(this.lblSearchNgay);
        this.gbSearch.Controls.Add(this.cbSearchGiaoVien);
        this.gbSearch.Controls.Add(this.lblSearchGiaoVien);
        this.gbSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbSearch.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbSearch.ForeColor = System.Drawing.Color.White;
        this.gbSearch.Location = new System.Drawing.Point(0, 0);
        this.gbSearch.Name = "gbSearch";
        this.gbSearch.Size = new System.Drawing.Size(1000, 74);
        this.gbSearch.TabIndex = 0;
        this.gbSearch.TabStop = false;
        this.gbSearch.Text = "Tìm Kiếm";

        this.lblSearchGiaoVien.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchGiaoVien.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchGiaoVien.Location = new System.Drawing.Point(16, 32);
        this.lblSearchGiaoVien.Name = "lblSearchGiaoVien";
        this.lblSearchGiaoVien.Size = new System.Drawing.Size(70, 23);
        this.lblSearchGiaoVien.TabIndex = 0;
        this.lblSearchGiaoVien.Text = "Giáo viên";

        this.cbSearchGiaoVien.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchGiaoVien.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchGiaoVien.Items.AddRange(new object[] { "Tất cả", "Nguyễn Minh Anh", "Trần Thu Hà", "Lê Văn Cường" });
        this.cbSearchGiaoVien.Location = new System.Drawing.Point(90, 30);
        this.cbSearchGiaoVien.Name = "cbSearchGiaoVien";
        this.cbSearchGiaoVien.Size = new System.Drawing.Size(150, 24);
        this.cbSearchGiaoVien.TabIndex = 1;

        this.lblSearchNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchNgay.Location = new System.Drawing.Point(254, 32);
        this.lblSearchNgay.Name = "lblSearchNgay";
        this.lblSearchNgay.Size = new System.Drawing.Size(68, 23);
        this.lblSearchNgay.TabIndex = 2;
        this.lblSearchNgay.Text = "Thời gian";

        this.dtSearchNgay.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtSearchNgay.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtSearchNgay.Location = new System.Drawing.Point(325, 30);
        this.dtSearchNgay.Name = "dtSearchNgay";
        this.dtSearchNgay.Size = new System.Drawing.Size(120, 23);
        this.dtSearchNgay.TabIndex = 3;

        this.lblSearchPhong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchPhong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchPhong.Location = new System.Drawing.Point(460, 32);
        this.lblSearchPhong.Name = "lblSearchPhong";
        this.lblSearchPhong.Size = new System.Drawing.Size(68, 23);
        this.lblSearchPhong.TabIndex = 4;
        this.lblSearchPhong.Text = "Phòng TH";

        this.cbSearchPhong.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchPhong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchPhong.Items.AddRange(new object[] { "Tất cả", "PH01", "PH02", "PH03", "PH05", "PH06" });
        this.cbSearchPhong.Location = new System.Drawing.Point(532, 30);
        this.cbSearchPhong.Name = "cbSearchPhong";
        this.cbSearchPhong.Size = new System.Drawing.Size(105, 24);
        this.cbSearchPhong.TabIndex = 5;

        this.lblSearchTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTrangThai.Location = new System.Drawing.Point(652, 32);
        this.lblSearchTrangThai.Name = "lblSearchTrangThai";
        this.lblSearchTrangThai.Size = new System.Drawing.Size(72, 23);
        this.lblSearchTrangThai.TabIndex = 6;
        this.lblSearchTrangThai.Text = "Trạng thái";

        this.cbSearchTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTrangThai.Items.AddRange(new object[] { "Tất cả", "Chưa diễn ra (0)", "Đã sử dụng (1)", "Hủy / Dời (2)" });
        this.cbSearchTrangThai.Location = new System.Drawing.Point(728, 30);
        this.cbSearchTrangThai.Name = "cbSearchTrangThai";
        this.cbSearchTrangThai.Size = new System.Drawing.Size(140, 24);
        this.cbSearchTrangThai.TabIndex = 7;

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

        this.pnlGridHost.Controls.Add(this.dgvLich);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(615, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvLich.AllowUserToAddRows = false;
        this.dgvLich.AllowUserToDeleteRows = false;
        this.dgvLich.AutoGenerateColumns = false;
        this.dgvLich.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvLich.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvLich.ColumnHeadersHeight = 32;
        this.dgvLich.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaLichPhong,
            this.colMaDangKy,
            this.colNgay,
            this.colTietBD,
            this.colTietKT,
            this.colTongThoiGian,
            this.colMaPhong,
            this.colTenLop,
            this.colTrangThai
        });
        this.dgvLich.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvLich.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvLich.Location = new System.Drawing.Point(0, 6);
        this.dgvLich.MultiSelect = false;
        this.dgvLich.Name = "dgvLich";
        this.dgvLich.ReadOnly = true;
        this.dgvLich.RowHeadersWidth = 26;
        this.dgvLich.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvLich.Size = new System.Drawing.Size(605, 500);
        this.dgvLich.TabIndex = 0;
        this.dgvLich.SelectionChanged += new System.EventHandler(this.dgvLich_SelectionChanged);

        this.colMaLichPhong.DataPropertyName = "MaLichPhong";
        this.colMaLichPhong.HeaderText = "MaLichPhong";
        this.colMaLichPhong.Name = "colMaLichPhong";
        this.colMaLichPhong.ReadOnly = true;

        this.colMaDangKy.DataPropertyName = "MaDangKy";
        this.colMaDangKy.HeaderText = "MaDangKy";
        this.colMaDangKy.Name = "colMaDangKy";
        this.colMaDangKy.ReadOnly = true;

        this.colNgay.DataPropertyName = "Ngay";
        this.colNgay.HeaderText = "Ngay";
        this.colNgay.Name = "colNgay";
        this.colNgay.ReadOnly = true;

        this.colTietBD.DataPropertyName = "TietBatDau";
        this.colTietBD.HeaderText = "TietBD";
        this.colTietBD.Name = "colTietBD";
        this.colTietBD.ReadOnly = true;

        this.colTietKT.DataPropertyName = "TietKetThuc";
        this.colTietKT.HeaderText = "TietKT";
        this.colTietKT.Name = "colTietKT";
        this.colTietKT.ReadOnly = true;

        this.colTongThoiGian.DataPropertyName = "TongThoiGian";
        this.colTongThoiGian.HeaderText = "TongTiet";
        this.colTongThoiGian.Name = "colTongThoiGian";
        this.colTongThoiGian.ReadOnly = true;

        this.colMaPhong.DataPropertyName = "MaPhong";
        this.colMaPhong.HeaderText = "MaPhong";
        this.colMaPhong.Name = "colMaPhong";
        this.colMaPhong.ReadOnly = true;

        this.colTenLop.DataPropertyName = "TenLop";
        this.colTenLop.HeaderText = "TenLop";
        this.colTenLop.Name = "colTenLop";
        this.colTenLop.ReadOnly = true;

        this.colTrangThai.DataPropertyName = "TrangThai";
        this.colTrangThai.HeaderText = "TrangThai";
        this.colTrangThai.Name = "colTrangThai";
        this.colTrangThai.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnDoiLich);
        this.gbInfo.Controls.Add(this.btnCapNhat);
        this.gbInfo.Controls.Add(this.txtGhiChu);
        this.gbInfo.Controls.Add(this.lblGhiChu);
        this.gbInfo.Controls.Add(this.cbTrangThai);
        this.gbInfo.Controls.Add(this.lblTrangThai);
        this.gbInfo.Controls.Add(this.cbNhanVien);
        this.gbInfo.Controls.Add(this.lblNhanVien);
        this.gbInfo.Controls.Add(this.cbTietKT);
        this.gbInfo.Controls.Add(this.lblDenTiet);
        this.gbInfo.Controls.Add(this.cbTietBD);
        this.gbInfo.Controls.Add(this.lblTiet);
        this.gbInfo.Controls.Add(this.dtNgayHoc);
        this.gbInfo.Controls.Add(this.lblNgayHoc);
        this.gbInfo.Controls.Add(this.cbPhong);
        this.gbInfo.Controls.Add(this.lblPhong);
        this.gbInfo.Controls.Add(this.txtLopMon);
        this.gbInfo.Controls.Add(this.lblLopMon);
        this.gbInfo.Controls.Add(this.txtMaLich);
        this.gbInfo.Controls.Add(this.lblMaLich);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(625, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(365, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin";

        this.lblMaLich.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaLich.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaLich.Location = new System.Drawing.Point(16, 36);
        this.lblMaLich.Name = "lblMaLich";
        this.lblMaLich.Size = new System.Drawing.Size(105, 24);
        this.lblMaLich.TabIndex = 0;
        this.lblMaLich.Text = "Mã lịch phòng";

        this.txtMaLich.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtMaLich.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaLich.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaLich.Location = new System.Drawing.Point(128, 34);
        this.txtMaLich.Name = "txtMaLich";
        this.txtMaLich.ReadOnly = true;
        this.txtMaLich.Size = new System.Drawing.Size(218, 24);
        this.txtMaLich.TabIndex = 1;

        this.lblLopMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLopMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLopMon.Location = new System.Drawing.Point(16, 76);
        this.lblLopMon.Name = "lblLopMon";
        this.lblLopMon.Size = new System.Drawing.Size(105, 24);
        this.lblLopMon.TabIndex = 2;
        this.lblLopMon.Text = "Lớp / Môn";

        this.txtLopMon.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtLopMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtLopMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtLopMon.Location = new System.Drawing.Point(128, 74);
        this.txtLopMon.Name = "txtLopMon";
        this.txtLopMon.ReadOnly = true;
        this.txtLopMon.Size = new System.Drawing.Size(218, 24);
        this.txtLopMon.TabIndex = 3;

        this.lblPhong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblPhong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblPhong.Location = new System.Drawing.Point(16, 116);
        this.lblPhong.Name = "lblPhong";
        this.lblPhong.Size = new System.Drawing.Size(105, 24);
        this.lblPhong.TabIndex = 4;
        this.lblPhong.Text = "Phòng TH";

        this.cbPhong.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbPhong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbPhong.Items.AddRange(new object[] { "PH01 - P.301 (40 chỗ)", "PH02 - P.302 (45 chỗ)", "PH03 - P.401 (50 chỗ)", "PH05 - Lab Mạng (40 chỗ)" });
        this.cbPhong.Location = new System.Drawing.Point(128, 114);
        this.cbPhong.Name = "cbPhong";
        this.cbPhong.Size = new System.Drawing.Size(218, 24);
        this.cbPhong.TabIndex = 5;

        this.lblNgayHoc.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgayHoc.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgayHoc.Location = new System.Drawing.Point(16, 156);
        this.lblNgayHoc.Name = "lblNgayHoc";
        this.lblNgayHoc.Size = new System.Drawing.Size(105, 24);
        this.lblNgayHoc.TabIndex = 6;
        this.lblNgayHoc.Text = "Ngày học";

        this.dtNgayHoc.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtNgayHoc.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtNgayHoc.Location = new System.Drawing.Point(128, 154);
        this.dtNgayHoc.Name = "dtNgayHoc";
        this.dtNgayHoc.Size = new System.Drawing.Size(218, 23);
        this.dtNgayHoc.TabIndex = 7;

        this.lblTiet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTiet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTiet.Location = new System.Drawing.Point(16, 196);
        this.lblTiet.Name = "lblTiet";
        this.lblTiet.Size = new System.Drawing.Size(105, 24);
        this.lblTiet.TabIndex = 8;
        this.lblTiet.Text = "Tiết học";

        this.cbTietBD.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTietBD.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTietBD.Items.AddRange(new object[] { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbTietBD.Location = new System.Drawing.Point(128, 194);
        this.cbTietBD.Name = "cbTietBD";
        this.cbTietBD.Size = new System.Drawing.Size(92, 24);
        this.cbTietBD.TabIndex = 9;

        this.lblDenTiet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblDenTiet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblDenTiet.Location = new System.Drawing.Point(224, 196);
        this.lblDenTiet.Name = "lblDenTiet";
        this.lblDenTiet.Size = new System.Drawing.Size(28, 23);
        this.lblDenTiet.TabIndex = 10;
        this.lblDenTiet.Text = "đến";
        this.lblDenTiet.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        this.cbTietKT.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTietKT.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTietKT.Items.AddRange(new object[] { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbTietKT.Location = new System.Drawing.Point(254, 194);
        this.cbTietKT.Name = "cbTietKT";
        this.cbTietKT.Size = new System.Drawing.Size(92, 24);
        this.cbTietKT.TabIndex = 11;

        this.lblNhanVien.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNhanVien.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNhanVien.Location = new System.Drawing.Point(16, 236);
        this.lblNhanVien.Name = "lblNhanVien";
        this.lblNhanVien.Size = new System.Drawing.Size(105, 24);
        this.lblNhanVien.TabIndex = 12;
        this.lblNhanVien.Text = "NV phụ trách";

        this.cbNhanVien.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbNhanVien.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbNhanVien.Items.AddRange(new object[] { "NV001 - Nguyễn Văn An", "NV002 - Lê Thị Bình", "NV003 - Hoàng Mạnh Cường" });
        this.cbNhanVien.Location = new System.Drawing.Point(128, 234);
        this.cbNhanVien.Name = "cbNhanVien";
        this.cbNhanVien.Size = new System.Drawing.Size(218, 24);
        this.cbNhanVien.TabIndex = 13;

        this.lblTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTrangThai.Location = new System.Drawing.Point(16, 276);
        this.lblTrangThai.Name = "lblTrangThai";
        this.lblTrangThai.Size = new System.Drawing.Size(105, 24);
        this.lblTrangThai.TabIndex = 14;
        this.lblTrangThai.Text = "Trạng thái";

        this.cbTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTrangThai.Items.AddRange(new object[] { "Chưa diễn ra (0)", "Đã sử dụng (1)", "Hủy / Dời (2)" });
        this.cbTrangThai.Location = new System.Drawing.Point(128, 274);
        this.cbTrangThai.Name = "cbTrangThai";
        this.cbTrangThai.Size = new System.Drawing.Size(218, 24);
        this.cbTrangThai.TabIndex = 15;

        this.lblGhiChu.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblGhiChu.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblGhiChu.Location = new System.Drawing.Point(16, 316);
        this.lblGhiChu.Name = "lblGhiChu";
        this.lblGhiChu.Size = new System.Drawing.Size(105, 24);
        this.lblGhiChu.TabIndex = 16;
        this.lblGhiChu.Text = "Ghi chú";

        this.txtGhiChu.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtGhiChu.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtGhiChu.Location = new System.Drawing.Point(128, 314);
        this.txtGhiChu.Multiline = true;
        this.txtGhiChu.Name = "txtGhiChu";
        this.txtGhiChu.Size = new System.Drawing.Size(218, 62);
        this.txtGhiChu.TabIndex = 17;

        this.btnCapNhat.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnCapNhat.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnCapNhat.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnCapNhat.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnCapNhat.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnCapNhat.Location = new System.Drawing.Point(20, 404);
        this.btnCapNhat.Name = "btnCapNhat";
        this.btnCapNhat.Size = new System.Drawing.Size(156, 36);
        this.btnCapNhat.TabIndex = 18;
        this.btnCapNhat.Text = "Cập nhật trạng thái";
        this.btnCapNhat.UseVisualStyleBackColor = false;

        this.btnDoiLich.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnDoiLich.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnDoiLich.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnDoiLich.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnDoiLich.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnDoiLich.Location = new System.Drawing.Point(190, 404);
        this.btnDoiLich.Name = "btnDoiLich";
        this.btnDoiLich.Size = new System.Drawing.Size(156, 36);
        this.btnDoiLich.TabIndex = 19;
        this.btnDoiLich.Text = "Điều chỉnh / Dời lịch";
        this.btnDoiLich.UseVisualStyleBackColor = false;

        // UcXemLich
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcXemLich";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcXemLich_Load);

        this.gbSearch.ResumeLayout(false);
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvLich)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchGiaoVien;
    private System.Windows.Forms.ComboBox cbSearchGiaoVien;
    private System.Windows.Forms.Label lblSearchNgay;
    private System.Windows.Forms.DateTimePicker dtSearchNgay;
    private System.Windows.Forms.Label lblSearchPhong;
    private System.Windows.Forms.ComboBox cbSearchPhong;
    private System.Windows.Forms.Label lblSearchTrangThai;
    private System.Windows.Forms.ComboBox cbSearchTrangThai;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvLich;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaLichPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgay;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTietBD;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTietKT;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTongThoiGian;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenLop;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTrangThai;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaLich;
    private System.Windows.Forms.TextBox txtMaLich;
    private System.Windows.Forms.Label lblLopMon;
    private System.Windows.Forms.TextBox txtLopMon;
    private System.Windows.Forms.Label lblPhong;
    private System.Windows.Forms.ComboBox cbPhong;
    private System.Windows.Forms.Label lblNgayHoc;
    private System.Windows.Forms.DateTimePicker dtNgayHoc;
    private System.Windows.Forms.Label lblTiet;
    private System.Windows.Forms.ComboBox cbTietBD;
    private System.Windows.Forms.Label lblDenTiet;
    private System.Windows.Forms.ComboBox cbTietKT;
    private System.Windows.Forms.Label lblNhanVien;
    private System.Windows.Forms.ComboBox cbNhanVien;
    private System.Windows.Forms.Label lblTrangThai;
    private System.Windows.Forms.ComboBox cbTrangThai;
    private System.Windows.Forms.Label lblGhiChu;
    private System.Windows.Forms.TextBox txtGhiChu;
    private System.Windows.Forms.Button btnCapNhat;
    private System.Windows.Forms.Button btnDoiLich;
}
