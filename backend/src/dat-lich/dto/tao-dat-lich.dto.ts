import {
  IsInt, IsOptional, IsString, Length, Matches, MaxLength,
} from 'class-validator';

export class TaoDatLichDto {
  @IsString({ message: 'Vui lòng nhập họ tên' })
  @Length(2, 200, { message: 'Họ tên từ 2 đến 200 ký tự' })
  hoTen: string;

  @IsString({ message: 'Vui lòng nhập số điện thoại' })
  @Matches(/^[0-9+\s().-]{8,20}$/, { message: 'Số điện thoại không hợp lệ' })
  soDienThoai: string;

  @IsString({ message: 'Vui lòng nhập dòng xe' })
  @Length(1, 200, { message: 'Dòng xe tối đa 200 ký tự' })
  dongXe: string;

  @IsOptional()
  @IsInt({ message: 'Gói dịch vụ không hợp lệ' })
  dichVuId?: number | null;

  @IsOptional()
  @IsString()
  @MaxLength(2000, { message: 'Ghi chú tối đa 2000 ký tự' })
  ghiChu?: string;
}
