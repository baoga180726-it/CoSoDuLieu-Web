namespace CoSoDuLieu.Views;

partial class UcXepLich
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
        this.cbSearchGV = new System.Windows.Forms.ComboBox();
        this.lblSearchGV = new System.Windows.Forms.Label();
        this.cbSearchMaDK = new System.Windows.Forms.ComboBox();
        this.lblSearchMaDK = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlLeftHost = new System.Windows.Forms.Panel();
        this.gbGenerated = new System.Windows.Forms.GroupBox();
        this.dgvLichChiTiet = new System.Windows.Forms.DataGridView();
        this.colMaLichPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNgay = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTietBD = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTietKT = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMaPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNhanVien = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTrangThaiLich = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbReg = new System.Windows.Forms.GroupBox();
        this.dgvBanDangKy = new System.Windows.Forms.DataGridView();
        this.colMaDangKy = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colGiaoVien = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenLop = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colQuanSo = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colTenMonHoc = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colSoBuoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colDaXep = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnSinhLich = new System.Windows.Forms.Button();
        this.btnKiemTra = new System.Windows.Forms.Button();
        this.txtKetQuaKiemTra = new System.Windows.Forms.TextBox();
        this.lblKetQua = new System.Windows.Forms.Label();
        this.cbTietKT = new System.Windows.Forms.ComboBox();
        this.lblDenTiet = new System.Windows.Forms.Label();
        this.cbTietBD = new System.Windows.Forms.ComboBox();
        this.lblTiet = new System.Windows.Forms.Label();
        this.dtDenNgay = new System.Windows.Forms.DateTimePicker();
        this.lblDenNgay = new System.Windows.Forms.Label();
        this.dtTuNgay = new System.Windows.Forms.DateTimePicker();
        this.lblTuNgay = new System.Windows.Forms.Label();
        this.cbNhanVien = new System.Windows.Forms.ComboBox();
        this.lblNhanVien = new System.Windows.Forms.Label();
        this.cbPhong = new System.Windows.Forms.ComboBox();
        this.lblPhong = new System.Windows.Forms.Label();
        this.txtLopQuanSo = new System.Windows.Forms.TextBox();
        this.lblLopQuanSo = new System.Windows.Forms.Label();
        this.txtMaDK = new System.Windows.Forms.TextBox();
        this.lblMaDK = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlLeftHost.SuspendLayout();
        this.gbGenerated.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvLichChiTiet)).BeginInit();
        this.gbReg.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvBanDangKy)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.cbSearchTrangThai);
        this.gbSearch.Controls.Add(this.lblSearchTrangThai);
        this.gbSearch.Controls.Add(this.cbSearchGV);
        this.gbSearch.Controls.Add(this.lblSearchGV);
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
        this.gbSearch.Text = "Tìm Kiếm Bản Đăng Ký Cần Xếp Lịch";

        this.lblSearchMaDK.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchMaDK.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchMaDK.Location = new System.Drawing.Point(18, 32);
        this.lblSearchMaDK.Name = "lblSearchMaDK";
        this.lblSearchMaDK.Size = new System.Drawing.Size(85, 23);
        this.lblSearchMaDK.TabIndex = 0;
        this.lblSearchMaDK.Text = "Mã đăng ký";

        this.cbSearchMaDK.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchMaDK.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchMaDK.Items.AddRange(new object[] { "Tất cả", "BDK002", "BDK003" });
        this.cbSearchMaDK.Location = new System.Drawing.Point(108, 30);
        this.cbSearchMaDK.Name = "cbSearchMaDK";
        this.cbSearchMaDK.Size = new System.Drawing.Size(120, 24);
        this.cbSearchMaDK.TabIndex = 1;

        this.lblSearchGV.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchGV.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchGV.Location = new System.Drawing.Point(252, 32);
        this.lblSearchGV.Name = "lblSearchGV";
        this.lblSearchGV.Size = new System.Drawing.Size(70, 23);
        this.lblSearchGV.TabIndex = 2;
        this.lblSearchGV.Text = "Giáo viên";

        this.cbSearchGV.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchGV.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchGV.Items.AddRange(new object[] { "Tất cả", "Nguyễn Minh Anh", "Trần Thu Hà" });
        this.cbSearchGV.Location = new System.Drawing.Point(328, 30);
        this.cbSearchGV.Name = "cbSearchGV";
        this.cbSearchGV.Size = new System.Drawing.Size(165, 24);
        this.cbSearchGV.TabIndex = 3;

        this.lblSearchTrangThai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchTrangThai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchTrangThai.Location = new System.Drawing.Point(515, 32);
        this.lblSearchTrangThai.Name = "lblSearchTrangThai";
        this.lblSearchTrangThai.Size = new System.Drawing.Size(92, 23);
        this.lblSearchTrangThai.TabIndex = 4;
        this.lblSearchTrangThai.Text = "Trạng thái xếp";

        this.cbSearchTrangThai.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchTrangThai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchTrangThai.Items.AddRange(new object[] { "Chưa xếp đủ buổi", "Chờ duyệt (0)", "Tất cả" });
        this.cbSearchTrangThai.Location = new System.Drawing.Point(612, 30);
        this.cbSearchTrangThai.Name = "cbSearchTrangThai";
        this.cbSearchTrangThai.Size = new System.Drawing.Size(150, 24);
        this.cbSearchTrangThai.TabIndex = 5;

        // pnlMain
        this.pnlMain.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.pnlMain.Controls.Add(this.pnlLeftHost);
        this.pnlMain.Controls.Add(this.gbInfo);
        this.pnlMain.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlMain.Location = new System.Drawing.Point(0, 74);
        this.pnlMain.Name = "pnlMain";
        this.pnlMain.Padding = new System.Windows.Forms.Padding(10);
        this.pnlMain.Size = new System.Drawing.Size(1000, 526);
        this.pnlMain.TabIndex = 1;

        // pnlLeftHost
        this.pnlLeftHost.Controls.Add(this.gbGenerated);
        this.pnlLeftHost.Controls.Add(this.gbReg);
        this.pnlLeftHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlLeftHost.Location = new System.Drawing.Point(10, 10);
        this.pnlLeftHost.Name = "pnlLeftHost";
        this.pnlLeftHost.Padding = new System.Windows.Forms.Padding(0, 0, 10, 0);
        this.pnlLeftHost.Size = new System.Drawing.Size(600, 506);
        this.pnlLeftHost.TabIndex = 0;

        // gbReg
        this.gbReg.Controls.Add(this.dgvBanDangKy);
        this.gbReg.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbReg.Font = new System.Drawing.Font("Times New Roman", 10.5F);
        this.gbReg.ForeColor = System.Drawing.Color.White;
        this.gbReg.Location = new System.Drawing.Point(0, 0);
        this.gbReg.Name = "gbReg";
        this.gbReg.Padding = new System.Windows.Forms.Padding(8);
        this.gbReg.Size = new System.Drawing.Size(590, 255);
        this.gbReg.TabIndex = 0;
        this.gbReg.TabStop = false;
        this.gbReg.Text = "Danh Sách Bản Đăng Ký";

        this.dgvBanDangKy.AllowUserToAddRows = false;
        this.dgvBanDangKy.AllowUserToDeleteRows = false;
        this.dgvBanDangKy.AutoGenerateColumns = false;
        this.dgvBanDangKy.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvBanDangKy.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvBanDangKy.ColumnHeadersHeight = 30;
        this.dgvBanDangKy.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaDangKy,
            this.colGiaoVien,
            this.colTenLop,
            this.colQuanSo,
            this.colTenMonHoc,
            this.colSoBuoi,
            this.colDaXep
        });
        this.dgvBanDangKy.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvBanDangKy.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvBanDangKy.Location = new System.Drawing.Point(8, 24);
        this.dgvBanDangKy.MultiSelect = false;
        this.dgvBanDangKy.Name = "dgvBanDangKy";
        this.dgvBanDangKy.ReadOnly = true;
        this.dgvBanDangKy.RowHeadersWidth = 24;
        this.dgvBanDangKy.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvBanDangKy.Size = new System.Drawing.Size(574, 223);
        this.dgvBanDangKy.TabIndex = 0;
        this.dgvBanDangKy.SelectionChanged += new System.EventHandler(this.dgvBanDangKy_SelectionChanged);

        this.colMaDangKy.DataPropertyName = "MaDangKy";
        this.colMaDangKy.HeaderText = "MaDK";
        this.colMaDangKy.Name = "colMaDangKy";
        this.colMaDangKy.ReadOnly = true;

        this.colGiaoVien.DataPropertyName = "GiáoViên";
        this.colGiaoVien.HeaderText = "GiaoVien";
        this.colGiaoVien.Name = "colGiaoVien";
        this.colGiaoVien.ReadOnly = true;

        this.colTenLop.DataPropertyName = "TenLop";
        this.colTenLop.HeaderText = "Lop";
        this.colTenLop.Name = "colTenLop";
        this.colTenLop.ReadOnly = true;

        this.colQuanSo.DataPropertyName = "QuanSo";
        this.colQuanSo.HeaderText = "QuanSo";
        this.colQuanSo.Name = "colQuanSo";
        this.colQuanSo.ReadOnly = true;

        this.colTenMonHoc.DataPropertyName = "TenMonHoc";
        this.colTenMonHoc.HeaderText = "MonHoc";
        this.colTenMonHoc.Name = "colTenMonHoc";
        this.colTenMonHoc.ReadOnly = true;

        this.colSoBuoi.DataPropertyName = "TongSoBuoi";
        this.colSoBuoi.HeaderText = "TongBuoi";
        this.colSoBuoi.Name = "colSoBuoi";
        this.colSoBuoi.ReadOnly = true;

        this.colDaXep.DataPropertyName = "SoBuoiDaXep";
        this.colDaXep.HeaderText = "DaXep";
        this.colDaXep.Name = "colDaXep";
        this.colDaXep.ReadOnly = true;

        // gbGenerated
        this.gbGenerated.Controls.Add(this.dgvLichChiTiet);
        this.gbGenerated.Dock = System.Windows.Forms.DockStyle.Fill;
        this.gbGenerated.Font = new System.Drawing.Font("Times New Roman", 10.5F);
        this.gbGenerated.ForeColor = System.Drawing.Color.White;
        this.gbGenerated.Location = new System.Drawing.Point(0, 255);
        this.gbGenerated.Name = "gbGenerated";
        this.gbGenerated.Padding = new System.Windows.Forms.Padding(8);
        this.gbGenerated.Size = new System.Drawing.Size(590, 251);
        this.gbGenerated.TabIndex = 1;
        this.gbGenerated.TabStop = false;
        this.gbGenerated.Text = "Lịch Chi Tiết Theo Ngày Đã Sinh (LichPhongThucHanh)";

        this.dgvLichChiTiet.AllowUserToAddRows = false;
        this.dgvLichChiTiet.AllowUserToDeleteRows = false;
        this.dgvLichChiTiet.AutoGenerateColumns = false;
        this.dgvLichChiTiet.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvLichChiTiet.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvLichChiTiet.ColumnHeadersHeight = 30;
        this.dgvLichChiTiet.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaLichPhong,
            this.colNgay,
            this.colTietBD,
            this.colTietKT,
            this.colMaPhong,
            this.colNhanVien,
            this.colTrangThaiLich
        });
        this.dgvLichChiTiet.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvLichChiTiet.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvLichChiTiet.Location = new System.Drawing.Point(8, 24);
        this.dgvLichChiTiet.MultiSelect = false;
        this.dgvLichChiTiet.Name = "dgvLichChiTiet";
        this.dgvLichChiTiet.ReadOnly = true;
        this.dgvLichChiTiet.RowHeadersWidth = 24;
        this.dgvLichChiTiet.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvLichChiTiet.Size = new System.Drawing.Size(574, 219);
        this.dgvLichChiTiet.TabIndex = 0;

        this.colMaLichPhong.DataPropertyName = "MaLichPhong";
        this.colMaLichPhong.HeaderText = "MaLP";
        this.colMaLichPhong.Name = "colMaLichPhong";
        this.colMaLichPhong.ReadOnly = true;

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

        this.colMaPhong.DataPropertyName = "MaPhong";
        this.colMaPhong.HeaderText = "MaPhong";
        this.colMaPhong.Name = "colMaPhong";
        this.colMaPhong.ReadOnly = true;

        this.colNhanVien.DataPropertyName = "NhanVienPhuTrach";
        this.colNhanVien.HeaderText = "NVPhuTrach";
        this.colNhanVien.Name = "colNhanVien";
        this.colNhanVien.ReadOnly = true;

        this.colTrangThaiLich.DataPropertyName = "TrangThai";
        this.colTrangThaiLich.HeaderText = "TrangThai";
        this.colTrangThaiLich.Name = "colTrangThaiLich";
        this.colTrangThaiLich.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnSinhLich);
        this.gbInfo.Controls.Add(this.btnKiemTra);
        this.gbInfo.Controls.Add(this.txtKetQuaKiemTra);
        this.gbInfo.Controls.Add(this.lblKetQua);
        this.gbInfo.Controls.Add(this.cbTietKT);
        this.gbInfo.Controls.Add(this.lblDenTiet);
        this.gbInfo.Controls.Add(this.cbTietBD);
        this.gbInfo.Controls.Add(this.lblTiet);
        this.gbInfo.Controls.Add(this.dtDenNgay);
        this.gbInfo.Controls.Add(this.lblDenNgay);
        this.gbInfo.Controls.Add(this.dtTuNgay);
        this.gbInfo.Controls.Add(this.lblTuNgay);
        this.gbInfo.Controls.Add(this.cbNhanVien);
        this.gbInfo.Controls.Add(this.lblNhanVien);
        this.gbInfo.Controls.Add(this.cbPhong);
        this.gbInfo.Controls.Add(this.lblPhong);
        this.gbInfo.Controls.Add(this.txtLopQuanSo);
        this.gbInfo.Controls.Add(this.lblLopQuanSo);
        this.gbInfo.Controls.Add(this.txtMaDK);
        this.gbInfo.Controls.Add(this.lblMaDK);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(610, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(380, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Phân Bổ Phòng & Sinh Lịch";

        this.lblMaDK.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaDK.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaDK.Location = new System.Drawing.Point(16, 36);
        this.lblMaDK.Name = "lblMaDK";
        this.lblMaDK.Size = new System.Drawing.Size(110, 24);
        this.lblMaDK.TabIndex = 0;
        this.lblMaDK.Text = "Mã đăng ký";

        this.txtMaDK.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtMaDK.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaDK.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaDK.Location = new System.Drawing.Point(132, 34);
        this.txtMaDK.Name = "txtMaDK";
        this.txtMaDK.ReadOnly = true;
        this.txtMaDK.Size = new System.Drawing.Size(230, 24);
        this.txtMaDK.TabIndex = 1;

        this.lblLopQuanSo.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblLopQuanSo.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblLopQuanSo.Location = new System.Drawing.Point(16, 76);
        this.lblLopQuanSo.Name = "lblLopQuanSo";
        this.lblLopQuanSo.Size = new System.Drawing.Size(110, 24);
        this.lblLopQuanSo.TabIndex = 2;
        this.lblLopQuanSo.Text = "Lớp / Quân số";

        this.txtLopQuanSo.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtLopQuanSo.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtLopQuanSo.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtLopQuanSo.Location = new System.Drawing.Point(132, 74);
        this.txtLopQuanSo.Name = "txtLopQuanSo";
        this.txtLopQuanSo.ReadOnly = true;
        this.txtLopQuanSo.Size = new System.Drawing.Size(230, 24);
        this.txtLopQuanSo.TabIndex = 3;

        this.lblPhong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblPhong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblPhong.Location = new System.Drawing.Point(16, 116);
        this.lblPhong.Name = "lblPhong";
        this.lblPhong.Size = new System.Drawing.Size(110, 24);
        this.lblPhong.TabIndex = 4;
        this.lblPhong.Text = "Phòng phù hợp";

        this.cbPhong.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbPhong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbPhong.Items.AddRange(new object[] { "PH01 - P.301 (40 chỗ | Sẵn sàng)", "PH02 - P.302 (45 chỗ | Sẵn sàng)", "PH03 - P.401 (50 chỗ | Sẵn sàng)", "PH06 - Lab AI (48 chỗ | Sẵn sàng)" });
        this.cbPhong.Location = new System.Drawing.Point(132, 114);
        this.cbPhong.Name = "cbPhong";
        this.cbPhong.Size = new System.Drawing.Size(230, 24);
        this.cbPhong.TabIndex = 5;

        this.lblNhanVien.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNhanVien.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNhanVien.Location = new System.Drawing.Point(16, 156);
        this.lblNhanVien.Name = "lblNhanVien";
        this.lblNhanVien.Size = new System.Drawing.Size(110, 24);
        this.lblNhanVien.TabIndex = 6;
        this.lblNhanVien.Text = "NV phụ trách";

        this.cbNhanVien.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbNhanVien.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbNhanVien.Items.AddRange(new object[] { "NV001 - Nguyễn Văn An", "NV002 - Lê Thị Bình", "NV003 - Hoàng Mạnh Cường" });
        this.cbNhanVien.Location = new System.Drawing.Point(132, 154);
        this.cbNhanVien.Name = "cbNhanVien";
        this.cbNhanVien.Size = new System.Drawing.Size(230, 24);
        this.cbNhanVien.TabIndex = 7;

        this.lblTuNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTuNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTuNgay.Location = new System.Drawing.Point(16, 196);
        this.lblTuNgay.Name = "lblTuNgay";
        this.lblTuNgay.Size = new System.Drawing.Size(110, 24);
        this.lblTuNgay.TabIndex = 8;
        this.lblTuNgay.Text = "Ngày bắt đầu";

        this.dtTuNgay.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtTuNgay.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtTuNgay.Location = new System.Drawing.Point(132, 194);
        this.dtTuNgay.Name = "dtTuNgay";
        this.dtTuNgay.Size = new System.Drawing.Size(96, 23);
        this.dtTuNgay.TabIndex = 9;

        this.lblDenNgay.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblDenNgay.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblDenNgay.Location = new System.Drawing.Point(232, 196);
        this.lblDenNgay.Name = "lblDenNgay";
        this.lblDenNgay.Size = new System.Drawing.Size(30, 23);
        this.lblDenNgay.TabIndex = 10;
        this.lblDenNgay.Text = "đến";
        this.lblDenNgay.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        this.dtDenNgay.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dtDenNgay.Format = System.Windows.Forms.DateTimePickerFormat.Short;
        this.dtDenNgay.Location = new System.Drawing.Point(266, 194);
        this.dtDenNgay.Name = "dtDenNgay";
        this.dtDenNgay.Size = new System.Drawing.Size(96, 23);
        this.dtDenNgay.TabIndex = 11;

        this.lblTiet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblTiet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblTiet.Location = new System.Drawing.Point(16, 236);
        this.lblTiet.Name = "lblTiet";
        this.lblTiet.Size = new System.Drawing.Size(110, 24);
        this.lblTiet.TabIndex = 12;
        this.lblTiet.Text = "Tiết (1 - 12)";

        this.cbTietBD.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTietBD.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTietBD.Items.AddRange(new object[] { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbTietBD.Location = new System.Drawing.Point(132, 234);
        this.cbTietBD.Name = "cbTietBD";
        this.cbTietBD.Size = new System.Drawing.Size(96, 24);
        this.cbTietBD.TabIndex = 13;

        this.lblDenTiet.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblDenTiet.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblDenTiet.Location = new System.Drawing.Point(232, 236);
        this.lblDenTiet.Name = "lblDenTiet";
        this.lblDenTiet.Size = new System.Drawing.Size(30, 23);
        this.lblDenTiet.TabIndex = 14;
        this.lblDenTiet.Text = "đến";
        this.lblDenTiet.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        this.cbTietKT.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbTietKT.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbTietKT.Items.AddRange(new object[] { "1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12" });
        this.cbTietKT.Location = new System.Drawing.Point(266, 234);
        this.cbTietKT.Name = "cbTietKT";
        this.cbTietKT.Size = new System.Drawing.Size(96, 24);
        this.cbTietKT.TabIndex = 15;

        this.lblKetQua.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblKetQua.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblKetQua.Location = new System.Drawing.Point(16, 276);
        this.lblKetQua.Name = "lblKetQua";
        this.lblKetQua.Size = new System.Drawing.Size(110, 24);
        this.lblKetQua.TabIndex = 16;
        this.lblKetQua.Text = "Kiểm tra";

        this.txtKetQuaKiemTra.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtKetQuaKiemTra.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtKetQuaKiemTra.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.txtKetQuaKiemTra.Location = new System.Drawing.Point(132, 274);
        this.txtKetQuaKiemTra.Multiline = true;
        this.txtKetQuaKiemTra.Name = "txtKetQuaKiemTra";
        this.txtKetQuaKiemTra.ReadOnly = true;
        this.txtKetQuaKiemTra.Size = new System.Drawing.Size(230, 52);
        this.txtKetQuaKiemTra.TabIndex = 17;
        this.txtKetQuaKiemTra.Text = "Chưa kiểm tra xung đột phòng – ngày – tiết";

        this.btnKiemTra.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnKiemTra.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnKiemTra.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnKiemTra.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnKiemTra.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnKiemTra.Location = new System.Drawing.Point(22, 376);
        this.btnKiemTra.Name = "btnKiemTra";
        this.btnKiemTra.Size = new System.Drawing.Size(162, 36);
        this.btnKiemTra.TabIndex = 18;
        this.btnKiemTra.Text = "Kiểm tra xung đột";
        this.btnKiemTra.UseVisualStyleBackColor = false;
        this.btnKiemTra.Click += new System.EventHandler(this.btnKiemTra_Click);

        this.btnSinhLich.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnSinhLich.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnSinhLich.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnSinhLich.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnSinhLich.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnSinhLich.Location = new System.Drawing.Point(198, 376);
        this.btnSinhLich.Name = "btnSinhLich";
        this.btnSinhLich.Size = new System.Drawing.Size(162, 36);
        this.btnSinhLich.TabIndex = 19;
        this.btnSinhLich.Text = "Sinh lịch chi tiết";
        this.btnSinhLich.UseVisualStyleBackColor = false;

        // UcXepLich
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcXepLich";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcXepLich_Load);

        this.gbSearch.ResumeLayout(false);
        this.pnlMain.ResumeLayout(false);
        this.pnlLeftHost.ResumeLayout(false);
        this.gbGenerated.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvLichChiTiet)).EndInit();
        this.gbReg.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvBanDangKy)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchMaDK;
    private System.Windows.Forms.ComboBox cbSearchMaDK;
    private System.Windows.Forms.Label lblSearchGV;
    private System.Windows.Forms.ComboBox cbSearchGV;
    private System.Windows.Forms.Label lblSearchTrangThai;
    private System.Windows.Forms.ComboBox cbSearchTrangThai;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlLeftHost;
    private System.Windows.Forms.GroupBox gbReg;
    private System.Windows.Forms.DataGridView dgvBanDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaDangKy;
    private System.Windows.Forms.DataGridViewTextBoxColumn colGiaoVien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenLop;
    private System.Windows.Forms.DataGridViewTextBoxColumn colQuanSo;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTenMonHoc;
    private System.Windows.Forms.DataGridViewTextBoxColumn colSoBuoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colDaXep;
    private System.Windows.Forms.GroupBox gbGenerated;
    private System.Windows.Forms.DataGridView dgvLichChiTiet;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaLichPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNgay;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTietBD;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTietKT;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNhanVien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colTrangThaiLich;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaDK;
    private System.Windows.Forms.TextBox txtMaDK;
    private System.Windows.Forms.Label lblLopQuanSo;
    private System.Windows.Forms.TextBox txtLopQuanSo;
    private System.Windows.Forms.Label lblPhong;
    private System.Windows.Forms.ComboBox cbPhong;
    private System.Windows.Forms.Label lblNhanVien;
    private System.Windows.Forms.ComboBox cbNhanVien;
    private System.Windows.Forms.Label lblTuNgay;
    private System.Windows.Forms.DateTimePicker dtTuNgay;
    private System.Windows.Forms.Label lblDenNgay;
    private System.Windows.Forms.DateTimePicker dtDenNgay;
    private System.Windows.Forms.Label lblTiet;
    private System.Windows.Forms.ComboBox cbTietBD;
    private System.Windows.Forms.Label lblDenTiet;
    private System.Windows.Forms.ComboBox cbTietKT;
    private System.Windows.Forms.Label lblKetQua;
    private System.Windows.Forms.TextBox txtKetQuaKiemTra;
    private System.Windows.Forms.Button btnKiemTra;
    private System.Windows.Forms.Button btnSinhLich;
}
