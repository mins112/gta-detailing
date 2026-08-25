# API_CONTRACTS

Mọi đường dẫn bắt đầu bằng `/api`. Khi phát triển: `http://localhost:3100/api/...`

## Công khai — không cần đăng nhập

| Cách gọi | Đường dẫn | Trả về |
|---|---|---|
| GET | `/api/danh-muc` | Danh sách danh mục đang hiển thị, kèm `soDichVu` |
| GET | `/api/danh-muc/:slug` | Một danh mục + mảng `dichVus` bên trong |
| GET | `/api/dich-vu` | Toàn bộ gói dịch vụ (kèm `danhMuc`) |
| GET | `/api/dich-vu?danhMuc=:slug` | Gói dịch vụ trong một danh mục |
| GET | `/api/dich-vu/:slug` | Chi tiết một gói dịch vụ |
| POST | `/api/dat-lich` | Gửi đơn đặt lịch |

### POST /api/dat-lich
Gửi lên:
```json
{
  "hoTen": "Nguyễn Văn A",
  "soDienThoai": "0901234567",
  "dongXe": "BMW M4",
  "dichVuId": 3,
  "ghiChu": "Xe có vết xước cản trước"
}
```
- `hoTen` 2–200 ký tự · `soDienThoai` 8–20 ký tự (số, dấu +, khoảng trắng, ngoặc, gạch)
- `dongXe` bắt buộc · `dichVuId` để trống = "Tư Vấn Riêng" · `ghiChu` tối đa 2000 ký tự

Trả về:
```json
{ "id": 12, "thongBao": "Cảm ơn bạn! Chúng tôi sẽ gọi lại xác nhận trong vòng 15 phút." }
```
Sai dữ liệu → mã 400 kèm `message` là danh sách lỗi bằng tiếng Việt.


## Đăng nhập quản trị

| Cách gọi | Đường dẫn | Ý nghĩa |
|---|---|---|
| POST | `/api/auth/dang-nhap` | Gửi `tenDangNhap` + `matKhau` → đặt cookie `gta_ve` (httpOnly) |
| POST | `/api/auth/dang-xuat` | Xoá cookie |
| GET | `/api/auth/toi` | Thông tin người đang đăng nhập |

- Sai mật khẩu 5 lần trong 15 phút → khoá theo địa chỉ máy, trả mã 429.
- Vé đăng nhập sống theo `JWT_TTL` trong `.env` (mặc định 7 ngày).

## Khu quản trị — bắt buộc đăng nhập
Chưa đăng nhập hoặc vé hết hạn đều trả mã **401**.

| Cách gọi | Đường dẫn | Ý nghĩa |
|---|---|---|
| GET | `/api/quan-tri/dat-lich?trangThai=&tuKhoa=` | Danh sách đơn + thống kê theo trạng thái |
| PATCH | `/api/quan-tri/dat-lich/:id` | Đổi `trangThai` (`moi`/`da_goi`/`hoan_thanh`/`huy`) |
| DELETE | `/api/quan-tri/dat-lich/:id` | Xoá đơn |
| GET · POST | `/api/quan-tri/danh-muc` | Danh sách (kèm `soDichVu`) · thêm mới |
| PATCH · DELETE | `/api/quan-tri/danh-muc/:id` | Sửa · xoá (gói bên trong chỉ mất liên kết, không bị xoá) |
| GET · POST | `/api/quan-tri/dich-vu` | Danh sách · thêm mới |
| PATCH · DELETE | `/api/quan-tri/dich-vu/:id` | Sửa · xoá |

> Không cần gửi `slug` — hệ thống tự tạo từ tiêu đề tiếng Việt ("Phủ Ceramic" → `phu-ceramic`)
> và tự thêm đuôi `-2`, `-3` nếu trùng.


## Tải ảnh (bắt buộc đăng nhập)

| Cách gọi | Đường dẫn | Ý nghĩa |
|---|---|---|
| POST | `/api/quan-tri/anh` | Gửi tệp ở trường `tep` (dạng multipart) → trả `{ duongDan, rong, cao, dungLuong }` |
| DELETE | `/api/quan-tri/anh` | Gửi `{ "duongDan": "/uploads/..." }` để xoá tệp |

- Chỉ nhận **JPG · PNG · WebP**, tối đa **10 MB**.
- Ảnh được thu về tối đa **1600px** chiều ngang và đổi sang **WebP** (chất lượng 82)
  — ảnh 2,5 MB thường còn khoảng 300 KB.
- Tên tệp đặt lại ngẫu nhiên, lưu theo tháng: `backend/uploads/2026-08/....webp`,
  xem tại `/uploads/2026-08/....webp`.
- Đường dẫn xoá bắt buộc nằm trong thư mục `uploads` — kiểu `../../.env` bị chặn.

> Thư mục `backend/uploads/` **không** đưa lên git. Khi chuyển máy chủ phải copy thư mục này theo.
