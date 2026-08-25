import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Like, Repository } from 'typeorm';
import { DatLich } from '../dat-lich/entities/dat-lich.entity';
import { LocDatLichDto, SuaTrangThaiDto } from './dto/dat-lich-quan-tri.dto';

/** Xem và xử lý đơn đặt lịch của khách */
@Injectable()
export class QuanTriDatLichService {
  constructor(
    @InjectRepository(DatLich)
    private readonly datLichRepo: Repository<DatLich>,
  ) {}

  async ds(loc: LocDatLichDto) {
    const dieuKienChung = loc.trangThai ? { trangThai: loc.trangThai } : {};
    const tuKhoa = loc.tuKhoa?.trim();

    // Có từ khoá thì tìm theo tên hoặc số điện thoại
    const where = tuKhoa
      ? [
          { ...dieuKienChung, hoTen: Like(`%${tuKhoa}%`) },
          { ...dieuKienChung, soDienThoai: Like(`%${tuKhoa}%`) },
        ]
      : dieuKienChung;

    const dsDon = await this.datLichRepo.find({
      where,
      order: { taoLuc: 'DESC' },
      take: 200,
    });

    return { dsDon, thongKe: await this.thongKe() };
  }

  async doiTrangThai(id: number, dto: SuaTrangThaiDto) {
    const don = await this.datLichRepo.findOne({ where: { id } });
    if (!don) throw new NotFoundException('Không tìm thấy đơn đặt lịch');

    don.trangThai = dto.trangThai;
    return this.datLichRepo.save(don);
  }

  async xoa(id: number) {
    const don = await this.datLichRepo.findOne({ where: { id } });
    if (!don) throw new NotFoundException('Không tìm thấy đơn đặt lịch');

    await this.datLichRepo.remove(don);
    return { thongBao: 'Đã xoá đơn đặt lịch' };
  }

  /** Đếm số đơn theo từng trạng thái để hiện lên đầu trang */
  private async thongKe() {
    const dong = await this.datLichRepo
      .createQueryBuilder('d')
      .select('d.trangThai', 'trangThai')
      .addSelect('COUNT(*)', 'soLuong')
      .groupBy('d.trangThai')
      .getRawMany<{ trangThai: string; soLuong: string }>();

    const ketQua: Record<string, number> = {
      moi: 0, da_goi: 0, hoan_thanh: 0, huy: 0, tong: 0,
    };
    for (const d of dong) {
      ketQua[d.trangThai] = Number(d.soLuong);
      ketQua.tong += Number(d.soLuong);
    }
    return ketQua;
  }
}
