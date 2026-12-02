namespace CoSoDuLieu.Views;

partial class UcPhongThucHanh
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
        this.cbSearchSucChua = new System.Windows.Forms.ComboBox();
        this.lblSearchSucChua = new System.Windows.Forms.Label();
        this.cbSearchTietKT = new System.Windows.Forms.ComboBox();
        this.lblSearchTietKT = new System.Windows.Forms.Label();
        this.cbSearchTietBD = new System.Windows.Forms.ComboBox();
        this.lblSearchTietBD = new System.Windows.Forms.Label();
        this.dtSearchNgay = new System.Windows.Forms.DateTimePicker();
        this.lblSearchNgay = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvPhong = new System.Windows.Forms.DataGridView();
        this.colMaPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colViTri = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colSucChua = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTrangThai = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnTimPhongTrong = new System.Windows.Forms.Button();
        this.btnXoa = new System.Windows.Forms.Button();
        this.btnSua = new System.Windows.Forms.Button();
        this.btnThem = new System.Windows.Forms.Button();
        this.cbTrangThai = new System.Windows.Forms.ComboBox();
        this.lblTrangThai = new System.Windows.Forms.Label();
        this.txtSucChua = new System.Windows.Forms.TextBox();
        this.lblSucChua = new System.Windows.Forms.Label();
        this.txtViTri = new System.Windows.Forms.TextBox();
        this.lblViTri = new System.Windows.Forms.Label();
        this.txtTenPhong = new System.Windows.Forms.TextBox();
        this.lblTenPhong = new System.Windows.Forms.Label();
        this.txtMaPhong = new System.Windows.Forms.TextBox();
        this.lblMaPhong = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvPhong)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.cbSearchTrangThai);
        this.gbSearch.Controls.Add(this.lblSearchTrangThai);
        this.gbSearch.Controls.Add(this.cbSearchSucChua);
        this.gbSearch.Controls.Add(this.lblSearchSucChua);
        this.gbSearch.Controls.Add(this.cbSearchTietKT);
        this.gbSearch.Controls.Add(this.lblSearchTietKT);
        this.gbSearch.Controls.Add(this.cbSearchTietBD);
        this.gbSearch.Controls.Add(this.lblSearchTietBD);
        this.gbSearch.Controls.Add(this.dtSearchNgay);
        this.gbSearch.Controls.Add(this.lblSearchNgay);
        this.gbSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbSearch.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbSearch.ForeColor = System.Drawing.Color.White;
        this.gbSearch.Location = new System.Drawing.Point(0, 0);
        this.gbSearch.Name = "gbSearch";
        this.gbSearch.Size = new System.Drawing.Size(1000, 74);
        this.gbSearch.TabIndex = 0;
        this.gbSearch.TabStop = false;
        this.gbSearch.Text = "Tra Cứu Phòng Thực Hành & Phòng Trống";

        this.lblSearchNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchNgay.Location = new System.Drawing.Point(14, 32);
        this.lblSearchNgay.Name = "lblSearchNgay";
        this.lblSearchNgay.Size = new System.Drawing.Size(45, 23);
        this.lblSearchNgay.TabIndex = 0;
        this.lblSearchNgay.Text = "Ngày";

        this.dtSearchNgay.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtSearchNgay.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtSearchNgay.Location = new System.Drawing.Point(62, 30);
        this.dtSearchNgay.Name = "dtSearchNgay";
        this.dtSearchNgay.Size = new System.Drawing.Size(112, 23);
        this.dtSearchNgay.TabIndex = 1;

        this.lblSearchTietBD.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTietBD.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTietBD.Location = new System.Drawing.Point(188, 32);
        this.lblSearchTietBD.Name = "lblSearchTietBD";
        this.lblSearchTietBD.Size = new System.Drawing.Size(55, 23);
        this.lblSearchTietBD.TabIndex = 2;
        this.lblSearchTietBD.Text = "Tiết BĐ";

        this.cbSearchTietBD.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTietBD.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTietBD.Items.AddRange(new object[] { "Tất cả", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbSearchTietBD.Location = new System.Drawing.Point(246, 30);
        this.cbSearchTietBD.Name = "cbSearchTietBD";
        this.cbSearchTietBD.Size = new System.Drawing.Size(74, 24);
        this.cbSearchTietBD.TabIndex = 3;

        this.lblSearchTietKT.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTietKT.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTietKT.Location = new System.Drawing.Point(332, 32);
        this.lblSearchTietKT.Name = "lblSearchTietKT";
        this.lblSearchTietKT.Size = new System.Drawing.Size(55, 23);
        this.lblSearchTietKT.TabIndex = 4;
        this.lblSearchTietKT.Text = "Tiết KT";

        this.cbSearchTietKT.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTietKT.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTietKT.Items.AddRange(new object[] { "Tất cả", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbSearchTietKT.Location = new System.Drawing.Point(390, 30);
        this.cbSearchTietKT.Name = "cbSearchTietKT";
        this.cbSearchTietKT.Size = new System.Drawing.Size(74, 24);
        this.cbSearchTietKT.TabIndex = 5;

        this.lblSearchSucChua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchSucChua.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchSucChua.Location = new System.Drawing.Point(478, 32);
        this.lblSearchSucChua.Name = "lblSearchSucChua";
        this.lblSearchSucChua.Size = new System.Drawing.Size(76, 23);
        this.lblSearchSucChua.TabIndex = 6;
        this.lblSearchSucChua.Text = "Sức chứa ≥";

        this.cbSearchSucChua.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchSucChua.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchSucChua.Items.AddRange(new object[] { "Tất cả", "30", "36", "40", "45", "50" });
        this.cbSearchSucChua.Location = new System.Drawing.Point(558, 30);
        this.cbSearchSucChua.Name = "cbSearchSucChua";
        this.cbSearchSucChua.Size = new System.Drawing.Size(84, 24);
        this.cbSearchSucChua.TabIndex = 7;

        this.lblSearchTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTrangThai.Location = new System.Drawing.Point(656, 32);
        this.lblSearchTrangThai.Name = "lblSearchTrangThai";
        this.lblSearchTrangThai.Size = new System.Drawing.Size(70, 23);
        this.lblSearchTrangThai.TabIndex = 8;
        this.lblSearchTrangThai.Text = "Trạng thái";

        this.cbSearchTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTrangThai.Items.AddRange(new object[] { "Tất cả", "Sẵn sàng (1)", "Bảo trì (0)" });
        this.cbSearchTrangThai.Location = new System.Drawing.Point(730, 30);
        this.cbSearchTrangThai.Name = "cbSearchTrangThai";
        this.cbSearchTrangThai.Size = new System.Drawing.Size(128, 24);
        this.cbSearchTrangThai.TabIndex = 9;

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

        this.pnlGridHost.Controls.Add(this.dgvPhong);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(630, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvPhong.AllowUserToAddRows = false;
        this.dgvPhong.AllowUserToDeleteRows = false;
        this.dgvPhong.AutoGenerateColumns = false;
        this.dgvPhong.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvPhong.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvPhong.ColumnHeadersHeight = 32;
        this.dgvPhong.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaPhong,
            this.colTenPhong,
            this.colViTri,
            this.colSucChua,
            this.colTrangThai
        });
        this.dgvPhong.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvPhong.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvPhong.Location = new System.Drawing.Point(0, 6);
        this.dgvPhong.MultiSelect = false;
        this.dgvPhong.Name = "dgvPhong";
        this.dgvPhong.ReadOnly = true;
        this.dgvPhong.RowHeadersWidth = 26;
        this.dgvPhong.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvPhong.Size = new System.Drawing.Size(620, 500);
        this.dgvPhong.TabIndex = 0;
        this.dgvPhong.SelectionChanged += new System.EventHandler(this.dgvPhong_SelectionChanged);

        this.colMaPhong.DataPropertyName = "MaPhong";
        this.colMaPhong.HeaderText = "MaPhong";
        this.colMaPhong.Name = "colMaPhong";
        this.colMaPhong.ReadOnly = true;

        this.colTenPhong.DataPropertyName = "TenPhong";
        this.colTenPhong.HeaderText = "TenPhong";
        this.colTenPhong.Name = "colTenPhong";
        this.colTenPhong.ReadOnly = true;

        this.colViTri.DataPropertyName = "ViTri";
        this.colViTri.HeaderText = "ViTri";
        this.colViTri.Name = "colViTri";
        this.colViTri.ReadOnly = true;

        this.colSucChua.DataPropertyName = "SucChua";
        this.colSucChua.HeaderText = "SucChua";
        this.colSucChua.Name = "colSucChua";
        this.colSucChua.ReadOnly = true;

        this.colTrangThai.DataPropertyName = "TrangThai";
        this.colTrangThai.HeaderText = "TrangThai";
        this.colTrangThai.Name = "colTrangThai";
        this.colTrangThai.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnTimPhongTrong);
        this.gbInfo.Controls.Add(this.btnXoa);
        this.gbInfo.Controls.Add(this.btnSua);
        this.gbInfo.Controls.Add(this.btnThem);
        this.gbInfo.Controls.Add(this.cbTrangThai);
        this.gbInfo.Controls.Add(this.lblTrangThai);
        this.gbInfo.Controls.Add(this.txtSucChua);
        this.gbInfo.Controls.Add(this.lblSucChua);
        this.gbInfo.Controls.Add(this.txtViTri);
        this.gbInfo.Controls.Add(this.lblViTri);
        this.gbInfo.Controls.Add(this.txtTenPhong);
        this.gbInfo.Controls.Add(this.lblTenPhong);
        this.gbInfo.Controls.Add(this.txtMaPhong);
        this.gbInfo.Controls.Add(this.lblMaPhong);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(640, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(350, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin";

        this.lblMaPhong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaPhong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaPhong.Location = new System.Drawing.Point(16, 40);
        this.lblMaPhong.Name = "lblMaPhong";
        this.lblMaPhong.Size = new System.Drawing.Size(95, 24);
        this.lblMaPhong.TabIndex = 0;
        this.lblMaPhong.Text = "Mã phòng";

        this.txtMaPhong.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaPhong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaPhong.Location = new System.Drawing.Point(120, 38);
        this.txtMaPhong.Name = "txtMaPhong";
        this.txtMaPhong.Size = new System.Drawing.Size(212, 24);
        this.txtMaPhong.TabIndex = 1;

        this.lblTenPhong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTenPhong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTenPhong.Location = new System.Drawing.Point(16, 84);
        this.lblTenPhong.Name = "lblTenPhong";
        this.lblTenPhong.Size = new System.Drawing.Size(95, 24);
        this.lblTenPhong.TabIndex = 2;
        this.lblTenPhong.Text = "Tên phòng";

        this.txtTenPhong.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTenPhong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTenPhong.Location = new System.Drawing.Point(120, 82);
        this.txtTenPhong.Name = "txtTenPhong";
        this.txtTenPhong.Size = new System.Drawing.Size(212, 24);
        this.txtTenPhong.TabIndex = 3;

        this.lblViTri.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblViTri.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblViTri.Location = new System.Drawing.Point(16, 128);
        this.lblViTri.Name = "lblViTri";
        this.lblViTri.Size = new System.Drawing.Size(95, 24);
        this.lblViTri.TabIndex = 4;
        this.lblViTri.Text = "Vị trí";

        this.txtViTri.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtViTri.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtViTri.Location = new System.Drawing.Point(120, 126);
        this.txtViTri.Name = "txtViTri";
        this.txtViTri.Size = new System.Drawing.Size(212, 24);
        this.txtViTri.TabIndex = 5;

        this.lblSucChua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSucChua.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSucChua.Location = new System.Drawing.Point(16, 172);
        this.lblSucChua.Name = "lblSucChua";
        this.lblSucChua.Size = new System.Drawing.Size(95, 24);
        this.lblSucChua.TabIndex = 6;
        this.lblSucChua.Text = "Sức chứa";

        this.txtSucChua.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSucChua.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSucChua.Location = new System.Drawing.Point(120, 170);
        this.txtSucChua.Name = "txtSucChua";
        this.txtSucChua.Size = new System.Drawing.Size(212, 24);
        this.txtSucChua.TabIndex = 7;

        this.lblTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTrangThai.Location = new System.Drawing.Point(16, 216);
        this.lblTrangThai.Name = "lblTrangThai";
        this.lblTrangThai.Size = new System.Drawing.Size(95, 24);
        this.lblTrangThai.TabIndex = 8;
        this.lblTrangThai.Text = "Trạng thái";

        this.cbTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTrangThai.Items.AddRange(new object[] { "Sẵn sàng (1)", "Bảo trì (0)" });
        this.cbTrangThai.Location = new System.Drawing.Point(120, 214);
        this.cbTrangThai.Name = "cbTrangThai";
        this.cbTrangThai.Size = new System.Drawing.Size(212, 24);
        this.cbTrangThai.TabIndex = 9;

        this.btnThem.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnThem.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnThem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnThem.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnThem.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnThem.Location = new System.Drawing.Point(20, 290);
        this.btnThem.Name = "btnThem";
        this.btnThem.Size = new System.Drawing.Size(96, 34);
        this.btnThem.TabIndex = 10;
        this.btnThem.Text = "Thêm";
        this.btnThem.UseVisualStyleBackColor = false;

        this.btnSua.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnSua.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnSua.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnSua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnSua.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnSua.Location = new System.Drawing.Point(126, 290);
        this.btnSua.Name = "btnSua";
        this.btnSua.Size = new System.Drawing.Size(96, 34);
        this.btnSua.TabIndex = 11;
        this.btnSua.Text = "Sửa";
        this.btnSua.UseVisualStyleBackColor = false;

        this.btnXoa.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnXoa.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnXoa.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnXoa.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnXoa.ForeColor = System.Drawing.Color.DarkRed;
        this.btnXoa.Location = new System.Drawing.Point(232, 290);
        this.btnXoa.Name = "btnXoa";
        this.btnXoa.Size = new System.Drawing.Size(96, 34);
        this.btnXoa.TabIndex = 12;
        this.btnXoa.Text = "Xóa";
        this.btnXoa.UseVisualStyleBackColor = false;

        this.btnTimPhongTrong.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnTimPhongTrong.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnTimPhongTrong.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnTimPhongTrong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnTimPhongTrong.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnTimPhongTrong.Location = new System.Drawing.Point(20, 340);
        this.btnTimPhongTrong.Name = "btnTimPhongTrong";
        this.btnTimPhongTrong.Size = new System.Drawing.Size(308, 34);
        this.btnTimPhongTrong.TabIndex = 13;
        this.btnTimPhongTrong.Text = "Tìm phòng trống theo ngày & tiết";
        this.btnTimPhongTrong.UseVisualStyleBackColor = false;

        // UcPhongThucHanh
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcPhongThucHanh";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcPhongThucHanh_Load);

        this.gbSearch.ResumeLayout(false);
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvPhong)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchNgay;
    private System.Windows.Forms.DateTimePicker dtSearchNgay;
    private System.Windows.Forms.Label lblSearchTietBD;
    private System.Windows.Forms.ComboBox cbSearchTietBD;
    private System.Windows.Forms.Label lblSearchTietKT;
    private System.Windows.Forms.ComboBox cbSearchTietKT;
    private System.Windows.Forms.Label lblSearchSucChua;
    private System.Windows.Forms.ComboBox cbSearchSucChua;
    private System.Windows.Forms.Label lblSearchTrangThai;
    private System.Windows.Forms.ComboBox cbSearchTrangThai;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colViTri;
    private System.Windows.Forms.DataGridViewTextBoxColumn colSucChua;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTrangThai;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaPhong;
    private System.Windows.Forms.TextBox txtMaPhong;
    private System.Windows.Forms.Label lblTenPhong;
    private System.Windows.Forms.TextBox txtTenPhong;
    private System.Windows.Forms.Label lblViTri;
    private System.Windows.Forms.TextBox txtViTri;
    private System.Windows.Forms.Label lblSucChua;
    private System.Windows.Forms.TextBox txtSucChua;
    private System.Windows.Forms.Label lblTrangThai;
    private System.Windows.Forms.ComboBox cbTrangThai;
    private System.Windows.Forms.Button btnThem;
    private System.Windows.Forms.Button btnSua;
    private System.Windows.Forms.Button btnXoa;
    private System.Windows.Forms.Button btnTimPhongTrong;
}
