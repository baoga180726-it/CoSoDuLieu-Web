namespace CoSoDuLieu.Views;

partial class UcLichSuThayDoi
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
        this.cbSearchHanhDong = new System.Windows.Forms.ComboBox();
        this.lblSearchHanhDong = new System.Windows.Forms.Label();
        this.cbSearchNguoi = new System.Windows.Forms.ComboBox();
        this.lblSearchNguoi = new System.Windows.Forms.Label();
        this.cbSearchMaLP = new System.Windows.Forms.ComboBox();
        this.lblSearchMaLP = new System.Windows.Forms.Label();
        this.pnlMain = new System.Windows.Forms.Panel();
        this.pnlGridHost = new System.Windows.Forms.Panel();
        this.dgvLichSu = new System.Windows.Forms.DataGridView();
        this.colMaLichSu = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colMaLichPhong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNguoiThucHien = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colHanhDong = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNoiDungCu = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colNoiDungMoi = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.colThoiGian = new System.Windows.Forms.DataGridViewTextBoxColumn();
        this.gbInfo = new System.Windows.Forms.GroupBox();
        this.btnLamMoi = new System.Windows.Forms.Button();
        this.txtNoiDungMoi = new System.Windows.Forms.TextBox();
        this.lblNoiDungMoi = new System.Windows.Forms.Label();
        this.txtNoiDungCu = new System.Windows.Forms.TextBox();
        this.lblNoiDungCu = new System.Windows.Forms.Label();
        this.txtThoiGian = new System.Windows.Forms.TextBox();
        this.lblThoiGian = new System.Windows.Forms.Label();
        this.txtHanhDong = new System.Windows.Forms.TextBox();
        this.lblHanhDong = new System.Windows.Forms.Label();
        this.txtNguoi = new System.Windows.Forms.TextBox();
        this.lblNguoi = new System.Windows.Forms.Label();
        this.txtMaLP = new System.Windows.Forms.TextBox();
        this.lblMaLP = new System.Windows.Forms.Label();
        this.txtMaLS = new System.Windows.Forms.TextBox();
        this.lblMaLS = new System.Windows.Forms.Label();

        this.gbSearch.SuspendLayout();
        this.pnlMain.SuspendLayout();
        this.pnlGridHost.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.dgvLichSu)).BeginInit();
        this.gbInfo.SuspendLayout();
        this.SuspendLayout();

        // gbSearch
        this.gbSearch.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbSearch.Controls.Add(this.cbSearchHanhDong);
        this.gbSearch.Controls.Add(this.lblSearchHanhDong);
        this.gbSearch.Controls.Add(this.cbSearchNguoi);
        this.gbSearch.Controls.Add(this.lblSearchNguoi);
        this.gbSearch.Controls.Add(this.cbSearchMaLP);
        this.gbSearch.Controls.Add(this.lblSearchMaLP);
        this.gbSearch.Dock = System.Windows.Forms.DockStyle.Top;
        this.gbSearch.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbSearch.ForeColor = System.Drawing.Color.White;
        this.gbSearch.Location = new System.Drawing.Point(0, 0);
        this.gbSearch.Name = "gbSearch";
        this.gbSearch.Size = new System.Drawing.Size(1000, 74);
        this.gbSearch.TabIndex = 0;
        this.gbSearch.TabStop = false;
        this.gbSearch.Text = "Tìm Kiếm Nhật Ký Thay Đổi Lịch";

        this.lblSearchMaLP.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchMaLP.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchMaLP.Location = new System.Drawing.Point(16, 32);
        this.lblSearchMaLP.Name = "lblSearchMaLP";
        this.lblSearchMaLP.Size = new System.Drawing.Size(96, 23);
        this.lblSearchMaLP.TabIndex = 0;
        this.lblSearchMaLP.Text = "Mã lịch phòng";

        this.cbSearchMaLP.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchMaLP.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchMaLP.Items.AddRange(new object[] { "Tất cả", "LP001", "LP005" });
        this.cbSearchMaLP.Location = new System.Drawing.Point(116, 30);
        this.cbSearchMaLP.Name = "cbSearchMaLP";
        this.cbSearchMaLP.Size = new System.Drawing.Size(120, 24);
        this.cbSearchMaLP.TabIndex = 1;

        this.lblSearchNguoi.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchNguoi.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchNguoi.Location = new System.Drawing.Point(254, 32);
        this.lblSearchNguoi.Name = "lblSearchNguoi";
        this.lblSearchNguoi.Size = new System.Drawing.Size(105, 23);
        this.lblSearchNguoi.TabIndex = 2;
        this.lblSearchNguoi.Text = "Người thực hiện";

        this.cbSearchNguoi.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchNguoi.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchNguoi.Items.AddRange(new object[] { "Tất cả", "nv001", "nv003", "admin01" });
        this.cbSearchNguoi.Location = new System.Drawing.Point(364, 30);
        this.cbSearchNguoi.Name = "cbSearchNguoi";
        this.cbSearchNguoi.Size = new System.Drawing.Size(130, 24);
        this.cbSearchNguoi.TabIndex = 3;

        this.lblSearchHanhDong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSearchHanhDong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSearchHanhDong.Location = new System.Drawing.Point(512, 32);
        this.lblSearchHanhDong.Name = "lblSearchHanhDong";
        this.lblSearchHanhDong.Size = new System.Drawing.Size(76, 23);
        this.lblSearchHanhDong.TabIndex = 4;
        this.lblSearchHanhDong.Text = "Hành động";

        this.cbSearchHanhDong.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbSearchHanhDong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.cbSearchHanhDong.Items.AddRange(new object[] { "Tất cả", "Xếp lịch", "Cập nhật trạng thái", "Dời lịch" });
        this.cbSearchHanhDong.Location = new System.Drawing.Point(592, 30);
        this.cbSearchHanhDong.Name = "cbSearchHanhDong";
        this.cbSearchHanhDong.Size = new System.Drawing.Size(160, 24);
        this.cbSearchHanhDong.TabIndex = 5;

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

        this.pnlGridHost.Controls.Add(this.dgvLichSu);
        this.pnlGridHost.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlGridHost.Location = new System.Drawing.Point(10, 10);
        this.pnlGridHost.Name = "pnlGridHost";
        this.pnlGridHost.Padding = new System.Windows.Forms.Padding(0, 6, 10, 0);
        this.pnlGridHost.Size = new System.Drawing.Size(620, 506);
        this.pnlGridHost.TabIndex = 0;

        this.dgvLichSu.AllowUserToAddRows = false;
        this.dgvLichSu.AllowUserToDeleteRows = false;
        this.dgvLichSu.AutoGenerateColumns = false;
        this.dgvLichSu.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.Fill;
        this.dgvLichSu.BackgroundColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.dgvLichSu.ColumnHeadersHeight = 32;
        this.dgvLichSu.Columns.AddRange(new System.Windows.Forms.DataGridViewColumn[]
        {
            this.colMaLichSu,
            this.colMaLichPhong,
            this.colNguoiThucHien,
            this.colHanhDong,
            this.colNoiDungCu,
            this.colNoiDungMoi,
            this.colThoiGian
        });
        this.dgvLichSu.Dock = System.Windows.Forms.DockStyle.Fill;
        this.dgvLichSu.Font = new System.Drawing.Font("Segoe UI", 9F);
        this.dgvLichSu.Location = new System.Drawing.Point(0, 6);
        this.dgvLichSu.MultiSelect = false;
        this.dgvLichSu.Name = "dgvLichSu";
        this.dgvLichSu.ReadOnly = true;
        this.dgvLichSu.RowHeadersWidth = 26;
        this.dgvLichSu.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect;
        this.dgvLichSu.Size = new System.Drawing.Size(610, 500);
        this.dgvLichSu.TabIndex = 0;
        this.dgvLichSu.SelectionChanged += new System.EventHandler(this.dgvLichSu_SelectionChanged);

        this.colMaLichSu.DataPropertyName = "MaLichSu";
        this.colMaLichSu.HeaderText = "MaLichSu";
        this.colMaLichSu.Name = "colMaLichSu";
        this.colMaLichSu.ReadOnly = true;

        this.colMaLichPhong.DataPropertyName = "MaLichPhong";
        this.colMaLichPhong.HeaderText = "MaLichPhong";
        this.colMaLichPhong.Name = "colMaLichPhong";
        this.colMaLichPhong.ReadOnly = true;

        this.colNguoiThucHien.DataPropertyName = "NguoiThucHien";
        this.colNguoiThucHien.HeaderText = "NguoiThucHien";
        this.colNguoiThucHien.Name = "colNguoiThucHien";
        this.colNguoiThucHien.ReadOnly = true;

        this.colHanhDong.DataPropertyName = "HanhDong";
        this.colHanhDong.HeaderText = "HanhDong";
        this.colHanhDong.Name = "colHanhDong";
        this.colHanhDong.ReadOnly = true;

        this.colNoiDungCu.DataPropertyName = "NoiDungCu";
        this.colNoiDungCu.HeaderText = "NoiDungCu";
        this.colNoiDungCu.Name = "colNoiDungCu";
        this.colNoiDungCu.ReadOnly = true;

        this.colNoiDungMoi.DataPropertyName = "NoiDungMoi";
        this.colNoiDungMoi.HeaderText = "NoiDungMoi";
        this.colNoiDungMoi.Name = "colNoiDungMoi";
        this.colNoiDungMoi.ReadOnly = true;

        this.colThoiGian.DataPropertyName = "ThoiGian";
        this.colThoiGian.HeaderText = "ThoiGian";
        this.colThoiGian.Name = "colThoiGian";
        this.colThoiGian.ReadOnly = true;

        // gbInfo
        this.gbInfo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbInfo.Controls.Add(this.btnLamMoi);
        this.gbInfo.Controls.Add(this.txtNoiDungMoi);
        this.gbInfo.Controls.Add(this.lblNoiDungMoi);
        this.gbInfo.Controls.Add(this.txtNoiDungCu);
        this.gbInfo.Controls.Add(this.lblNoiDungCu);
        this.gbInfo.Controls.Add(this.txtThoiGian);
        this.gbInfo.Controls.Add(this.lblThoiGian);
        this.gbInfo.Controls.Add(this.txtHanhDong);
        this.gbInfo.Controls.Add(this.lblHanhDong);
        this.gbInfo.Controls.Add(this.txtNguoi);
        this.gbInfo.Controls.Add(this.lblNguoi);
        this.gbInfo.Controls.Add(this.txtMaLP);
        this.gbInfo.Controls.Add(this.lblMaLP);
        this.gbInfo.Controls.Add(this.txtMaLS);
        this.gbInfo.Controls.Add(this.lblMaLS);
        this.gbInfo.Dock = System.Windows.Forms.DockStyle.Right;
        this.gbInfo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbInfo.ForeColor = System.Drawing.Color.White;
        this.gbInfo.Location = new System.Drawing.Point(630, 10);
        this.gbInfo.Name = "gbInfo";
        this.gbInfo.Size = new System.Drawing.Size(360, 506);
        this.gbInfo.TabIndex = 1;
        this.gbInfo.TabStop = false;
        this.gbInfo.Text = "Thông Tin Nhật Ký";

        this.lblMaLS.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaLS.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaLS.Location = new System.Drawing.Point(16, 36);
        this.lblMaLS.Name = "lblMaLS";
        this.lblMaLS.Size = new System.Drawing.Size(105, 24);
        this.lblMaLS.TabIndex = 0;
        this.lblMaLS.Text = "Mã lịch sử";

        this.txtMaLS.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtMaLS.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaLS.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaLS.Location = new System.Drawing.Point(128, 34);
        this.txtMaLS.Name = "txtMaLS";
        this.txtMaLS.ReadOnly = true;
        this.txtMaLS.Size = new System.Drawing.Size(214, 24);
        this.txtMaLS.TabIndex = 1;

        this.lblMaLP.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaLP.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaLP.Location = new System.Drawing.Point(16, 76);
        this.lblMaLP.Name = "lblMaLP";
        this.lblMaLP.Size = new System.Drawing.Size(105, 24);
        this.lblMaLP.TabIndex = 2;
        this.lblMaLP.Text = "Mã lịch phòng";

        this.txtMaLP.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtMaLP.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaLP.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaLP.Location = new System.Drawing.Point(128, 74);
        this.txtMaLP.Name = "txtMaLP";
        this.txtMaLP.ReadOnly = true;
        this.txtMaLP.Size = new System.Drawing.Size(214, 24);
        this.txtMaLP.TabIndex = 3;

        this.lblNguoi.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNguoi.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNguoi.Location = new System.Drawing.Point(16, 116);
        this.lblNguoi.Name = "lblNguoi";
        this.lblNguoi.Size = new System.Drawing.Size(105, 24);
        this.lblNguoi.TabIndex = 4;
        this.lblNguoi.Text = "Người thực hiện";

        this.txtNguoi.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtNguoi.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNguoi.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNguoi.Location = new System.Drawing.Point(128, 114);
        this.txtNguoi.Name = "txtNguoi";
        this.txtNguoi.ReadOnly = true;
        this.txtNguoi.Size = new System.Drawing.Size(214, 24);
        this.txtNguoi.TabIndex = 5;

        this.lblHanhDong.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblHanhDong.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblHanhDong.Location = new System.Drawing.Point(16, 156);
        this.lblHanhDong.Name = "lblHanhDong";
        this.lblHanhDong.Size = new System.Drawing.Size(105, 24);
        this.lblHanhDong.TabIndex = 6;
        this.lblHanhDong.Text = "Hành động";

        this.txtHanhDong.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtHanhDong.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtHanhDong.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtHanhDong.Location = new System.Drawing.Point(128, 154);
        this.txtHanhDong.Name = "txtHanhDong";
        this.txtHanhDong.ReadOnly = true;
        this.txtHanhDong.Size = new System.Drawing.Size(214, 24);
        this.txtHanhDong.TabIndex = 7;

        this.lblThoiGian.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblThoiGian.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblThoiGian.Location = new System.Drawing.Point(16, 196);
        this.lblThoiGian.Name = "lblThoiGian";
        this.lblThoiGian.Size = new System.Drawing.Size(105, 24);
        this.lblThoiGian.TabIndex = 8;
        this.lblThoiGian.Text = "Thời gian";

        this.txtThoiGian.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtThoiGian.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtThoiGian.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtThoiGian.Location = new System.Drawing.Point(128, 194);
        this.txtThoiGian.Name = "txtThoiGian";
        this.txtThoiGian.ReadOnly = true;
        this.txtThoiGian.Size = new System.Drawing.Size(214, 24);
        this.txtThoiGian.TabIndex = 9;

        this.lblNoiDungCu.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNoiDungCu.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNoiDungCu.Location = new System.Drawing.Point(16, 236);
        this.lblNoiDungCu.Name = "lblNoiDungCu";
        this.lblNoiDungCu.Size = new System.Drawing.Size(105, 24);
        this.lblNoiDungCu.TabIndex = 10;
        this.lblNoiDungCu.Text = "Nội dung cũ";

        this.txtNoiDungCu.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtNoiDungCu.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNoiDungCu.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNoiDungCu.Location = new System.Drawing.Point(128, 234);
        this.txtNoiDungCu.Multiline = true;
        this.txtNoiDungCu.Name = "txtNoiDungCu";
        this.txtNoiDungCu.ReadOnly = true;
        this.txtNoiDungCu.Size = new System.Drawing.Size(214, 58);
        this.txtNoiDungCu.TabIndex = 11;

        this.lblNoiDungMoi.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNoiDungMoi.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNoiDungMoi.Location = new System.Drawing.Point(16, 308);
        this.lblNoiDungMoi.Name = "lblNoiDungMoi";
        this.lblNoiDungMoi.Size = new System.Drawing.Size(105, 24);
        this.lblNoiDungMoi.TabIndex = 12;
        this.lblNoiDungMoi.Text = "Nội dung mới";

        this.txtNoiDungMoi.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtNoiDungMoi.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNoiDungMoi.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNoiDungMoi.Location = new System.Drawing.Point(128, 306);
        this.txtNoiDungMoi.Multiline = true;
        this.txtNoiDungMoi.Name = "txtNoiDungMoi";
        this.txtNoiDungMoi.ReadOnly = true;
        this.txtNoiDungMoi.Size = new System.Drawing.Size(214, 58);
        this.txtNoiDungMoi.TabIndex = 13;

        this.btnLamMoi.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnLamMoi.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnLamMoi.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnLamMoi.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnLamMoi.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnLamMoi.Location = new System.Drawing.Point(128, 396);
        this.btnLamMoi.Name = "btnLamMoi";
        this.btnLamMoi.Size = new System.Drawing.Size(214, 34);
        this.btnLamMoi.TabIndex = 14;
        this.btnLamMoi.Text = "Làm mới nhật ký";
        this.btnLamMoi.UseVisualStyleBackColor = false;

        // UcLichSuThayDoi
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.pnlMain);
        this.Controls.Add(this.gbSearch);
        this.Name = "UcLichSuThayDoi";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcLichSuThayDoi_Load);

        this.gbSearch.ResumeLayout(false);
        this.pnlMain.ResumeLayout(false);
        this.pnlGridHost.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.dgvLichSu)).EndInit();
        this.gbInfo.ResumeLayout(false);
        this.gbInfo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbSearch;
    private System.Windows.Forms.Label lblSearchMaLP;
    private System.Windows.Forms.ComboBox cbSearchMaLP;
    private System.Windows.Forms.Label lblSearchNguoi;
    private System.Windows.Forms.ComboBox cbSearchNguoi;
    private System.Windows.Forms.Label lblSearchHanhDong;
    private System.Windows.Forms.ComboBox cbSearchHanhDong;
    private System.Windows.Forms.Panel pnlMain;
    private System.Windows.Forms.Panel pnlGridHost;
    private System.Windows.Forms.DataGridView dgvLichSu;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaLichSu;
    private System.Windows.Forms.DataGridViewTextBoxColumn colMaLichPhong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNguoiThucHien;
    private System.Windows.Forms.DataGridViewTextBoxColumn colHanhDong;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNoiDungCu;
    private System.Windows.Forms.DataGridViewTextBoxColumn colNoiDungMoi;
    private System.Windows.Forms.DataGridViewTextBoxColumn colThoiGian;
    private System.Windows.Forms.GroupBox gbInfo;
    private System.Windows.Forms.Label lblMaLS;
    private System.Windows.Forms.TextBox txtMaLS;
    private System.Windows.Forms.Label lblMaLP;
    private System.Windows.Forms.TextBox txtMaLP;
    private System.Windows.Forms.Label lblNguoi;
    private System.Windows.Forms.TextBox txtNguoi;
    private System.Windows.Forms.Label lblHanhDong;
    private System.Windows.Forms.TextBox txtHanhDong;
    private System.Windows.Forms.Label lblThoiGian;
    private System.Windows.Forms.TextBox txtThoiGian;
    private System.Windows.Forms.Label lblNoiDungCu;
    private System.Windows.Forms.TextBox txtNoiDungCu;
    private System.Windows.Forms.Label lblNoiDungMoi;
    private System.Windows.Forms.TextBox txtNoiDungMoi;
    private System.Windows.Forms.Button btnLamMoi;
}
