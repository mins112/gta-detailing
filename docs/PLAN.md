# PLAN — Lộ trình dựng lại GTA Detailing

Nguyên tắc: **giữ nguyên 100% giao diện, bố cục, phong cách** của theme WordPress cũ.
Dữ liệu bắt đầu trắng (không chuyển từ WordPress sang).

| GĐ | Nội dung | Trạng thái |
|---|---|---|
| **0** | Khung dự án: Vite + Nest + Tailwind (bộ màu/chữ cũ) + ảnh + tài liệu | ✅ Xong |
| **1** | Backend: 4 bảng + API công khai dịch vụ + dữ liệu mẫu | ⏳ |
| **2** | Frontend: dựng lại y hệt khung + 5 trang khách | ⏳ |
| **3** | Đặt lịch: modal + API lưu đơn | ✅ Xong |
| **4** | Đăng nhập quản trị + đơn đặt lịch + quản lý danh mục/gói dịch vụ | ✅ Xong |
| **5** | Tải ảnh từ máy lên (tự nén, tự đổi WebP) | ✅ Xong |

## Chưa làm ở đợt này (để đợt sau)
Blog · Trang tìm kiếm · Thư viện ảnh dùng chung · Đưa lên mạng.

## Đối chiếu trang WordPress cũ → trang mới

| WordPress | Web mới | GĐ |
|---|---|---|
| `front-page.php` | `/` | 2 |
| `page-services.php` | `/dich-vu` | 2 |
| `taxonomy-car_service_category.php` | `/dich-vu/:slugDanhMuc` | 2 |
| `single-car_service.php` | `/goi-dich-vu/:slug` | 2 |
| `page-about.php` | `/gioi-thieu` | 2 |
| plugin `gta-booking-modal` | modal đặt lịch dùng chung | 3 |
| `page-blog*.php`, `single.php`, `search.php` | — | đợt sau |
| `inc/admin-dashboard.php` | — | đợt sau |

> `page-blog-custom.php` (Cẩm nang Mũi Né) là nội dung của dự án khác — **không** chuyển sang.

## Ghi chú kỹ thuật phát sinh (GĐ0)
- XAMPP MySQL đang tắt, cổng 3306 do container Docker `appscrip-mysql` giữ →
  dùng chính container này, **database riêng `gta_detailing`**.
- Backend chạy cổng **3100** (không phải 3000) vì 3000 là của dự án appscrip.
- Cấu hình chạy thử đặt tên `gta-backend` / `gta-frontend` để không trùng dự án khác.
