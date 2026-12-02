namespace CoSoDuLieu.Forms;

partial class FrmMain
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
        this.pnlSidebar = new System.Windows.Forms.Panel();
        this.pnlMenu = new System.Windows.Forms.Panel();
        this.pnlBrand = new System.Windows.Forms.Panel();
        this.lblUserName = new System.Windows.Forms.Label();
        this.picLogo = new System.Windows.Forms.PictureBox();
        this.pnlRightArea = new System.Windows.Forms.Panel();
        this.pnlContent = new System.Windows.Forms.Panel();
        this.pnlSubHeader = new System.Windows.Forms.Panel();
        this.lblSubTitle = new System.Windows.Forms.Label();
        this.pnlDivider = new System.Windows.Forms.Panel();
        this.pnlHeader = new System.Windows.Forms.Panel();
        this.lblAppTitle = new System.Windows.Forms.Label();
        this.pnlHeaderTools = new System.Windows.Forms.Panel();
        this.cbRoleSwitcher = new System.Windows.Forms.ComboBox();
        this.btnBell = new System.Windows.Forms.Button();

        this.pnlSidebar.SuspendLayout();
        this.pnlBrand.SuspendLayout();
        ((System.ComponentModel.ISupportInitialize)(this.picLogo)).BeginInit();
        this.pnlRightArea.SuspendLayout();
        this.pnlSubHeader.SuspendLayout();
        this.pnlHeader.SuspendLayout();
        this.pnlHeaderTools.SuspendLayout();
        this.SuspendLayout();

        // pnlSidebar
        this.pnlSidebar.BackColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.pnlSidebar.Controls.Add(this.pnlMenu);
        this.pnlSidebar.Controls.Add(this.pnlBrand);
        this.pnlSidebar.Dock = System.Windows.Forms.DockStyle.Left;
        this.pnlSidebar.Location = new System.Drawing.Point(0, 0);
        this.pnlSidebar.Name = "pnlSidebar";
        this.pnlSidebar.Size = new System.Drawing.Size(220, 701);
        this.pnlSidebar.TabIndex = 0;

        // pnlBrand
        this.pnlBrand.BackColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.pnlBrand.Controls.Add(this.lblUserName);
        this.pnlBrand.Controls.Add(this.picLogo);
        this.pnlBrand.Dock = System.Windows.Forms.DockStyle.Top;
        this.pnlBrand.Location = new System.Drawing.Point(0, 0);
        this.pnlBrand.Name = "pnlBrand";
        this.pnlBrand.Size = new System.Drawing.Size(220, 205);
        this.pnlBrand.TabIndex = 0;

        // picLogo
        this.picLogo.BackColor = System.Drawing.Color.FromArgb(228, 234, 245);
        this.picLogo.Cursor = System.Windows.Forms.Cursors.Hand;
        this.picLogo.Location = new System.Drawing.Point(43, 18);
        this.picLogo.Name = "picLogo";
        this.picLogo.Size = new System.Drawing.Size(134, 134);
        this.picLogo.SizeMode = System.Windows.Forms.PictureBoxSizeMode.Zoom;
        this.picLogo.TabIndex = 0;
        this.picLogo.TabStop = false;
        this.picLogo.Click += new System.EventHandler(this.picLogo_Click);

        // lblUserName
        this.lblUserName.Cursor = System.Windows.Forms.Cursors.Hand;
        this.lblUserName.Font = new System.Drawing.Font("Times New Roman", 11F, System.Drawing.FontStyle.Bold);
        this.lblUserName.ForeColor = System.Drawing.Color.White;
        this.lblUserName.Location = new System.Drawing.Point(8, 162);
        this.lblUserName.Name = "lblUserName";
        this.lblUserName.Size = new System.Drawing.Size(204, 30);
        this.lblUserName.TabIndex = 1;
        this.lblUserName.Text = "Nguyễn Minh Anh";
        this.lblUserName.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;
        this.lblUserName.Click += new System.EventHandler(this.picLogo_Click);

        // pnlMenu
        this.pnlMenu.AutoScroll = true;
        this.pnlMenu.BackColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.pnlMenu.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlMenu.Location = new System.Drawing.Point(0, 205);
        this.pnlMenu.Name = "pnlMenu";
        this.pnlMenu.Size = new System.Drawing.Size(220, 496);
        this.pnlMenu.TabIndex = 1;

        // pnlRightArea
        this.pnlRightArea.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.pnlRightArea.Controls.Add(this.pnlContent);
        this.pnlRightArea.Controls.Add(this.pnlSubHeader);
        this.pnlRightArea.Controls.Add(this.pnlHeader);
        this.pnlRightArea.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlRightArea.Location = new System.Drawing.Point(220, 0);
        this.pnlRightArea.Name = "pnlRightArea";
        this.pnlRightArea.Size = new System.Drawing.Size(1004, 701);
        this.pnlRightArea.TabIndex = 1;

        // pnlHeader
        this.pnlHeader.BackColor = System.Drawing.Color.FromArgb(59, 92, 227);
        this.pnlHeader.Controls.Add(this.lblAppTitle);
        this.pnlHeader.Controls.Add(this.pnlHeaderTools);
        this.pnlHeader.Dock = System.Windows.Forms.DockStyle.Top;
        this.pnlHeader.Location = new System.Drawing.Point(0, 0);
        this.pnlHeader.Name = "pnlHeader";
        this.pnlHeader.Size = new System.Drawing.Size(1004, 56);
        this.pnlHeader.TabIndex = 0;

        // lblAppTitle
        this.lblAppTitle.Dock = System.Windows.Forms.DockStyle.Fill;
        this.lblAppTitle.Font = new System.Drawing.Font("Times New Roman", 14.5F, System.Drawing.FontStyle.Bold);
        this.lblAppTitle.ForeColor = System.Drawing.Color.White;
        this.lblAppTitle.Location = new System.Drawing.Point(0, 0);
        this.lblAppTitle.Name = "lblAppTitle";
        this.lblAppTitle.Size = new System.Drawing.Size(754, 56);
        this.lblAppTitle.TabIndex = 0;
        this.lblAppTitle.Text = "Phần Mềm Quản Lý Lịch Thực Hành Phòng Máy";
        this.lblAppTitle.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        // pnlHeaderTools
        this.pnlHeaderTools.BackColor = System.Drawing.Color.FromArgb(59, 92, 227);
        this.pnlHeaderTools.Controls.Add(this.cbRoleSwitcher);
        this.pnlHeaderTools.Controls.Add(this.btnBell);
        this.pnlHeaderTools.Dock = System.Windows.Forms.DockStyle.Right;
        this.pnlHeaderTools.Location = new System.Drawing.Point(754, 0);
        this.pnlHeaderTools.Name = "pnlHeaderTools";
        this.pnlHeaderTools.Size = new System.Drawing.Size(250, 56);
        this.pnlHeaderTools.TabIndex = 1;

        // cbRoleSwitcher
        this.cbRoleSwitcher.BackColor = System.Drawing.Color.White;
        this.cbRoleSwitcher.DropDownStyle = System.Windows.Forms.ComboBoxStyle.DropDownList;
        this.cbRoleSwitcher.Font = new System.Drawing.Font("Segoe UI", 8.8F, System.Drawing.FontStyle.Bold);
        this.cbRoleSwitcher.ForeColor = System.Drawing.Color.FromArgb(0, 0, 128);
        this.cbRoleSwitcher.FormattingEnabled = true;
        this.cbRoleSwitcher.Items.AddRange(new object[]
        {
            "Vai trò: Giáo viên",
            "Vai trò: Nhân viên",
            "Vai trò: Trưởng trung tâm"
        });
        this.cbRoleSwitcher.Location = new System.Drawing.Point(16, 16);
        this.cbRoleSwitcher.Name = "cbRoleSwitcher";
        this.cbRoleSwitcher.Size = new System.Drawing.Size(180, 23);
        this.cbRoleSwitcher.TabIndex = 0;
        this.cbRoleSwitcher.SelectedIndexChanged += new System.EventHandler(this.cbRoleSwitcher_SelectedIndexChanged);

        // btnBell
        this.btnBell.BackColor = System.Drawing.Color.FromArgb(59, 92, 227);
        this.btnBell.Cursor = System.Windows.Forms.Cursors.Hand;
        this.btnBell.FlatAppearance.BorderColor = System.Drawing.Color.FromArgb(140, 175, 255);
        this.btnBell.FlatStyle = System.Windows.Forms.FlatStyle.Flat;
        this.btnBell.ForeColor = System.Drawing.Color.White;
        this.btnBell.Location = new System.Drawing.Point(204, 12);
        this.btnBell.Name = "btnBell";
        this.btnBell.Size = new System.Drawing.Size(34, 32);
        this.btnBell.TabIndex = 1;
        this.btnBell.Text = "🔔";
        this.btnBell.UseVisualStyleBackColor = false;
        this.btnBell.Click += new System.EventHandler(this.btnBell_Click);

        // pnlSubHeader
        this.pnlSubHeader.BackColor = System.Drawing.Color.FromArgb(68, 102, 232);
        this.pnlSubHeader.Controls.Add(this.lblSubTitle);
        this.pnlSubHeader.Controls.Add(this.pnlDivider);
        this.pnlSubHeader.Dock = System.Windows.Forms.DockStyle.Top;
        this.pnlSubHeader.Location = new System.Drawing.Point(0, 56);
        this.pnlSubHeader.Name = "pnlSubHeader";
        this.pnlSubHeader.Size = new System.Drawing.Size(1004, 44);
        this.pnlSubHeader.TabIndex = 1;

        // pnlDivider
        this.pnlDivider.BackColor = System.Drawing.Color.FromArgb(100, 148, 255);
        this.pnlDivider.Dock = System.Windows.Forms.DockStyle.Top;
        this.pnlDivider.Location = new System.Drawing.Point(0, 0);
        this.pnlDivider.Name = "pnlDivider";
        this.pnlDivider.Size = new System.Drawing.Size(1004, 2);
        this.pnlDivider.TabIndex = 0;

        // lblSubTitle
        this.lblSubTitle.Dock = System.Windows.Forms.DockStyle.Fill;
        this.lblSubTitle.Font = new System.Drawing.Font("Times New Roman", 13.5F, System.Drawing.FontStyle.Bold);
        this.lblSubTitle.ForeColor = System.Drawing.Color.White;
        this.lblSubTitle.Location = new System.Drawing.Point(0, 2);
        this.lblSubTitle.Name = "lblSubTitle";
        this.lblSubTitle.Size = new System.Drawing.Size(1004, 42);
        this.lblSubTitle.TabIndex = 1;
        this.lblSubTitle.Text = "Trang Chủ";
        this.lblSubTitle.TextAlign = System.Drawing.ContentAlignment.MiddleCenter;

        // pnlContent
        this.pnlContent.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.pnlContent.Dock = System.Windows.Forms.DockStyle.Fill;
        this.pnlContent.Location = new System.Drawing.Point(0, 100);
        this.pnlContent.Name = "pnlContent";
        this.pnlContent.Size = new System.Drawing.Size(1004, 601);
        this.pnlContent.TabIndex = 2;

        // FrmMain
        this.AutoScaleDimensions = new System.Drawing.SizeF(7F, 15F);
        this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
        this.BackColor = System.Drawing.Color.FromArgb(24, 138, 250);
        this.ClientSize = new System.Drawing.Size(1224, 701);
        this.Controls.Add(this.pnlRightArea);
        this.Controls.Add(this.pnlSidebar);
        this.MinimumSize = new System.Drawing.Size(1060, 650);
        this.Name = "FrmMain";
        this.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen;
        this.Text = "Home";
        this.Load += new System.EventHandler(this.FrmMain_Load);

        this.pnlSidebar.ResumeLayout(false);
        this.pnlBrand.ResumeLayout(false);
        ((System.ComponentModel.ISupportInitialize)(this.picLogo)).EndInit();
        this.pnlRightArea.ResumeLayout(false);
        this.pnlSubHeader.ResumeLayout(false);
        this.pnlHeader.ResumeLayout(false);
        this.pnlHeaderTools.ResumeLayout(false);
        this.ResumeLayout(false);
    }

    #endregion

    private System.Windows.Forms.Panel pnlSidebar;
    private System.Windows.Forms.Panel pnlBrand;
    private System.Windows.Forms.PictureBox picLogo;
    private System.Windows.Forms.Label lblUserName;
    private System.Windows.Forms.Panel pnlMenu;
    private System.Windows.Forms.Panel pnlRightArea;
    private System.Windows.Forms.Panel pnlHeader;
    private System.Windows.Forms.Label lblAppTitle;
    private System.Windows.Forms.Panel pnlHeaderTools;
    private System.Windows.Forms.ComboBox cbRoleSwitcher;
    private System.Windows.Forms.Button btnBell;
    private System.Windows.Forms.Panel pnlSubHeader;
    private System.Windows.Forms.Panel pnlDivider;
    private System.Windows.Forms.Label lblSubTitle;
    private System.Windows.Forms.Panel pnlContent;
}
