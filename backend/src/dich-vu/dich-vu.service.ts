import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DanhMucDichVu } from './entities/danh-muc.entity';
import { DichVu } from './entities/dich-vu.entity';
import { LoaiXe } from './entities/loai-xe.entity';
import { taoNhungVideo } from './video-nhung.util';

@Injectable()
export class DichVuService {
  constructor(
    @InjectRepository(DanhMucDichVu)
    private readonly danhMucRepo: Repository<DanhMucDichVu>,
    @InjectRepository(DichVu)
    private readonly dichVuRepo: Repository<DichVu>,
    @InjectRepository(LoaiXe)
    private readonly loaiXeRepo: Repository<LoaiXe>,
  ) {}

  /** Bảng giá phẳng cho web khách: các loại xe (cột) + dịch vụ kèm giá từng loại xe */
  async bangGia() {
    const loaiXe = await this.loaiXeRepo.find({
      where: { hienThi: true },
      order: { thuTu: 'ASC', id: 'ASC' },
    });

    const dichVu = await this.dichVuRepo.find({
      where: { hienThi: true },
      relations: { gia: true },
      order: { thuTu: 'ASC', tieuDe: 'ASC' },
    });

    // Mỗi dịch vụ trả về map giá theo loaiXeId để web khách dựng bảng dễ dàng
    const ds = dichVu.map((dv) => ({
      id: dv.id,
      tieuDe: dv.tieuDe,
      slug: dv.slug,
      moTaNgan: dv.moTaNgan,
      gia: loaiXe.map((lx) => ({
        loaiXeId: lx.id,
        gia: dv.gia?.find((g) => g.loaiXeId === lx.id)?.gia ?? null,
      })),
    }));

    return { loaiXe, dichVu: ds };
  }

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
      relations: { danhMuc: true, gia: { loaiXe: true }, anhTruocSau: true, video: true },
    });
    if (!dichVu) {
      throw new NotFoundException('Không tìm thấy gói dịch vụ này');
    }

    // Sắp thứ tự + tính sẵn link nhúng cho video
    const anhTruocSau = [...(dichVu.anhTruocSau ?? [])].sort((a, b) => a.thuTu - b.thuTu);
    const video = [...(dichVu.video ?? [])]
      .sort((a, b) => a.thuTu - b.thuTu)
      .map((v) => ({ id: v.id, thuTu: v.thuTu, ...taoNhungVideo(v.url) }));

    return { ...dichVu, anhTruocSau, video };
  }
}
