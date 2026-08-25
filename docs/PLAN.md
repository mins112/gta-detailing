# PLAN — Lộ trình dựng lại GTA Detailing

Nguyên tắc: **giữ nguyên 100% giao diện, bố cục, phong cách** của theme WordPress cũ.
Dữ liệu bắt đầu trắng (không chuyển từ WordPress sang).

| GĐ | Nội dung | Trạng thái |
|---|---|---|
| **0** | Khung dự án: Vite + Nest + Tailwind (bộ màu/chữ cũ) + ảnh + tài liệu | ✅ Xong |
| **1** | Backend: 4 bảng + API công khai dịch vụ + dữ liệu mẫu | ✅ Xong |
| **2** | Frontend: dựng lại y hệt khung + 5 trang khách | ✅ Xong |
| **3** | Đặt lịch: modal + API lưu đơn | ✅ Xong |
| **4** | Đăng nhập quản trị + đơn đặt lịch + quản lý danh mục/gói dịch vụ | ✅ Xong |
| **5** | Tải ảnh từ máy lên (tự nén, tự đổi WebP) | ✅ Xong |
| **6** | Bảng giá theo loại xe (Sedan/SUV/MVP) + nhập giá ở trang đăng dịch vụ | ✅ Xong |
| **7** | Trang chi tiết: ảnh trước/sau + video TikTok/YouTube (nhúng) | ✅ Xong |

## GĐ6 — Bảng giá theo loại xe (theo poster thật)
- **Loại xe linh hoạt**: bảng `loai_xe` (Sedan/SUV/MVP...), quản lý ở `/quan-tri/loai-xe`, mỗi loại là 1 cột.
- **Giá phẳng**: bảng `gia_dich_vu` (dịch vụ × loại xe → giá VNĐ, trống = "Liên hệ"). Bỏ nhóm danh mục.
- **Trang đăng dịch vụ**: thêm lưới nhập giá theo loại xe (nhập đơn vị "K").
- **Web khách**: trang chủ + `/dich-vu` hiện bảng giá phẳng đen–viền neon, đúng phong cách poster.
- **Seed**: 3 loại xe + 16 dịch vụ thật (giá lấy từ poster) — chạy `npm run seed` sẽ XOÁ dịch vụ cũ rồi nạp lại.
- Chưa có hệ thống migration; dev dựa `DB_SYNC=true` (bảng tự tạo). Khi deploy cần thêm migration.
- Còn tồn: số điện thoại/địa chỉ ở chân trang vẫn lấy từ `frontend/src/config/noi-dung.ts` (chưa nối DB cấu hình).

## GĐ7 — Ảnh trước/sau + video trên trang chi tiết
- Bảng `anh_truoc_sau` (dichVuId, anhTruoc, anhSau, moTa, thuTu) — mỗi dòng 1 cặp; ảnh dùng lại nút tải ảnh.
- Bảng `video_dich_vu` (dichVuId, url gốc, thuTu). Util `video-nhung.util.ts` tự nhận YouTube/TikTok → link nhúng iframe.
- Trang đăng dịch vụ: khu "Ảnh trước/sau" (mỗi cặp 2 nút tải ảnh) + khu "Video" (dán link, tự nhận nền tảng).
- Trang chi tiết khách: ảnh đặt cạnh nhau (nhãn TRƯỚC/SAU) + video nhúng (TikTok dọc, YouTube ngang).
- Lưu là THAY toàn bộ danh sách cũ (xoá hết rồi ghi lại). Link TikTok rút gọn (vt.tiktok.com) không nhúng được → hiện nút mở link.

## Chưa làm ở đợt này (để đợt sau)
Blog · Trang tìm kiếm · Thư viện ảnh dùng chung · Đưa lên mạng.
> Menu `/blog` và `/tim-kiem` đã có **trang tạm** (placeholder giữ bố cục), chức năng thật làm sau.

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
