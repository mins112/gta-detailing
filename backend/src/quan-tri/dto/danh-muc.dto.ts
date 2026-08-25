import { IsBoolean, IsInt, IsOptional, IsString, Length, MaxLength } from 'class-validator';

export class TaoDanhMucDto {
  @IsString({ message: 'Vui lòng nhập tên danh mục' })
  @Length(2, 200, { message: 'Tên danh mục từ 2 đến 200 ký tự' })
  ten: string;

  @IsOptional() @IsString() @MaxLength(200)
  slug?: string;

  @IsOptional() @IsString() @MaxLength(5000)
  moTa?: string;

  @IsOptional() @IsString() @MaxLength(512)
  anh?: string;

  @IsOptional() @IsString() @MaxLength(100)
  thoiGian?: string;

  @IsOptional() @IsString() @MaxLength(100)
  giaTu?: string;

  @IsOptional() @IsInt()
  thuTu?: number;

  @IsOptional() @IsBoolean()
  hienThi?: boolean;
}

export class SuaDanhMucDto extends TaoDanhMucDto {
  @IsOptional()
  @IsString()
  @Length(2, 200)
  declare ten: string;
}
