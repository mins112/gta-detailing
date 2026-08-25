import {
  CanActivate, ExecutionContext, Injectable, UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';

export const TEN_COOKIE = 'gta_ve';

export type NguoiDangNhap = { sub: number; tenDangNhap: string; vaiTro: string };

/** Chốt chặn: chỉ cho qua khi trình duyệt gửi kèm vé đăng nhập còn hạn. */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly cfg: ConfigService,
  ) {}

  async canActivate(ngucanh: ExecutionContext): Promise<boolean> {
    const req = ngucanh.switchToHttp().getRequest<Request>();
    const ve = this.layVe(req);

    if (!ve) {
      throw new UnauthorizedException('Vui lòng đăng nhập');
    }

    try {
      const duLieu = await this.jwt.verifyAsync<NguoiDangNhap>(ve, {
        secret: this.cfg.get<string>('JWT_SECRET'),
      });
      (req as Request & { nguoiDung?: NguoiDangNhap }).nguoiDung = duLieu;
      return true;
    } catch {
      throw new UnauthorizedException('Phiên đăng nhập đã hết hạn');
    }
  }

  /** Ưu tiên cookie; vẫn chấp nhận tiêu đề Authorization để tiện kiểm thử */
  private layVe(req: Request): string | null {
    const tuCookie = (req as Request & { cookies?: Record<string, string> }).cookies?.[TEN_COOKIE];
    if (tuCookie) return tuCookie;

    const tieuDe = req.headers.authorization;
    if (tieuDe?.startsWith('Bearer ')) return tieuDe.slice(7);

    return null;
  }
}
