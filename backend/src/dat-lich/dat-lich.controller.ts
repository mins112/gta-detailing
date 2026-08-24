import { Body, Controller, Post } from '@nestjs/common';
import { DatLichService } from './dat-lich.service';
import { TaoDatLichDto } from './dto/tao-dat-lich.dto';

@Controller('dat-lich')
export class DatLichController {
  constructor(private readonly datLichService: DatLichService) {}

  /** Khách gửi đơn đặt lịch từ modal trên web */
  @Post()
  tao(@Body() dto: TaoDatLichDto) {
    return this.datLichService.tao(dto);
  }
}
