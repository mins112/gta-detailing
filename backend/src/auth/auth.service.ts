import {
  HttpException, HttpStatus, Injectable, UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { NguoiDung } from '../nguoi-dung/entities/nguoi-dung.entity';
import { DangNhapDto } from './dto/dang-nhap.dto';
import { ChanDoMatKhau } from './chan-do-mat-khau';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(NguoiDung)
    private readonly nguoiDungRepo: Repository<NguoiDung>,
    private readonly jwt: JwtService,
    private readonly chan: ChanDoMatKhau,
  ) {}

  async dangNhap(dto: DangNhapDto, diaChi: string) {
    const conKhoa = this.chan.conKhoaBaoLau(diaChi);
    if (conKhoa > 0) {
      throw new HttpException(
        `Sai quá nhiều lần. Vui lòng thử lại sau ${Math.ceil(conKhoa / 60)} phút.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    const nguoiDung = await this.nguoiDungRepo.findOne({
      where: { tenDangNhap: dto.tenDangNhap },
    });

    const dungMatKhau =
      nguoiDung && (await bcrypt.compare(dto.matKhau, nguoiDung.matKhauMaHoa));

    if (!nguoiDung || !dungMatKhau || !nguoiDung.hoatDong) {
      this.chan.ghiNhanSai(diaChi);
      throw new UnauthorizedException('Tên đăng nhập hoặc mật khẩu không đúng');
    }

    this.chan.xoa(diaChi);
    nguoiDung.dangNhapCuoi = new Date();
    await this.nguoiDungRepo.save(nguoiDung);

    const ve = await this.jwt.signAsync({
      sub: nguoiDung.id,
      tenDangNhap: nguoiDung.tenDangNhap,
      vaiTro: nguoiDung.vaiTro,
    });

    return { ve, nguoiDung: this.rutGon(nguoiDung) };
  }

  async timTheoId(id: number) {
    const nguoiDung = await this.nguoiDungRepo.findOne({ where: { id, hoatDong: true } });
    return nguoiDung ? this.rutGon(nguoiDung) : null;
  }

  /** Bỏ mật khẩu trước khi trả về cho trình duyệt */
  private rutGon(nd: NguoiDung) {
    return {
      id: nd.id,
      tenDangNhap: nd.tenDangNhap,
      hoTen: nd.hoTen,
      vaiTro: nd.vaiTro,
      dangNhapCuoi: nd.dangNhapCuoi,
    };
  }
}
