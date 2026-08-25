import { IsBoolean, IsInt, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class TaoDichVuDto {
  @IsString({ message: 'Vui lòng nhập tiêu đề gói dịch vụ' })
  @Length(2, 300, { message: 'Tiêu đề từ 2 đến 300 ký tự' })
  tieuDe: string;

  @IsOptional() @IsString() @MaxLength(300)
  slug?: string;

  @IsOptional() @IsString() @MaxLength(5000)
  moTaNgan?: string;

  @IsOptional() @IsString()
  noiDung?: string;

  @IsOptional() @IsString() @MaxLength(512)
  anh?: string;

  @IsOptional() @IsInt({ message: 'Danh mục không hợp lệ' })
  danhMucId?: number | null;

  @IsOptional() @IsString() @MaxLength(100)
  thoiGian?: string;

  @IsOptional() @IsString() @MaxLength(100)
  baoHanh?: string;

  @IsOptional() @IsInt()
  thuTu?: number;

  @IsOptional() @IsBoolean()
  hienThi?: boolean;
}

export class SuaDichVuDto extends TaoDichVuDto {
  @IsOptional()
  @IsString()
  @Length(2, 300)
  declare tieuDe: string;
}
