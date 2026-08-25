import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { AppModule } from '../app.module';
import { NguoiDung } from '../nguoi-dung/entities/nguoi-dung.entity';

/**
 * Tạo (hoặc cập nhật mật khẩu) tài khoản quản trị đầu tiên.
 * Đọc ADMIN_USER / ADMIN_PASS / ADMIN_NAME trong file .env — chạy: npm run tao-admin
 */
async function chay() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });
  const cfg = app.get(ConfigService);

  const tenDangNhap = cfg.get<string>('ADMIN_USER')?.trim();
  const matKhau = cfg.get<string>('ADMIN_PASS')?.trim();
  const hoTen = cfg.get<string>('ADMIN_NAME')?.trim() || 'Quản trị viên';

  if (!tenDangNhap || !matKhau) {
    console.error('Thiếu ADMIN_USER hoặc ADMIN_PASS trong file .env');
    await app.close();
    process.exit(1);
  }
  if (matKhau.length < 8) {
    console.error('Mật khẩu phải từ 8 ký tự trở lên.');
    await app.close();
    process.exit(1);
  }

  const repo = app.get(DataSource).getRepository(NguoiDung);

  const matKhauMaHoa = await bcrypt.hash(matKhau, 10);
  const daCo = await repo.findOne({ where: { tenDangNhap } });

  if (daCo) {
    daCo.matKhauMaHoa = matKhauMaHoa;
    daCo.hoTen = hoTen;
    daCo.hoatDong = true;
    await repo.save(daCo);
    console.log(`Đã cập nhật mật khẩu cho tài khoản "${tenDangNhap}".`);
  } else {
    await repo.save(repo.create({ tenDangNhap, matKhauMaHoa, hoTen, vaiTro: 'admin' }));
    console.log(`Đã tạo tài khoản quản trị "${tenDangNhap}".`);
  }

  await app.close();
}

chay().catch((loi) => {
  console.error('Tạo tài khoản thất bại:', loi);
  process.exit(1);
});
