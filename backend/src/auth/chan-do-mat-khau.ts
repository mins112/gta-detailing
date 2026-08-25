import { Injectable } from '@nestjs/common';

const SO_LAN_TOI_DA = 5;
const THOI_GIAN_KHOA = 15 * 60 * 1000; // 15 phút

type BanGhi = { soLanSai: number; khoaDenLuc: number };

/**
 * Đếm số lần đăng nhập sai theo địa chỉ máy.
 * Lưu trong bộ nhớ — khởi động lại máy chủ là xoá sạch, đủ dùng cho quy mô này.
 */
@Injectable()
export class ChanDoMatKhau {
  private bang = new Map<string, BanGhi>();

  /** Còn bao nhiêu giây bị khoá; 0 nghĩa là được phép thử */
  conKhoaBaoLau(diaChi: string): number {
    const ghi = this.bang.get(diaChi);
    if (!ghi || ghi.khoaDenLuc <= Date.now()) return 0;
    return Math.ceil((ghi.khoaDenLuc - Date.now()) / 1000);
  }

  ghiNhanSai(diaChi: string): void {
    const ghi = this.bang.get(diaChi) ?? { soLanSai: 0, khoaDenLuc: 0 };
    ghi.soLanSai++;
    if (ghi.soLanSai >= SO_LAN_TOI_DA) {
      ghi.khoaDenLuc = Date.now() + THOI_GIAN_KHOA;
      ghi.soLanSai = 0;
    }
    this.bang.set(diaChi, ghi);
  }

  xoa(diaChi: string): void {
    this.bang.delete(diaChi);
  }
}
