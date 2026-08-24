import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DanhMucDichVu } from './entities/danh-muc.entity';
import { DichVu } from './entities/dich-vu.entity';

@Injectable()
export class DichVuService {
  constructor(
    @InjectRepository(DanhMucDichVu)
    private readonly danhMucRepo: Repository<DanhMucDichVu>,
    @InjectRepository(DichVu)
    private readonly dichVuRepo: Repository<DichVu>,
  ) {}

  /** Danh sách danh mục đang hiển thị, kèm số gói dịch vụ mỗi danh mục */
  async dsDanhMuc() {
    const dsDanhMuc = await this.danhMucRepo.find({
      where: { hienThi: true },
      order: { thuTu: 'ASC', ten: 'ASC' },
    });

    const dem = await this.dichVuRepo
      .createQueryBuilder('dv')
      .select('dv.danhMucId', 'danhMucId')
      .addSelect('COUNT(*)', 'soLuong')
      .where('dv.hienThi = :hien', { hien: true })
      .groupBy('dv.danhMucId')
      .getRawMany<{ danhMucId: number; soLuong: string }>();

    const bangDem = new Map(dem.map((d) => [Number(d.danhMucId), Number(d.soLuong)]));
    return dsDanhMuc.map((dm) => ({ ...dm, soDichVu: bangDem.get(dm.id) ?? 0 }));
  }

  /** Một danh mục + các gói dịch vụ bên trong */
  async chiTietDanhMuc(slug: string) {
    const danhMuc = await this.danhMucRepo.findOne({ where: { slug, hienThi: true } });
    if (!danhMuc) {
      throw new NotFoundException('Không tìm thấy danh mục dịch vụ này');
    }

    const dichVus = await this.dichVuRepo.find({
      where: { danhMucId: danhMuc.id, hienThi: true },
      order: { thuTu: 'ASC', tieuDe: 'ASC' },
    });

    return { ...danhMuc, dichVus };
  }

  /** Danh sách gói dịch vụ, lọc theo danh mục nếu có */
  async dsDichVu(slugDanhMuc?: string) {
    const dieuKien: Record<string, unknown> = { hienThi: true };

    if (slugDanhMuc) {
      const danhMuc = await this.danhMucRepo.findOne({ where: { slug: slugDanhMuc } });
      if (!danhMuc) {
        throw new NotFoundException('Không tìm thấy danh mục dịch vụ này');
      }
      dieuKien.danhMucId = danhMuc.id;
    }

    return this.dichVuRepo.find({
      where: dieuKien,
      relations: { danhMuc: true },
      order: { thuTu: 'ASC', tieuDe: 'ASC' },
    });
  }

  /** Chi tiết một gói dịch vụ */
  async chiTietDichVu(slug: string) {
    const dichVu = await this.dichVuRepo.findOne({
      where: { slug, hienThi: true },
      relations: { danhMuc: true },
    });
    if (!dichVu) {
      throw new NotFoundException('Không tìm thấy gói dịch vụ này');
    }
    return dichVu;
  }
}
