namespace CoSoDuLieu.Views;

partial class UcDuyetLich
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
        this.cbSearchHocKy = new System.Windows.Forms.ComboBox();
        this.lblSearchHocKy = new System.Windows.Forms.Label();
        this.cbSearchNamHoc = new System.Windows.Forms.ComboBox();
        this.lblSearchNamHoc = new System.Windows.Forms.Label();
        this.cbSearchGV = new System.Windows.Forms.ComboBox();
        this.lblSearchGV = new System.Windows.Forms.Label();
        this.cbSearchTrangThai = new System.Windows.Forms.ComboBox();
        this.lblSearchTrangThai = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvDuyet = new System.Windows.Forms.DataGridView();
        this.colMaDangKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGiaoVien = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenMonHoc = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTongSoBuoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colSoBuoiDaXep = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgayDangKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTrangThai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnXemChiTiet = new System.Windows.Forms.Button();
        this.btnTuChoi = new System.Windows.Forms.Button();
        this.btnDuyet = new System.Windows.Forms.Button();
        this.txtLyDoTuChoi = new System.Windows.Forms.TextBox();
        this.lblLyDoTuChoi = new System.Windows.Forms.Label();
        this.txtTrangThai = new System.Windows.Forms.TextBox();
        this.lblTrangThai = new System.Windows.Forms.Label();
        this.txtNgayDK = new System.Windows.Forms.TextBox();
        this.lblNgayDK = new System.Windows.Forms.Label();
        this.txtTienDo = new System.Windows.Forms.TextBox();
        this.lblTienDo = new System.Windows.Forms.Label();
        this.txtLopMon = new System.Windows.Forms.TextBox();
        this.lblLopMon = new System.Windows.Forms.Label();
        this.txtGiaoVien = new System.Windows.Forms.TextBox();
        this.lblGiaoVien = new System.Windows.Forms.Label();
        this.txtMaDK = new System.Windows.Forms.TextBox();
        this.lblMaDK = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvDuyet)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.cbSearchHocKy);
        this.gbSearch.Controls.Add(this.lblSearchHocKy);
        this.gbSearch.Controls.Add(this.cbSearchNamHoc);
        this.gbSearch.Controls.Add(this.lblSearchNamHoc);
        this.gbSearch.Controls.Add(this.cbSearchGV);
        this.gbSearch.Controls.Add(this.lblSearchGV);
        this.gbSearch.Controls.Add(this.cbSearchTrangThai);
        this.gbSearch.Controls.Add(this.lblSearchTrangThai);
        this.gbSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbSearch.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbSearch.ForeColor = System.Drawing.Color.White;
        this.gbSearch.Location = new System.Drawing.Point(0, 0);
        this.gbSearch.Name = "gbSearch";
        this.gbSearch.Size = new System.Drawing.Size(1000, 74);
        this.gbSearch.TabIndex = 0;
        this.gbSearch.TabStop = false;
        this.gbSearch.Text = "Tìm Kiếm Bản Đăng Ký Duyệt";

        this.lblSearchTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTrangThai.Location = new System.Drawing.Point(16, 32);
        this.lblSearchTrangThai.Name = "lblSearchTrangThai";
        this.lblSearchTrangThai.Size = new System.Drawing.Size(72, 23);
        this.lblSearchTrangThai.TabIndex = 0;
        this.lblSearchTrangThai.Text = "Trạng thái";

        this.cbSearchTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTrangThai.Items.AddRange(new object[] { "Chờ duyệt (0)", "Tất cả", "Đã duyệt (1)", "Từ chối (2)" });
        this.cbSearchTrangThai.Location = new System.Drawing.Point(92, 30);
        this.cbSearchTrangThai.Name = "cbSearchTrangThai";
        this.cbSearchTrangThai.Size = new System.Drawing.Size(140, 24);
        this.cbSearchTrangThai.TabIndex = 1;

        this.lblSearchGV.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchGV.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchGV.Location = new System.Drawing.Point(248, 32);
        this.lblSearchGV.Name = "lblSearchGV";
        this.lblSearchGV.Size = new System.Drawing.Size(68, 23);
        this.lblSearchGV.TabIndex = 2;
        this.lblSearchGV.Text = "Giáo viên";

        this.cbSearchGV.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchGV.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchGV.Items.AddRange(new object[] { "Tất cả", "Nguyễn Minh Anh", "Trần Thu Hà", "Lê Văn Cường" });
        this.cbSearchGV.Location = new System.Drawing.Point(320, 30);
        this.cbSearchGV.Name = "cbSearchGV";
        this.cbSearchGV.Size = new System.Drawing.Size(160, 24);
        this.cbSearchGV.TabIndex = 3;

        this.lblSearchNamHoc.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchNamHoc.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchNamHoc.Location = new System.Drawing.Point(496, 32);
        this.lblSearchNamHoc.Name = "lblSearchNamHoc";
        this.lblSearchNamHoc.Size = new System.Drawing.Size(66, 23);
        this.lblSearchNamHoc.TabIndex = 4;
        this.lblSearchNamHoc.Text = "Năm học";

        this.cbSearchNamHoc.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchNamHoc.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchNamHoc.Items.AddRange(new object[] { "2025-2026", "2024-2025" });
        this.cbSearchNamHoc.Location = new System.Drawing.Point(566, 30);
        this.cbSearchNamHoc.Name = "cbSearchNamHoc";
        this.cbSearchNamHoc.Size = new System.Drawing.Size(112, 24);
        this.cbSearchNamHoc.TabIndex = 5;

        this.lblSearchHocKy.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchHocKy.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchHocKy.Location = new System.Drawing.Point(694, 32);
        this.lblSearchHocKy.Name = "lblSearchHocKy";
        this.lblSearchHocKy.Size = new System.Drawing.Size(55, 23);
        this.lblSearchHocKy.TabIndex = 6;
        this.lblSearchHocKy.Text = "Học kỳ";

        this.cbSearchHocKy.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchHocKy.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchHocKy.Items.AddRange(new object[] { "Tất cả", "1", "2" });
        this.cbSearchHocKy.Location = new System.Drawing.Point(752, 30);
        this.cbSearchHocKy.Name = "cbSearchHocKy";
        this.cbSearchHocKy.Size = new System.Drawing.Size(80, 24);
        this.cbSearchHocKy.TabIndex = 7;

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

        this.pnlGridHost.Controls.Add(this.dgvDuyet);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(615, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvDuyet.AllowUserToAddRows = false;
        this.dgvDuyet.AllowUserToDeleteRows = false;
        this.dgvDuyet.AutoGenerateColumns = false;
        this.dgvDuyet.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvDuyet.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvDuyet.ColumnHeadersHeight = 32;
        this.dgvDuyet.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaDangKy,
            this.colGiaoVien,
            this.colTenLop,
            this.colTenMonHoc,
            this.colTongSoBuoi,
            this.colSoBuoiDaXep,
            this.colNgayDangKy,
            this.colTrangThai
        });
        this.dgvDuyet.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvDuyet.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvDuyet.Location = new System.Drawing.Point(0, 6);
        this.dgvDuyet.MultiSelect = false;
        this.dgvDuyet.Name = "dgvDuyet";
        this.dgvDuyet.ReadOnly = true;
        this.dgvDuyet.RowHeadersWidth = 26;
        this.dgvDuyet.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvDuyet.Size = new System.Drawing.Size(605, 500);
        this.dgvDuyet.TabIndex = 0;
        this.dgvDuyet.SelectionChanged += new System.EventHandler(this.dgvDuyet_SelectionChanged);

        this.colMaDangKy.DataPropertyName = "MaDangKy";
        this.colMaDangKy.HeaderText = "MaDK";
        this.colMaDangKy.Name = "colMaDangKy";
        this.colMaDangKy.ReadOnly = true;

        this.colGiaoVien.DataPropertyName = "GiáoViên";
        this.colGiaoVien.HeaderText = "GiaoVien";
        this.colGiaoVien.Name = "colGiaoVien";
        this.colGiaoVien.ReadOnly = true;

        this.colTenLop.DataPropertyName = "TenLop";
        this.colTenLop.HeaderText = "TenLop";
        this.colTenLop.Name = "colTenLop";
        this.colTenLop.ReadOnly = true;

        this.colTenMonHoc.DataPropertyName = "TenMonHoc";
        this.colTenMonHoc.HeaderText = "TenMonHoc";
        this.colTenMonHoc.Name = "colTenMonHoc";
        this.colTenMonHoc.ReadOnly = true;

        this.colTongSoBuoi.DataPropertyName = "TongSoBuoi";
        this.colTongSoBuoi.HeaderText = "TongBuoi";
        this.colTongSoBuoi.Name = "colTongSoBuoi";
        this.colTongSoBuoi.ReadOnly = true;

        this.colSoBuoiDaXep.DataPropertyName = "SoBuoiDaXep";
        this.colSoBuoiDaXep.HeaderText = "DaXep";
        this.colSoBuoiDaXep.Name = "colSoBuoiDaXep";
        this.colSoBuoiDaXep.ReadOnly = true;

        this.colNgayDangKy.DataPropertyName = "NgayDangKy";
        this.colNgayDangKy.HeaderText = "NgayDK";
        this.colNgayDangKy.Name = "colNgayDangKy";
        this.colNgayDangKy.ReadOnly = true;

        this.colTrangThai.DataPropertyName = "TrangThai";
        this.colTrangThai.HeaderText = "TrangThai";
        this.colTrangThai.Name = "colTrangThai";
        this.colTrangThai.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnXemChiTiet);
        this.gbInfo.Controls.Add(this.btnTuChoi);
        this.gbInfo.Controls.Add(this.btnDuyet);
        this.gbInfo.Controls.Add(this.txtLyDoTuChoi);
        this.gbInfo.Controls.Add(this.lblLyDoTuChoi);
        this.gbInfo.Controls.Add(this.txtTrangThai);
        this.gbInfo.Controls.Add(this.lblTrangThai);
        this.gbInfo.Controls.Add(this.txtNgayDK);
        this.gbInfo.Controls.Add(this.lblNgayDK);
        this.gbInfo.Controls.Add(this.txtTienDo);
        this.gbInfo.Controls.Add(this.lblTienDo);
        this.gbInfo.Controls.Add(this.txtLopMon);
        this.gbInfo.Controls.Add(this.lblLopMon);
        this.gbInfo.Controls.Add(this.txtGiaoVien);
        this.gbInfo.Controls.Add(this.lblGiaoVien);
        this.gbInfo.Controls.Add(this.txtMaDK);
        this.gbInfo.Controls.Add(this.lblMaDK);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(625, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(365, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin Phê Duyệt";

        this.lblMaDK.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaDK.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaDK.Location = new System.Drawing.Point(16, 36);
        this.lblMaDK.Name = "lblMaDK";
        this.lblMaDK.Size = new System.Drawing.Size(105, 24);
        this.lblMaDK.TabIndex = 0;
        this.lblMaDK.Text = "Mã đăng ký";

        this.txtMaDK.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtMaDK.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaDK.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaDK.Location = new System.Drawing.Point(128, 34);
        this.txtMaDK.Name = "txtMaDK";
        this.txtMaDK.ReadOnly = true;
        this.txtMaDK.Size = new System.Drawing.Size(218, 24);
        this.txtMaDK.TabIndex = 1;

        this.lblGiaoVien.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblGiaoVien.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblGiaoVien.Location = new System.Drawing.Point(16, 76);
        this.lblGiaoVien.Name = "lblGiaoVien";
        this.lblGiaoVien.Size = new System.Drawing.Size(105, 24);
        this.lblGiaoVien.TabIndex = 2;
        this.lblGiaoVien.Text = "Giáo viên";

        this.txtGiaoVien.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtGiaoVien.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtGiaoVien.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtGiaoVien.Location = new System.Drawing.Point(128, 74);
        this.txtGiaoVien.Name = "txtGiaoVien";
        this.txtGiaoVien.ReadOnly = true;
        this.txtGiaoVien.Size = new System.Drawing.Size(218, 24);
        this.txtGiaoVien.TabIndex = 3;

        this.lblLopMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLopMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLopMon.Location = new System.Drawing.Point(16, 116);
        this.lblLopMon.Name = "lblLopMon";
        this.lblLopMon.Size = new System.Drawing.Size(105, 24);
        this.lblLopMon.TabIndex = 4;
        this.lblLopMon.Text = "Lớp / Môn";

        this.txtLopMon.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtLopMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtLopMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtLopMon.Location = new System.Drawing.Point(128, 114);
        this.txtLopMon.Name = "txtLopMon";
        this.txtLopMon.ReadOnly = true;
        this.txtLopMon.Size = new System.Drawing.Size(218, 24);
        this.txtLopMon.TabIndex = 5;

        this.lblTienDo.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTienDo.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTienDo.Location = new System.Drawing.Point(16, 156);
        this.lblTienDo.Name = "lblTienDo";
        this.lblTienDo.Size = new System.Drawing.Size(105, 24);
        this.lblTienDo.TabIndex = 6;
        this.lblTienDo.Text = "Đã xếp lịch";

        this.txtTienDo.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtTienDo.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTienDo.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTienDo.Location = new System.Drawing.Point(128, 154);
        this.txtTienDo.Name = "txtTienDo";
        this.txtTienDo.ReadOnly = true;
        this.txtTienDo.Size = new System.Drawing.Size(218, 24);
        this.txtTienDo.TabIndex = 7;

        this.lblNgayDK.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgayDK.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgayDK.Location = new System.Drawing.Point(16, 196);
        this.lblNgayDK.Name = "lblNgayDK";
        this.lblNgayDK.Size = new System.Drawing.Size(105, 24);
        this.lblNgayDK.TabIndex = 8;
        this.lblNgayDK.Text = "Ngày đăng ký";

        this.txtNgayDK.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtNgayDK.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNgayDK.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNgayDK.Location = new System.Drawing.Point(128, 194);
        this.txtNgayDK.Name = "txtNgayDK";
        this.txtNgayDK.ReadOnly = true;
        this.txtNgayDK.Size = new System.Drawing.Size(218, 24);
        this.txtNgayDK.TabIndex = 9;

        this.lblTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTrangThai.Location = new System.Drawing.Point(16, 236);
        this.lblTrangThai.Name = "lblTrangThai";
        this.lblTrangThai.Size = new System.Drawing.Size(105, 24);
        this.lblTrangThai.TabIndex = 10;
        this.lblTrangThai.Text = "Trạng thái";

        this.txtTrangThai.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtTrangThai.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTrangThai.Location = new System.Drawing.Point(128, 234);
        this.txtTrangThai.Name = "txtTrangThai";
        this.txtTrangThai.ReadOnly = true;
        this.txtTrangThai.Size = new System.Drawing.Size(218, 24);
        this.txtTrangThai.TabIndex = 11;

        this.lblLyDoTuChoi.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLyDoTuChoi.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLyDoTuChoi.Location = new System.Drawing.Point(16, 276);
        this.lblLyDoTuChoi.Name = "lblLyDoTuChoi";
        this.lblLyDoTuChoi.Size = new System.Drawing.Size(105, 24);
        this.lblLyDoTuChoi.TabIndex = 12;
        this.lblLyDoTuChoi.Text = "Lý do từ chối";

        this.txtLyDoTuChoi.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtLyDoTuChoi.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtLyDoTuChoi.Location = new System.Drawing.Point(128, 274);
        this.txtLyDoTuChoi.Multiline = true;
        this.txtLyDoTuChoi.Name = "txtLyDoTuChoi";
        this.txtLyDoTuChoi.PlaceholderText = "Nhập lý do nếu từ chối bản đăng ký...";
        this.txtLyDoTuChoi.Size = new System.Drawing.Size(218, 68);
        this.txtLyDoTuChoi.TabIndex = 13;

        this.btnDuyet.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnDuyet.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnDuyet.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnDuyet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnDuyet.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnDuyet.Location = new System.Drawing.Point(24, 378);
        this.btnDuyet.Name = "btnDuyet";
        this.btnDuyet.Size = new System.Drawing.Size(152, 36);
        this.btnDuyet.TabIndex = 14;
        this.btnDuyet.Text = "Duyệt lịch";
        this.btnDuyet.UseVisualStyleBackColor = false;

        this.btnTuChoi.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnTuChoi.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnTuChoi.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnTuChoi.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnTuChoi.ForeColor = System.Drawing.Color.DarkRed;
        this.btnTuChoi.Location = new System.Drawing.Point(194, 378);
        this.btnTuChoi.Name = "btnTuChoi";
        this.btnTuChoi.Size = new System.Drawing.Size(152, 36);
        this.btnTuChoi.TabIndex = 15;
        this.btnTuChoi.Text = "Từ chối";
        this.btnTuChoi.UseVisualStyleBackColor = false;

        this.btnXemChiTiet.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnXemChiTiet.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnXemChiTiet.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnXemChiTiet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnXemChiTiet.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnXemChiTiet.Location = new System.Drawing.Point(24, 426);
        this.btnXemChiTiet.Name = "btnXemChiTiet";
        this.btnXemChiTiet.Size = new System.Drawing.Size(322, 34);
        this.btnXemChiTiet.TabIndex = 16;
        this.btnXemChiTiet.Text = "Xem lịch chi tiết đã xếp";
        this.btnXemChiTiet.UseVisualStyleBackColor = false;

        // UcDuyetLich
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcDuyetLich";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcDuyetLich_Load);

        this.gbSearch.ResumeLayout(false);
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvDuyet)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchTrangThai;
    private System.Windows.Forms.ComboBox cbSearchTrangThai;
    private System.Windows.Forms.Label lblSearchGV;
    private System.Windows.Forms.ComboBox cbSearchGV;
    private System.Windows.Forms.Label lblSearchNamHoc;
    private System.Windows.Forms.ComboBox cbSearchNamHoc;
    private System.Windows.Forms.Label lblSearchHocKy;
    private System.Windows.Forms.ComboBox cbSearchHocKy;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvDuyet;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGiaoVien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenLop;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenMonHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTongSoBuoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colSoBuoiDaXep;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgayDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTrangThai;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaDK;
    private System.Windows.Forms.TextBox txtMaDK;
    private System.Windows.Forms.Label lblGiaoVien;
    private System.Windows.Forms.TextBox txtGiaoVien;
    private System.Windows.Forms.Label lblLopMon;
    private System.Windows.Forms.TextBox txtLopMon;
    private System.Windows.Forms.Label lblTienDo;
    private System.Windows.Forms.TextBox txtTienDo;
    private System.Windows.Forms.Label lblNgayDK;
    private System.Windows.Forms.TextBox txtNgayDK;
    private System.Windows.Forms.Label lblTrangThai;
    private System.Windows.Forms.TextBox txtTrangThai;
    private System.Windows.Forms.Label lblLyDoTuChoi;
    private System.Windows.Forms.TextBox txtLyDoTuChoi;
    private System.Windows.Forms.Button btnDuyet;
    private System.Windows.Forms.Button btnTuChoi;
    private System.Windows.Forms.Button btnXemChiTiet;
}
