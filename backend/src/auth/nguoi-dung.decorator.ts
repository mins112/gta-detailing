import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import type { NguoiDangNhap } from './jwt-auth.guard';

/** Lấy thông tin người đang đăng nhập trong controller: @NguoiDangNhapHienTai() */
export const NguoiDangNhapHienTai = createParamDecorator(
  (_: unknown, ngucanh: ExecutionContext): NguoiDangNhap | undefined => {
    const req = ngucanh.switchToHttp().getRequest<Request & { nguoiDung?: NguoiDangNhap }>();
    return req.nguoiDung;
  },
);
