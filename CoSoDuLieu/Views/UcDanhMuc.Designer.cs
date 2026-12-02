namespace CoSoDuLieu.Views;

partial class UcDanhMuc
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
        this.tabDanhMuc = new System.Windows.Forms.TabControl();
        this.tpMonHoc = new System.Windows.Forms.TabPage();
        this.pnlMonMain = new System.Windows.Forms.Panel();
        this.dgvMonHoc = new System.Windows.Forms.DataGridView();
        this.colMaMonHoc = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenMonHoc = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbMonInfo = new System.Windows.Forms.GroupBox();
        this.btnMonXoa = new System.Windows.Forms.Button();
        this.btnMonSua = new System.Windows.Forms.Button();
        this.btnMonThem = new System.Windows.Forms.Button();
        this.txtTenMonHoc = new System.Windows.Forms.TextBox();
        this.lblTenMonHoc = new System.Windows.Forms.Label();
        this.txtMaMonHoc = new System.Windows.Forms.TextBox();
        this.lblMaMonHoc = new System.Windows.Forms.Label();
        this.gbMonSearch = new System.Windows.Forms.GroupBox();
        this.txtSearchMon = new System.Windows.Forms.TextBox();
        this.lblSearchMon = new System.Windows.Forms.Label();
        this.tpBoMon = new System.Windows.Forms.TabPage();
        this.pnlBoMonMain = new System.Windows.Forms.Panel();
        this.dgvBoMon = new System.Windows.Forms.DataGridView();
        this.colMaBoMon = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenBoMon = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colChuyenMon = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbBoMonInfo = new System.Windows.Forms.GroupBox();
        this.btnBoMonXoa = new System.Windows.Forms.Button();
        this.btnBoMonSua = new System.Windows.Forms.Button();
        this.btnBoMonThem = new System.Windows.Forms.Button();
        this.txtChuyenMon = new System.Windows.Forms.TextBox();
        this.lblChuyenMon = new System.Windows.Forms.Label();
        this.txtTenBoMon = new System.Windows.Forms.TextBox();
        this.lblTenBoMon = new System.Windows.Forms.Label();
        this.txtMaBoMon = new System.Windows.Forms.TextBox();
        this.lblMaBoMon = new System.Windows.Forms.Label();
        this.gbBoMonSearch = new System.Windows.Forms.GroupBox();
        this.txtSearchBoMon = new System.Windows.Forms.TextBox();
        this.lblSearchBoMon = new System.Windows.Forms.Label();
        this.tpLopHoc = new System.Windows.Forms.TabPage();
        this.pnlLopMain = new System.Windows.Forms.Panel();
        this.dgvLopHoc = new System.Windows.Forms.DataGridView();
        this.colMaLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colQuanSo = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colLopTruong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colSdtLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbLopInfo = new System.Windows.Forms.GroupBox();
        this.btnLopXoa = new System.Windows.Forms.Button();
        this.btnLopSua = new System.Windows.Forms.Button();
        this.btnLopThem = new System.Windows.Forms.Button();
        this.txtSdtLop = new System.Windows.Forms.TextBox();
        this.lblSdtLop = new System.Windows.Forms.Label();
        this.txtLopTruong = new System.Windows.Forms.TextBox();
        this.lblLopTruong = new System.Windows.Forms.Label();
        this.txtQuanSo = new System.Windows.Forms.TextBox();
        this.lblQuanSo = new System.Windows.Forms.Label();
        this.txtTenLop = new System.Windows.Forms.TextBox();
        this.lblTenLop = new System.Windows.Forms.Label();
        this.txtMaLop = new System.Windows.Forms.TextBox();
        this.lblMaLop = new System.Windows.Forms.Label();
        this.gbLopSearch = new System.Windows.Forms.GroupBox();
        this.txtSearchLop = new System.Windows.Forms.TextBox();
        this.lblSearchLop = new System.Windows.Forms.Label();

        this.tabDanhMuc.SuspendLayout();
        this.tpMonHoc.SuspendLayout();
        this.pnlMonMain.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvMonHoc)).BeginInit();
        this.gbMonInfo.SuspendLayout();
        this.gbMonSearch.SuspendLayout();
        this.tpBoMon.SuspendLayout();
        this.pnlBoMonMain.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvBoMon)).BeginInit();
        this.gbBoMonInfo.SuspendLayout();
        this.gbBoMonSearch.SuspendLayout();
        this.tpLopHoc.SuspendLayout();
        this.pnlLopMain.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvLopHoc)).BeginInit();
        this.gbLopInfo.SuspendLayout();
        this.gbLopSearch.SuspendLayout();
        this.SuspendLayout();

        // tabDanhMuc
        this.tabDanhMuc.Controls.Add(this.tpMonHoc);
        this.tabDanhMuc.Controls.Add(this.tpBoMon);
        this.tabDanhMuc.Controls.Add(this.tpLopHoc);
        this.tabDanhMuc.Dock = System.Windows.Forms.DockStyle.Fill;
        this.tabDanhMuc.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.tabDanhMuc.Location = new System.Drawing.Point(10, 10);
        this.tabDanhMuc.Name = "tabDanhMuc";
        this.tabDanhMuc.SelectedIndex = 0;
        this.tabDanhMuc.Size = new System.Drawing.Size(980, 580);
        this.tabDanhMuc.TabIndex = 0;

        // === Tab 1: Môn Học ===
        this.tpMonHoc.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.tpMonHoc.Controls.Add(this.pnlMonMain);
        this.tpMonHoc.Controls.Add(this.gbMonSearch);
        this.tpMonHoc.Name = "tpMonHoc";
        this.tpMonHoc.Size = new System.Drawing.Size(972, 550);
        this.tpMonHoc.TabIndex = 0;
        this.tpMonHoc.Text = "Môn Học";

        this.gbMonSearch.Controls.Add(this.txtSearchMon);
        this.gbMonSearch.Controls.Add(this.lblSearchMon);
        this.gbMonSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbMonSearch.ForeColor = System.Drawing.Color.White;
        this.gbMonSearch.Location = new System.Drawing.Point(0, 0);
        this.gbMonSearch.Name = "gbMonSearch";
        this.gbMonSearch.Size = new System.Drawing.Size(972, 70);
        this.gbMonSearch.TabIndex = 0;
        this.gbMonSearch.TabStop = false;
        this.gbMonSearch.Text = "Tìm Kiếm Môn Học";

        this.lblSearchMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchMon.Location = new System.Drawing.Point(16, 30);
        this.lblSearchMon.Name = "lblSearchMon";
        this.lblSearchMon.Size = new System.Drawing.Size(90, 23);
        this.lblSearchMon.TabIndex = 0;
        this.lblSearchMon.Text = "Tên môn học";

        this.txtSearchMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSearchMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSearchMon.Location = new System.Drawing.Point(112, 28);
        this.txtSearchMon.Name = "txtSearchMon";
        this.txtSearchMon.PlaceholderText = "Nhập mã hoặc tên môn học...";
        this.txtSearchMon.Size = new System.Drawing.Size(230, 24);
        this.txtSearchMon.TabIndex = 1;

        this.pnlMonMain.Controls.Add(this.dgvMonHoc);
        this.pnlMonMain.Controls.Add(this.gbMonInfo);
        this.pnlMonMain.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlMonMain.Location = new System.Drawing.Point(0, 70);
        this.pnlMonMain.Name = "pnlMonMain";
        this.pnlMonMain.Padding = new System.Windows.Forms.Padding(10);
        this.pnlMonMain.Size = new System.Drawing.Size(972, 480);
        this.pnlMonMain.TabIndex = 1;

        this.dgvMonHoc.AllowUserToAddRows = false;
        this.dgvMonHoc.AllowUserToDeleteRows = false;
        this.dgvMonHoc.AutoGenerateColumns = false;
        this.dgvMonHoc.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvMonHoc.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvMonHoc.ColumnHeadersHeight = 32;
        this.dgvMonHoc.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[] { this.colMaMonHoc, this.colTenMonHoc });
        this.dgvMonHoc.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvMonHoc.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvMonHoc.Location = new System.Drawing.Point(10, 10);
        this.dgvMonHoc.MultiSelect = false;
        this.dgvMonHoc.Name = "dgvMonHoc";
        this.dgvMonHoc.ReadOnly = true;
        this.dgvMonHoc.RowHeadersWidth = 26;
        this.dgvMonHoc.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvMonHoc.Size = new System.Drawing.Size(612, 460);
        this.dgvMonHoc.TabIndex = 0;
        this.dgvMonHoc.SelectionChanged += new System.EventHandler(this.dgvMonHoc_SelectionChanged);

        this.colMaMonHoc.DataPropertyName = "MaMonHoc";
        this.colMaMonHoc.HeaderText = "MaMonHoc";
        this.colMaMonHoc.Name = "colMaMonHoc";
        this.colMaMonHoc.ReadOnly = true;

        this.colTenMonHoc.DataPropertyName = "TenMonHoc";
        this.colTenMonHoc.HeaderText = "TenMonHoc";
        this.colTenMonHoc.Name = "colTenMonHoc";
        this.colTenMonHoc.ReadOnly = true;

        this.gbMonInfo.Controls.Add(this.btnMonXoa);
        this.gbMonInfo.Controls.Add(this.btnMonSua);
        this.gbMonInfo.Controls.Add(this.btnMonThem);
        this.gbMonInfo.Controls.Add(this.txtTenMonHoc);
        this.gbMonInfo.Controls.Add(this.lblTenMonHoc);
        this.gbMonInfo.Controls.Add(this.txtMaMonHoc);
        this.gbMonInfo.Controls.Add(this.lblMaMonHoc);
        this.gbMonInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbMonInfo.ForeColor = System.Drawing.Color.White;
        this.gbMonInfo.Location = new System.Drawing.Point(622, 10);
        this.gbMonInfo.Name = "gbMonInfo";
        this.gbMonInfo.Size = new System.Drawing.Size(340, 460);
        this.gbMonInfo.TabIndex = 1;
        this.gbMonInfo.TabStop = false;
        this.gbMonInfo.Text = "Thông Tin";

        this.lblMaMonHoc.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaMonHoc.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaMonHoc.Location = new System.Drawing.Point(16, 44);
        this.lblMaMonHoc.Name = "lblMaMonHoc";
        this.lblMaMonHoc.Size = new System.Drawing.Size(96, 24);
        this.lblMaMonHoc.TabIndex = 0;
        this.lblMaMonHoc.Text = "Mã môn học";

        this.txtMaMonHoc.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaMonHoc.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaMonHoc.Location = new System.Drawing.Point(118, 42);
        this.txtMaMonHoc.Name = "txtMaMonHoc";
        this.txtMaMonHoc.Size = new System.Drawing.Size(204, 24);
        this.txtMaMonHoc.TabIndex = 1;

        this.lblTenMonHoc.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTenMonHoc.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTenMonHoc.Location = new System.Drawing.Point(16, 88);
        this.lblTenMonHoc.Name = "lblTenMonHoc";
        this.lblTenMonHoc.Size = new System.Drawing.Size(96, 24);
        this.lblTenMonHoc.TabIndex = 2;
        this.lblTenMonHoc.Text = "Tên môn học";

        this.txtTenMonHoc.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTenMonHoc.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTenMonHoc.Location = new System.Drawing.Point(118, 86);
        this.txtTenMonHoc.Name = "txtTenMonHoc";
        this.txtTenMonHoc.Size = new System.Drawing.Size(204, 24);
        this.txtTenMonHoc.TabIndex = 3;

        this.btnMonThem.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnMonThem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnMonThem.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnMonThem.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnMonThem.Location = new System.Drawing.Point(18, 160);
        this.btnMonThem.Name = "btnMonThem";
        this.btnMonThem.Size = new System.Drawing.Size(92, 34);
        this.btnMonThem.TabIndex = 4;
        this.btnMonThem.Text = "Thêm";
        this.btnMonThem.UseVisualStyleBackColor = false;

        this.btnMonSua.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnMonSua.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnMonSua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnMonSua.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnMonSua.Location = new System.Drawing.Point(122, 160);
        this.btnMonSua.Name = "btnMonSua";
        this.btnMonSua.Size = new System.Drawing.Size(92, 34);
        this.btnMonSua.TabIndex = 5;
        this.btnMonSua.Text = "Sửa";
        this.btnMonSua.UseVisualStyleBackColor = false;

        this.btnMonXoa.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnMonXoa.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnMonXoa.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnMonXoa.ForeColor = System.Drawing.Color.DarkRed;
        this.btnMonXoa.Location = new System.Drawing.Point(226, 160);
        this.btnMonXoa.Name = "btnMonXoa";
        this.btnMonXoa.Size = new System.Drawing.Size(92, 34);
        this.btnMonXoa.TabIndex = 6;
        this.btnMonXoa.Text = "Xóa";
        this.btnMonXoa.UseVisualStyleBackColor = false;

        // === Tab 2: Bộ Môn ===
        this.tpBoMon.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.tpBoMon.Controls.Add(this.pnlBoMonMain);
        this.tpBoMon.Controls.Add(this.gbBoMonSearch);
        this.tpBoMon.Name = "tpBoMon";
        this.tpBoMon.Size = new System.Drawing.Size(972, 550);
        this.tpBoMon.TabIndex = 1;
        this.tpBoMon.Text = "Bộ Môn";

        this.gbBoMonSearch.Controls.Add(this.txtSearchBoMon);
        this.gbBoMonSearch.Controls.Add(this.lblSearchBoMon);
        this.gbBoMonSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbBoMonSearch.ForeColor = System.Drawing.Color.White;
        this.gbBoMonSearch.Location = new System.Drawing.Point(0, 0);
        this.gbBoMonSearch.Name = "gbBoMonSearch";
        this.gbBoMonSearch.Size = new System.Drawing.Size(972, 70);
        this.gbBoMonSearch.TabIndex = 0;
        this.gbBoMonSearch.TabStop = false;
        this.gbBoMonSearch.Text = "Tìm Kiếm Bộ Môn";

        this.lblSearchBoMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchBoMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchBoMon.Location = new System.Drawing.Point(16, 30);
        this.lblSearchBoMon.Name = "lblSearchBoMon";
        this.lblSearchBoMon.Size = new System.Drawing.Size(90, 23);
        this.lblSearchBoMon.TabIndex = 0;
        this.lblSearchBoMon.Text = "Tên bộ môn";

        this.txtSearchBoMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSearchBoMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSearchBoMon.Location = new System.Drawing.Point(112, 28);
        this.txtSearchBoMon.Name = "txtSearchBoMon";
        this.txtSearchBoMon.PlaceholderText = "Nhập mã hoặc tên bộ môn...";
        this.txtSearchBoMon.Size = new System.Drawing.Size(230, 24);
        this.txtSearchBoMon.TabIndex = 1;

        this.pnlBoMonMain.Controls.Add(this.dgvBoMon);
        this.pnlBoMonMain.Controls.Add(this.gbBoMonInfo);
        this.pnlBoMonMain.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlBoMonMain.Location = new System.Drawing.Point(0, 70);
        this.pnlBoMonMain.Name = "pnlBoMonMain";
        this.pnlBoMonMain.Padding = new System.Windows.Forms.Padding(10);
        this.pnlBoMonMain.Size = new System.Drawing.Size(972, 480);
        this.pnlBoMonMain.TabIndex = 1;

        this.dgvBoMon.AllowUserToAddRows = false;
        this.dgvBoMon.AllowUserToDeleteRows = false;
        this.dgvBoMon.AutoGenerateColumns = false;
        this.dgvBoMon.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvBoMon.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvBoMon.ColumnHeadersHeight = 32;
        this.dgvBoMon.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[] { this.colMaBoMon, this.colTenBoMon, this.colChuyenMon });
        this.dgvBoMon.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvBoMon.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvBoMon.Location = new System.Drawing.Point(10, 10);
        this.dgvBoMon.MultiSelect = false;
        this.dgvBoMon.Name = "dgvBoMon";
        this.dgvBoMon.ReadOnly = true;
        this.dgvBoMon.RowHeadersWidth = 26;
        this.dgvBoMon.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvBoMon.Size = new System.Drawing.Size(612, 460);
        this.dgvBoMon.TabIndex = 0;
        this.dgvBoMon.SelectionChanged += new System.EventHandler(this.dgvBoMon_SelectionChanged);

        this.colMaBoMon.DataPropertyName = "MaBoMon";
        this.colMaBoMon.HeaderText = "MaBoMon";
        this.colMaBoMon.Name = "colMaBoMon";
        this.colMaBoMon.ReadOnly = true;

        this.colTenBoMon.DataPropertyName = "TenBoMon";
        this.colTenBoMon.HeaderText = "TenBoMon";
        this.colTenBoMon.Name = "colTenBoMon";
        this.colTenBoMon.ReadOnly = true;

        this.colChuyenMon.DataPropertyName = "ChuyenMon";
        this.colChuyenMon.HeaderText = "ChuyenMon";
        this.colChuyenMon.Name = "colChuyenMon";
        this.colChuyenMon.ReadOnly = true;

        this.gbBoMonInfo.Controls.Add(this.btnBoMonXoa);
        this.gbBoMonInfo.Controls.Add(this.btnBoMonSua);
        this.gbBoMonInfo.Controls.Add(this.btnBoMonThem);
        this.gbBoMonInfo.Controls.Add(this.txtChuyenMon);
        this.gbBoMonInfo.Controls.Add(this.lblChuyenMon);
        this.gbBoMonInfo.Controls.Add(this.txtTenBoMon);
        this.gbBoMonInfo.Controls.Add(this.lblTenBoMon);
        this.gbBoMonInfo.Controls.Add(this.txtMaBoMon);
        this.gbBoMonInfo.Controls.Add(this.lblMaBoMon);
        this.gbBoMonInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbBoMonInfo.ForeColor = System.Drawing.Color.White;
        this.gbBoMonInfo.Location = new System.Drawing.Point(622, 10);
        this.gbBoMonInfo.Name = "gbBoMonInfo";
        this.gbBoMonInfo.Size = new System.Drawing.Size(340, 460);
        this.gbBoMonInfo.TabIndex = 1;
        this.gbBoMonInfo.TabStop = false;
        this.gbBoMonInfo.Text = "Thông Tin";

        this.lblMaBoMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaBoMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaBoMon.Location = new System.Drawing.Point(16, 44);
        this.lblMaBoMon.Name = "lblMaBoMon";
        this.lblMaBoMon.Size = new System.Drawing.Size(96, 24);
        this.lblMaBoMon.TabIndex = 0;
        this.lblMaBoMon.Text = "Mã bộ môn";

        this.txtMaBoMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaBoMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaBoMon.Location = new System.Drawing.Point(118, 42);
        this.txtMaBoMon.Name = "txtMaBoMon";
        this.txtMaBoMon.Size = new System.Drawing.Size(204, 24);
        this.txtMaBoMon.TabIndex = 1;

        this.lblTenBoMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTenBoMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTenBoMon.Location = new System.Drawing.Point(16, 88);
        this.lblTenBoMon.Name = "lblTenBoMon";
        this.lblTenBoMon.Size = new System.Drawing.Size(96, 24);
        this.lblTenBoMon.TabIndex = 2;
        this.lblTenBoMon.Text = "Tên bộ môn";

        this.txtTenBoMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTenBoMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTenBoMon.Location = new System.Drawing.Point(118, 86);
        this.txtTenBoMon.Name = "txtTenBoMon";
        this.txtTenBoMon.Size = new System.Drawing.Size(204, 24);
        this.txtTenBoMon.TabIndex = 3;

        this.lblChuyenMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblChuyenMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblChuyenMon.Location = new System.Drawing.Point(16, 132);
        this.lblChuyenMon.Name = "lblChuyenMon";
        this.lblChuyenMon.Size = new System.Drawing.Size(96, 24);
        this.lblChuyenMon.TabIndex = 4;
        this.lblChuyenMon.Text = "Chuyên môn";

        this.txtChuyenMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtChuyenMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtChuyenMon.Location = new System.Drawing.Point(118, 130);
        this.txtChuyenMon.Name = "txtChuyenMon";
        this.txtChuyenMon.Size = new System.Drawing.Size(204, 24);
        this.txtChuyenMon.TabIndex = 5;

        this.btnBoMonThem.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnBoMonThem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnBoMonThem.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnBoMonThem.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnBoMonThem.Location = new System.Drawing.Point(18, 198);
        this.btnBoMonThem.Name = "btnBoMonThem";
        this.btnBoMonThem.Size = new System.Drawing.Size(92, 34);
        this.btnBoMonThem.TabIndex = 6;
        this.btnBoMonThem.Text = "Thêm";
        this.btnBoMonThem.UseVisualStyleBackColor = false;

        this.btnBoMonSua.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnBoMonSua.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnBoMonSua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnBoMonSua.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnBoMonSua.Location = new System.Drawing.Point(122, 198);
        this.btnBoMonSua.Name = "btnBoMonSua";
        this.btnBoMonSua.Size = new System.Drawing.Size(92, 34);
        this.btnBoMonSua.TabIndex = 7;
        this.btnBoMonSua.Text = "Sửa";
        this.btnBoMonSua.UseVisualStyleBackColor = false;

        this.btnBoMonXoa.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnBoMonXoa.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnBoMonXoa.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnBoMonXoa.ForeColor = System.Drawing.Color.DarkRed;
        this.btnBoMonXoa.Location = new System.Drawing.Point(226, 198);
        this.btnBoMonXoa.Name = "btnBoMonXoa";
        this.btnBoMonXoa.Size = new System.Drawing.Size(92, 34);
        this.btnBoMonXoa.TabIndex = 8;
        this.btnBoMonXoa.Text = "Xóa";
        this.btnBoMonXoa.UseVisualStyleBackColor = false;

        // === Tab 3: Lớp Học ===
        this.tpLopHoc.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.tpLopHoc.Controls.Add(this.pnlLopMain);
        this.tpLopHoc.Controls.Add(this.gbLopSearch);
        this.tpLopHoc.Name = "tpLopHoc";
        this.tpLopHoc.Size = new System.Drawing.Size(972, 550);
        this.tpLopHoc.TabIndex = 2;
        this.tpLopHoc.Text = "Lớp Học";

        this.gbLopSearch.Controls.Add(this.txtSearchLop);
        this.gbLopSearch.Controls.Add(this.lblSearchLop);
        this.gbLopSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbLopSearch.ForeColor = System.Drawing.Color.White;
        this.gbLopSearch.Location = new System.Drawing.Point(0, 0);
        this.gbLopSearch.Name = "gbLopSearch";
        this.gbLopSearch.Size = new System.Drawing.Size(972, 70);
        this.gbLopSearch.TabIndex = 0;
        this.gbLopSearch.TabStop = false;
        this.gbLopSearch.Text = "Tìm Kiếm Lớp Học";

        this.lblSearchLop.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchLop.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchLop.Location = new System.Drawing.Point(16, 30);
        this.lblSearchLop.Name = "lblSearchLop";
        this.lblSearchLop.Size = new System.Drawing.Size(76, 23);
        this.lblSearchLop.TabIndex = 0;
        this.lblSearchLop.Text = "Tên lớp";

        this.txtSearchLop.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSearchLop.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSearchLop.Location = new System.Drawing.Point(98, 28);
        this.txtSearchLop.Name = "txtSearchLop";
        this.txtSearchLop.PlaceholderText = "Nhập mã hoặc tên lớp...";
        this.txtSearchLop.Size = new System.Drawing.Size(230, 24);
        this.txtSearchLop.TabIndex = 1;

        this.pnlLopMain.Controls.Add(this.dgvLopHoc);
        this.pnlLopMain.Controls.Add(this.gbLopInfo);
        this.pnlLopMain.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlLopMain.Location = new System.Drawing.Point(0, 70);
        this.pnlLopMain.Name = "pnlLopMain";
        this.pnlLopMain.Padding = new System.Windows.Forms.Padding(10);
        this.pnlLopMain.Size = new System.Drawing.Size(972, 480);
        this.pnlLopMain.TabIndex = 1;

        this.dgvLopHoc.AllowUserToAddRows = false;
        this.dgvLopHoc.AllowUserToDeleteRows = false;
        this.dgvLopHoc.AutoGenerateColumns = false;
        this.dgvLopHoc.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvLopHoc.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvLopHoc.ColumnHeadersHeight = 32;
        this.dgvLopHoc.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[] { this.colMaLop, this.colTenLop, this.colQuanSo, this.colLopTruong, this.colSdtLop });
        this.dgvLopHoc.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvLopHoc.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvLopHoc.Location = new System.Drawing.Point(10, 10);
        this.dgvLopHoc.MultiSelect = false;
        this.dgvLopHoc.Name = "dgvLopHoc";
        this.dgvLopHoc.ReadOnly = true;
        this.dgvLopHoc.RowHeadersWidth = 26;
        this.dgvLopHoc.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvLopHoc.Size = new System.Drawing.Size(612, 460);
        this.dgvLopHoc.TabIndex = 0;
        this.dgvLopHoc.SelectionChanged += new System.EventHandler(this.dgvLopHoc_SelectionChanged);

        this.colMaLop.DataPropertyName = "MaLop";
        this.colMaLop.HeaderText = "MaLop";
        this.colMaLop.Name = "colMaLop";
        this.colMaLop.ReadOnly = true;

        this.colTenLop.DataPropertyName = "TenLop";
        this.colTenLop.HeaderText = "TenLop";
        this.colTenLop.Name = "colTenLop";
        this.colTenLop.ReadOnly = true;

        this.colQuanSo.DataPropertyName = "QuanSo";
        this.colQuanSo.HeaderText = "QuanSo";
        this.colQuanSo.Name = "colQuanSo";
        this.colQuanSo.ReadOnly = true;

        this.colLopTruong.DataPropertyName = "LopTruong";
        this.colLopTruong.HeaderText = "LopTruong";
        this.colLopTruong.Name = "colLopTruong";
        this.colLopTruong.ReadOnly = true;

        this.colSdtLop.DataPropertyName = "SoDienThoai";
        this.colSdtLop.HeaderText = "SoDienThoai";
        this.colSdtLop.Name = "colSdtLop";
        this.colSdtLop.ReadOnly = true;

        this.gbLopInfo.Controls.Add(this.btnLopXoa);
        this.gbLopInfo.Controls.Add(this.btnLopSua);
        this.gbLopInfo.Controls.Add(this.btnLopThem);
        this.gbLopInfo.Controls.Add(this.txtSdtLop);
        this.gbLopInfo.Controls.Add(this.lblSdtLop);
        this.gbLopInfo.Controls.Add(this.txtLopTruong);
        this.gbLopInfo.Controls.Add(this.lblLopTruong);
        this.gbLopInfo.Controls.Add(this.txtQuanSo);
        this.gbLopInfo.Controls.Add(this.lblQuanSo);
        this.gbLopInfo.Controls.Add(this.txtTenLop);
        this.gbLopInfo.Controls.Add(this.lblTenLop);
        this.gbLopInfo.Controls.Add(this.txtMaLop);
        this.gbLopInfo.Controls.Add(this.lblMaLop);
        this.gbLopInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbLopInfo.ForeColor = System.Drawing.Color.White;
        this.gbLopInfo.Location = new System.Drawing.Point(622, 10);
        this.gbLopInfo.Name = "gbLopInfo";
        this.gbLopInfo.Size = new System.Drawing.Size(340, 460);
        this.gbLopInfo.TabIndex = 1;
        this.gbLopInfo.TabStop = false;
        this.gbLopInfo.Text = "Thông Tin";

        this.lblMaLop.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaLop.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaLop.Location = new System.Drawing.Point(16, 40);
        this.lblMaLop.Name = "lblMaLop";
        this.lblMaLop.Size = new System.Drawing.Size(96, 24);
        this.lblMaLop.TabIndex = 0;
        this.lblMaLop.Text = "Mã lớp";

        this.txtMaLop.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaLop.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaLop.Location = new System.Drawing.Point(118, 38);
        this.txtMaLop.Name = "txtMaLop";
        this.txtMaLop.Size = new System.Drawing.Size(204, 24);
        this.txtMaLop.TabIndex = 1;

        this.lblTenLop.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTenLop.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTenLop.Location = new System.Drawing.Point(16, 82);
        this.lblTenLop.Name = "lblTenLop";
        this.lblTenLop.Size = new System.Drawing.Size(96, 24);
        this.lblTenLop.TabIndex = 2;
        this.lblTenLop.Text = "Tên lớp";

        this.txtTenLop.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtTenLop.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtTenLop.Location = new System.Drawing.Point(118, 80);
        this.txtTenLop.Name = "txtTenLop";
        this.txtTenLop.Size = new System.Drawing.Size(204, 24);
        this.txtTenLop.TabIndex = 3;

        this.lblQuanSo.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblQuanSo.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblQuanSo.Location = new System.Drawing.Point(16, 124);
        this.lblQuanSo.Name = "lblQuanSo";
        this.lblQuanSo.Size = new System.Drawing.Size(96, 24);
        this.lblQuanSo.TabIndex = 4;
        this.lblQuanSo.Text = "Quân số";

        this.txtQuanSo.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtQuanSo.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtQuanSo.Location = new System.Drawing.Point(118, 122);
        this.txtQuanSo.Name = "txtQuanSo";
        this.txtQuanSo.Size = new System.Drawing.Size(204, 24);
        this.txtQuanSo.TabIndex = 5;

        this.lblLopTruong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLopTruong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLopTruong.Location = new System.Drawing.Point(16, 166);
        this.lblLopTruong.Name = "lblLopTruong";
        this.lblLopTruong.Size = new System.Drawing.Size(96, 24);
        this.lblLopTruong.TabIndex = 6;
        this.lblLopTruong.Text = "Lớp trưởng";

        this.txtLopTruong.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtLopTruong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtLopTruong.Location = new System.Drawing.Point(118, 164);
        this.txtLopTruong.Name = "txtLopTruong";
        this.txtLopTruong.Size = new System.Drawing.Size(204, 24);
        this.txtLopTruong.TabIndex = 7;

        this.lblSdtLop.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSdtLop.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSdtLop.Location = new System.Drawing.Point(16, 208);
        this.lblSdtLop.Name = "lblSdtLop";
        this.lblSdtLop.Size = new System.Drawing.Size(96, 24);
        this.lblSdtLop.TabIndex = 8;
        this.lblSdtLop.Text = "Số ĐT liên hệ";

        this.txtSdtLop.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSdtLop.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSdtLop.Location = new System.Drawing.Point(118, 206);
        this.txtSdtLop.Name = "txtSdtLop";
        this.txtSdtLop.Size = new System.Drawing.Size(204, 24);
        this.txtSdtLop.TabIndex = 9;

        this.btnLopThem.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnLopThem.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnLopThem.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnLopThem.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnLopThem.Location = new System.Drawing.Point(18, 280);
        this.btnLopThem.Name = "btnLopThem";
        this.btnLopThem.Size = new System.Drawing.Size(92, 34);
        this.btnLopThem.TabIndex = 10;
        this.btnLopThem.Text = "Thêm";
        this.btnLopThem.UseVisualStyleBackColor = false;

        this.btnLopSua.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnLopSua.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnLopSua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnLopSua.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnLopSua.Location = new System.Drawing.Point(122, 280);
        this.btnLopSua.Name = "btnLopSua";
        this.btnLopSua.Size = new System.Drawing.Size(92, 34);
        this.btnLopSua.TabIndex = 11;
        this.btnLopSua.Text = "Sửa";
        this.btnLopSua.UseVisualStyleBackColor = false;

        this.btnLopXoa.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnLopXoa.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnLopXoa.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnLopXoa.ForeColor = System.Drawing.Color.DarkRed;
        this.btnLopXoa.Location = new System.Drawing.Point(226, 280);
        this.btnLopXoa.Name = "btnLopXoa";
        this.btnLopXoa.Size = new System.Drawing.Size(92, 34);
        this.btnLopXoa.TabIndex = 12;
        this.btnLopXoa.Text = "Xóa";
        this.btnLopXoa.UseVisualStyleBackColor = false;

        // UcDanhMuc
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.tabDanhMuc);
        this.Name = "UcDanhMuc";
        this.Padding = new System.Windows.Forms.Padding(10);
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcDanhMuc_Load);

        this.tabDanhMuc.ResumeLayout(false);
        this.tpMonHoc.ResumeLayout(false);
        this.pnlMonMain.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvMonHoc)).EndInit();
        this.gbMonInfo.ResumeLayout(false);
        this.gbMonInfo.PerformLayout();
        this.gbMonSearch.ResumeLayout(false);
        this.gbMonSearch.PerformLayout();
        this.tpBoMon.ResumeLayout(false);
        this.pnlBoMonMain.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvBoMon)).EndInit();
        this.gbBoMonInfo.ResumeLayout(false);
        this.gbBoMonInfo.PerformLayout();
        this.gbBoMonSearch.ResumeLayout(false);
        this.gbBoMonSearch.PerformLayout();
        this.tpLopHoc.ResumeLayout(false);
        this.pnlLopMain.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvLopHoc)).EndInit();
        this.gbLopInfo.ResumeLayout(false);
        this.gbLopInfo.PerformLayout();
        this.gbLopSearch.ResumeLayout(false);
        this.gbLopSearch.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.TabControl tabDanhMuc;
    private System.Windows.Forms.TabPage tpMonHoc;
    private System.Windows.Forms.GroupBox gbMonSearch;
    private System.Windows.Forms.Label lblSearchMon;
    private System.Windows.Forms.TextBox txtSearchMon;
    private System.Windows.Forms.Panel pnlMonMain;
    private System.Windows.Forms.DataGridView dgvMonHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaMonHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenMonHoc;
    private System.Windows.Forms.GroupBox gbMonInfo;
    private System.Windows.Forms.Label lblMaMonHoc;
    private System.Windows.Forms.TextBox txtMaMonHoc;
    private System.Windows.Forms.Label lblTenMonHoc;
    private System.Windows.Forms.TextBox txtTenMonHoc;
    private System.Windows.Forms.Button btnMonThem;
    private System.Windows.Forms.Button btnMonSua;
    private System.Windows.Forms.Button btnMonXoa;
    private System.Windows.Forms.TabPage tpBoMon;
    private System.Windows.Forms.GroupBox gbBoMonSearch;
    private System.Windows.Forms.Label lblSearchBoMon;
    private System.Windows.Forms.TextBox txtSearchBoMon;
    private System.Windows.Forms.Panel pnlBoMonMain;
    private System.Windows.Forms.DataGridView dgvBoMon;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaBoMon;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenBoMon;
    private System.Windows.Forms.DataGridViewTextBoxColumn colChuyenMon;
    private System.Windows.Forms.GroupBox gbBoMonInfo;
    private System.Windows.Forms.Label lblMaBoMon;
    private System.Windows.Forms.TextBox txtMaBoMon;
    private System.Windows.Forms.Label lblTenBoMon;
    private System.Windows.Forms.TextBox txtTenBoMon;
    private System.Windows.Forms.Label lblChuyenMon;
    private System.Windows.Forms.TextBox txtChuyenMon;
    private System.Windows.Forms.Button btnBoMonThem;
    private System.Windows.Forms.Button btnBoMonSua;
    private System.Windows.Forms.Button btnBoMonXoa;
    private System.Windows.Forms.TabPage tpLopHoc;
    private System.Windows.Forms.GroupBox gbLopSearch;
    private System.Windows.Forms.Label lblSearchLop;
    private System.Windows.Forms.TextBox txtSearchLop;
    private System.Windows.Forms.Panel pnlLopMain;
    private System.Windows.Forms.DataGridView dgvLopHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaLop;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenLop;
    private System.Windows.Forms.DataGridViewTextBoxColumn colQuanSo;
    private System.Windows.Forms.DataGridViewTextBoxColumn colLopTruong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colSdtLop;
    private System.Windows.Forms.GroupBox gbLopInfo;
    private System.Windows.Forms.Label lblMaLop;
    private System.Windows.Forms.TextBox txtMaLop;
    private System.Windows.Forms.Label lblTenLop;
    private System.Windows.Forms.TextBox txtTenLop;
    private System.Windows.Forms.Label lblQuanSo;
    private System.Windows.Forms.TextBox txtQuanSo;
    private System.Windows.Forms.Label lblLopTruong;
    private System.Windows.Forms.TextBox txtLopTruong;
    private System.Windows.Forms.Label lblSdtLop;
    private System.Windows.Forms.TextBox txtSdtLop;
    private System.Windows.Forms.Button btnLopThem;
    private System.Windows.Forms.Button btnLopSua;
    private System.Windows.Forms.Button btnLopXoa;
}
