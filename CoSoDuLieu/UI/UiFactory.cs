using System.ComponentModel;
using System.Data;
using System.Drawing.Drawing2D;

namespace CoSoDuLieu.UI;

public static class UiFactory
{
    public static bool IsDesignMode(Control control)
    {
        if (LicenseManager.UsageMode == LicenseUsageMode.Designtime)
            return true;

        Control? current = control;
        while (current != null)
        {
            if (current.Site?.DesignMode == true)
                return true;
            current = current.Parent;
        }
        return false;
    }
    public static GroupBox CreateGroupBox(string title, DockStyle dock = DockStyle.None)
    {
        var gb = new GroupBox
        {
            Text = title,
            ForeColor = Color.White,
            BackColor = Theme.ContentBlue,
            Font = Theme.GroupTitleFont,
            Dock = dock,
            Padding = new Padding(10, 14, 10, 10)
        };
        return gb;
    }

    public static DataGridView CreateGrid(DataTable? source = null)
    {
        var grid = new DataGridView
        {
            Dock = DockStyle.Fill,
            BackgroundColor = Theme.ContentBlue,
            BorderStyle = BorderStyle.FixedSingle,
            CellBorderStyle = DataGridViewCellBorderStyle.Single,
            ColumnHeadersBorderStyle = DataGridViewHeaderBorderStyle.Single,
            EnableHeadersVisualStyles = false,
            RowHeadersVisible = true,
            RowHeadersWidth = 26,
            AllowUserToAddRows = false,
            AllowUserToDeleteRows = false,
            ReadOnly = true,
            MultiSelect = false,
            SelectionMode = DataGridViewSelectionMode.FullRowSelect,
            AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill,
            Font = Theme.GridFont,
            GridColor = Color.FromArgb(208, 224, 244),
            AutoGenerateColumns = true
        };

        grid.ColumnHeadersDefaultCellStyle.BackColor = Color.White;
        grid.ColumnHeadersDefaultCellStyle.ForeColor = Color.Black;
        grid.ColumnHeadersDefaultCellStyle.Font = Theme.GridHeaderFont;
        grid.ColumnHeadersHeight = 32;

        grid.DefaultCellStyle.BackColor = Color.White;
        grid.DefaultCellStyle.ForeColor = Color.Black;
        grid.DefaultCellStyle.SelectionBackColor = Theme.GridSelectBlue;
        grid.DefaultCellStyle.SelectionForeColor = Color.White;
        grid.RowTemplate.Height = 26;

        if (source != null)
            grid.DataSource = source;

        return grid;
    }

    public static Button CreateActionButton(string text, Color? backColor = null, Color? foreColor = null, int width = 96, int height = 34)
    {
        var bg = backColor ?? Theme.ActionCyan;
        var fg = foreColor ?? Color.FromArgb(16, 48, 96);
        var btn = new Button
        {
            Text = text,
            Width = width,
            Height = height,
            FlatStyle = FlatStyle.Flat,
            BackColor = bg,
            ForeColor = fg,
            Font = Theme.ButtonFont,
            Cursor = Cursors.Hand,
            Margin = new Padding(5)
        };
        btn.FlatAppearance.BorderColor = ControlPaint.Light(bg);
        btn.FlatAppearance.BorderSize = 1;
        return btn;
    }

    public static Label CreateFieldLabel(string text) => new()
    {
        Text = text,
        ForeColor = Color.FromArgb(228, 240, 255),
        Font = Theme.LabelItalicFont,
        AutoSize = false,
        Dock = DockStyle.Fill,
        TextAlign = ContentAlignment.MiddleLeft
    };

    public static TextBox CreateTextBox(string placeholder = "", bool readOnly = false) => new()
    {
        Font = Theme.InputFont,
        BorderStyle = BorderStyle.FixedSingle,
        BackColor = readOnly ? Color.FromArgb(236, 244, 255) : Color.White,
        ForeColor = Color.Black,
        ReadOnly = readOnly,
        PlaceholderText = placeholder,
        Dock = DockStyle.Fill
    };

    public static ComboBox CreateComboBox(params string[] items)
    {
        var cb = new ComboBox
        {
            Font = Theme.InputFont,
            DropDownStyle = ComboBoxStyle.DropDownList,
            BackColor = Color.White,
            ForeColor = Color.Black,
            Dock = DockStyle.Fill
        };
        if (items.Length > 0)
        {
            cb.Items.AddRange(items);
            cb.SelectedIndex = 0;
        }
        return cb;
    }

    public static DateTimePicker CreateDatePicker() => new()
    {
        Font = Theme.InputFont,
        Format = DateTimePickerFormat.Short,
        Dock = DockStyle.Fill
    };

    public static TableLayoutPanel CreateFormLayout(int rows, int leftWidthPercent = 36)
    {
        var tlp = new TableLayoutPanel
        {
            Dock = DockStyle.Top,
            AutoSize = true,
            ColumnCount = 2,
            RowCount = rows,
            Padding = new Padding(2)
        };
        tlp.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, leftWidthPercent));
        tlp.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100 - leftWidthPercent));
        for (int i = 0; i < rows; i++)
            tlp.RowStyles.Add(new RowStyle(SizeType.Absolute, 34));
        return tlp;
    }

    public static void AddFormRow(TableLayoutPanel tlp, int row, string labelText, Control control, int height = 34)
    {
        if (row < tlp.RowStyles.Count)
            tlp.RowStyles[row].Height = height;

        var lbl = CreateFieldLabel(labelText);
        control.Margin = new Padding(4, 4, 4, 4);
        tlp.Controls.Add(lbl, 0, row);
        tlp.Controls.Add(control, 1, row);
    }

    public static GroupBox CreateSearchGroup(string title, params (string Label, Control Input, int Width)[] filters)
    {
        var gb = CreateGroupBox(title, DockStyle.Top);
        gb.Height = 76;

        var flow = new FlowLayoutPanel
        {
            Dock = DockStyle.Fill,
            FlowDirection = FlowDirection.LeftToRight,
            WrapContents = false,
            AutoScroll = true,
            Padding = new Padding(6, 4, 6, 0)
        };

        foreach (var (label, input, width) in filters)
        {
            var lbl = new Label
            {
                Text = label,
                ForeColor = Color.FromArgb(228, 240, 255),
                Font = Theme.LabelItalicFont,
                AutoSize = true,
                Margin = new Padding(8, 8, 6, 0)
            };
            input.Dock = DockStyle.None;
            input.Width = width;
            input.Height = 25;
            input.Margin = new Padding(0, 4, 14, 0);
            flow.Controls.Add(lbl);
            flow.Controls.Add(input);
        }

        gb.Controls.Add(flow);
        return gb;
    }

    public static (Panel Root, Panel GridHost, GroupBox InfoGroup, FlowLayoutPanel ButtonPanel) CreateMasterDetailLayout(int infoWidth = 360)
    {
        var root = new Panel
        {
            Dock = DockStyle.Fill,
            BackColor = Theme.ContentBlue,
            Padding = new Padding(10)
        };

        var split = new TableLayoutPanel
        {
            Dock = DockStyle.Fill,
            ColumnCount = 2,
            RowCount = 1,
            BackColor = Theme.ContentBlue
        };
        split.ColumnStyles.Add(new ColumnStyle(SizeType.Percent, 100));
        split.ColumnStyles.Add(new ColumnStyle(SizeType.Absolute, infoWidth));
        split.RowStyles.Add(new RowStyle(SizeType.Percent, 100));

        var gridHost = new Panel
        {
            Dock = DockStyle.Fill,
            Padding = new Padding(0, 6, 10, 0),
            BackColor = Theme.ContentBlue
        };

        var infoGroup = CreateGroupBox("Thông Tin", DockStyle.Fill);
        var infoContainer = new Panel
        {
            Dock = DockStyle.Fill,
            AutoScroll = true
        };
        infoGroup.Controls.Add(infoContainer);

        var buttonPanel = new FlowLayoutPanel
        {
            Dock = DockStyle.Bottom,
            Height = 96,
            FlowDirection = FlowDirection.LeftToRight,
            WrapContents = true,
            Padding = new Padding(12, 8, 8, 4)
        };
        infoGroup.Controls.Add(buttonPanel);
        infoContainer.BringToFront();

        split.Controls.Add(gridHost, 0, 0);
        split.Controls.Add(infoGroup, 1, 0);
        root.Controls.Add(split);

        return (root, gridHost, infoGroup, buttonPanel);
    }

    public static Bitmap CreateIcon(string kind, Color color, int size = 20)
    {
        var bmp = new Bitmap(size, size);
        using var g = Graphics.FromImage(bmp);
        g.SmoothingMode = SmoothingMode.AntiAlias;
        using var pen = new Pen(color, 1.8f);
        using var brush = new SolidBrush(color);

        float m = 2.5f;
        float w = size - 2 * m;

        switch (kind)
        {
            case "dashboard":
                g.DrawEllipse(pen, m, m, w, w);
                g.DrawLine(pen, size / 2f, size / 2f, size * 0.72f, size * 0.34f);
                g.FillEllipse(brush, size / 2f - 2, size / 2f - 2, 4, 4);
                break;
            case "calendar":
            case "schedule":
                g.DrawRectangle(pen, m, m + 2, w, w - 2);
                g.DrawLine(pen, m, m + 6, size - m, m + 6);
                g.DrawLine(pen, size * 0.32f, m, size * 0.32f, m + 4);
                g.DrawLine(pen, size * 0.68f, m, size * 0.68f, m + 4);
                break;
            case "room":
                g.DrawRectangle(pen, m, m + 1, w, w * 0.62f);
                g.DrawLine(pen, size * 0.35f, size - m - 2, size * 0.65f, size - m - 2);
                g.DrawLine(pen, size * 0.5f, m + 1 + w * 0.62f, size * 0.5f, size - m - 2);
                break;
            case "user":
                g.FillEllipse(brush, size * 0.33f, m, size * 0.34f, size * 0.34f);
                g.FillPie(brush, m + 1, size * 0.48f, w - 2, w * 0.72f, 180, 180);
                break;
            case "users":
                g.FillEllipse(brush, size * 0.2f, m + 1, size * 0.28f, size * 0.28f);
                g.FillEllipse(brush, size * 0.52f, m + 1, size * 0.28f, size * 0.28f);
                g.FillPie(brush, m, size * 0.48f, w * 0.55f, w * 0.6f, 180, 180);
                g.FillPie(brush, size * 0.45f, size * 0.48f, w * 0.55f, w * 0.6f, 180, 180);
                break;
            case "lock":
                g.DrawArc(pen, size * 0.3f, m, size * 0.4f, size * 0.4f, 180, 180);
                g.FillRectangle(brush, m + 1, size * 0.42f, w - 2, size * 0.46f);
                break;
            case "phone":
                g.DrawArc(pen, m + 1, m + 1, w - 2, w - 2, 110, 140);
                g.FillRectangle(brush, m + 2, m + 2, 4, 5);
                g.FillRectangle(brush, m + 2, size - m - 7, 4, 5);
                break;
            case "mail":
                g.DrawRectangle(pen, m, m + 2, w, w - 4);
                g.DrawLines(pen, new[] { new PointF(m, m + 2), new PointF(size / 2f, size * 0.56f), new PointF(size - m, m + 2) });
                break;
            case "check":
                g.DrawRectangle(pen, m, m, w, w);
                g.DrawLines(pen, new[] { new PointF(m + 3, size * 0.54f), new PointF(size * 0.44f, size - m - 3), new PointF(size - m - 2, m + 4) });
                break;
            case "history":
                g.DrawArc(pen, m, m, w, w, 40, 290);
                g.DrawLine(pen, size / 2f, size / 2f, size / 2f, m + 4);
                g.DrawLine(pen, size / 2f, size / 2f, size - m - 4, size / 2f);
                break;
            case "chart":
                g.DrawLine(pen, m, size - m, size - m, size - m);
                g.FillRectangle(brush, m + 2, size * 0.55f, 3, size * 0.32f);
                g.FillRectangle(brush, size * 0.44f, size * 0.35f, 3, size * 0.52f);
                g.FillRectangle(brush, size * 0.72f, size * 0.22f, 3, size * 0.65f);
                break;
            case "catalog":
                g.DrawRectangle(pen, m, m, w, w);
                g.DrawLine(pen, m + 3, size * 0.36f, size - m - 3, size * 0.36f);
                g.DrawLine(pen, m + 3, size * 0.56f, size - m - 3, size * 0.56f);
                g.DrawLine(pen, m + 3, size * 0.76f, size - m - 3, size * 0.76f);
                break;
            case "bell":
                g.DrawArc(pen, size * 0.25f, m + 1, size * 0.5f, size * 0.5f, 180, 180);
                g.DrawLine(pen, size * 0.25f, size * 0.42f, m + 1, size * 0.74f);
                g.DrawLine(pen, size * 0.75f, size * 0.42f, size - m - 1, size * 0.74f);
                g.DrawLine(pen, m + 1, size * 0.74f, size - m - 1, size * 0.74f);
                g.FillEllipse(brush, size * 0.43f, size * 0.78f, 3.5f, 3.5f);
                break;
            default:
                g.DrawRectangle(pen, m, m, w, w);
                break;
        }
        return bmp;
    }
}
