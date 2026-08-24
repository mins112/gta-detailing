# CLAUDE.md — GTA Detailing (Web App)

## Dự án là gì
Website studio chăm sóc xe **GTA Detailing** (Phan Rang – Tháp Chàm): giới thiệu, danh sách
gói dịch vụ và **đặt lịch hẹn** trực tuyến.
> Dựng lại từ theme WordPress `gta-detailing-theme` — **giữ nguyên 100% giao diện, bố cục,
> phong cách**, chỉ thay công nghệ. Bản WordPress cũ giữ nguyên tại XAMPP để đối chiếu.

## Kiến trúc
```
[React + Vite]  ──HTTP /api──►  [NestJS]  ──►  MySQL (database: gta_detailing)
   cổng 5173                     cổng 3100        container Docker appscrip-mysql
```
- Nội dung (danh mục, gói dịch vụ, đơn đặt lịch) nằm trong MySQL, đọc/ghi qua API.
- Chữ nghĩa cố định (số điện thoại, địa chỉ, đoạn giới thiệu) gom trong `frontend/src/config/`.

## Công nghệ
React + Vite + TypeScript · Tailwind CSS v4 · React Router · GSAP (hiệu ứng cuộn) ·
NestJS · TypeORM · MySQL 8.

## Cấu trúc thư mục
- `frontend/` — giao diện web khách
- `backend/` — API NestJS
- `docs/` — PLAN · ARCHITECTURE · DATABASE · API_CONTRACTS

## Quy ước chung
- **Tiếng Việt** trong giao tiếp, giao diện, comment.
- **Mỗi file ≤ 200 dòng** — tách nhỏ nếu vượt.
- **Bí mật** (mật khẩu DB, khoá) chỉ ở `.env` — KHÔNG commit.
- **Lập kế hoạch trước → chờ duyệt → mới code.**
- Giao diện: **không tự ý đổi màu, bố cục, khoảng cách** so với bản WordPress cũ.

## Bộ nhận diện (giữ nguyên từ theme cũ)
| Thành phần | Giá trị |
|---|---|
| Nền chính | `#000000` (midnight) |
| Nền phụ | `#1a1a1a` (asphalt) |
| Nhấn | `#ff00ff` (neon-pink) |
| Chữ tiêu đề | Space Grotesk, IN HOA |
| Chữ nội dung | Inter |
| Viền | vuông, 2px trắng (`sharp-border`); bóng `8px 8px 0 #000` (`comic-shadow`) |

## File bảo vệ (hỏi trước khi sửa)
`CLAUDE.md` · `CLAUDE.local.md` · `.env` · `.gitignore` · `docs/handovers/*.md`
