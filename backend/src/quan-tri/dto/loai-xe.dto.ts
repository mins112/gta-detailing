import { IsBoolean, IsInt, IsOptional, IsString, Length } from 'class-validator';

export class TaoLoaiXeDto {
  @IsString({ message: 'Vui lòng nhập tên loại xe' })
  @Length(1, 100, { message: 'Tên loại xe từ 1 đến 100 ký tự' })
  ten: string;

  @IsOptional() @IsInt()
  thuTu?: number;

  @IsOptional() @IsBoolean()
  hienThi?: boolean;
}

export class SuaLoaiXeDto extends TaoLoaiXeDto {
  @IsOptional() @IsString() @Length(1, 100)
  declare ten: string;
}
