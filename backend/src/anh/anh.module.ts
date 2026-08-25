import { Module } from '@nestjs/common';
import { AuthModule } from '../auth/auth.module';
import { AnhController } from './anh.controller';
import { AnhService } from './anh.service';

@Module({
  imports: [AuthModule],
  controllers: [AnhController],
  providers: [AnhService],
})
export class AnhModule {}
