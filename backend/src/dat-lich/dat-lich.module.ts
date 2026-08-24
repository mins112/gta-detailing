import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatLich } from './entities/dat-lich.entity';
import { DichVu } from '../dich-vu/entities/dich-vu.entity';
import { DatLichController } from './dat-lich.controller';
import { DatLichService } from './dat-lich.service';

@Module({
  imports: [TypeOrmModule.forFeature([DatLich, DichVu])],
  controllers: [DatLichController],
  providers: [DatLichService],
  exports: [TypeOrmModule],
})
export class DatLichModule {}
