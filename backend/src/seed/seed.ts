import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from '../app.module';
import { DanhMucDichVu } from '../dich-vu/entities/danh-muc.entity';
import { DichVu } from '../dich-vu/entities/dich-vu.entity';
import { CauHinh } from '../cau-hinh/entities/cau-hinh.entity';
import { CAU_HINH_MAU, DANH_MUC_MAU, DICH_VU_MAU } from './du-lieu-mau';

/** Nạp dữ liệu mẫu. Chạy lại nhiều lần vẫn an toàn: có rồi thì bỏ qua. */
async function nap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });
  const ds = app.get(DataSource);

  const danhMucRepo = ds.getRepository(DanhMucDichVu);
  const dichVuRepo = ds.getRepository(DichVu);
  const cauHinhRepo = ds.getRepository(CauHinh);

  let themDanhMuc = 0;
  for (const dm of DANH_MUC_MAU) {
    const daCo = await danhMucRepo.findOne({ where: { slug: dm.slug } });
    if (daCo) continue;
    await danhMucRepo.save(danhMucRepo.create(dm));
    themDanhMuc++;
  }

  let themDichVu = 0;
  for (const { slugDanhMuc, ...dv } of DICH_VU_MAU) {
    const daCo = await dichVuRepo.findOne({ where: { slug: dv.slug } });
    if (daCo) continue;
    const danhMuc = await danhMucRepo.findOne({ where: { slug: slugDanhMuc } });
    await dichVuRepo.save(dichVuRepo.create({ ...dv, danhMucId: danhMuc?.id ?? null }));
    themDichVu++;
  }

  let themCauHinh = 0;
  for (const ch of CAU_HINH_MAU) {
    const daCo = await cauHinhRepo.findOne({ where: { khoa: ch.khoa } });
    if (daCo) continue;
    await cauHinhRepo.save(cauHinhRepo.create(ch));
    themCauHinh++;
  }

  console.log(
    `Đã nạp: ${themDanhMuc} danh mục, ${themDichVu} gói dịch vụ, ${themCauHinh} cấu hình.`,
  );
  await app.close();
}

nap().catch((loi) => {
  console.error('Nạp dữ liệu mẫu thất bại:', loi);
  process.exit(1);
});
