# NEOVIOR — Website giới thiệu

Website một trang (one-page) giới thiệu NEOVIOR, dựng theo đúng nội dung file
`NEOVIOR GIỚI THIỆU TRÊN WEBSITE.pptx`. Có **hai bản ngôn ngữ**:

| Bản | Đường dẫn | Ghi chú |
|---|---|---|
| Tiếng Việt | `/` (`index.html`) | Thuần tiếng Việt, không còn từ tiếng Anh trong nội dung |
| English | `/en/` (`en/index.html`) | Bản dịch đầy đủ |

Nút chuyển **VI / EN** nằm trên thanh điều hướng của cả hai bản, và có thêm liên kết
ở chân trang. Hai bản khai báo `hreflang` lẫn nhau để công cụ tìm kiếm hiểu đúng.

## Cấu trúc

```
neovior/
├── index.html              # Bản tiếng Việt
├── favicon.ico
├── en/
│   └── index.html          # Bản tiếng Anh
├── assets/                 # Dùng chung cho cả hai bản
│   ├── css/style.css       # Giao diện, hiệu ứng, responsive
│   ├── js/main.js          # Màn hình khởi động, menu, hiệu ứng cuộn
│   └── img/
│       ├── logo-neovior.webp   # Logo đã cắt sát (dùng ở đầu & chân trang)
│       ├── logo.png            # Logo gốc (còn nhiều khoảng trống)
│       ├── favicon-*.png, apple-touch-icon.png  # Biểu tượng tab trình duyệt
│       ├── og-neovior.jpg      # Ảnh xem trước khi chia sẻ link
│       ├── hero-ai-health.webp # Ảnh nền hero (bản .png là ảnh gốc)
│       ├── ai-dental.webp      # Ảnh mục "Nha khoa AI"
│       └── ai-doctor.webp      # Ảnh mục "Liên hệ"
├── README.md
└── .claude/launch.json     # Cấu hình server xem thử
```

## Các phần của trang (ánh xạ từ slide)

| Phần | Slide gốc |
|---|---|
| Hero — NEOVIOR / Bảo vệ sức khoẻ của bạn, từng phút giây | 1 |
| Thông điệp chính — Cuộc cách mạng chăm sóc sức khoẻ cá nhân | 2 |
| Tầm nhìn & Sứ mệnh + thông tin liên hệ | 3 |
| Mô hình Y tế Trí tuệ nhân tạo (B2C) — 3 trụ cột + Mục tiêu cốt lõi | 4 |
| Giá trị cốt lõi — 3 giá trị | 5 |
| Sản phẩm trọng tâm: Nha khoa trí tuệ nhân tạo — 3 điểm khác biệt | 6 |
| Giải pháp cá nhân hóa đa thế hệ — 4 nhóm tuổi | 7 |
| Liên hệ & chân trang | 3 + 8 |

## Hiệu ứng khởi động

Khi vào trang, chữ **NEOVIOR** hiện lên mờ rồi sáng dần, có dải sáng quét ngang và
quầng sáng toả ra (kiểu màn hình khởi động điện thoại), sau đó mờ dần để lộ trang chủ.
Hiệu ứng chỉ chạy khi font đã tải xong; tổng thời lượng khoảng 3,2 giây, sau đó
nội dung hero mới bay lên. Khi chuyển VI ↔ EN trong site thì bỏ qua màn này. Bấm chuột hoặc phím `Esc` để bỏ qua.
Máy có bật "giảm chuyển động" (reduced motion) sẽ bỏ qua hiệu ứng.

## Xem thử

```powershell
python -m http.server 4321
```

Mở `http://localhost:4321` (bản Việt) hoặc `http://localhost:4321/en/` (bản Anh).

## Triển khai

Trang tĩnh thuần HTML/CSS/JS, không cần build. Tải toàn bộ thư mục lên hosting
(Hostinger, Netlify, Vercel, GitHub Pages...) là chạy được.

## Màu thương hiệu

| Màu | Mã |
|---|---|
| Teal (logo) | `#38BAAC` |
| Cyan (nhấn) | `#22D3EE` |
| Nền | `#020617` |
| Gold (mục tiêu cốt lõi) | `#D4AF37` |

## Cache trình duyệt

Hosting cache CSS/JS 7 ngày. Mỗi lần sửa `style.css` hoặc `main.js`, đổi số `?v=...`
trong cả `index.html` và `en/index.html` để khách thấy bản mới ngay.
