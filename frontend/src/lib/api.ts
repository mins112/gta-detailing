/** Gọi API backend. Khi phát triển, Vite chuyển tiếp /api sang cổng 3100. */

export interface DanhMuc {
  id: number;
  ten: string;
  slug: string;
  moTa: string | null;
  anh: string | null;
  thoiGian: string | null;
  giaTu: string | null;
  soDichVu?: number;
}

export interface DichVu {
  id: number;
  tieuDe: string;
  slug: string;
  moTaNgan: string | null;
  noiDung: string | null;
  anh: string | null;
  thoiGian: string;
  baoHanh: string;
  danhMuc?: DanhMuc | null;
}

export interface DanhMucChiTiet extends DanhMuc {
  dichVus: DichVu[];
}

const GOC = '/api';

async function goi<T>(duongDan: string): Promise<T> {
  const res = await fetch(`${GOC}${duongDan}`);
  if (!res.ok) {
    const loi = await res.json().catch(() => null);
    throw new Error(loi?.message ?? 'Không lấy được dữ liệu từ máy chủ');
  }
  return res.json() as Promise<T>;
}

export const api = {
  dsDanhMuc: () => goi<DanhMuc[]>('/danh-muc'),
  chiTietDanhMuc: (slug: string) => goi<DanhMucChiTiet>(`/danh-muc/${slug}`),
  dsDichVu: (slugDanhMuc?: string) =>
    goi<DichVu[]>(slugDanhMuc ? `/dich-vu?danhMuc=${slugDanhMuc}` : '/dich-vu'),
  chiTietDichVu: (slug: string) => goi<DichVu>(`/dich-vu/${slug}`),

  guiDatLich: async (duLieu: {
    hoTen: string;
    soDienThoai: string;
    dongXe: string;
    dichVuId?: number | null;
    ghiChu?: string;
  }) => {
    const res = await fetch(`${GOC}/dat-lich`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(duLieu),
    });
    const ketQua = await res.json().catch(() => null);
    if (!res.ok) {
      throw new Error(ketQua?.message ?? 'Gửi đơn đặt lịch thất bại');
    }
    return ketQua as { id: number; thongBao: string };
  },
};
