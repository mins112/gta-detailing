import { Controller, Get, Param, Query } from '@nestjs/common';
import { DichVuService } from './dich-vu.service';

@Controller()
export class DichVuController {
  constructor(private readonly dichVuService: DichVuService) {}

  @Get('bang-gia')
  bangGia() {
    return this.dichVuService.bangGia();
  }

  @Get('danh-muc')
  dsDanhMuc() {
    return this.dichVuService.dsDanhMuc();
  }

  @Get('danh-muc/:slug')
  chiTietDanhMuc(@Param('slug') slug: string) {
    return this.dichVuService.chiTietDanhMuc(slug);
  }

  @Get('dich-vu')
  dsDichVu(@Query('danhMuc') danhMuc?: string) {
    return this.dichVuService.dsDichVu(danhMuc);
  }

  @Get('dich-vu/:slug')
  chiTietDichVu(@Param('slug') slug: string) {
    return this.dichVuService.chiTietDichVu(slug);
  }
}
