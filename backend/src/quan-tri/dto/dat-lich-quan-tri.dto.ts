import { IsIn, IsOptional, IsString } from 'class-validator';

const TRANG_THAI = ['moi', 'da_goi', 'hoan_thanh', 'huy'] as const;

export class SuaTrangThaiDto {
  @IsIn(TRANG_THAI, { message: 'Trạng thái không hợp lệ' })
  trangThai: (typeof TRANG_THAI)[number];
}

export class LocDatLichDto {
  @IsOptional()
  @IsIn(TRANG_THAI, { message: 'Trạng thái không hợp lệ' })
  trangThai?: (typeof TRANG_THAI)[number];

  @IsOptional()
  @IsString()
  tuKhoa?: string;
}
