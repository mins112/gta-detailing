/** Gọi các API cần đăng nhập. Vé đăng nhập nằm trong cookie nên luôn gửi kèm cookie. */
import type { DanhMuc, DichVu, LoaiXe } from './api';

export type TrangThaiDon = 'moi' | 'da_goi' | 'hoan_thanh' | 'huy';

export interface DonDatLich {
  id: number;
  hoTen: string;
  soDienThoai: string;
  dongXe: string;
  tenDichVu: string;
  ghiChu: string | null;
  trangThai: TrangThaiDon;
  taoLuc: string;
}

export interface NguoiDung {
  id: number;
  tenDangNhap: string;
  hoTen: string;
  vaiTro: string;
  dangNhapCuoi: string | null;
}

export interface ThongKeDon {
  moi: number;
  da_goi: number;
  hoan_thanh: number;
  huy: number;
  tong: number;
}

/** Báo cho tầng gọi biết là chưa đăng nhập, để đẩy về trang đăng nhập */
export class LoiChuaDangNhap extends Error {}

async function goi<T>(duongDan: string, tuyChon: RequestInit = {}): Promise<T> {
  const res = await fetch(`/api${duongDan}`, {
    credentials: 'include',
    headers: tuyChon.body ? { 'Content-Type': 'application/json' } : undefined,
    ...tuyChon,
  });

  if (res.status === 401) {
    throw new LoiChuaDangNhap('Vui lòng đăng nhập');
  }

  const ketQua = await res.json().catch(() => null);
  if (!res.ok) {
    const loi = ketQua?.message;
    throw new Error(Array.isArray(loi) ? loi.join('. ') : (loi ?? 'Thao tác thất bại'));
  }
  return ketQua as T;
}

/** Tải ảnh lên — gửi tệp chứ không phải JSON nên không dùng hàm goi() ở trên */
async function taiAnh(tep: File) {
  const duLieu = new FormData();
  duLieu.append('tep', tep);

  const res = await fetch('/api/quan-tri/anh', {
    method: 'POST',
    credentials: 'include',
    body: duLieu,
  });

  if (res.status === 401) throw new LoiChuaDangNhap('Vui lòng đăng nhập');

  const ketQua = await res.json().catch(() => null);
  if (!res.ok) {
    const loi = ketQua?.message;
    throw new Error(Array.isArray(loi) ? loi.join('. ') : (loi ?? 'Tải ảnh thất bại'));
  }
  return ketQua as { duongDan: string; rong: number; cao: number; dungLuong: number };
}

export const apiQuanTri = {
  // Ảnh
  taiAnh,
  xoaAnh: (duongDan: string) =>
    goi<{ thongBao: string }>('/quan-tri/anh', {
      method: 'DELETE',
      body: JSON.stringify({ duongDan }),
    }),

  // Đăng nhập
  dangNhap: (tenDangNhap: string, matKhau: string) =>
    goi<{ nguoiDung: NguoiDung }>('/auth/dang-nhap', {
      method: 'POST',
      body: JSON.stringify({ tenDangNhap, matKhau }),
    }),
  dangXuat: () => goi<{ thongBao: string }>('/auth/dang-xuat', { method: 'POST' }),
  toi: () => goi<NguoiDung>('/auth/toi'),

  // Đơn đặt lịch
  dsDon: (loc: { trangThai?: string; tuKhoa?: string } = {}) => {
    const tham = new URLSearchParams();
    if (loc.trangThai) tham.set('trangThai', loc.trangThai);
    if (loc.tuKhoa) tham.set('tuKhoa', loc.tuKhoa);
    const chuoi = tham.toString();
    return goi<{ dsDon: DonDatLich[]; thongKe: ThongKeDon }>(
      `/quan-tri/dat-lich${chuoi ? `?${chuoi}` : ''}`,
    );
  },
  doiTrangThaiDon: (id: number, trangThai: TrangThaiDon) =>
    goi<DonDatLich>(`/quan-tri/dat-lich/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ trangThai }),
    }),
  xoaDon: (id: number) => goi<{ thongBao: string }>(`/quan-tri/dat-lich/${id}`, { method: 'DELETE' }),

  // Danh mục
  dsDanhMuc: () => goi<DanhMuc[]>('/quan-tri/danh-muc'),
  taoDanhMuc: (duLieu: Partial<DanhMuc>) =>
    goi<DanhMuc>('/quan-tri/danh-muc', { method: 'POST', body: JSON.stringify(duLieu) }),
  suaDanhMuc: (id: number, duLieu: Partial<DanhMuc>) =>
    goi<DanhMuc>(`/quan-tri/danh-muc/${id}`, { method: 'PATCH', body: JSON.stringify(duLieu) }),
  xoaDanhMuc: (id: number) =>
    goi<{ thongBao: string }>(`/quan-tri/danh-muc/${id}`, { method: 'DELETE' }),

  // Loại xe (cột bảng giá)
  dsLoaiXe: () => goi<LoaiXe[]>('/quan-tri/loai-xe'),
  taoLoaiXe: (duLieu: Partial<LoaiXe>) =>
    goi<LoaiXe>('/quan-tri/loai-xe', { method: 'POST', body: JSON.stringify(duLieu) }),
  suaLoaiXe: (id: number, duLieu: Partial<LoaiXe>) =>
    goi<LoaiXe>(`/quan-tri/loai-xe/${id}`, { method: 'PATCH', body: JSON.stringify(duLieu) }),
  xoaLoaiXe: (id: number) =>
    goi<{ thongBao: string }>(`/quan-tri/loai-xe/${id}`, { method: 'DELETE' }),

  // Gói dịch vụ
  dsDichVu: () => goi<DichVu[]>('/quan-tri/dich-vu'),
  taoDichVu: (duLieu: Record<string, unknown>) =>
    goi<DichVu>('/quan-tri/dich-vu', { method: 'POST', body: JSON.stringify(duLieu) }),
  suaDichVu: (id: number, duLieu: Record<string, unknown>) =>
    goi<DichVu>(`/quan-tri/dich-vu/${id}`, { method: 'PATCH', body: JSON.stringify(duLieu) }),
  xoaDichVu: (id: number) =>
    goi<{ thongBao: string }>(`/quan-tri/dich-vu/${id}`, { method: 'DELETE' }),
};
