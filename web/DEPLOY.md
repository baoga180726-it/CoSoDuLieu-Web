# Hướng Dẫn Đưa ITlab Web Lên Cloud (Có Link Cố Định 24/7)

Thư mục `web/` đã được cấu hình sẵn `Dockerfile` (Node 24), `render.yaml` và biến môi trường `PORT` / `HOST` / `DATA_DIR` để bạn đẩy lên cloud và lấy link gửi cho bạn bè mở ngay trên Edge / Cốc Cốc / điện thoại.

---

## Cách nhanh & miễn phí nhất: Deploy lên Render.com (Blueprint)

### Bước 1: Đưa project lên GitHub
1. Tạo 1 repository mới trên [GitHub](https://github.com/new) (ví dụ tên `CoSoDuLieu-Web`).
2. Mở PowerShell tại thư mục `c:\Users\DELL\source\repos\CoSoDuLieu` và chạy:
   ```powershell
   git init
   git add .
   git commit -m "Add ITlab web app"
   git branch -M main
   git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/CoSoDuLieu-Web.git
   git push -u origin main
   ```

### Bước 2: Kết nối với Render
1. Đăng nhập [Render](https://render.com) bằng tài khoản GitHub.
2. Chọn **New + → Blueprint** (hoặc **New + → Web Service**).
3. Chọn repository `CoSoDuLieu-Web` vừa đẩy lên:
   - Nếu chọn **Blueprint**: Render tự đọc file `render.yaml` ở thư mục gốc và cài mọi thứ tự động.
   - Nếu chọn **Web Service** thủ công:
     - **Root Directory:** `web`
     - **Runtime / Language:** `Docker` (hoặc Node >= 22.13)
     - **Instance Type:** `Free`
4. Bấm **Deploy**. Chờ khoảng 1–2 phút, Render sẽ cấp cho bạn một đường link HTTPS cố định dạng:
   `https://itlab-mta-web.onrender.com`

---

## Lưu ý khi chạy gói Free vs Giữ dữ liệu lâu dài
- **Gói Free của Render:**
  - Nếu 15 phút không có ai truy cập, server sẽ tự ngủ; lần bấm link tiếp theo sẽ mất khoảng 30–50 giây để đánh thức lại.
  - Vì SQLite lưu bằng file `itlab.db`, mỗi lần server ngủ dậy hoặc deploy lại trên gói Free không có ổ đĩa bền vững, dữ liệu sẽ quay về bộ dữ liệu mẫu ban đầu (`15 GV`, `10 NV`, `admin`).
- **Nếu muốn dữ liệu thêm/sửa/duyệt không bao giờ mất:**
  - Dùng **Railway** (gắn Volume mount vào `/app/data` và đặt biến `DATA_DIR=/app/data`) hoặc **Render Starter + Persistent Disk** (mount `/var/data` và đặt `DATA_DIR=/var/data`), hoặc thuê **VPS** chạy `docker compose` / `node server.js`.
