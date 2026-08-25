import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NguoiDung } from './entities/nguoi-dung.entity';

@Module({
  imports: [TypeOrmModule.forFeature([NguoiDung])],
  exports: [TypeOrmModule],
})
export class NguoiDungModule {}
