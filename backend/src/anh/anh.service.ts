import { BadRequestException, Injectable } from '@nestjs/common';
import { randomBytes } from 'crypto';
import { mkdir, unlink } from 'fs/promises';
import { join, resolve } from 'path';
import sharp from 'sharp';

/** Ảnh lưu trong thư mục uploads/ ở gốc backend, phục vụ qua đường dẫn /uploads/... */
export const THU_MUC_ANH = resolve(process.cwd(), 'uploads');

const LOAI_CHO_PHEP = ['image/jpeg', 'image/png', 'image/webp'];
const RONG_TOI_DA = 1600;

@Injectable()
export class AnhService {
  /** Nén ảnh về WebP, thu nhỏ nếu quá rộng, lưu vào uploads/YYYY-MM/ */
  async luu(tep: Express.Multer.File) {
    if (!tep) {
      throw new BadRequestException('Chưa chọn tệp ảnh');
    }
    if (!LOAI_CHO_PHEP.includes(tep.mimetype)) {
      throw new BadRequestException('Chỉ nhận ảnh JPG, PNG hoặc WebP');
    }

    const thang = new Date().toISOString().slice(0, 7); // ví dụ 2026-08
    const thuMuc = join(THU_MUC_ANH, thang);
    await mkdir(thuMuc, { recursive: true });

    // Tên tệp đặt lại ngẫu nhiên: tránh trùng và tránh tên tệp nguy hiểm
    const ten = `${Date.now()}-${randomBytes(6).toString('hex')}.webp`;

    const ketQua = await sharp(tep.buffer)
      .rotate() // xoay theo hướng máy ảnh đã ghi
      .resize({ width: RONG_TOI_DA, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(join(thuMuc, ten));

    return {
      duongDan: `/uploads/${thang}/${ten}`,
      rong: ketQua.width,
      cao: ketQua.height,
      dungLuong: ketQua.size,
    };
  }

  /** Xoá một ảnh đã tải lên. Chỉ cho phép xoá tệp nằm trong thư mục uploads. */
  async xoa(duongDan: string) {
    const duong = this.duongDanThat(duongDan);
    await unlink(duong).catch(() => undefined);
    return { thongBao: 'Đã xoá ảnh' };
  }

  /** Chặn kiểu đường dẫn "../.." để không đụng được tệp ngoài thư mục uploads */
  private duongDanThat(duongDan: string): string {
    if (!duongDan?.startsWith('/uploads/')) {
      throw new BadRequestException('Đường dẫn ảnh không hợp lệ');
    }

    const tuongDoi = duongDan.replace('/uploads/', '');
    const dayDu = resolve(THU_MUC_ANH, tuongDoi);

    if (!dayDu.startsWith(THU_MUC_ANH + '/')) {
      throw new BadRequestException('Đường dẫn ảnh không hợp lệ');
    }
    return dayDu;
  }
}
