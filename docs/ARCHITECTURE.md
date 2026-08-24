# ARCHITECTURE

```
[React + Vite : 5173] ──/api──► [NestJS : 3000] ──TypeORM──► MySQL 8 (gta_detailing)
```

- Lúc phát triển, Vite chuyển tiếp mọi lời gọi `/api` sang cổng 3100 (khai trong `vite.config.ts`),
  nên trình duyệt không gặp lỗi khác nguồn (CORS).
- MySQL nằm trong container Docker `appscrip-mysql` (cổng 3306), database riêng `gta_detailing`,
  hoàn toàn tách khỏi dữ liệu dự án khác.
- `DB_SYNC=true` chỉ dùng khi phát triển: TypeORM tự tạo/sửa bảng theo entity.
  Trước khi đưa lên mạng phải đổi thành `false` và sinh migration.

## Thư mục backend
```
src/
├── main.ts              khởi động, tiền tố /api, CORS, kiểm tra dữ liệu vào
├── app.module.ts        nạp cấu hình + kết nối MySQL
├── services/            danh mục & gói dịch vụ
├── bookings/            đơn đặt lịch
└── settings/            thông tin liên hệ, mạng xã hội
```

## Thư mục frontend
```
src/
├── config/     nội dung cố định (SĐT, địa chỉ, đoạn văn giới thiệu, menu)
├── layout/     Header · Sidebar · Footer · nút gọi nổi · modal tìm kiếm
├── pages/      các trang
├── components/ khối dùng lại (thẻ dịch vụ, modal đặt lịch…)
└── lib/        gọi API, hiệu ứng cuộn GSAP
```
