import {
  Body, Controller, Delete, Post, UploadedFile, UseGuards, UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AnhService } from './anh.service';
import { XoaAnhDto } from './dto/xoa-anh.dto';

const DUNG_LUONG_TOI_DA = 10 * 1024 * 1024; // 10 MB

@Controller('quan-tri/anh')
@UseGuards(JwtAuthGuard)
export class AnhController {
  constructor(private readonly anhService: AnhService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('tep', {
      storage: memoryStorage(),
      limits: { fileSize: DUNG_LUONG_TOI_DA, files: 1 },
    }),
  )
  tai(@UploadedFile() tep: Express.Multer.File) {
    return this.anhService.luu(tep);
  }

  @Delete()
  xoa(@Body() dto: XoaAnhDto) {
    return this.anhService.xoa(dto.duongDan);
  }
}
