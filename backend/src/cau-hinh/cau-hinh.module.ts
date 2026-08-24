import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CauHinh } from './entities/cau-hinh.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CauHinh])],
  exports: [TypeOrmModule],
})
export class CauHinhModule {}
