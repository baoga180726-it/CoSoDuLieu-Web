namespace CoSoDuLieu.Views;

partial class UcQuanLyNhanVien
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
        this.txtSearchTen = new System.Windows.Forms.TextBox();
        this.lblSearchTen = new System.Windows.Forms.Label();
        this.cbSearchMa = new System.Windows.Forms.ComboBox();
        this.lblSearchMa = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvNhanVien = new System.Windows.Forms.DataGridView();
        this.colMaNV = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colHoTen = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgaySinh = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGioiTinh = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colSoDienThoai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colEmail = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnXoa = new System.Windows.Forms.Button();
        this.btnThem = new System.Windows.Forms.Button();
        this.btnTaoTaiKhoan = new System.Windows.Forms.Button();
        this.btnSua = new System.Windows.Forms.Button();
        this.txtEmail = new System.Windows.Forms.TextBox();
        this.lblEmail = new System.Windows.Forms.Label();
        this.txtSdt = new System.Windows.Forms.TextBox();
        this.lblSdt = new System.Windows.Forms.Label();
        this.cbGioiTinh = new System.Windows.Forms.ComboBox();
        this.lblGioiTinh = new System.Windows.Forms.Label();
        this.txtNgaySinh = new System.Windows.Forms.TextBox();
        this.lblNgaySinh = new System.Windows.Forms.Label();
        this.txtHoTen = new System.Windows.Forms.TextBox();
        this.lblHoTen = new System.Windows.Forms.Label();
        this.txtMaNV = new System.Windows.Forms.TextBox();
        this.lblMaNV = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvNhanVien)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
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
        this.lblSearchMa.Text = "Mã nhân viên";

        this.cbSearchMa.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchMa.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchMa.Items.AddRange(new object[] { "Tất cả", "NV001", "NV002", "NV003", "NV004" });
        this.cbSearchMa.Location = new System.Drawing.Point(110, 30);
        this.cbSearchMa.Name = "cbSearchMa";
        this.cbSearchMa.Size = new System.Drawing.Size(120, 24);
        this.cbSearchMa.TabIndex = 1;

        this.lblSearchTen.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTen.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTen.Location = new System.Drawing.Point(254, 32);
        this.lblSearchTen.Name = "lblSearchTen";
        this.lblSearchTen.Size = new System.Drawing.Size(92, 23);
        this.lblSearchTen.TabIndex = 2;
        this.lblSearchTen.Text = "Tên nhân viên";

        this.txtSearchTen.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSearchTen.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSearchTen.Location = new System.Drawing.Point(350, 30);
        this.txtSearchTen.Name = "txtSearchTen";
        this.txtSearchTen.PlaceholderText = "Nhập tên nhân viên...";
        this.txtSearchTen.Size = new System.Drawing.Size(195, 24);
        this.txtSearchTen.TabIndex = 3;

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

        this.pnlGridHost.Controls.Add(this.dgvNhanVien);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(625, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvNhanVien.AllowUserToAddRows = false;
        this.dgvNhanVien.AllowUserToDeleteRows = false;
        this.dgvNhanVien.AutoGenerateColumns = false;
        this.dgvNhanVien.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvNhanVien.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvNhanVien.ColumnHeadersHeight = 32;
        this.dgvNhanVien.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaNV,
            this.colHoTen,
            this.colNgaySinh,
            this.colGioiTinh,
            this.colSoDienThoai,
            this.colEmail
        });
        this.dgvNhanVien.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvNhanVien.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvNhanVien.Location = new System.Drawing.Point(0, 6);
        this.dgvNhanVien.MultiSelect = false;
        this.dgvNhanVien.Name = "dgvNhanVien";
        this.dgvNhanVien.ReadOnly = true;
        this.dgvNhanVien.RowHeadersWidth = 26;
        this.dgvNhanVien.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvNhanVien.Size = new System.Drawing.Size(615, 500);
        this.dgvNhanVien.TabIndex = 0;
        this.dgvNhanVien.SelectionChanged += new System.EventHandler(this.dgvNhanVien_SelectionChanged);

        this.colMaNV.DataPropertyName = "MaNhanVien";
        this.colMaNV.HeaderText = "MaNhanVien";
        this.colMaNV.Name = "colMaNV";
        this.colMaNV.ReadOnly = true;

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
        this.gbInfo.Controls.Add(this.cbGioiTinh);
        this.gbInfo.Controls.Add(this.lblGioiTinh);
        this.gbInfo.Controls.Add(this.txtNgaySinh);
        this.gbInfo.Controls.Add(this.lblNgaySinh);
        this.gbInfo.Controls.Add(this.txtHoTen);
        this.gbInfo.Controls.Add(this.lblHoTen);
        this.gbInfo.Controls.Add(this.txtMaNV);
        this.gbInfo.Controls.Add(this.lblMaNV);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(635, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(355, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin";

        this.lblMaNV.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaNV.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaNV.Location = new System.Drawing.Point(16, 40);
        this.lblMaNV.Name = "lblMaNV";
        this.lblMaNV.Size = new System.Drawing.Size(100, 24);
        this.lblMaNV.TabIndex = 0;
        this.lblMaNV.Text = "Mã nhân viên";

        this.txtMaNV.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaNV.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaNV.Location = new System.Drawing.Point(124, 38);
        this.txtMaNV.Name = "txtMaNV";
        this.txtMaNV.Size = new System.Drawing.Size(212, 24);
        this.txtMaNV.TabIndex = 1;

        this.lblHoTen.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblHoTen.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblHoTen.Location = new System.Drawing.Point(16, 82);
        this.lblHoTen.Name = "lblHoTen";
        this.lblHoTen.Size = new System.Drawing.Size(100, 24);
        this.lblHoTen.TabIndex = 2;
        this.lblHoTen.Text = "Họ tên";

        this.txtHoTen.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtHoTen.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtHoTen.Location = new System.Drawing.Point(124, 80);
        this.txtHoTen.Name = "txtHoTen";
        this.txtHoTen.Size = new System.Drawing.Size(212, 24);
        this.txtHoTen.TabIndex = 3;

        this.lblNgaySinh.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgaySinh.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgaySinh.Location = new System.Drawing.Point(16, 124);
        this.lblNgaySinh.Name = "lblNgaySinh";
        this.lblNgaySinh.Size = new System.Drawing.Size(100, 24);
        this.lblNgaySinh.TabIndex = 4;
        this.lblNgaySinh.Text = "Ngày sinh";

        this.txtNgaySinh.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNgaySinh.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNgaySinh.Location = new System.Drawing.Point(124, 122);
        this.txtNgaySinh.Name = "txtNgaySinh";
        this.txtNgaySinh.Size = new System.Drawing.Size(212, 24);
        this.txtNgaySinh.TabIndex = 5;

        this.lblGioiTinh.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblGioiTinh.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblGioiTinh.Location = new System.Drawing.Point(16, 166);
        this.lblGioiTinh.Name = "lblGioiTinh";
        this.lblGioiTinh.Size = new System.Drawing.Size(100, 24);
        this.lblGioiTinh.TabIndex = 6;
        this.lblGioiTinh.Text = "Giới tính";

        this.cbGioiTinh.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbGioiTinh.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbGioiTinh.Items.AddRange(new object[] { "Nam", "Nữ" });
        this.cbGioiTinh.Location = new System.Drawing.Point(124, 164);
        this.cbGioiTinh.Name = "cbGioiTinh";
        this.cbGioiTinh.Size = new System.Drawing.Size(212, 24);
        this.cbGioiTinh.TabIndex = 7;

        this.lblSdt.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSdt.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSdt.Location = new System.Drawing.Point(16, 208);
        this.lblSdt.Name = "lblSdt";
        this.lblSdt.Size = new System.Drawing.Size(100, 24);
        this.lblSdt.TabIndex = 8;
        this.lblSdt.Text = "Số điện thoại";

        this.txtSdt.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSdt.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSdt.Location = new System.Drawing.Point(124, 206);
        this.txtSdt.Name = "txtSdt";
        this.txtSdt.Size = new System.Drawing.Size(212, 24);
        this.txtSdt.TabIndex = 9;

        this.lblEmail.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblEmail.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblEmail.Location = new System.Drawing.Point(16, 250);
        this.lblEmail.Name = "lblEmail";
        this.lblEmail.Size = new System.Drawing.Size(100, 24);
        this.lblEmail.TabIndex = 10;
        this.lblEmail.Text = "Email";

        this.txtEmail.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtEmail.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtEmail.Location = new System.Drawing.Point(124, 248);
        this.txtEmail.Name = "txtEmail";
        this.txtEmail.Size = new System.Drawing.Size(212, 24);
        this.txtEmail.TabIndex = 11;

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

        this.btnTaoTaiKhoan.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnTaoTaiKhoan.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnTaoTaiKhoan.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnTaoTaiKhoan.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnTaoTaiKhoan.ForeColor = System.Drawing.Color.DarkRed;
        this.btnTaoTaiKhoan.Location = new System.Drawing.Point(188, 336);
        this.btnTaoTaiKhoan.Name = "btnTaoTaiKhoan";
        this.btnTaoTaiKhoan.Size = new System.Drawing.Size(140, 34);
        this.btnTaoTaiKhoan.TabIndex = 13;
        this.btnTaoTaiKhoan.Text = "Tạo tài khoản";
        this.btnTaoTaiKhoan.UseVisualStyleBackColor = false;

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

        // UcQuanLyNhanVien
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcQuanLyNhanVien";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcQuanLyNhanVien_Load);

        this.gbSearch.ResumeLayout(false);
        this.gbSearch.PerformLayout();
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvNhanVien)).EndInit();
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
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvNhanVien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaNV;
    private System.Windows.Forms.DataGridViewTextBoxColumn colHoTen;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgaySinh;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGioiTinh;
    private System.Windows.Forms.DataGridViewTextBoxColumn colSoDienThoai;
    private System.Windows.Forms.DataGridViewTextBoxColumn colEmail;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaNV;
    private System.Windows.Forms.TextBox txtMaNV;
    private System.Windows.Forms.Label lblHoTen;
    private System.Windows.Forms.TextBox txtHoTen;
    private System.Windows.Forms.Label lblNgaySinh;
    private System.Windows.Forms.TextBox txtNgaySinh;
    private System.Windows.Forms.Label lblGioiTinh;
    private System.Windows.Forms.ComboBox cbGioiTinh;
    private System.Windows.Forms.Label lblSdt;
    private System.Windows.Forms.TextBox txtSdt;
    private System.Windows.Forms.Label lblEmail;
    private System.Windows.Forms.TextBox txtEmail;
    private System.Windows.Forms.Button btnSua;
    private System.Windows.Forms.Button btnTaoTaiKhoan;
    private System.Windows.Forms.Button btnThem;
    private System.Windows.Forms.Button btnXoa;
}
