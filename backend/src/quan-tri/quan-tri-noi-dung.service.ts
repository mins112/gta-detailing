import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DanhMucDichVu } from '../dich-vu/entities/danh-muc.entity';
import { DichVu } from '../dich-vu/entities/dich-vu.entity';
import { SuaDanhMucDto, TaoDanhMucDto } from './dto/danh-muc.dto';
import { SuaDichVuDto, TaoDichVuDto } from './dto/dich-vu.dto';
import { slugDuyNhat } from './tao-slug';

/** Thêm/sửa/xoá danh mục và gói dịch vụ cho khu quản trị */
@Injectable()
export class QuanTriNoiDungService {
  constructor(
    @InjectRepository(DanhMucDichVu)
    private readonly danhMucRepo: Repository<DanhMucDichVu>,
    @InjectRepository(DichVu)
    private readonly dichVuRepo: Repository<DichVu>,
  ) {}

  // ---------- Danh mục ----------

  /** Danh sách danh mục kèm số gói dịch vụ bên trong (kể cả gói đang ẩn) */
  async dsDanhMuc() {
    const ds = await this.danhMucRepo.find({ order: { thuTu: 'ASC', ten: 'ASC' } });

    const dem = await this.dichVuRepo
      .createQueryBuilder('dv')
      .select('dv.danhMucId', 'danhMucId')
      .addSelect('COUNT(*)', 'soLuong')
      .groupBy('dv.danhMucId')
      .getRawMany<{ danhMucId: number; soLuong: string }>();

    const bang = new Map(dem.map((d) => [Number(d.danhMucId), Number(d.soLuong)]));
    return ds.map((dm) => ({ ...dm, soDichVu: bang.get(dm.id) ?? 0 }));
  }

  async taoDanhMuc(dto: TaoDanhMucDto) {
    const slug = await slugDuyNhat(dto.slug || dto.ten, (s) =>
      this.danhMucRepo.existsBy({ slug: s }),
    );
    return this.danhMucRepo.save(this.danhMucRepo.create({ ...dto, slug }));
  }

  async suaDanhMuc(id: number, dto: SuaDanhMucDto) {
    const danhMuc = await this.danhMucRepo.findOne({ where: { id } });
    if (!danhMuc) throw new NotFoundException('Không tìm thấy danh mục');

    if (dto.slug && dto.slug !== danhMuc.slug) {
      dto.slug = await slugDuyNhat(dto.slug, (s) =>
        this.danhMucRepo.existsBy({ slug: s }),
      );
    }

    Object.assign(danhMuc, dto);
    return this.danhMucRepo.save(danhMuc);
  }

  async xoaDanhMuc(id: number) {
    const danhMuc = await this.danhMucRepo.findOne({ where: { id } });
    if (!danhMuc) throw new NotFoundException('Không tìm thấy danh mục');

    // Gói dịch vụ bên trong không bị xoá, chỉ mất liên kết danh mục
    await this.dichVuRepo.update({ danhMucId: id }, { danhMucId: null });
    await this.danhMucRepo.remove(danhMuc);
    return { thongBao: 'Đã xoá danh mục' };
  }

  // ---------- Gói dịch vụ ----------

  dsDichVu() {
    return this.dichVuRepo.find({
      relations: { danhMuc: true },
      order: { thuTu: 'ASC', tieuDe: 'ASC' },
    });
  }

  async taoDichVu(dto: TaoDichVuDto) {
    const slug = await slugDuyNhat(dto.slug || dto.tieuDe, (s) =>
      this.dichVuRepo.existsBy({ slug: s }),
    );
    return this.dichVuRepo.save(this.dichVuRepo.create({ ...dto, slug }));
  }

  async suaDichVu(id: number, dto: SuaDichVuDto) {
    const dichVu = await this.dichVuRepo.findOne({ where: { id } });
    if (!dichVu) throw new NotFoundException('Không tìm thấy gói dịch vụ');

    if (dto.slug && dto.slug !== dichVu.slug) {
      dto.slug = await slugDuyNhat(dto.slug, (s) => this.dichVuRepo.existsBy({ slug: s }));
    }

    Object.assign(dichVu, dto);
    return this.dichVuRepo.save(dichVu);
  }

  async xoaDichVu(id: number) {
    const dichVu = await this.dichVuRepo.findOne({ where: { id } });
    if (!dichVu) throw new NotFoundException('Không tìm thấy gói dịch vụ');

    await this.dichVuRepo.remove(dichVu);
    return { thongBao: 'Đã xoá gói dịch vụ' };
  }
}
