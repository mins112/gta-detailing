import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { NguoiDungModule } from '../nguoi-dung/nguoi-dung.module';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { ChanDoMatKhau } from './chan-do-mat-khau';
import { JwtAuthGuard } from './jwt-auth.guard';
import { doiThoiHanRaGiay } from './doi-thoi-han';

@Module({
  imports: [
    NguoiDungModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        secret: cfg.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: doiThoiHanRaGiay(cfg.get<string>('JWT_TTL') ?? '7d'),
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, ChanDoMatKhau, JwtAuthGuard],
  exports: [AuthService, JwtAuthGuard, JwtModule],
})
export class AuthModule {}
