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
