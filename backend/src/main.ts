import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { THU_MUC_ANH } from './anh/anh.service';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Ảnh đã tải lên xem được tại /uploads/...
  app.useStaticAssets(THU_MUC_ANH, { prefix: '/uploads/' });

  // Đọc cookie chứa vé đăng nhập
  app.use(cookieParser());

  // Mọi đường dẫn API đều bắt đầu bằng /api
  app.setGlobalPrefix('api');

  // Cho phép frontend gọi sang
  app.enableCors({
    origin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(','),
    credentials: true,
  });

  // Tự kiểm tra dữ liệu gửi lên theo khai báo trong DTO
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, transform: true }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
