import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { DichVuModule } from './dich-vu/dich-vu.module';
import { DatLichModule } from './dat-lich/dat-lich.module';
import { CauHinhModule } from './cau-hinh/cau-hinh.module';
import { NguoiDungModule } from './nguoi-dung/nguoi-dung.module';
import { AuthModule } from './auth/auth.module';
import { QuanTriModule } from './quan-tri/quan-tri.module';
import { AnhModule } from './anh/anh.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService): TypeOrmModuleOptions => ({
        type: 'mysql',
        host: cfg.get<string>('DB_HOST') ?? 'localhost',
        port: Number(cfg.get<string>('DB_PORT') ?? 3306),
        username: cfg.get<string>('DB_USER') ?? 'root',
        password: cfg.get<string>('DB_PASS') ?? '',
        database: cfg.get<string>('DB_NAME') ?? 'gta_detailing',
        autoLoadEntities: true,
        // Chỉ bật khi phát triển; khi lên thật dùng migration
        synchronize: cfg.get<string>('DB_SYNC') === 'true',
        charset: 'utf8mb4',
        timezone: '+07:00',
      }),
    }),
    DichVuModule,
    DatLichModule,
    CauHinhModule,
    NguoiDungModule,
    AuthModule,
    QuanTriModule,
    AnhModule,
  ],
})
export class AppModule {}
