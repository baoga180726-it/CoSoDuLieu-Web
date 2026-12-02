namespace CoSoDuLieu.Views;

partial class UcBanDangKy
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
        this.cbSearchHocKy = new System.Windows.Forms.ComboBox();
        this.lblSearchHocKy = new System.Windows.Forms.Label();
        this.cbSearchMaDK = new System.Windows.Forms.ComboBox();
        this.lblSearchMaDK = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvBanDangKy = new System.Windows.Forms.DataGridView();
        this.colMaDangKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenMonHoc = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTongSoBuoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgayDangKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTrangThai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgayDuyet = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colLyDoTuChoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnXemLich = new System.Windows.Forms.Button();
        this.btnHuyDon = new System.Windows.Forms.Button();
        this.txtLyDo = new System.Windows.Forms.TextBox();
        this.lblLyDo = new System.Windows.Forms.Label();
        this.txtNgayDuyet = new System.Windows.Forms.TextBox();
        this.lblNgayDuyet = new System.Windows.Forms.Label();
        this.txtTrangThai = new System.Windows.Forms.TextBox();
        this.lblTrangThai = new System.Windows.Forms.Label();
        this.txtNgayDK = new System.Windows.Forms.TextBox();
        this.lblNgayDK = new System.Windows.Forms.Label();
        this.txtThoiGian = new System.Windows.Forms.TextBox();
        this.lblThoiGian = new System.Windows.Forms.Label();
        this.txtLopMon = new System.Windows.Forms.TextBox();
        this.lblLopMon = new System.Windows.Forms.Label();
        this.txtMaDK = new System.Windows.Forms.TextBox();
        this.lblMaDK = new System.Windows.Forms.Label();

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
        this.gbSearch.Controls.Add(this.cbSearchHocKy);
        this.gbSearch.Controls.Add(this.lblSearchHocKy);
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
        this.cbSearchMaDK.Items.AddRange(new object[] { "Tất cả", "BDK001", "BDK002", "BDK003", "BDK004", "BDK005" });
        this.cbSearchMaDK.Location = new System.Drawing.Point(108, 30);
        this.cbSearchMaDK.Name = "cbSearchMaDK";
        this.cbSearchMaDK.Size = new System.Drawing.Size(120, 24);
        this.cbSearchMaDK.TabIndex = 1;

        this.lblSearchHocKy.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchHocKy.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchHocKy.Location = new System.Drawing.Point(252, 32);
        this.lblSearchHocKy.Name = "lblSearchHocKy";
        this.lblSearchHocKy.Size = new System.Drawing.Size(58, 23);
        this.lblSearchHocKy.TabIndex = 2;
        this.lblSearchHocKy.Text = "Học kỳ";

        this.cbSearchHocKy.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchHocKy.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchHocKy.Items.AddRange(new object[] { "Tất cả", "1", "2" });
        this.cbSearchHocKy.Location = new System.Drawing.Point(314, 30);
        this.cbSearchHocKy.Name = "cbSearchHocKy";
        this.cbSearchHocKy.Size = new System.Drawing.Size(95, 24);
        this.cbSearchHocKy.TabIndex = 3;

        this.lblSearchTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTrangThai.Location = new System.Drawing.Point(436, 32);
        this.lblSearchTrangThai.Name = "lblSearchTrangThai";
        this.lblSearchTrangThai.Size = new System.Drawing.Size(76, 23);
        this.lblSearchTrangThai.TabIndex = 4;
        this.lblSearchTrangThai.Text = "Trạng thái";

        this.cbSearchTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTrangThai.Items.AddRange(new object[] { "Tất cả", "Chờ duyệt (0)", "Đã duyệt (1)", "Từ chối (2)", "Đã hủy (3)" });
        this.cbSearchTrangThai.Location = new System.Drawing.Point(518, 30);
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

        this.pnlGridHost.Controls.Add(this.dgvBanDangKy);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(625, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvBanDangKy.AllowUserToAddRows = false;
        this.dgvBanDangKy.AllowUserToDeleteRows = false;
        this.dgvBanDangKy.AutoGenerateColumns = false;
        this.dgvBanDangKy.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvBanDangKy.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvBanDangKy.ColumnHeadersHeight = 32;
        this.dgvBanDangKy.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaDangKy,
            this.colTenLop,
            this.colTenMonHoc,
            this.colTongSoBuoi,
            this.colNgayDangKy,
            this.colTrangThai,
            this.colNgayDuyet,
            this.colLyDoTuChoi
        });
        this.dgvBanDangKy.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvBanDangKy.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvBanDangKy.Location = new System.Drawing.Point(0, 6);
        this.dgvBanDangKy.MultiSelect = false;
        this.dgvBanDangKy.Name = "dgvBanDangKy";
        this.dgvBanDangKy.ReadOnly = true;
        this.dgvBanDangKy.RowHeadersWidth = 26;
        this.dgvBanDangKy.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvBanDangKy.Size = new System.Drawing.Size(615, 500);
        this.dgvBanDangKy.TabIndex = 0;
        this.dgvBanDangKy.SelectionChanged += new System.EventHandler(this.dgvBanDangKy_SelectionChanged);

        this.colMaDangKy.DataPropertyName = "MaDangKy";
        this.colMaDangKy.HeaderText = "MaDangKy";
        this.colMaDangKy.Name = "colMaDangKy";
        this.colMaDangKy.ReadOnly = true;

        this.colTenLop.DataPropertyName = "TenLop";
        this.colTenLop.HeaderText = "TenLop";
        this.colTenLop.Name = "colTenLop";
        this.colTenLop.ReadOnly = true;

        this.colTenMonHoc.DataPropertyName = "TenMonHoc";
        this.colTenMonHoc.HeaderText = "TenMonHoc";
        this.colTenMonHoc.Name = "colTenMonHoc";
        this.colTenMonHoc.ReadOnly = true;

        this.colTongSoBuoi.DataPropertyName = "TongSoBuoi";
        this.colTongSoBuoi.HeaderText = "SoBuoi";
        this.colTongSoBuoi.Name = "colTongSoBuoi";
        this.colTongSoBuoi.ReadOnly = true;

        this.colNgayDangKy.DataPropertyName = "NgayDangKy";
        this.colNgayDangKy.HeaderText = "NgayDangKy";
        this.colNgayDangKy.Name = "colNgayDangKy";
        this.colNgayDangKy.ReadOnly = true;

        this.colTrangThai.DataPropertyName = "TrangThai";
        this.colTrangThai.HeaderText = "TrangThai";
        this.colTrangThai.Name = "colTrangThai";
        this.colTrangThai.ReadOnly = true;

        this.colNgayDuyet.DataPropertyName = "NgayDuyet";
        this.colNgayDuyet.HeaderText = "NgayDuyet";
        this.colNgayDuyet.Name = "colNgayDuyet";
        this.colNgayDuyet.ReadOnly = true;

        this.colLyDoTuChoi.DataPropertyName = "LyDoTuChoi";
        this.colLyDoTuChoi.HeaderText = "LyDoTuChoi";
        this.colLyDoTuChoi.Name = "colLyDoTuChoi";
        this.colLyDoTuChoi.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnXemLich);
        this.gbInfo.Controls.Add(this.btnHuyDon);
        this.gbInfo.Controls.Add(this.txtLyDo);
        this.gbInfo.Controls.Add(this.lblLyDo);
        this.gbInfo.Controls.Add(this.txtNgayDuyet);
        this.gbInfo.Controls.Add(this.lblNgayDuyet);
        this.gbInfo.Controls.Add(this.txtTrangThai);
        this.gbInfo.Controls.Add(this.lblTrangThai);
        this.gbInfo.Controls.Add(this.txtNgayDK);
        this.gbInfo.Controls.Add(this.lblNgayDK);
        this.gbInfo.Controls.Add(this.txtThoiGian);
        this.gbInfo.Controls.Add(this.lblThoiGian);
        this.gbInfo.Controls.Add(this.txtLopMon);
        this.gbInfo.Controls.Add(this.lblLopMon);
        this.gbInfo.Controls.Add(this.txtMaDK);
        this.gbInfo.Controls.Add(this.lblMaDK);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(635, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(355, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin Chi Tiết";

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
        this.txtMaDK.Size = new System.Drawing.Size(210, 24);
        this.txtMaDK.TabIndex = 1;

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
        this.txtLopMon.Size = new System.Drawing.Size(210, 24);
        this.txtLopMon.TabIndex = 3;

        this.lblThoiGian.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblThoiGian.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblThoiGian.Location = new System.Drawing.Point(16, 116);
        this.lblThoiGian.Name = "lblThoiGian";
        this.lblThoiGian.Size = new System.Drawing.Size(105, 24);
        this.lblThoiGian.TabIndex = 4;
        this.lblThoiGian.Text = "Thời gian";

        this.txtThoiGian.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtThoiGian.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtThoiGian.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtThoiGian.Location = new System.Drawing.Point(128, 114);
        this.txtThoiGian.Name = "txtThoiGian";
        this.txtThoiGian.ReadOnly = true;
        this.txtThoiGian.Size = new System.Drawing.Size(210, 24);
        this.txtThoiGian.TabIndex = 5;

        this.lblNgayDK.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgayDK.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgayDK.Location = new System.Drawing.Point(16, 156);
        this.lblNgayDK.Name = "lblNgayDK";
        this.lblNgayDK.Size = new System.Drawing.Size(105, 24);
        this.lblNgayDK.TabIndex = 6;
        this.lblNgayDK.Text = "Ngày đăng ký";

        this.txtNgayDK.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtNgayDK.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNgayDK.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNgayDK.Location = new System.Drawing.Point(128, 154);
        this.txtNgayDK.Name = "txtNgayDK";
        this.txtNgayDK.ReadOnly = true;
        this.txtNgayDK.Size = new System.Drawing.Size(210, 24);
        this.txtNgayDK.TabIndex = 7;

        this.lblTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTrangThai.Location = new System.Drawing.Point(16, 196);
        this.lblTrangThai.Name = "lblTrangThai";
        this.lblTrangThai.Size = new System.Drawing.Size(105, 24);
        this.lblTrangThai.TabIndex = 8;
        this.lblTrangThai.Text = "Trạng thái";

        this.txtTrangThai.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtTrangThai.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTrangThai.Location = new System.Drawing.Point(128, 194);
        this.txtTrangThai.Name = "txtTrangThai";
        this.txtTrangThai.ReadOnly = true;
        this.txtTrangThai.Size = new System.Drawing.Size(210, 24);
        this.txtTrangThai.TabIndex = 9;

        this.lblNgayDuyet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgayDuyet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgayDuyet.Location = new System.Drawing.Point(16, 236);
        this.lblNgayDuyet.Name = "lblNgayDuyet";
        this.lblNgayDuyet.Size = new System.Drawing.Size(105, 24);
        this.lblNgayDuyet.TabIndex = 10;
        this.lblNgayDuyet.Text = "Ngày duyệt";

        this.txtNgayDuyet.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtNgayDuyet.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNgayDuyet.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNgayDuyet.Location = new System.Drawing.Point(128, 234);
        this.txtNgayDuyet.Name = "txtNgayDuyet";
        this.txtNgayDuyet.ReadOnly = true;
        this.txtNgayDuyet.Size = new System.Drawing.Size(210, 24);
        this.txtNgayDuyet.TabIndex = 11;

        this.lblLyDo.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLyDo.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLyDo.Location = new System.Drawing.Point(16, 276);
        this.lblLyDo.Name = "lblLyDo";
        this.lblLyDo.Size = new System.Drawing.Size(105, 24);
        this.lblLyDo.TabIndex = 12;
        this.lblLyDo.Text = "Lý do từ chối";

        this.txtLyDo.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtLyDo.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtLyDo.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtLyDo.Location = new System.Drawing.Point(128, 274);
        this.txtLyDo.Multiline = true;
        this.txtLyDo.Name = "txtLyDo";
        this.txtLyDo.ReadOnly = true;
        this.txtLyDo.Size = new System.Drawing.Size(210, 70);
        this.txtLyDo.TabIndex = 13;

        this.btnHuyDon.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnHuyDon.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnHuyDon.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnHuyDon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnHuyDon.ForeColor = System.Drawing.Color.DarkRed;
        this.btnHuyDon.Location = new System.Drawing.Point(24, 392);
        this.btnHuyDon.Name = "btnHuyDon";
        this.btnHuyDon.Size = new System.Drawing.Size(148, 36);
        this.btnHuyDon.TabIndex = 14;
        this.btnHuyDon.Text = "Hủy bản đăng ký";
        this.btnHuyDon.UseVisualStyleBackColor = false;

        this.btnXemLich.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnXemLich.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnXemLich.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnXemLich.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnXemLich.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnXemLich.Location = new System.Drawing.Point(186, 392);
        this.btnXemLich.Name = "btnXemLich";
        this.btnXemLich.Size = new System.Drawing.Size(148, 36);
        this.btnXemLich.TabIndex = 15;
        this.btnXemLich.Text = "Xem lịch đã xếp";
        this.btnXemLich.UseVisualStyleBackColor = false;

        // UcBanDangKy
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcBanDangKy";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcBanDangKy_Load);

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
    private System.Windows.Forms.Label lblSearchHocKy;
    private System.Windows.Forms.ComboBox cbSearchHocKy;
    private System.Windows.Forms.Label lblSearchTrangThai;
    private System.Windows.Forms.ComboBox cbSearchTrangThai;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvBanDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenLop;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenMonHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTongSoBuoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgayDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTrangThai;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgayDuyet;
    private System.Windows.Forms.DataGridViewTextBoxColumn colLyDoTuChoi;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaDK;
    private System.Windows.Forms.TextBox txtMaDK;
    private System.Windows.Forms.Label lblLopMon;
    private System.Windows.Forms.TextBox txtLopMon;
    private System.Windows.Forms.Label lblThoiGian;
    private System.Windows.Forms.TextBox txtThoiGian;
    private System.Windows.Forms.Label lblNgayDK;
    private System.Windows.Forms.TextBox txtNgayDK;
    private System.Windows.Forms.Label lblTrangThai;
    private System.Windows.Forms.TextBox txtTrangThai;
    private System.Windows.Forms.Label lblNgayDuyet;
    private System.Windows.Forms.TextBox txtNgayDuyet;
    private System.Windows.Forms.Label lblLyDo;
    private System.Windows.Forms.TextBox txtLyDo;
    private System.Windows.Forms.Button btnHuyDon;
    private System.Windows.Forms.Button btnXemLich;
}
