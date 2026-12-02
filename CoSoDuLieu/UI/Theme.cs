using System.Drawing.Drawing2D;

namespace CoSoDuLieu.UI;

public static class Theme
{
    public static readonly Color SidebarNavy = Color.FromArgb(0, 0, 128);
    public static readonly Color SidebarHover = Color.FromArgb(16, 28, 155);
    public static readonly Color HeaderBlue = Color.FromArgb(59, 92, 227);
    public static readonly Color SubHeaderBlue = Color.FromArgb(68, 102, 232);
    public static readonly Color ContentBlue = Color.FromArgb(24, 138, 250);
    public static readonly Color LoginBlue = Color.FromArgb(58, 92, 226);
    public static readonly Color ActionCyan = Color.FromArgb(0, 212, 255);
    public static readonly Color ActionCyanAlt = Color.FromArgb(92, 200, 235);
    public static readonly Color ActionWarning = Color.FromArgb(255, 193, 7);
    public static readonly Color ActionDanger = Color.FromArgb(244, 91, 105);
    public static readonly Color ActiveMenuPink = Color.FromArgb(255, 118, 196);
    public static readonly Color BorderLight = Color.FromArgb(145, 202, 255);
    public static readonly Color GridSelectBlue = Color.FromArgb(19, 116, 224);

    public static readonly Font TitleSerifFont = new("Times New Roman", 14.5f, FontStyle.Bold);
    public static readonly Font SubTitleSerifFont = new("Times New Roman", 13.5f, FontStyle.Bold);
    public static readonly Font LoginHeadingFont = new("Times New Roman", 18f, FontStyle.Bold);
    public static readonly Font GroupTitleFont = new("Times New Roman", 11f, FontStyle.Regular);
    public static readonly Font SidebarUserFont = new("Times New Roman", 11f, FontStyle.Bold);
    public static readonly Font SidebarMenuFont = new("Times New Roman", 10.5f, FontStyle.Bold);
    public static readonly Font LabelItalicFont = new("Times New Roman", 10f, FontStyle.Italic);
    public static readonly Font LabelFont = new("Segoe UI", 9.5f, FontStyle.Regular);
    public static readonly Font InputFont = new("Segoe UI", 9.5f, FontStyle.Regular);
    public static readonly Font ButtonFont = new("Times New Roman", 10f, FontStyle.Bold);
    public static readonly Font GridFont = new("Segoe UI", 9.2f, FontStyle.Regular);
    public static readonly Font GridHeaderFont = new("Segoe UI", 9.2f, FontStyle.Bold);

    public static Bitmap CreateLabLogo(int size = 128)
    {
        var bmp = new Bitmap(size, size);
        using var g = Graphics.FromImage(bmp);
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.Clear(Color.Transparent);

        var outerRect = new RectangleF(4, 4, size - 8, size - 8);
        using (var bgBrush = new LinearGradientBrush(outerRect, Color.FromArgb(245, 248, 255), Color.FromArgb(196, 206, 222), 45f))
            g.FillEllipse(bgBrush, outerRect);

        using (var ringPen = new Pen(Color.FromArgb(165, 178, 198), size * 0.03f))
            g.DrawEllipse(ringPen, outerRect);

        float cx = size / 2f;
        float cy = size / 2f;
        float gearR = size * 0.28f;

        using var circuitPen = new Pen(Color.FromArgb(120, 134, 156), 1.6f);
        for (int i = 0; i < 12; i++)
        {
            double angle = i * Math.PI / 6.0;
            float x1 = cx + (float)(Math.Cos(angle) * (gearR * 0.9f));
            float y1 = cy + (float)(Math.Sin(angle) * (gearR * 0.9f));
            float x2 = cx + (float)(Math.Cos(angle) * (size * 0.41f));
            float y2 = cy + (float)(Math.Sin(angle) * (size * 0.41f));
            g.DrawLine(circuitPen, x1, y1, x2, y2);
            g.FillEllipse(Brushes.LightSlateGray, x2 - 2.5f, y2 - 2.5f, 5f, 5f);
        }

        using var gearBrush = new SolidBrush(Color.FromArgb(125, 140, 165));
        using var gearPen = new Pen(Color.FromArgb(85, 98, 120), 1.8f);
        for (int i = 0; i < 12; i++)
        {
            double angle = i * Math.PI / 6.0;
            float tx = cx + (float)(Math.Cos(angle) * gearR);
            float ty = cy + (float)(Math.Sin(angle) * gearR);
            g.FillEllipse(gearBrush, tx - 5, ty - 5, 10, 10);
        }

        var innerGear = new RectangleF(cx - gearR, cy - gearR, gearR * 2, gearR * 2);
        using (var innerBrush = new SolidBrush(Color.FromArgb(228, 234, 245)))
            g.FillEllipse(innerBrush, innerGear);
        g.DrawEllipse(gearPen, innerGear);

        // Stylized tech tower in center matching sample ITlab emblem
        using var towerBrush = new SolidBrush(Color.FromArgb(72, 92, 125));
        float tw = size * 0.14f;
        float th = size * 0.34f;
        g.FillRectangle(towerBrush, cx - tw / 2f, cy - th / 2f + 4, tw, th);
        g.FillPolygon(towerBrush, new[]
        {
            new PointF(cx, cy - th / 2f - 8),
            new PointF(cx - tw * 0.65f, cy - th / 2f + 6),
            new PointF(cx + tw * 0.65f, cy - th / 2f + 6)
        });
        g.FillRectangle(Brushes.White, cx - 2f, cy - th / 2f + 10, 4f, th - 14);

        return bmp;
    }
}
