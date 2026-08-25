import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DanhMucDichVu } from '../dich-vu/entities/danh-muc.entity';
import { DichVu } from '../dich-vu/entities/dich-vu.entity';
import { GiaDichVu } from '../dich-vu/entities/gia-dich-vu.entity';
import { AnhTruocSau } from '../dich-vu/entities/anh-truoc-sau.entity';
import { VideoDichVu } from '../dich-vu/entities/video-dich-vu.entity';
import { SuaDanhMucDto, TaoDanhMucDto } from './dto/danh-muc.dto';
import {
  CapAnhTruocSauDto, GiaTheoLoaiXeDto, SuaDichVuDto, TaoDichVuDto, VideoDto,
} from './dto/dich-vu.dto';
import { slugDuyNhat } from './tao-slug';

/** Thêm/sửa/xoá danh mục và gói dịch vụ cho khu quản trị */
@Injectable()
export class QuanTriNoiDungService {
  constructor(
    @InjectRepository(DanhMucDichVu)
    private readonly danhMucRepo: Repository<DanhMucDichVu>,
    @InjectRepository(DichVu)
    private readonly dichVuRepo: Repository<DichVu>,
    @InjectRepository(GiaDichVu)
    private readonly giaRepo: Repository<GiaDichVu>,
    @InjectRepository(AnhTruocSau)
    private readonly truocSauRepo: Repository<AnhTruocSau>,
    @InjectRepository(VideoDichVu)
    private readonly videoRepo: Repository<VideoDichVu>,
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
      relations: { danhMuc: true, gia: true, anhTruocSau: true, video: true },
      order: { thuTu: 'ASC', tieuDe: 'ASC' },
    });
  }

  async taoDichVu(dto: TaoDichVuDto) {
    const { gia, anhTruocSau, video, ...thongTin } = dto;
    const slug = await slugDuyNhat(thongTin.slug || thongTin.tieuDe, (s) =>
      this.dichVuRepo.existsBy({ slug: s }),
    );
    const dichVu = await this.dichVuRepo.save(
      this.dichVuRepo.create({ ...thongTin, slug }),
    );
    if (gia) await this.luuGia(dichVu.id, gia);
    if (anhTruocSau) await this.luuTruocSau(dichVu.id, anhTruocSau);
    if (video) await this.luuVideo(dichVu.id, video);
    return this.timDayDu(dichVu.id);
  }

  async suaDichVu(id: number, dto: SuaDichVuDto) {
    const dichVu = await this.dichVuRepo.findOne({ where: { id } });
    if (!dichVu) throw new NotFoundException('Không tìm thấy gói dịch vụ');

    const { gia, anhTruocSau, video, ...thongTin } = dto;
    if (thongTin.slug && thongTin.slug !== dichVu.slug) {
      thongTin.slug = await slugDuyNhat(thongTin.slug, (s) =>
        this.dichVuRepo.existsBy({ slug: s }),
      );
    }

    Object.assign(dichVu, thongTin);
    await this.dichVuRepo.save(dichVu);
    if (gia) await this.luuGia(id, gia);
    if (anhTruocSau) await this.luuTruocSau(id, anhTruocSau);
    if (video) await this.luuVideo(id, video);
    return this.timDayDu(id);
  }

  /** Thay toàn bộ ảnh trước/sau của dịch vụ bằng danh sách mới */
  private async luuTruocSau(dichVuId: number, ds: CapAnhTruocSauDto[]) {
    await this.truocSauRepo.delete({ dichVuId });
    let thuTu = 0;
    for (const c of ds) {
      if (!c.anhTruoc || !c.anhSau) continue; // bỏ cặp thiếu ảnh
      await this.truocSauRepo.save(
        this.truocSauRepo.create({
          dichVuId,
          anhTruoc: c.anhTruoc,
          anhSau: c.anhSau,
          moTa: c.moTa ?? null,
          thuTu: c.thuTu ?? thuTu++,
        }),
      );
    }
  }

  /** Thay toàn bộ video của dịch vụ bằng danh sách mới */
  private async luuVideo(dichVuId: number, ds: VideoDto[]) {
    await this.videoRepo.delete({ dichVuId });
    let thuTu = 0;
    for (const v of ds) {
      if (!v.url?.trim()) continue; // bỏ ô trống
      await this.videoRepo.save(
        this.videoRepo.create({ dichVuId, url: v.url.trim(), thuTu: v.thuTu ?? thuTu++ }),
      );
    }
  }

  /** Lưu lại bảng giá của 1 dịch vụ: có dòng thì cập nhật, chưa có thì thêm mới */
  private async luuGia(dichVuId: number, gia: GiaTheoLoaiXeDto[]) {
    for (const dong of gia) {
      const giaTri = dong.gia ?? null;
      const cu = await this.giaRepo.findOne({
        where: { dichVuId, loaiXeId: dong.loaiXeId },
      });
      if (cu) {
        cu.gia = giaTri;
        await this.giaRepo.save(cu);
      } else {
        await this.giaRepo.save(
          this.giaRepo.create({ dichVuId, loaiXeId: dong.loaiXeId, gia: giaTri }),
        );
      }
    }
  }

  private timDayDu(id: number) {
    return this.dichVuRepo.findOne({
      where: { id },
      relations: { gia: true, anhTruocSau: true, video: true },
    });
  }

  async xoaDichVu(id: number) {
    const dichVu = await this.dichVuRepo.findOne({ where: { id } });
    if (!dichVu) throw new NotFoundException('Không tìm thấy gói dịch vụ');

    await this.dichVuRepo.remove(dichVu);
    return { thongBao: 'Đã xoá gói dịch vụ' };
  }
}
