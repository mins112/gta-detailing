import { IsString, Length } from 'class-validator';

export class DangNhapDto {
  @IsString({ message: 'Vui lòng nhập tên đăng nhập' })
  @Length(3, 100, { message: 'Tên đăng nhập từ 3 đến 100 ký tự' })
  tenDangNhap: string;

  @IsString({ message: 'Vui lòng nhập mật khẩu' })
  @Length(6, 100, { message: 'Mật khẩu từ 6 ký tự trở lên' })
  matKhau: string;
}
