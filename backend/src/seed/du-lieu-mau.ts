/** Dữ liệu mẫu — lấy đúng theo bảng giá poster GTA Detailing (đơn vị lưu: VNĐ). */

export const LOAI_XE_MAU = [
  { ten: 'Sedan', thuTu: 1 },
  { ten: 'SUV', thuTu: 2 },
  { ten: 'MVP', thuTu: 3 },
];

/** Giá ghi theo [Sedan, SUV, MVP], đơn vị NGHÌN ĐỒNG (K) cho gọn — seed sẽ nhân 1000. */
export const DICH_VU_MAU = [
  { tieuDe: 'Rửa Xe Cơ Bản', giaK: [110, 130, 140] },
  { tieuDe: 'Rửa Xe Nâng Cao', giaK: [420, 490, 570] },
  { tieuDe: 'Tẩy Nhựa Đường', giaK: [220, 270, 270] },
  { tieuDe: 'Wax', giaK: [200, 250, 250] },
  { tieuDe: 'Vệ Sinh Khoang Máy', giaK: [750, 850, 950] },
  { tieuDe: 'Vệ Sinh Nội Thất Cơ Bản', giaK: [1200, 1400, 1600] },
  { tieuDe: 'Vệ Sinh Nội Thất Chi Tiết', giaK: [1800, 2000, 2200] },
  { tieuDe: 'Tẩy Ố Kính', giaK: [500, 600, 700] },
  { tieuDe: 'Đánh Bóng Kính Tẩy Ố', giaK: [800, 1100, 1400] },
  { tieuDe: 'Phủ Kính', giaK: [1300, 1500, 1700] },
  { tieuDe: 'Đánh Bóng', giaK: [1500, 1800, 2100] },
  { tieuDe: 'Hiệu Chỉnh Bề Mặt Sơn', giaK: [2000, 2300, 2600] },
  { tieuDe: 'Ceramic Bảo Vệ Sơn', giaK: [6300, 7000, 7700] },
  { tieuDe: 'Phủ Ceramic Nhựa', giaK: [800, 800, 800] },
  { tieuDe: 'Vệ Sinh Hốc Bánh', giaK: [500, 500, 600] },
  { tieuDe: 'Phủ Nhựa Sửa Lại', giaK: [800, 800, 800] },
];

export const CAU_HINH_MAU = [
  { khoa: 'lien_he_dien_thoai', giaTri: '0969 66 22 11', moTa: 'Số điện thoại hiện ở nút gọi (Mr. Huy)' },
  { khoa: 'lien_he_email', giaTri: 'gtadetailing@gmail.com', moTa: 'Email liên hệ' },
  {
    khoa: 'lien_he_dia_chi',
    giaTri: 'QL 1A - Phước Khánh - Ninh Phước',
    moTa: 'Địa chỉ hiện ở chân trang',
  },
];
