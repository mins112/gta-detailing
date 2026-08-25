import {
  IsArray, IsBoolean, IsInt, IsOptional, IsString, Length, MaxLength, ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

/** Một dòng giá: dịch vụ này với loại xe `loaiXeId` giá bao nhiêu (trống = Liên hệ) */
export class GiaTheoLoaiXeDto {
  @IsInt({ message: 'Loại xe không hợp lệ' })
  loaiXeId: number;

  @IsOptional() @IsInt({ message: 'Giá phải là số' })
  gia?: number | null;
}

/** Một cặp ảnh trước — sau */
export class CapAnhTruocSauDto {
  @IsString() @MaxLength(512)
  anhTruoc: string;

  @IsString() @MaxLength(512)
  anhSau: string;

  @IsOptional() @IsString() @MaxLength(300)
  moTa?: string;

  @IsOptional() @IsInt()
  thuTu?: number;
}

/** Một video (link gốc YouTube/TikTok) */
export class VideoDto {
  @IsString() @MaxLength(512)
  url: string;

  @IsOptional() @IsInt()
  thuTu?: number;
}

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

  /** Giá theo từng loại xe; gửi lên để lưu lại toàn bộ bảng giá của dịch vụ này */
  @IsOptional() @IsArray()
  @ValidateNested({ each: true })
  @Type(() => GiaTheoLoaiXeDto)
  gia?: GiaTheoLoaiXeDto[];

  /** Danh sách cặp ảnh trước — sau (gửi lên là thay toàn bộ) */
  @IsOptional() @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CapAnhTruocSauDto)
  anhTruocSau?: CapAnhTruocSauDto[];

  /** Danh sách video (gửi lên là thay toàn bộ) */
  @IsOptional() @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VideoDto)
  video?: VideoDto[];
}

export class SuaDichVuDto extends TaoDichVuDto {
  @IsOptional()
  @IsString()
  @Length(2, 300)
  declare tieuDe: string;
}
