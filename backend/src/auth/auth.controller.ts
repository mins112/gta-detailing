import {
  Body, Controller, Get, HttpCode, Post, Req, Res, UseGuards,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { DangNhapDto } from './dto/dang-nhap.dto';
import { JwtAuthGuard, TEN_COOKIE, type NguoiDangNhap } from './jwt-auth.guard';
import { NguoiDangNhapHienTai } from './nguoi-dung.decorator';

const BAY_NGAY = 7 * 24 * 60 * 60 * 1000;

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly cfg: ConfigService,
  ) {}

  @Post('dang-nhap')
  @HttpCode(200)
  async dangNhap(
    @Body() dto: DangNhapDto,
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ) {
    const diaChi = req.ip ?? 'khong-ro';
    const { ve, nguoiDung } = await this.authService.dangNhap(dto, diaChi);

    res.cookie(TEN_COOKIE, ve, {
      httpOnly: true,
      sameSite: 'lax',
      secure: this.cfg.get<string>('NODE_ENV') === 'production',
      maxAge: BAY_NGAY,
      path: '/',
    });

    return { nguoiDung };
  }

  @Post('dang-xuat')
  @HttpCode(200)
  dangXuat(@Res({ passthrough: true }) res: Response) {
    res.clearCookie(TEN_COOKIE, { path: '/' });
    return { thongBao: 'Đã đăng xuất' };
  }

  @Get('toi')
  @UseGuards(JwtAuthGuard)
  toi(@NguoiDangNhapHienTai() nguoiDangNhap: NguoiDangNhap) {
    return this.authService.timTheoId(nguoiDangNhap.sub);
  }
}
