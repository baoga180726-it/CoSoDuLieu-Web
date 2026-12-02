namespace CoSoDuLieu.Views;

partial class UcQuanLyTaiKhoan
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
        this.txtSearchTenDN = new System.Windows.Forms.TextBox();
        this.lblSearchTenDN = new System.Windows.Forms.Label();
        this.cbSearchVaiTro = new System.Windows.Forms.ComboBox();
        this.lblSearchVaiTro = new System.Windows.Forms.Label();
        this.cbSearchMaTK = new System.Windows.Forms.ComboBox();
        this.lblSearchMaTK = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvTaiKhoan = new System.Windows.Forms.DataGridView();
        this.colMaTaiKhoan = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenDangNhap = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMatKhau = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colVaiTro = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMaNV = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMaGV = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgayTao = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTrangThai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnXoa = new System.Windows.Forms.Button();
        this.btnThem = new System.Windows.Forms.Button();
        this.btnBan = new System.Windows.Forms.Button();
        this.btnSua = new System.Windows.Forms.Button();
        this.cbTrangThai = new System.Windows.Forms.ComboBox();
        this.lblTrangThai = new System.Windows.Forms.Label();
        this.txtNgayTao = new System.Windows.Forms.TextBox();
        this.lblNgayTao = new System.Windows.Forms.Label();
        this.cbLienKet = new System.Windows.Forms.ComboBox();
        this.lblLienKet = new System.Windows.Forms.Label();
        this.cbVaiTro = new System.Windows.Forms.ComboBox();
        this.lblVaiTro = new System.Windows.Forms.Label();
        this.txtMatKhau = new System.Windows.Forms.TextBox();
        this.lblMatKhau = new System.Windows.Forms.Label();
        this.txtTenDangNhap = new System.Windows.Forms.TextBox();
        this.lblTenDangNhap = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvTaiKhoan)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.txtSearchTenDN);
        this.gbSearch.Controls.Add(this.lblSearchTenDN);
        this.gbSearch.Controls.Add(this.cbSearchVaiTro);
        this.gbSearch.Controls.Add(this.lblSearchVaiTro);
        this.gbSearch.Controls.Add(this.cbSearchMaTK);
        this.gbSearch.Controls.Add(this.lblSearchMaTK);
        this.gbSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbSearch.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbSearch.ForeColor = System.Drawing.Color.White;
        this.gbSearch.Location = new System.Drawing.Point(0, 0);
        this.gbSearch.Name = "gbSearch";
        this.gbSearch.Size = new System.Drawing.Size(1000, 74);
        this.gbSearch.TabIndex = 0;
        this.gbSearch.TabStop = false;
        this.gbSearch.Text = "Tìm Kiếm";

        this.lblSearchMaTK.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchMaTK.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchMaTK.Location = new System.Drawing.Point(16, 32);
        this.lblSearchMaTK.Name = "lblSearchMaTK";
        this.lblSearchMaTK.Size = new System.Drawing.Size(88, 23);
        this.lblSearchMaTK.TabIndex = 0;
        this.lblSearchMaTK.Text = "Mã tài khoản";

        this.cbSearchMaTK.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchMaTK.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchMaTK.Items.AddRange(new object[] { "Tất cả", "TK000", "TK001", "TK002", "TK011" });
        this.cbSearchMaTK.Location = new System.Drawing.Point(108, 30);
        this.cbSearchMaTK.Name = "cbSearchMaTK";
        this.cbSearchMaTK.Size = new System.Drawing.Size(115, 24);
        this.cbSearchMaTK.TabIndex = 1;

        this.lblSearchVaiTro.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchVaiTro.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchVaiTro.Location = new System.Drawing.Point(244, 32);
        this.lblSearchVaiTro.Name = "lblSearchVaiTro";
        this.lblSearchVaiTro.Size = new System.Drawing.Size(55, 23);
        this.lblSearchVaiTro.TabIndex = 2;
        this.lblSearchVaiTro.Text = "Vai trò";

        this.cbSearchVaiTro.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchVaiTro.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchVaiTro.Items.AddRange(new object[] { "Tất cả", "GiaoVien", "NhanVien", "TruongTrungTam" });
        this.cbSearchVaiTro.Location = new System.Drawing.Point(304, 30);
        this.cbSearchVaiTro.Name = "cbSearchVaiTro";
        this.cbSearchVaiTro.Size = new System.Drawing.Size(150, 24);
        this.cbSearchVaiTro.TabIndex = 3;

        this.lblSearchTenDN.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTenDN.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTenDN.Location = new System.Drawing.Point(474, 32);
        this.lblSearchTenDN.Name = "lblSearchTenDN";
        this.lblSearchTenDN.Size = new System.Drawing.Size(100, 23);
        this.lblSearchTenDN.TabIndex = 4;
        this.lblSearchTenDN.Text = "Tên đăng nhập";

        this.txtSearchTenDN.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSearchTenDN.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSearchTenDN.Location = new System.Drawing.Point(578, 30);
        this.txtSearchTenDN.Name = "txtSearchTenDN";
        this.txtSearchTenDN.PlaceholderText = "Nhập tên đăng nhập...";
        this.txtSearchTenDN.Size = new System.Drawing.Size(165, 24);
        this.txtSearchTenDN.TabIndex = 5;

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

        this.pnlGridHost.Controls.Add(this.dgvTaiKhoan);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(625, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvTaiKhoan.AllowUserToAddRows = false;
        this.dgvTaiKhoan.AllowUserToDeleteRows = false;
        this.dgvTaiKhoan.AutoGenerateColumns = false;
        this.dgvTaiKhoan.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvTaiKhoan.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvTaiKhoan.ColumnHeadersHeight = 32;
        this.dgvTaiKhoan.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaTaiKhoan,
            this.colTenDangNhap,
            this.colMatKhau,
            this.colVaiTro,
            this.colMaNV,
            this.colMaGV,
            this.colNgayTao,
            this.colTrangThai
        });
        this.dgvTaiKhoan.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvTaiKhoan.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvTaiKhoan.Location = new System.Drawing.Point(0, 6);
        this.dgvTaiKhoan.MultiSelect = false;
        this.dgvTaiKhoan.Name = "dgvTaiKhoan";
        this.dgvTaiKhoan.ReadOnly = true;
        this.dgvTaiKhoan.RowHeadersWidth = 26;
        this.dgvTaiKhoan.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvTaiKhoan.Size = new System.Drawing.Size(615, 500);
        this.dgvTaiKhoan.TabIndex = 0;
        this.dgvTaiKhoan.SelectionChanged += new System.EventHandler(this.dgvTaiKhoan_SelectionChanged);

        this.colMaTaiKhoan.DataPropertyName = "MaTaiKhoan";
        this.colMaTaiKhoan.HeaderText = "MaTK";
        this.colMaTaiKhoan.Name = "colMaTaiKhoan";
        this.colMaTaiKhoan.ReadOnly = true;

        this.colTenDangNhap.DataPropertyName = "TenDangNhap";
        this.colTenDangNhap.HeaderText = "TenDangNhap";
        this.colTenDangNhap.Name = "colTenDangNhap";
        this.colTenDangNhap.ReadOnly = true;

        this.colMatKhau.DataPropertyName = "MatKhau";
        this.colMatKhau.HeaderText = "MatKhau";
        this.colMatKhau.Name = "colMatKhau";
        this.colMatKhau.ReadOnly = true;

        this.colVaiTro.DataPropertyName = "VaiTro";
        this.colVaiTro.HeaderText = "VaiTro";
        this.colVaiTro.Name = "colVaiTro";
        this.colVaiTro.ReadOnly = true;

        this.colMaNV.DataPropertyName = "MaNhanVien";
        this.colMaNV.HeaderText = "MaNV";
        this.colMaNV.Name = "colMaNV";
        this.colMaNV.ReadOnly = true;

        this.colMaGV.DataPropertyName = "MaGiaoVien";
        this.colMaGV.HeaderText = "MaGV";
        this.colMaGV.Name = "colMaGV";
        this.colMaGV.ReadOnly = true;

        this.colNgayTao.DataPropertyName = "NgayTao";
        this.colNgayTao.HeaderText = "NgayTao";
        this.colNgayTao.Name = "colNgayTao";
        this.colNgayTao.ReadOnly = true;

        this.colTrangThai.DataPropertyName = "TrangThai";
        this.colTrangThai.HeaderText = "TrangThai";
        this.colTrangThai.Name = "colTrangThai";
        this.colTrangThai.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnXoa);
        this.gbInfo.Controls.Add(this.btnThem);
        this.gbInfo.Controls.Add(this.btnBan);
        this.gbInfo.Controls.Add(this.btnSua);
        this.gbInfo.Controls.Add(this.cbTrangThai);
        this.gbInfo.Controls.Add(this.lblTrangThai);
        this.gbInfo.Controls.Add(this.txtNgayTao);
        this.gbInfo.Controls.Add(this.lblNgayTao);
        this.gbInfo.Controls.Add(this.cbLienKet);
        this.gbInfo.Controls.Add(this.lblLienKet);
        this.gbInfo.Controls.Add(this.cbVaiTro);
        this.gbInfo.Controls.Add(this.lblVaiTro);
        this.gbInfo.Controls.Add(this.txtMatKhau);
        this.gbInfo.Controls.Add(this.lblMatKhau);
        this.gbInfo.Controls.Add(this.txtTenDangNhap);
        this.gbInfo.Controls.Add(this.lblTenDangNhap);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(635, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(355, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin";

        this.lblTenDangNhap.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTenDangNhap.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTenDangNhap.Location = new System.Drawing.Point(16, 40);
        this.lblTenDangNhap.Name = "lblTenDangNhap";
        this.lblTenDangNhap.Size = new System.Drawing.Size(102, 24);
        this.lblTenDangNhap.TabIndex = 0;
        this.lblTenDangNhap.Text = "Tên đăng nhập";

        this.txtTenDangNhap.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTenDangNhap.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTenDangNhap.Location = new System.Drawing.Point(126, 38);
        this.txtTenDangNhap.Name = "txtTenDangNhap";
        this.txtTenDangNhap.Size = new System.Drawing.Size(210, 24);
        this.txtTenDangNhap.TabIndex = 1;

        this.lblMatKhau.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMatKhau.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMatKhau.Location = new System.Drawing.Point(16, 82);
        this.lblMatKhau.Name = "lblMatKhau";
        this.lblMatKhau.Size = new System.Drawing.Size(102, 24);
        this.lblMatKhau.TabIndex = 2;
        this.lblMatKhau.Text = "Mật khẩu";

        this.txtMatKhau.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMatKhau.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMatKhau.Location = new System.Drawing.Point(126, 80);
        this.txtMatKhau.Name = "txtMatKhau";
        this.txtMatKhau.Size = new System.Drawing.Size(210, 24);
        this.txtMatKhau.TabIndex = 3;

        this.lblVaiTro.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblVaiTro.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblVaiTro.Location = new System.Drawing.Point(16, 124);
        this.lblVaiTro.Name = "lblVaiTro";
        this.lblVaiTro.Size = new System.Drawing.Size(102, 24);
        this.lblVaiTro.TabIndex = 4;
        this.lblVaiTro.Text = "Vai trò";

        this.cbVaiTro.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbVaiTro.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbVaiTro.Items.AddRange(new object[] { "Giáo viên (GiaoVien)", "Nhân viên (NhanVien)", "Trưởng trung tâm (TruongTrungTam)" });
        this.cbVaiTro.Location = new System.Drawing.Point(126, 122);
        this.cbVaiTro.Name = "cbVaiTro";
        this.cbVaiTro.Size = new System.Drawing.Size(210, 24);
        this.cbVaiTro.TabIndex = 5;

        this.lblLienKet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLienKet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLienKet.Location = new System.Drawing.Point(16, 166);
        this.lblLienKet.Name = "lblLienKet";
        this.lblLienKet.Size = new System.Drawing.Size(102, 24);
        this.lblLienKet.TabIndex = 6;
        this.lblLienKet.Text = "Hồ sơ gắn";

        this.cbLienKet.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbLienKet.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbLienKet.Items.AddRange(new object[] { "(Không gắn hồ sơ)", "GV001 - Nguyễn Minh Anh", "GV002 - Trần Thu Hà", "NV001 - Nguyễn Văn An", "NV002 - Lê Thị Bình" });
        this.cbLienKet.Location = new System.Drawing.Point(126, 164);
        this.cbLienKet.Name = "cbLienKet";
        this.cbLienKet.Size = new System.Drawing.Size(210, 24);
        this.cbLienKet.TabIndex = 7;

        this.lblNgayTao.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgayTao.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgayTao.Location = new System.Drawing.Point(16, 208);
        this.lblNgayTao.Name = "lblNgayTao";
        this.lblNgayTao.Size = new System.Drawing.Size(102, 24);
        this.lblNgayTao.TabIndex = 8;
        this.lblNgayTao.Text = "Ngày tạo";

        this.txtNgayTao.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtNgayTao.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNgayTao.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNgayTao.Location = new System.Drawing.Point(126, 206);
        this.txtNgayTao.Name = "txtNgayTao";
        this.txtNgayTao.ReadOnly = true;
        this.txtNgayTao.Size = new System.Drawing.Size(210, 24);
        this.txtNgayTao.TabIndex = 9;

        this.lblTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTrangThai.Location = new System.Drawing.Point(16, 250);
        this.lblTrangThai.Name = "lblTrangThai";
        this.lblTrangThai.Size = new System.Drawing.Size(102, 24);
        this.lblTrangThai.TabIndex = 10;
        this.lblTrangThai.Text = "Trạng thái";

        this.cbTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTrangThai.Items.AddRange(new object[] { "Hoạt động (1)", "Tạm khóa (0)" });
        this.cbTrangThai.Location = new System.Drawing.Point(126, 248);
        this.cbTrangThai.Name = "cbTrangThai";
        this.cbTrangThai.Size = new System.Drawing.Size(210, 24);
        this.cbTrangThai.TabIndex = 11;

        this.btnSua.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnSua.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnSua.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnSua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnSua.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnSua.Location = new System.Drawing.Point(28, 336);
        this.btnSua.Name = "btnSua";
        this.btnSua.Size = new System.Drawing.Size(140, 34);
        this.btnSua.TabIndex = 12;
        this.btnSua.Text = "Sửa";
        this.btnSua.UseVisualStyleBackColor = false;

        this.btnBan.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnBan.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnBan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnBan.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnBan.ForeColor = System.Drawing.Color.DarkRed;
        this.btnBan.Location = new System.Drawing.Point(188, 336);
        this.btnBan.Name = "btnBan";
        this.btnBan.Size = new System.Drawing.Size(140, 34);
        this.btnBan.TabIndex = 13;
        this.btnBan.Text = "Khóa / Mở khóa";
        this.btnBan.UseVisualStyleBackColor = false;

        this.btnThem.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnThem.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnThem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnThem.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnThem.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnThem.Location = new System.Drawing.Point(28, 386);
        this.btnThem.Name = "btnThem";
        this.btnThem.Size = new System.Drawing.Size(140, 34);
        this.btnThem.TabIndex = 14;
        this.btnThem.Text = "Thêm";
        this.btnThem.UseVisualStyleBackColor = false;

        this.btnXoa.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnXoa.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnXoa.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnXoa.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnXoa.ForeColor = System.Drawing.Color.DarkRed;
        this.btnXoa.Location = new System.Drawing.Point(188, 386);
        this.btnXoa.Name = "btnXoa";
        this.btnXoa.Size = new System.Drawing.Size(140, 34);
        this.btnXoa.TabIndex = 15;
        this.btnXoa.Text = "Xóa";
        this.btnXoa.UseVisualStyleBackColor = false;

        // UcQuanLyTaiKhoan
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcQuanLyTaiKhoan";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcQuanLyTaiKhoan_Load);

        this.gbSearch.ResumeLayout(false);
        this.gbSearch.PerformLayout();
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvTaiKhoan)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchMaTK;
    private System.Windows.Forms.ComboBox cbSearchMaTK;
    private System.Windows.Forms.Label lblSearchVaiTro;
    private System.Windows.Forms.ComboBox cbSearchVaiTro;
    private System.Windows.Forms.Label lblSearchTenDN;
    private System.Windows.Forms.TextBox txtSearchTenDN;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvTaiKhoan;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaTaiKhoan;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenDangNhap;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMatKhau;
    private System.Windows.Forms.DataGridViewTextBoxColumn colVaiTro;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaNV;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaGV;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgayTao;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTrangThai;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblTenDangNhap;
    private System.Windows.Forms.TextBox txtTenDangNhap;
    private System.Windows.Forms.Label lblMatKhau;
    private System.Windows.Forms.TextBox txtMatKhau;
    private System.Windows.Forms.Label lblVaiTro;
    private System.Windows.Forms.ComboBox cbVaiTro;
    private System.Windows.Forms.Label lblLienKet;
    private System.Windows.Forms.ComboBox cbLienKet;
    private System.Windows.Forms.Label lblNgayTao;
    private System.Windows.Forms.TextBox txtNgayTao;
    private System.Windows.Forms.Label lblTrangThai;
    private System.Windows.Forms.ComboBox cbTrangThai;
    private System.Windows.Forms.Button btnSua;
    private System.Windows.Forms.Button btnBan;
    private System.Windows.Forms.Button btnThem;
    private System.Windows.Forms.Button btnXoa;
}
