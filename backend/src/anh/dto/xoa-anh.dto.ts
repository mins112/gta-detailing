import { IsString, Matches } from 'class-validator';

export class XoaAnhDto {
  @IsString({ message: 'Thiếu đường dẫn ảnh' })
  @Matches(/^\/uploads\//, { message: 'Đường dẫn ảnh không hợp lệ' })
  duongDan: string;
}
