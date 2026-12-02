namespace CoSoDuLieu.Views;

partial class UcHoSo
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
        this.gbHoSo = new System.Windows.Forms.GroupBox();
        this.btnDangXuat = new System.Windows.Forms.Button();
        this.btnCapNhat = new System.Windows.Forms.Button();
        this.txtBoMon = new System.Windows.Forms.TextBox();
        this.lblBoMon = new System.Windows.Forms.Label();
        this.txtMaHoSo = new System.Windows.Forms.TextBox();
        this.lblMaHoSo = new System.Windows.Forms.Label();
        this.txtEmail = new System.Windows.Forms.TextBox();
        this.lblEmail = new System.Windows.Forms.Label();
        this.txtSoDienThoai = new System.Windows.Forms.TextBox();
        this.lblSoDienThoai = new System.Windows.Forms.Label();
        this.txtGioiTinh = new System.Windows.Forms.TextBox();
        this.lblGioiTinh = new System.Windows.Forms.Label();
        this.txtNgaySinh = new System.Windows.Forms.TextBox();
        this.lblNgaySinh = new System.Windows.Forms.Label();
        this.gbHoSo.SuspendLayout();
        this.SuspendLayout();

        // gbHoSo
        this.gbHoSo.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.gbHoSo.Controls.Add(this.btnDangXuat);
        this.gbHoSo.Controls.Add(this.btnCapNhat);
        this.gbHoSo.Controls.Add(this.txtBoMon);
        this.gbHoSo.Controls.Add(this.lblBoMon);
        this.gbHoSo.Controls.Add(this.txtMaHoSo);
        this.gbHoSo.Controls.Add(this.lblMaHoSo);
        this.gbHoSo.Controls.Add(this.txtEmail);
        this.gbHoSo.Controls.Add(this.lblEmail);
        this.gbHoSo.Controls.Add(this.txtSoDienThoai);
        this.gbHoSo.Controls.Add(this.lblSoDienThoai);
        this.gbHoSo.Controls.Add(this.txtGioiTinh);
        this.gbHoSo.Controls.Add(this.lblGioiTinh);
        this.gbHoSo.Controls.Add(this.txtNgaySinh);
        this.gbHoSo.Controls.Add(this.lblNgaySinh);
        this.gbHoSo.Font = new System.Drawing.Font("Times New Roman", 11F);
        this.gbHoSo.ForeColor = System.Drawing.Color.White;
        this.gbHoSo.Location = new System.Drawing.Point(55, 45);
        this.gbHoSo.Name = "gbHoSo";
        this.gbHoSo.Size = new System.Drawing.Size(840, 360);
        this.gbHoSo.TabIndex = 0;
        this.gbHoSo.TabStop = false;
        this.gbHoSo.Text = "Thông Tin Cá Nhân";

        // lblNgaySinh
        this.lblNgaySinh.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblNgaySinh.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblNgaySinh.Location = new System.Drawing.Point(45, 58);
        this.lblNgaySinh.Name = "lblNgaySinh";
        this.lblNgaySinh.Size = new System.Drawing.Size(115, 25);
        this.lblNgaySinh.TabIndex = 0;
        this.lblNgaySinh.Text = "Ngày sinh:";
        this.lblNgaySinh.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtNgaySinh
        this.txtNgaySinh.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtNgaySinh.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtNgaySinh.Location = new System.Drawing.Point(168, 58);
        this.txtNgaySinh.Name = "txtNgaySinh";
        this.txtNgaySinh.Size = new System.Drawing.Size(210, 24);
        this.txtNgaySinh.TabIndex = 1;
        this.txtNgaySinh.Text = "02/10/1985";

        // lblGioiTinh
        this.lblGioiTinh.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblGioiTinh.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblGioiTinh.Location = new System.Drawing.Point(430, 58);
        this.lblGioiTinh.Name = "lblGioiTinh";
        this.lblGioiTinh.Size = new System.Drawing.Size(110, 25);
        this.lblGioiTinh.TabIndex = 2;
        this.lblGioiTinh.Text = "Giới tính:";
        this.lblGioiTinh.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtGioiTinh
        this.txtGioiTinh.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtGioiTinh.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtGioiTinh.Location = new System.Drawing.Point(548, 58);
        this.txtGioiTinh.Name = "txtGioiTinh";
        this.txtGioiTinh.Size = new System.Drawing.Size(210, 24);
        this.txtGioiTinh.TabIndex = 3;
        this.txtGioiTinh.Text = "Nam";

        // lblSoDienThoai
        this.lblSoDienThoai.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblSoDienThoai.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblSoDienThoai.Location = new System.Drawing.Point(45, 118);
        this.lblSoDienThoai.Name = "lblSoDienThoai";
        this.lblSoDienThoai.Size = new System.Drawing.Size(115, 25);
        this.lblSoDienThoai.TabIndex = 4;
        this.lblSoDienThoai.Text = "Số điện thoại:";
        this.lblSoDienThoai.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtSoDienThoai
        this.txtSoDienThoai.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtSoDienThoai.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtSoDienThoai.Location = new System.Drawing.Point(168, 118);
        this.txtSoDienThoai.Name = "txtSoDienThoai";
        this.txtSoDienThoai.Size = new System.Drawing.Size(210, 24);
        this.txtSoDienThoai.TabIndex = 5;
        this.txtSoDienThoai.Text = "0905000001";

        // lblEmail
        this.lblEmail.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblEmail.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblEmail.Location = new System.Drawing.Point(430, 118);
        this.lblEmail.Name = "lblEmail";
        this.lblEmail.Size = new System.Drawing.Size(110, 25);
        this.lblEmail.TabIndex = 6;
        this.lblEmail.Text = "Email:";
        this.lblEmail.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtEmail
        this.txtEmail.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtEmail.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtEmail.Location = new System.Drawing.Point(548, 118);
        this.txtEmail.Name = "txtEmail";
        this.txtEmail.Size = new System.Drawing.Size(210, 24);
        this.txtEmail.TabIndex = 7;
        this.txtEmail.Text = "gv1@gmail.com";

        // lblBoMon
        this.lblBoMon.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblBoMon.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblBoMon.Location = new System.Drawing.Point(45, 178);
        this.lblBoMon.Name = "lblBoMon";
        this.lblBoMon.Size = new System.Drawing.Size(115, 25);
        this.lblBoMon.TabIndex = 8;
        this.lblBoMon.Text = "Bộ môn:";
        this.lblBoMon.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtBoMon
        this.txtBoMon.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtBoMon.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtBoMon.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtBoMon.Location = new System.Drawing.Point(168, 178);
        this.txtBoMon.Name = "txtBoMon";
        this.txtBoMon.ReadOnly = true;
        this.txtBoMon.Size = new System.Drawing.Size(210, 24);
        this.txtBoMon.TabIndex = 9;
        this.txtBoMon.Text = "Công nghệ phần mềm";

        // lblMaHoSo
        this.lblMaHoSo.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Italic);
        this.lblMaHoSo.ForeColor = System.Drawing.Color.FromArgb(228, 240, 255);
        this.lblMaHoSo.Location = new System.Drawing.Point(430, 178);
        this.lblMaHoSo.Name = "lblMaHoSo";
        this.lblMaHoSo.Size = new System.Drawing.Size(110, 25);
        this.lblMaHoSo.TabIndex = 10;
        this.lblMaHoSo.Text = "Mã giáo viên:";
        this.lblMaHoSo.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtMaHoSo
        this.txtMaHoSo.BackColor = System.Drawing.Color.FromArgb(236, 244, 255);
        this.txtMaHoSo.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle;
        this.txtMaHoSo.Font = new System.Drawing.Font("Segoe UI", 9.5F);
        this.txtMaHoSo.Location = new System.Drawing.Point(548, 178);
        this.txtMaHoSo.Name = "txtMaHoSo";
        this.txtMaHoSo.ReadOnly = true;
        this.txtMaHoSo.Size = new System.Drawing.Size(210, 24);
        this.txtMaHoSo.TabIndex = 11;
        this.txtMaHoSo.Text = "GV001";

        // btnCapNhat
        this.btnCapNhat.BackColor = System.Drawing.Color.FromArgb(92, 200, 235);
        this.btnCapNhat.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnCapNhat.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnCapNhat.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnCapNhat.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnCapNhat.Location = new System.Drawing.Point(500, 276);
        this.btnCapNhat.Name = "btnCapNhat";
        this.btnCapNhat.Size = new System.Drawing.Size(120, 36);
        this.btnCapNhat.TabIndex = 12;
        this.btnCapNhat.Text = "Cập nhật";
        this.btnCapNhat.UseVisualStyleBackColor = false;
        this.btnCapNhat.Click += new System.EventHandler(this.btnCapNhat_Click);

        // btnDangXuat
        this.btnDangXuat.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnDangXuat.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnDangXuat.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnDangXuat.Font = new System.Drawing.Font("Times New Roman", 10F, System.Drawing.FontStyle.Bold);
        this.btnDangXuat.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnDangXuat.Location = new System.Drawing.Point(638, 276);
        this.btnDangXuat.Name = "btnDangXuat";
        this.btnDangXuat.Size = new System.Drawing.Size(120, 36);
        this.btnDangXuat.TabIndex = 13;
        this.btnDangXuat.Text = "Đăng xuất";
        this.btnDangXuat.UseVisualStyleBackColor = false;
        this.btnDangXuat.Click += new System.EventHandler(this.btnDangXuat_Click);

        // UcHoSo
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.Controls.Add(this.gbHoSo);
        this.Name = "UcHoSo";
        this.Size = new System.Drawing.Size(1000, 600);
        this.Load += new System.EventHandler(this.UcHoSo_Load);
        this.gbHoSo.ResumeLayout(false);
        this.gbHoSo.PerformLayout();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.GroupBox gbHoSo;
    private System.Windows.Forms.Label lblNgaySinh;
    private System.Windows.Forms.TextBox txtNgaySinh;
    private System.Windows.Forms.Label lblGioiTinh;
    private System.Windows.Forms.TextBox txtGioiTinh;
    private System.Windows.Forms.Label lblSoDienThoai;
    private System.Windows.Forms.TextBox txtSoDienThoai;
    private System.Windows.Forms.Label lblEmail;
    private System.Windows.Forms.TextBox txtEmail;
    private System.Windows.Forms.Label lblBoMon;
    private System.Windows.Forms.TextBox txtBoMon;
    private System.Windows.Forms.Label lblMaHoSo;
    private System.Windows.Forms.TextBox txtMaHoSo;
    private System.Windows.Forms.Button btnCapNhat;
    private System.Windows.Forms.Button btnDangXuat;
}
