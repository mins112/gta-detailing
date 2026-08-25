import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { QuanTriNoiDungService } from './quan-tri-noi-dung.service';
import { QuanTriDatLichService } from './quan-tri-dat-lich.service';
import { QuanTriLoaiXeService } from './quan-tri-loai-xe.service';
import { SuaDanhMucDto, TaoDanhMucDto } from './dto/danh-muc.dto';
import { SuaDichVuDto, TaoDichVuDto } from './dto/dich-vu.dto';
import { SuaLoaiXeDto, TaoLoaiXeDto } from './dto/loai-xe.dto';
import { LocDatLichDto, SuaTrangThaiDto } from './dto/dat-lich-quan-tri.dto';

/** Mọi đường dẫn dưới đây đều phải đăng nhập mới vào được */
@Controller('quan-tri')
@UseGuards(JwtAuthGuard)
export class QuanTriController {
  constructor(
    private readonly noiDung: QuanTriNoiDungService,
    private readonly datLich: QuanTriDatLichService,
    private readonly loaiXe: QuanTriLoaiXeService,
  ) {}

  // ---------- Đơn đặt lịch ----------

  @Get('dat-lich')
  dsDatLich(@Query() loc: LocDatLichDto) {
    return this.datLich.ds(loc);
  }

  @Patch('dat-lich/:id')
  doiTrangThai(@Param('id', ParseIntPipe) id: number, @Body() dto: SuaTrangThaiDto) {
    return this.datLich.doiTrangThai(id, dto);
  }

  @Delete('dat-lich/:id')
  xoaDatLich(@Param('id', ParseIntPipe) id: number) {
    return this.datLich.xoa(id);
  }

  // ---------- Danh mục ----------

  @Get('danh-muc')
  dsDanhMuc() {
    return this.noiDung.dsDanhMuc();
  }

  @Post('danh-muc')
  taoDanhMuc(@Body() dto: TaoDanhMucDto) {
    return this.noiDung.taoDanhMuc(dto);
  }

  @Patch('danh-muc/:id')
  suaDanhMuc(@Param('id', ParseIntPipe) id: number, @Body() dto: SuaDanhMucDto) {
    return this.noiDung.suaDanhMuc(id, dto);
  }

  @Delete('danh-muc/:id')
  xoaDanhMuc(@Param('id', ParseIntPipe) id: number) {
    return this.noiDung.xoaDanhMuc(id);
  }

  // ---------- Loại xe (cột bảng giá) ----------

  @Get('loai-xe')
  dsLoaiXe() {
    return this.loaiXe.ds();
  }

  @Post('loai-xe')
  taoLoaiXe(@Body() dto: TaoLoaiXeDto) {
    return this.loaiXe.tao(dto);
  }

  @Patch('loai-xe/:id')
  suaLoaiXe(@Param('id', ParseIntPipe) id: number, @Body() dto: SuaLoaiXeDto) {
    return this.loaiXe.sua(id, dto);
  }

  @Delete('loai-xe/:id')
  xoaLoaiXe(@Param('id', ParseIntPipe) id: number) {
    return this.loaiXe.xoa(id);
  }

  // ---------- Gói dịch vụ ----------

  @Get('dich-vu')
  dsDichVu() {
    return this.noiDung.dsDichVu();
  }

  @Post('dich-vu')
  taoDichVu(@Body() dto: TaoDichVuDto) {
    return this.noiDung.taoDichVu(dto);
  }

  @Patch('dich-vu/:id')
  suaDichVu(@Param('id', ParseIntPipe) id: number, @Body() dto: SuaDichVuDto) {
    return this.noiDung.suaDichVu(id, dto);
  }

  @Delete('dich-vu/:id')
  xoaDichVu(@Param('id', ParseIntPipe) id: number) {
    return this.noiDung.xoaDichVu(id);
  }
}
