namespace CoSoDuLieu.Forms;

partial class FrmLogin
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
        this.pnlLeft = new System.Windows.Forms.Panel();
        this.lblBrand = new System.Windows.Forms.Label();
        this.picLogo = new System.Windows.Forms.PictureBox();
        this.pnlRight = new System.Windows.Forms.Panel();
        this.pnlForgot = new System.Windows.Forms.Panel();
        this.lnkBackLogin = new System.Windows.Forms.LinkLabel();
        this.btnConfirmForgot = new System.Windows.Forms.Button();
        this.pnlForgotPhoneLine = new System.Windows.Forms.Panel();
        this.txtForgotPhone = new System.Windows.Forms.TextBox();
        this.lblForgotPhone = new System.Windows.Forms.Label();
        this.picForgotPhone = new System.Windows.Forms.PictureBox();
        this.pnlForgotUserLine = new System.Windows.Forms.Panel();
        this.txtForgotUser = new System.Windows.Forms.TextBox();
        this.lblForgotUser = new System.Windows.Forms.Label();
        this.picForgotUser = new System.Windows.Forms.PictureBox();
        this.lblForgotNotice = new System.Windows.Forms.Label();
        this.pnlLogin = new System.Windows.Forms.Panel();
        this.pnlDemoStrip = new System.Windows.Forms.Panel();
        this.lblDemoHint = new System.Windows.Forms.Label();
        this.btnDemoGiaoVien = new System.Windows.Forms.Button();
        this.btnDemoNhanVien = new System.Windows.Forms.Button();
        this.btnDemoAdmin = new System.Windows.Forms.Button();
        this.lnkForgot = new System.Windows.Forms.LinkLabel();
        this.btnLogin = new System.Windows.Forms.Button();
        this.pnlPassLine = new System.Windows.Forms.Panel();
        this.txtPass = new System.Windows.Forms.TextBox();
        this.lblPass = new System.Windows.Forms.Label();
        this.picPass = new System.Windows.Forms.PictureBox();
        this.pnlUserLine = new System.Windows.Forms.Panel();
        this.txtUser = new System.Windows.Forms.TextBox();
        this.lblUser = new System.Windows.Forms.Label();
        this.picUser = new System.Windows.Forms.PictureBox();
        this.lblHeading = new System.Windows.Forms.Label();

        this.pnlLeft.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.picLogo)).BeginInit();
        this.pnlRight.SuspendLayout();
        this.pnlForgot.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.picForgotPhone)).BeginInit();
        ((System.ComponentModel.ISupportInitialize)(this.picForgotUser)).BeginInit();
        this.pnlLogin.SuspendLayout();
        this.pnlDemoStrip.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.picPass)).BeginInit();
        ((System.ComponentModel.ISupportInitialize)(this.picUser)).BeginInit();
        this.SuspendLayout();

        // pnlLeft
        this.pnlLeft.BackColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.pnlLeft.Controls.Add(this.lblBrand);
        this.pnlLeft.Controls.Add(this.picLogo);
        this.pnlLeft.Dock = System.Windows.Forms.DockStyle.Left;
        this.pnlLeft.Location = new System.Drawing.Point(0, 0);
        this.pnlLeft.Name = "pnlLeft";
        this.pnlLeft.Size = new System.Drawing.Size(220, 481);
        this.pnlLeft.TabIndex = 0;

        // picLogo
        this.picLogo.BackColor = System.Drawing.Color.FromArgb(228, 234, 245);
        this.picLogo.Location = new System.Drawing.Point(41, 88);
        this.picLogo.Name = "picLogo";
        this.picLogo.Size = new System.Drawing.Size(138, 138);
        this.picLogo.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
        this.picLogo.TabIndex = 0;
        this.picLogo.TabStop = false;

        // lblBrand
        this.lblBrand.Font = new System.Drawing.Font("Times New Roman", 18F, System.Drawing.FontStyle.Bold);
        this.lblBrand.ForeColor = System.Drawing.Color.White;
        this.lblBrand.Location = new System.Drawing.Point(10, 238);
        this.lblBrand.Name = "lblBrand";
        this.lblBrand.Size = new System.Drawing.Size(200, 38);
        this.lblBrand.TabIndex = 1;
        this.lblBrand.Text = "ITlab";
        this.lblBrand.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        // pnlRight
        this.pnlRight.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.pnlRight.Controls.Add(this.pnlForgot);
        this.pnlRight.Controls.Add(this.pnlLogin);
        this.pnlRight.Controls.Add(this.lblHeading);
        this.pnlRight.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlRight.Location = new System.Drawing.Point(220, 0);
        this.pnlRight.Name = "pnlRight";
        this.pnlRight.Size = new System.Drawing.Size(664, 481);
        this.pnlRight.TabIndex = 1;

        // lblHeading
        this.lblHeading.Dock = System.Windows.Forms.DockStyle.Top;
        this.lblHeading.Font = new System.Drawing.Font("Times New Roman", 18F, System.Drawing.FontStyle.Bold);
        this.lblHeading.ForeColor = System.Drawing.Color.White;
        this.lblHeading.Location = new System.Drawing.Point(0, 0);
        this.lblHeading.Name = "lblHeading";
        this.lblHeading.Size = new System.Drawing.Size(664, 76);
        this.lblHeading.TabIndex = 0;
        this.lblHeading.Text = "LOGIN";
        this.lblHeading.TextAlign = System.Drawing.ContentAlignment.BottomCenter;

        // pnlLogin
        this.pnlLogin.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.pnlLogin.Controls.Add(this.pnlDemoStrip);
        this.pnlLogin.Controls.Add(this.lnkForgot);
        this.pnlLogin.Controls.Add(this.btnLogin);
        this.pnlLogin.Controls.Add(this.pnlPassLine);
        this.pnlLogin.Controls.Add(this.txtPass);
        this.pnlLogin.Controls.Add(this.lblPass);
        this.pnlLogin.Controls.Add(this.picPass);
        this.pnlLogin.Controls.Add(this.pnlUserLine);
        this.pnlLogin.Controls.Add(this.txtUser);
        this.pnlLogin.Controls.Add(this.lblUser);
        this.pnlLogin.Controls.Add(this.picUser);
        this.pnlLogin.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlLogin.Location = new System.Drawing.Point(0, 76);
        this.pnlLogin.Name = "pnlLogin";
        this.pnlLogin.Size = new System.Drawing.Size(664, 405);
        this.pnlLogin.TabIndex = 1;

        // picUser
        this.picUser.Location = new System.Drawing.Point(120, 94);
        this.picUser.Name = "picUser";
        this.picUser.Size = new System.Drawing.Size(24, 24);
        this.picUser.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
        this.picUser.TabIndex = 0;
        this.picUser.TabStop = false;

        // lblUser
        this.lblUser.Font = new System.Drawing.Font("Times New Roman", 11F, System.Drawing.FontStyle.Italic);
        this.lblUser.ForeColor = System.Drawing.Color.FromArgb(228, 238, 255);
        this.lblUser.Location = new System.Drawing.Point(154, 94);
        this.lblUser.Name = "lblUser";
        this.lblUser.Size = new System.Drawing.Size(120, 24);
        this.lblUser.TabIndex = 1;
        this.lblUser.Text = "Tên đăng nhập";
        this.lblUser.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtUser
        this.txtUser.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.txtUser.BorderStyle = System.Windows.Forms.BorderStyle.None;
        this.txtUser.Font = new System.Drawing.Font("Segoe UI", 10.5F);
        this.txtUser.ForeColor = System.Drawing.Color.White;
        this.txtUser.Location = new System.Drawing.Point(280, 96);
        this.txtUser.Name = "txtUser";
        this.txtUser.Size = new System.Drawing.Size(250, 19);
        this.txtUser.TabIndex = 2;
        this.txtUser.Text = "gv001";

        // pnlUserLine
        this.pnlUserLine.BackColor = System.Drawing.Color.FromArgb(145, 178, 255);
        this.pnlUserLine.Location = new System.Drawing.Point(280, 119);
        this.pnlUserLine.Name = "pnlUserLine";
        this.pnlUserLine.Size = new System.Drawing.Size(250, 2);
        this.pnlUserLine.TabIndex = 3;

        // picPass
        this.picPass.Location = new System.Drawing.Point(120, 164);
        this.picPass.Name = "picPass";
        this.picPass.Size = new System.Drawing.Size(24, 24);
        this.picPass.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
        this.picPass.TabIndex = 4;
        this.picPass.TabStop = false;

        // lblPass
        this.lblPass.Font = new System.Drawing.Font("Times New Roman", 11F, System.Drawing.FontStyle.Italic);
        this.lblPass.ForeColor = System.Drawing.Color.FromArgb(228, 238, 255);
        this.lblPass.Location = new System.Drawing.Point(154, 164);
        this.lblPass.Name = "lblPass";
        this.lblPass.Size = new System.Drawing.Size(120, 24);
        this.lblPass.TabIndex = 5;
        this.lblPass.Text = "Mật khẩu";
        this.lblPass.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        // txtPass
        this.txtPass.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.txtPass.BorderStyle = System.Windows.Forms.BorderStyle.None;
        this.txtPass.Font = new System.Drawing.Font("Segoe UI", 10.5F);
        this.txtPass.ForeColor = System.Drawing.Color.White;
        this.txtPass.Location = new System.Drawing.Point(280, 166);
        this.txtPass.Name = "txtPass";
        this.txtPass.Size = new System.Drawing.Size(250, 19);
        this.txtPass.TabIndex = 6;
        this.txtPass.Text = "123";
        this.txtPass.UseSystemPasswordChar = true;

        // pnlPassLine
        this.pnlPassLine.BackColor = System.Drawing.Color.FromArgb(145, 178, 255);
        this.pnlPassLine.Location = new System.Drawing.Point(280, 189);
        this.pnlPassLine.Name = "pnlPassLine";
        this.pnlPassLine.Size = new System.Drawing.Size(250, 2);
        this.pnlPassLine.TabIndex = 7;

        // btnLogin
        this.btnLogin.BackColor = System.Drawing.Color.FromArgb(236, 252, 255);
        this.btnLogin.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnLogin.FlatAppearance.BorderSize = 0;
        this.btnLogin.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnLogin.Font = new System.Drawing.Font("Segoe UI Symbol", 14F, System.Drawing.FontStyle.Bold);
        this.btnLogin.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnLogin.Location = new System.Drawing.Point(250, 244);
        this.btnLogin.Name = "btnLogin";
        this.btnLogin.Size = new System.Drawing.Size(176, 36);
        this.btnLogin.TabIndex = 8;
        this.btnLogin.Text = "➜";
        this.btnLogin.UseVisualStyleBackColor = false;
        this.btnLogin.Click += new System.EventHandler(this.btnLogin_Click);

        // lnkForgot
        this.lnkForgot.ActiveLinkColor = System.Drawing.Color.White;
        this.lnkForgot.Font = new System.Drawing.Font("Times New Roman", 10.5F, System.Drawing.FontStyle.Underline);
        this.lnkForgot.LinkColor = System.Drawing.Color.FromArgb(170, 220, 255);
        this.lnkForgot.Location = new System.Drawing.Point(250, 288);
        this.lnkForgot.Name = "lnkForgot";
        this.lnkForgot.Size = new System.Drawing.Size(176, 24);
        this.lnkForgot.TabIndex = 9;
        this.lnkForgot.TabStop = true;
        this.lnkForgot.Text = "Quên mật khẩu";
        this.lnkForgot.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;
        this.lnkForgot.LinkClicked += new System.Windows.Forms.LinkLabelLinkClickedEventHandler(this.lnkForgot_LinkClicked);

        // pnlDemoStrip
        this.pnlDemoStrip.BackColor = System.Drawing.Color.FromArgb(46, 78, 206);
        this.pnlDemoStrip.Controls.Add(this.lblDemoHint);
        this.pnlDemoStrip.Controls.Add(this.btnDemoGiaoVien);
        this.pnlDemoStrip.Controls.Add(this.btnDemoNhanVien);
        this.pnlDemoStrip.Controls.Add(this.btnDemoAdmin);
        this.pnlDemoStrip.Dock = System.Windows.Forms.DockStyle.Bottom;
        this.pnlDemoStrip.Location = new System.Drawing.Point(0, 361);
        this.pnlDemoStrip.Name = "pnlDemoStrip";
        this.pnlDemoStrip.Size = new System.Drawing.Size(664, 44);
        this.pnlDemoStrip.TabIndex = 10;

        this.lblDemoHint.AutoSize = true;
        this.lblDemoHint.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Italic);
        this.lblDemoHint.ForeColor = System.Drawing.Color.FromArgb(220, 232, 255);
        this.lblDemoHint.Location = new System.Drawing.Point(132, 14);
        this.lblDemoHint.Name = "lblDemoHint";
        this.lblDemoHint.Size = new System.Drawing.Size(80, 15);
        this.lblDemoHint.TabIndex = 0;
        this.lblDemoHint.Text = "Xem nhanh UI:";

        this.btnDemoGiaoVien.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnDemoGiaoVien.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnDemoGiaoVien.FlatAppearance.BorderSize = 0;
        this.btnDemoGiaoVien.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnDemoGiaoVien.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
        this.btnDemoGiaoVien.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnDemoGiaoVien.Location = new System.Drawing.Point(220, 9);
        this.btnDemoGiaoVien.Name = "btnDemoGiaoVien";
        this.btnDemoGiaoVien.Size = new System.Drawing.Size(134, 26);
        this.btnDemoGiaoVien.TabIndex = 1;
        this.btnDemoGiaoVien.Text = "Giáo viên (gv001)";
        this.btnDemoGiaoVien.UseVisualStyleBackColor = false;
        this.btnDemoGiaoVien.Click += new System.EventHandler(this.btnDemoGiaoVien_Click);

        this.btnDemoNhanVien.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnDemoNhanVien.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnDemoNhanVien.FlatAppearance.BorderSize = 0;
        this.btnDemoNhanVien.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnDemoNhanVien.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
        this.btnDemoNhanVien.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnDemoNhanVien.Location = new System.Drawing.Point(362, 9);
        this.btnDemoNhanVien.Name = "btnDemoNhanVien";
        this.btnDemoNhanVien.Size = new System.Drawing.Size(134, 26);
        this.btnDemoNhanVien.TabIndex = 2;
        this.btnDemoNhanVien.Text = "Nhân viên (nv001)";
        this.btnDemoNhanVien.UseVisualStyleBackColor = false;
        this.btnDemoNhanVien.Click += new System.EventHandler(this.btnDemoNhanVien_Click);

        this.btnDemoAdmin.BackColor = System.Drawing.Color.FromArgb(0, 212, 255);
        this.btnDemoAdmin.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnDemoAdmin.FlatAppearance.BorderSize = 0;
        this.btnDemoAdmin.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnDemoAdmin.Font = new System.Drawing.Font("Segoe UI", 8.5F, System.Drawing.FontStyle.Bold);
        this.btnDemoAdmin.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnDemoAdmin.Location = new System.Drawing.Point(504, 9);
        this.btnDemoAdmin.Name = "btnDemoAdmin";
        this.btnDemoAdmin.Size = new System.Drawing.Size(146, 26);
        this.btnDemoAdmin.TabIndex = 3;
        this.btnDemoAdmin.Text = "Trưởng TT (admin01)";
        this.btnDemoAdmin.UseVisualStyleBackColor = false;
        this.btnDemoAdmin.Click += new System.EventHandler(this.btnDemoAdmin_Click);

        // pnlForgot
        this.pnlForgot.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.pnlForgot.Controls.Add(this.lnkBackLogin);
        this.pnlForgot.Controls.Add(this.btnConfirmForgot);
        this.pnlForgot.Controls.Add(this.pnlForgotPhoneLine);
        this.pnlForgot.Controls.Add(this.txtForgotPhone);
        this.pnlForgot.Controls.Add(this.lblForgotPhone);
        this.pnlForgot.Controls.Add(this.picForgotPhone);
        this.pnlForgot.Controls.Add(this.pnlForgotUserLine);
        this.pnlForgot.Controls.Add(this.txtForgotUser);
        this.pnlForgot.Controls.Add(this.lblForgotUser);
        this.pnlForgot.Controls.Add(this.picForgotUser);
        this.pnlForgot.Controls.Add(this.lblForgotNotice);
        this.pnlForgot.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlForgot.Location = new System.Drawing.Point(0, 76);
        this.pnlForgot.Name = "pnlForgot";
        this.pnlForgot.Size = new System.Drawing.Size(664, 405);
        this.pnlForgot.TabIndex = 2;
        this.pnlForgot.Visible = false;

        this.lblForgotNotice.Font = new System.Drawing.Font("Times New Roman", 10F);
        this.lblForgotNotice.ForeColor = System.Drawing.Color.White;
        this.lblForgotNotice.Location = new System.Drawing.Point(40, 18);
        this.lblForgotNotice.Name = "lblForgotNotice";
        this.lblForgotNotice.Size = new System.Drawing.Size(580, 66);
        this.lblForgotNotice.TabIndex = 0;
        this.lblForgotNotice.Text = "Để được cấp lại mật khẩu, bạn phải nhập đúng Tên đăng nhập và Số điện thoại của mình!\r\nSau khi gửi yêu cầu, vui lòng chờ Trung tâm kiểm tra, phê duyệt và cấp lại mật khẩu.\r\nQuá trình có thể mất từ 5 đến 10 phút. Trân trọng.";
        this.lblForgotNotice.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        this.picForgotUser.Location = new System.Drawing.Point(120, 117);
        this.picForgotUser.Name = "picForgotUser";
        this.picForgotUser.Size = new System.Drawing.Size(24, 24);
        this.picForgotUser.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
        this.picForgotUser.TabIndex = 1;
        this.picForgotUser.TabStop = false;

        this.lblForgotUser.Font = new System.Drawing.Font("Times New Roman", 11F, System.Drawing.FontStyle.Italic);
        this.lblForgotUser.ForeColor = System.Drawing.Color.FromArgb(228, 238, 255);
        this.lblForgotUser.Location = new System.Drawing.Point(154, 117);
        this.lblForgotUser.Name = "lblForgotUser";
        this.lblForgotUser.Size = new System.Drawing.Size(120, 24);
        this.lblForgotUser.TabIndex = 2;
        this.lblForgotUser.Text = "Tên đăng nhập";
        this.lblForgotUser.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        this.txtForgotUser.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.txtForgotUser.BorderStyle = System.Windows.Forms.BorderStyle.None;
        this.txtForgotUser.Font = new System.Drawing.Font("Segoe UI", 10.5F);
        this.txtForgotUser.ForeColor = System.Drawing.Color.White;
        this.txtForgotUser.Location = new System.Drawing.Point(280, 119);
        this.txtForgotUser.Name = "txtForgotUser";
        this.txtForgotUser.Size = new System.Drawing.Size(250, 19);
        this.txtForgotUser.TabIndex = 3;

        this.pnlForgotUserLine.BackColor = System.Drawing.Color.FromArgb(220, 56, 112);
        this.pnlForgotUserLine.Location = new System.Drawing.Point(280, 142);
        this.pnlForgotUserLine.Name = "pnlForgotUserLine";
        this.pnlForgotUserLine.Size = new System.Drawing.Size(250, 2);
        this.pnlForgotUserLine.TabIndex = 4;

        this.picForgotPhone.Location = new System.Drawing.Point(120, 187);
        this.picForgotPhone.Name = "picForgotPhone";
        this.picForgotPhone.Size = new System.Drawing.Size(24, 24);
        this.picForgotPhone.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
        this.picForgotPhone.TabIndex = 5;
        this.picForgotPhone.TabStop = false;

        this.lblForgotPhone.Font = new System.Drawing.Font("Times New Roman", 11F, System.Drawing.FontStyle.Italic);
        this.lblForgotPhone.ForeColor = System.Drawing.Color.FromArgb(228, 238, 255);
        this.lblForgotPhone.Location = new System.Drawing.Point(154, 187);
        this.lblForgotPhone.Name = "lblForgotPhone";
        this.lblForgotPhone.Size = new System.Drawing.Size(120, 24);
        this.lblForgotPhone.TabIndex = 6;
        this.lblForgotPhone.Text = "Số điện thoại";
        this.lblForgotPhone.TextAlign = System.Drawing.ContentAlignment.MiddleLeft;

        this.txtForgotPhone.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.txtForgotPhone.BorderStyle = System.Windows.Forms.BorderStyle.None;
        this.txtForgotPhone.Font = new System.Drawing.Font("Segoe UI", 10.5F);
        this.txtForgotPhone.ForeColor = System.Drawing.Color.White;
        this.txtForgotPhone.Location = new System.Drawing.Point(280, 189);
        this.txtForgotPhone.Name = "txtForgotPhone";
        this.txtForgotPhone.Size = new System.Drawing.Size(250, 19);
        this.txtForgotPhone.TabIndex = 7;

        this.pnlForgotPhoneLine.BackColor = System.Drawing.Color.FromArgb(220, 56, 112);
        this.pnlForgotPhoneLine.Location = new System.Drawing.Point(280, 212);
        this.pnlForgotPhoneLine.Name = "pnlForgotPhoneLine";
        this.pnlForgotPhoneLine.Size = new System.Drawing.Size(250, 2);
        this.pnlForgotPhoneLine.TabIndex = 8;

        this.btnConfirmForgot.BackColor = System.Drawing.Color.FromArgb(245, 250, 255);
        this.btnConfirmForgot.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnConfirmForgot.FlatAppearance.BorderSize = 0;
        this.btnConfirmForgot.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnConfirmForgot.Font = new System.Drawing.Font("Segoe UI Symbol", 14F, System.Drawing.FontStyle.Bold);
        this.btnConfirmForgot.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.btnConfirmForgot.Location = new System.Drawing.Point(250, 265);
        this.btnConfirmForgot.Name = "btnConfirmForgot";
        this.btnConfirmForgot.Size = new System.Drawing.Size(176, 36);
        this.btnConfirmForgot.TabIndex = 9;
        this.btnConfirmForgot.Text = "✔";
        this.btnConfirmForgot.UseVisualStyleBackColor = false;
        this.btnConfirmForgot.Click += new System.EventHandler(this.btnConfirmForgot_Click);

        this.lnkBackLogin.ActiveLinkColor = System.Drawing.Color.White;
        this.lnkBackLogin.Font = new System.Drawing.Font("Times New Roman", 10.5F, System.Drawing.FontStyle.Underline);
        this.lnkBackLogin.LinkColor = System.Drawing.Color.FromArgb(235, 215, 95);
        this.lnkBackLogin.Location = new System.Drawing.Point(250, 308);
        this.lnkBackLogin.Name = "lnkBackLogin";
        this.lnkBackLogin.Size = new System.Drawing.Size(176, 24);
        this.lnkBackLogin.TabIndex = 10;
        this.lnkBackLogin.TabStop = true;
        this.lnkBackLogin.Text = "Quay lại đăng nhập";
        this.lnkBackLogin.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;
        this.lnkBackLogin.LinkClicked += new System.Windows.Forms.LinkLabelLinkClickedEventHandler(this.lnkBackLogin_LinkClicked);

        // FrmLogin
        this.AcceptButton = this.btnLogin;
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(58, 92, 226);
        this.ClientSize = new System.Drawing.Size(884, 481);
        this.Controls.Add(this.pnlRight);
        this.Controls.Add(this.pnlLeft);
        this.FormBorderStyle = System.Windows.Forms.FormBorderStyle.FixedSingle;
        this.MaximizeBox = false;
        this.Name = "FrmLogin";
        this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
        this.Text = "Login";
        this.Load += new System.EventHandler(this.FrmLogin_Load);

        this.pnlLeft.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.picLogo)).EndInit();
        this.pnlRight.ResumeLayout(false);
        this.pnlForgot.ResumeLayout(false);
        this.pnlForgot.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)(this.picForgotPhone)).EndInit();
        ((System.ComponentModel.ISupportInitialize)(this.picForgotUser)).EndInit();
        this.pnlLogin.ResumeLayout(false);
        this.pnlLogin.PerformLayout();
        this.pnlDemoStrip.ResumeLayout(false);
        this.pnlDemoStrip.PerformLayout();
        ((System.ComponentModel.ISupportInitialize)(this.picPass)).EndInit();
        ((System.ComponentModel.ISupportInitialize)(this.picUser)).EndInit();
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.Panel pnlLeft;
    private System.Windows.Forms.PictureBox picLogo;
    private System.Windows.Forms.Label lblBrand;
    private System.Windows.Forms.Panel pnlRight;
    private System.Windows.Forms.Label lblHeading;
    private System.Windows.Forms.Panel pnlLogin;
    private System.Windows.Forms.PictureBox picUser;
    private System.Windows.Forms.Label lblUser;
    private System.Windows.Forms.TextBox txtUser;
    private System.Windows.Forms.Panel pnlUserLine;
    private System.Windows.Forms.PictureBox picPass;
    private System.Windows.Forms.Label lblPass;
    private System.Windows.Forms.TextBox txtPass;
    private System.Windows.Forms.Panel pnlPassLine;
    private System.Windows.Forms.Button btnLogin;
    private System.Windows.Forms.LinkLabel lnkForgot;
    private System.Windows.Forms.Panel pnlDemoStrip;
    private System.Windows.Forms.Label lblDemoHint;
    private System.Windows.Forms.Button btnDemoGiaoVien;
    private System.Windows.Forms.Button btnDemoNhanVien;
    private System.Windows.Forms.Button btnDemoAdmin;
    private System.Windows.Forms.Panel pnlForgot;
    private System.Windows.Forms.Label lblForgotNotice;
    private System.Windows.Forms.PictureBox picForgotUser;
    private System.Windows.Forms.Label lblForgotUser;
    private System.Windows.Forms.TextBox txtForgotUser;
    private System.Windows.Forms.Panel pnlForgotUserLine;
    private System.Windows.Forms.PictureBox picForgotPhone;
    private System.Windows.Forms.Label lblForgotPhone;
    private System.Windows.Forms.TextBox txtForgotPhone;
    private System.Windows.Forms.Panel pnlForgotPhoneLine;
    private System.Windows.Forms.Button btnConfirmForgot;
    private System.Windows.Forms.LinkLabel lnkBackLogin;
}
