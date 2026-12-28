<p align="center">
  <img src="./assets/logo-full.webp" alt="PICKLEBOT AI — Smart Pickleball Machine" width="220">
</p>

# PICKLEBOT AI — Website giới thiệu dự án

Website giới thiệu **PICKLEBOT AI** — máy huấn luyện Pickleball đa chế độ ứng dụng trí tuệ nhân tạo, dự án sinh viên liên ngành kỹ thuật – kinh tế tại **Trường Đại học Công nghệ Kỹ thuật Hưng Yên**.

## Link website (GitHub Pages)

Sau khi bật GitHub Pages trong phần cài đặt repository, trang web sẽ truy cập tại:

https://hatu2ka6-max.github.io/PICKLEBOT_AI/

## Cách bật GitHub Pages (chỉ làm 1 lần)

1. Mở repository trên GitHub → chọn tab **Settings**.
2. Ở menu trái, chọn **Pages**.
3. Tại mục **Build and deployment**:
   - **Source**: chọn `Deploy from a branch`.
   - **Branch**: chọn `main` và thư mục `/ (root)`.
   - Nhấn **Save** và chờ khoảng 1–2 phút để GitHub xuất bản.

## Cấu trúc thư mục

| Đường dẫn | Vai trò |
|---|---|
| `index.html` | Trang chủ (entry point) kèm thẻ SEO, Open Graph, favicon và preload ảnh hero |
| `styles.css` | Toàn bộ giao diện & responsive CSS (tách riêng để trình duyệt cache) |
| `app.js` | Logic SPA (13 route), sơ đồ sân SVG, mô phỏng cử chỉ AI, máy tính chi phí B2B, tìm kiếm tiếng Việt không dấu |
| `assets/*.webp` | 13 ảnh WebP đang sử dụng (đã tách từ file gốc và loại bỏ 11 ảnh thừa ~465 KB) |
| `assets/logo-horizontal.webp`, `assets/logo-full.webp` | Logo chính thức của dự án (ngang cho header/404 và đầy đủ cho footer/README) |
| `assets/og-preview.jpg` | Ảnh xem trước khi chia sẻ link lên mạng xã hội (`1200×630`) |
| `assets/favicon.png`, `assets/favicon-192.png` | Biểu tượng tab trình duyệt và biểu tượng ứng dụng |
| `assets/apple-touch-icon.png` | Biểu tượng màn hình chính trên iOS/Android (`180×180`) |
| `404.html` | Trang báo lỗi 404 đồng bộ nhận diện, dẫn về trang chủ |
| `.nojekyll` | Tắt xử lý Jekyll trên GitHub Pages để phục vụ file tĩnh trực tiếp |
| `robots.txt`, `sitemap.xml` | Cấu hình cơ bản hỗ trợ công cụ tìm kiếm |
| `PICKLEBOT_AI_V2_PB01_PB02.html` | Bản gốc đóng gói 1 file duy nhất để chạy offline khi thuyết trình |

## Chạy thử trên máy

Mở trực tiếp `index.html` bằng trình duyệt, hoặc chạy static server tại thư mục dự án:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

## Dữ kiện cần bổ sung trước khi vận hành thương mại

Website hiện ở chế độ **bản trình diễn (demo)**, chưa tiếp nhận đơn hàng hay thanh toán thật. Trước khi chuyển sang bán hàng thực tế cần bổ sung:

- **Backend nhận form đăng ký**: nối `<form id="leadform">` tới Formspree, Google Apps Script (Google Sheets), hoặc API riêng thay vì xử lý giả lập trên trình duyệt.
- **Thông tin liên hệ chính thức**: số điện thoại/Zalo, email, fanpage, địa chỉ demo thực tế.
- **Xác nhận thông số & chính sách**: sức chứa bóng, chuẩn chống nước, thông số vận hành riêng cho PB01/PB02, phạm vi bảo hành và gói PB04.
- **Tên miền riêng (tùy chọn)**: thêm file `CNAME` và cập nhật lại URL trong `index.html`, `robots.txt`, `sitemap.xml` và `404.html` nếu chuyển sang tên miền riêng (hoặc deploy lên Vercel/Netlify).
