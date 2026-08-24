import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DatLich } from './entities/dat-lich.entity';
import { DichVu } from '../dich-vu/entities/dich-vu.entity';
import { TaoDatLichDto } from './dto/tao-dat-lich.dto';

@Injectable()
export class DatLichService {
  constructor(
    @InjectRepository(DatLich)
    private readonly datLichRepo: Repository<DatLich>,
    @InjectRepository(DichVu)
    private readonly dichVuRepo: Repository<DichVu>,
  ) {}

  async tao(dto: TaoDatLichDto) {
    let tenDichVu = 'Tư Vấn Riêng';
    let dichVuId: number | null = null;

    if (dto.dichVuId) {
      const dichVu = await this.dichVuRepo.findOne({ where: { id: dto.dichVuId } });
      if (dichVu) {
        dichVuId = dichVu.id;
        tenDichVu = dichVu.tieuDe;
      }
    }

    const don = await this.datLichRepo.save(
      this.datLichRepo.create({
        hoTen: dto.hoTen,
        soDienThoai: dto.soDienThoai,
        dongXe: dto.dongXe,
        ghiChu: dto.ghiChu?.trim() ? dto.ghiChu.trim() : null,
        dichVuId,
        tenDichVu,
        trangThai: 'moi',
      }),
    );

    return {
      id: don.id,
      thongBao: 'Cảm ơn bạn! Chúng tôi sẽ gọi lại xác nhận trong vòng 15 phút.',
    };
  }
}
