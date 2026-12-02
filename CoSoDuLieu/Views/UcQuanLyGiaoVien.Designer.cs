namespace CoSoDuLieu.Views;

partial class UcQuanLyGiaoVien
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
        this.cbSearchBoMon = new System.Windows.Forms.ComboBox();
        this.lblSearchBoMon = new System.Windows.Forms.Label();
        this.txtSearchTen = new System.Windows.Forms.TextBox();
        this.lblSearchTen = new System.Windows.Forms.Label();
        this.cbSearchMa = new System.Windows.Forms.ComboBox();
        this.lblSearchMa = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvGiaoVien = new System.Windows.Forms.DataGridView();
        this.colMaGV = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colHoTen = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgaySinh = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGioiTinh = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colSoDienThoai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colEmail = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMaBoMon = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnXoa = new System.Windows.Forms.Button();
        this.btnThem = new System.Windows.Forms.Button();
        this.btnTaoTaiKhoan = new System.Windows.Forms.Button();
        this.btnSua = new System.Windows.Forms.Button();
        this.txtEmail = new System.Windows.Forms.TextBox();
        this.lblEmail = new System.Windows.Forms.Label();
        this.txtSdt = new System.Windows.Forms.TextBox();
        this.lblSdt = new System.Windows.Forms.Label();
        this.cbBoMon = new System.Windows.Forms.ComboBox();
        this.lblBoMon = new System.Windows.Forms.Label();
        this.cbGioiTinh = new System.Windows.Forms.ComboBox();
        this.lblGioiTinh = new System.Windows.Forms.Label();
        this.txtNgaySinh = new System.Windows.Forms.TextBox();
        this.lblNgaySinh = new System.Windows.Forms.Label();
        this.txtHoTen = new System.Windows.Forms.TextBox();
        this.lblHoTen = new System.Windows.Forms.Label();
        this.txtMaGV = new System.Windows.Forms.TextBox();
        this.lblMaGV = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvGiaoVien)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.cbSearchBoMon);
        this.gbSearch.Controls.Add(this.lblSearchBoMon);
        this.gbSearch.Controls.Add(this.txtSearchTen);
        this.gbSearch.Controls.Add(this.lblSearchTen);
        this.gbSearch.Controls.Add(this.cbSearchMa);
        this.gbSearch.Controls.Add(this.lblSearchMa);
        this.gbSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbSearch.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbSearch.ForeColor = System.Drawing.Color.White;
        this.gbSearch.Location = new System.Drawing.Point(0, 0);
        this.gbSearch.Name = "gbSearch";
        this.gbSearch.Size = new System.Drawing.Size(1000, 74);
        this.gbSearch.TabIndex = 0;
        this.gbSearch.TabStop = false;
        this.gbSearch.Text = "Tìm Kiếm";

        this.lblSearchMa.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchMa.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchMa.Location = new System.Drawing.Point(16, 32);
        this.lblSearchMa.Name = "lblSearchMa";
        this.lblSearchMa.Size = new System.Drawing.Size(88, 23);
        this.lblSearchMa.TabIndex = 0;
        this.lblSearchMa.Text = "Mã giáo viên";

        this.cbSearchMa.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchMa.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchMa.Items.AddRange(new object[] { "Tất cả", "GV001", "GV002", "GV003", "GV004" });
        this.cbSearchMa.Location = new System.Drawing.Point(108, 30);
        this.cbSearchMa.Name = "cbSearchMa";
        this.cbSearchMa.Size = new System.Drawing.Size(115, 24);
        this.cbSearchMa.TabIndex = 1;

        this.lblSearchTen.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTen.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTen.Location = new System.Drawing.Point(244, 32);
        this.lblSearchTen.Name = "lblSearchTen";
        this.lblSearchTen.Size = new System.Drawing.Size(92, 23);
        this.lblSearchTen.TabIndex = 2;
        this.lblSearchTen.Text = "Tên giáo viên";

        this.txtSearchTen.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSearchTen.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSearchTen.Location = new System.Drawing.Point(340, 30);
        this.txtSearchTen.Name = "txtSearchTen";
        this.txtSearchTen.PlaceholderText = "Nhập tên giáo viên...";
        this.txtSearchTen.Size = new System.Drawing.Size(170, 24);
        this.txtSearchTen.TabIndex = 3;

        this.lblSearchBoMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchBoMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchBoMon.Location = new System.Drawing.Point(530, 32);
        this.lblSearchBoMon.Name = "lblSearchBoMon";
        this.lblSearchBoMon.Size = new System.Drawing.Size(60, 23);
        this.lblSearchBoMon.TabIndex = 4;
        this.lblSearchBoMon.Text = "Bộ môn";

        this.cbSearchBoMon.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchBoMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchBoMon.Items.AddRange(new object[] { "Tất cả", "BM01 - CNPM", "BM02 - Mạng", "BM05 - HTTT" });
        this.cbSearchBoMon.Location = new System.Drawing.Point(594, 30);
        this.cbSearchBoMon.Name = "cbSearchBoMon";
        this.cbSearchBoMon.Size = new System.Drawing.Size(150, 24);
        this.cbSearchBoMon.TabIndex = 5;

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

        this.pnlGridHost.Controls.Add(this.dgvGiaoVien);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(625, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvGiaoVien.AllowUserToAddRows = false;
        this.dgvGiaoVien.AllowUserToDeleteRows = false;
        this.dgvGiaoVien.AutoGenerateColumns = false;
        this.dgvGiaoVien.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvGiaoVien.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvGiaoVien.ColumnHeadersHeight = 32;
        this.dgvGiaoVien.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaGV,
            this.colHoTen,
            this.colNgaySinh,
            this.colGioiTinh,
            this.colSoDienThoai,
            this.colEmail,
            this.colMaBoMon
        });
        this.dgvGiaoVien.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvGiaoVien.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvGiaoVien.Location = new System.Drawing.Point(0, 6);
        this.dgvGiaoVien.MultiSelect = false;
        this.dgvGiaoVien.Name = "dgvGiaoVien";
        this.dgvGiaoVien.ReadOnly = true;
        this.dgvGiaoVien.RowHeadersWidth = 26;
        this.dgvGiaoVien.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvGiaoVien.Size = new System.Drawing.Size(615, 500);
        this.dgvGiaoVien.TabIndex = 0;
        this.dgvGiaoVien.SelectionChanged += new System.EventHandler(this.dgvGiaoVien_SelectionChanged);

        this.colMaGV.DataPropertyName = "MaGiaoVien";
        this.colMaGV.HeaderText = "MaGiaoVien";
        this.colMaGV.Name = "colMaGV";
        this.colMaGV.ReadOnly = true;

        this.colHoTen.DataPropertyName = "HoTen";
        this.colHoTen.HeaderText = "HoTen";
        this.colHoTen.Name = "colHoTen";
        this.colHoTen.ReadOnly = true;

        this.colNgaySinh.DataPropertyName = "NgaySinh";
        this.colNgaySinh.HeaderText = "NgaySinh";
        this.colNgaySinh.Name = "colNgaySinh";
        this.colNgaySinh.ReadOnly = true;

        this.colGioiTinh.DataPropertyName = "GioiTinh";
        this.colGioiTinh.HeaderText = "GioiTinh";
        this.colGioiTinh.Name = "colGioiTinh";
        this.colGioiTinh.ReadOnly = true;

        this.colSoDienThoai.DataPropertyName = "SoDienThoai";
        this.colSoDienThoai.HeaderText = "SoDienThoai";
        this.colSoDienThoai.Name = "colSoDienThoai";
        this.colSoDienThoai.ReadOnly = true;

        this.colEmail.DataPropertyName = "Email";
        this.colEmail.HeaderText = "Email";
        this.colEmail.Name = "colEmail";
        this.colEmail.ReadOnly = true;

        this.colMaBoMon.DataPropertyName = "MaBoMon";
        this.colMaBoMon.HeaderText = "MaBoMon";
        this.colMaBoMon.Name = "colMaBoMon";
        this.colMaBoMon.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnXoa);
        this.gbInfo.Controls.Add(this.btnThem);
        this.gbInfo.Controls.Add(this.btnTaoTaiKhoan);
        this.gbInfo.Controls.Add(this.btnSua);
        this.gbInfo.Controls.Add(this.txtEmail);
        this.gbInfo.Controls.Add(this.lblEmail);
        this.gbInfo.Controls.Add(this.txtSdt);
        this.gbInfo.Controls.Add(this.lblSdt);
        this.gbInfo.Controls.Add(this.cbBoMon);
        this.gbInfo.Controls.Add(this.lblBoMon);
        this.gbInfo.Controls.Add(this.cbGioiTinh);
        this.gbInfo.Controls.Add(this.lblGioiTinh);
        this.gbInfo.Controls.Add(this.txtNgaySinh);
        this.gbInfo.Controls.Add(this.lblNgaySinh);
        this.gbInfo.Controls.Add(this.txtHoTen);
        this.gbInfo.Controls.Add(this.lblHoTen);
        this.gbInfo.Controls.Add(this.txtMaGV);
        this.gbInfo.Controls.Add(this.lblMaGV);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(635, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(355, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin";

        this.lblMaGV.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaGV.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaGV.Location = new System.Drawing.Point(16, 36);
        this.lblMaGV.Name = "lblMaGV";
        this.lblMaGV.Size = new System.Drawing.Size(100, 24);
        this.lblMaGV.TabIndex = 0;
        this.lblMaGV.Text = "Mã giáo viên";

        this.txtMaGV.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaGV.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaGV.Location = new System.Drawing.Point(124, 34);
        this.txtMaGV.Name = "txtMaGV";
        this.txtMaGV.Size = new System.Drawing.Size(212, 24);
        this.txtMaGV.TabIndex = 1;

        this.lblHoTen.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblHoTen.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblHoTen.Location = new System.Drawing.Point(16, 76);
        this.lblHoTen.Name = "lblHoTen";
        this.lblHoTen.Size = new System.Drawing.Size(100, 24);
        this.lblHoTen.TabIndex = 2;
        this.lblHoTen.Text = "Họ tên";

        this.txtHoTen.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtHoTen.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtHoTen.Location = new System.Drawing.Point(124, 74);
        this.txtHoTen.Name = "txtHoTen";
        this.txtHoTen.Size = new System.Drawing.Size(212, 24);
        this.txtHoTen.TabIndex = 3;

        this.lblNgaySinh.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgaySinh.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgaySinh.Location = new System.Drawing.Point(16, 116);
        this.lblNgaySinh.Name = "lblNgaySinh";
        this.lblNgaySinh.Size = new System.Drawing.Size(100, 24);
        this.lblNgaySinh.TabIndex = 4;
        this.lblNgaySinh.Text = "Ngày sinh";

        this.txtNgaySinh.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNgaySinh.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNgaySinh.Location = new System.Drawing.Point(124, 114);
        this.txtNgaySinh.Name = "txtNgaySinh";
        this.txtNgaySinh.Size = new System.Drawing.Size(212, 24);
        this.txtNgaySinh.TabIndex = 5;

        this.lblGioiTinh.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblGioiTinh.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblGioiTinh.Location = new System.Drawing.Point(16, 156);
        this.lblGioiTinh.Name = "lblGioiTinh";
        this.lblGioiTinh.Size = new System.Drawing.Size(100, 24);
        this.lblGioiTinh.TabIndex = 6;
        this.lblGioiTinh.Text = "Giới tính";

        this.cbGioiTinh.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbGioiTinh.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbGioiTinh.Items.AddRange(new object[] { "Nam", "Nữ" });
        this.cbGioiTinh.Location = new System.Drawing.Point(124, 154);
        this.cbGioiTinh.Name = "cbGioiTinh";
        this.cbGioiTinh.Size = new System.Drawing.Size(212, 24);
        this.cbGioiTinh.TabIndex = 7;

        this.lblBoMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblBoMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblBoMon.Location = new System.Drawing.Point(16, 196);
        this.lblBoMon.Name = "lblBoMon";
        this.lblBoMon.Size = new System.Drawing.Size(100, 24);
        this.lblBoMon.TabIndex = 8;
        this.lblBoMon.Text = "Bộ môn";

        this.cbBoMon.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbBoMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbBoMon.Items.AddRange(new object[] { "BM01 - Công nghệ phần mềm", "BM02 - Mạng máy tính", "BM03 - Khoa học máy tính", "BM04 - Kỹ thuật máy tính", "BM05 - Hệ thống thông tin" });
        this.cbBoMon.Location = new System.Drawing.Point(124, 194);
        this.cbBoMon.Name = "cbBoMon";
        this.cbBoMon.Size = new System.Drawing.Size(212, 24);
        this.cbBoMon.TabIndex = 9;

        this.lblSdt.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSdt.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSdt.Location = new System.Drawing.Point(16, 236);
        this.lblSdt.Name = "lblSdt";
        this.lblSdt.Size = new System.Drawing.Size(100, 24);
        this.lblSdt.TabIndex = 10;
        this.lblSdt.Text = "Số điện thoại";

        this.txtSdt.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSdt.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSdt.Location = new System.Drawing.Point(124, 234);
        this.txtSdt.Name = "txtSdt";
        this.txtSdt.Size = new System.Drawing.Size(212, 24);
        this.txtSdt.TabIndex = 11;

        this.lblEmail.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblEmail.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblEmail.Location = new System.Drawing.Point(16, 276);
        this.lblEmail.Name = "lblEmail";
        this.lblEmail.Size = new System.Drawing.Size(100, 24);
        this.lblEmail.TabIndex = 12;
        this.lblEmail.Text = "Email";

        this.txtEmail.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtEmail.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtEmail.Location = new System.Drawing.Point(124, 274);
        this.txtEmail.Name = "txtEmail";
        this.txtEmail.Size = new System.Drawing.Size(212, 24);
        this.txtEmail.TabIndex = 13;

        this.btnSua.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnSua.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnSua.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnSua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnSua.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnSua.Location = new System.Drawing.Point(28, 358);
        this.btnSua.Name = "btnSua";
        this.btnSua.Size = new System.Drawing.Size(140, 34);
        this.btnSua.TabIndex = 14;
        this.btnSua.Text = "Sửa";
        this.btnSua.UseVisualStyleBackColor = false;

        this.btnTaoTaiKhoan.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnTaoTaiKhoan.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnTaoTaiKhoan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnTaoTaiKhoan.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnTaoTaiKhoan.ForeColor = System.Drawing.Color.DarkRed;
        this.btnTaoTaiKhoan.Location = new System.Drawing.Point(188, 358);
        this.btnTaoTaiKhoan.Name = "btnTaoTaiKhoan";
        this.btnTaoTaiKhoan.Size = new System.Drawing.Size(140, 34);
        this.btnTaoTaiKhoan.TabIndex = 15;
        this.btnTaoTaiKhoan.Text = "Tạo tài khoản";
        this.btnTaoTaiKhoan.UseVisualStyleBackColor = false;

        this.btnThem.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnThem.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnThem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnThem.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnThem.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnThem.Location = new System.Drawing.Point(28, 408);
        this.btnThem.Name = "btnThem";
        this.btnThem.Size = new System.Drawing.Size(140, 34);
        this.btnThem.TabIndex = 16;
        this.btnThem.Text = "Thêm";
        this.btnThem.UseVisualStyleBackColor = false;

        this.btnXoa.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnXoa.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnXoa.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnXoa.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnXoa.ForeColor = System.Drawing.Color.DarkRed;
        this.btnXoa.Location = new System.Drawing.Point(188, 408);
        this.btnXoa.Name = "btnXoa";
        this.btnXoa.Size = new System.Drawing.Size(140, 34);
        this.btnXoa.TabIndex = 17;
        this.btnXoa.Text = "Xóa";
        this.btnXoa.UseVisualStyleBackColor = false;

        // UcQuanLyGiaoVien
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcQuanLyGiaoVien";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcQuanLyGiaoVien_Load);

        this.gbSearch.ResumeLayout(false);
        this.gbSearch.PerformLayout();
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvGiaoVien)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchMa;
    private System.Windows.Forms.ComboBox cbSearchMa;
    private System.Windows.Forms.Label lblSearchTen;
    private System.Windows.Forms.TextBox txtSearchTen;
    private System.Windows.Forms.Label lblSearchBoMon;
    private System.Windows.Forms.ComboBox cbSearchBoMon;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvGiaoVien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaGV;
    private System.Windows.Forms.DataGridViewTextBoxColumn colHoTen;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgaySinh;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGioiTinh;
    private System.Windows.Forms.DataGridViewTextBoxColumn colSoDienThoai;
    private System.Windows.Forms.DataGridViewTextBoxColumn colEmail;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaBoMon;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaGV;
    private System.Windows.Forms.TextBox txtMaGV;
    private System.Windows.Forms.Label lblHoTen;
    private System.Windows.Forms.TextBox txtHoTen;
    private System.Windows.Forms.Label lblNgaySinh;
    private System.Windows.Forms.TextBox txtNgaySinh;
    private System.Windows.Forms.Label lblGioiTinh;
    private System.Windows.Forms.ComboBox cbGioiTinh;
    private System.Windows.Forms.Label lblBoMon;
    private System.Windows.Forms.ComboBox cbBoMon;
    private System.Windows.Forms.Label lblSdt;
    private System.Windows.Forms.TextBox txtSdt;
    private System.Windows.Forms.Label lblEmail;
    private System.Windows.Forms.TextBox txtEmail;
    private System.Windows.Forms.Button btnSua;
    private System.Windows.Forms.Button btnTaoTaiKhoan;
    private System.Windows.Forms.Button btnThem;
    private System.Windows.Forms.Button btnXoa;
}
