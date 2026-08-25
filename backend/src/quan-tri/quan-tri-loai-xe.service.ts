import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LoaiXe } from '../dich-vu/entities/loai-xe.entity';
import { SuaLoaiXeDto, TaoLoaiXeDto } from './dto/loai-xe.dto';

/** Thêm/sửa/xoá loại xe (các cột của bảng giá) cho khu quản trị */
@Injectable()
export class QuanTriLoaiXeService {
  constructor(
    @InjectRepository(LoaiXe)
    private readonly loaiXeRepo: Repository<LoaiXe>,
  ) {}

  ds() {
    return this.loaiXeRepo.find({ order: { thuTu: 'ASC', id: 'ASC' } });
  }

  tao(dto: TaoLoaiXeDto) {
    return this.loaiXeRepo.save(this.loaiXeRepo.create(dto));
  }

  async sua(id: number, dto: SuaLoaiXeDto) {
    const loaiXe = await this.loaiXeRepo.findOne({ where: { id } });
    if (!loaiXe) throw new NotFoundException('Không tìm thấy loại xe');
    Object.assign(loaiXe, dto);
    return this.loaiXeRepo.save(loaiXe);
  }

  async xoa(id: number) {
    const loaiXe = await this.loaiXeRepo.findOne({ where: { id } });
    if (!loaiXe) throw new NotFoundException('Không tìm thấy loại xe');
    // Xoá loại xe kéo theo các dòng giá của nó (onDelete CASCADE ở gia_dich_vu)
    await this.loaiXeRepo.remove(loaiXe);
    return { thongBao: 'Đã xoá loại xe' };
  }
}
