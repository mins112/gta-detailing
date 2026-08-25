# DATABASE — gta_detailing

| Bảng | Vai trò | Thay cho (WordPress) |
|---|---|---|
| `danh_muc_dich_vu` | Danh mục dịch vụ | taxonomy `car_service_category` |
| `dich_vu` | Gói dịch vụ | post type `car_service` |
| `dat_lich` | Đơn đặt lịch của khách | post type `customer_info` |
| `cau_hinh` | Cấu hình chung (SĐT, địa chỉ…) | chữ gõ cứng trong PHP |
| `nguoi_dung` | Tài khoản đăng nhập khu quản trị | tài khoản WordPress |

## danh_muc_dich_vu
`id` · `ten` · `slug` (duy nhất) · `moTa` · `anh` · `thoiGian` · `giaTu` · `thuTu` · `hienThi` · `taoLuc` · `suaLuc`

## dich_vu
`id` · `tieuDe` · `slug` (duy nhất) · `moTaNgan` · `noiDung` (HTML) · `anh` ·
`danhMucId` → `danh_muc_dich_vu.id` (xoá danh mục thì để trống) ·
`thoiGian` (mặc định "Liên hệ") · `baoHanh` (mặc định "GTA Standard") · `thuTu` · `hienThi`

## dat_lich
`id` · `hoTen` · `soDienThoai` · `dongXe` · `dichVuId` (có thể trống) ·
`tenDichVu` (chép lại lúc đặt, để đổi tên gói vẫn tra được đơn cũ) · `ghiChu` ·
`trangThai` (`moi` / `da_goi` / `hoan_thanh` / `huy`) · `taoLuc` · `suaLuc`

## cau_hinh
`khoa` (khoá chính) · `giaTri` · `moTa` · `suaLuc`

> Lúc phát triển TypeORM tự tạo bảng (`DB_SYNC=true`).
> **Trước khi đưa lên mạng phải đổi thành `false` và sinh migration.**

## nguoi_dung
`id` · `tenDangNhap` (duy nhất) · `matKhauMaHoa` (bcrypt, không bao giờ lưu mật khẩu thô) ·
`hoTen` · `vaiTro` · `hoatDong` · `dangNhapCuoi` · `taoLuc` · `suaLuc`

> Tạo tài khoản đầu tiên: điền `ADMIN_USER` / `ADMIN_PASS` / `ADMIN_NAME` trong `.env`
> rồi chạy `npm run tao-admin` (chạy lại sẽ đổi mật khẩu tài khoản đó).
