import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { DichVuModule } from '../dich-vu/dich-vu.module';
import { DatLichModule } from '../dat-lich/dat-lich.module';
import { QuanTriController } from './quan-tri.controller';
import { QuanTriNoiDungService } from './quan-tri-noi-dung.service';
import { QuanTriDatLichService } from './quan-tri-dat-lich.service';
import { QuanTriLoaiXeService } from './quan-tri-loai-xe.service';

@Module({
  imports: [AuthModule, DichVuModule, DatLichModule],
  controllers: [QuanTriController],
  providers: [QuanTriNoiDungService, QuanTriDatLichService, QuanTriLoaiXeService],
})
export class QuanTriModule {}
