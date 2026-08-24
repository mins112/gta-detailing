import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DanhMucDichVu } from './entities/danh-muc.entity';
import { DichVu } from './entities/dich-vu.entity';
import { DichVuController } from './dich-vu.controller';
import { DichVuService } from './dich-vu.service';

@Module({
  imports: [TypeOrmModule.forFeature([DanhMucDichVu, DichVu])],
  controllers: [DichVuController],
  providers: [DichVuService],
  exports: [TypeOrmModule],
})
export class DichVuModule {}
