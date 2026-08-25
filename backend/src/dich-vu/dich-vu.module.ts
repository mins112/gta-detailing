import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DanhMucDichVu } from './entities/danh-muc.entity';
import { DichVu } from './entities/dich-vu.entity';
import { LoaiXe } from './entities/loai-xe.entity';
import { GiaDichVu } from './entities/gia-dich-vu.entity';
import { AnhTruocSau } from './entities/anh-truoc-sau.entity';
import { VideoDichVu } from './entities/video-dich-vu.entity';
import { DichVuController } from './dich-vu.controller';
import { DichVuService } from './dich-vu.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      DanhMucDichVu, DichVu, LoaiXe, GiaDichVu, AnhTruocSau, VideoDichVu,
    ]),
  ],
  controllers: [DichVuController],
  providers: [DichVuService],
  exports: [TypeOrmModule],
})
export class DichVuModule {}
