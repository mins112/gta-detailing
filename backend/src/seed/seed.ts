import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import { AppModule } from '../app.module';
import { DanhMucDichVu } from '../dich-vu/entities/danh-muc.entity';
import { DichVu } from '../dich-vu/entities/dich-vu.entity';
import { LoaiXe } from '../dich-vu/entities/loai-xe.entity';
import { GiaDichVu } from '../dich-vu/entities/gia-dich-vu.entity';
import { CauHinh } from '../cau-hinh/entities/cau-hinh.entity';
import { CAU_HINH_MAU, DICH_VU_MAU, LOAI_XE_MAU } from './du-lieu-mau';
import { taoSlug } from '../quan-tri/tao-slug';

/** Nạp lại dữ liệu mẫu theo bảng giá poster. Xoá dịch vụ/loại xe cũ rồi tạo mới. */
async function nap() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['error', 'warn'],
  });
  const ds = app.get(DataSource);

  const loaiXeRepo = ds.getRepository(LoaiXe);
  const dichVuRepo = ds.getRepository(DichVu);
  const giaRepo = ds.getRepository(GiaDichVu);
  const danhMucRepo = ds.getRepository(DanhMucDichVu);
  const cauHinhRepo = ds.getRepository(CauHinh);

  // 1) Dọn dữ liệu cũ: xoá dịch vụ (kéo theo giá), loại xe, danh mục
  await giaRepo.createQueryBuilder().delete().execute();
  await dichVuRepo.createQueryBuilder().delete().execute();
  await loaiXeRepo.createQueryBuilder().delete().execute();
  await danhMucRepo.createQueryBuilder().delete().execute();

  // 2) Tạo loại xe (cột bảng giá)
  const dsLoaiXe: LoaiXe[] = [];
  for (const lx of LOAI_XE_MAU) {
    dsLoaiXe.push(await loaiXeRepo.save(loaiXeRepo.create(lx)));
  }

  // 3) Tạo dịch vụ + giá theo từng loại xe
  let thuTu = 1;
  for (const dv of DICH_VU_MAU) {
    const dichVu = await dichVuRepo.save(
      dichVuRepo.create({ tieuDe: dv.tieuDe, slug: taoSlug(dv.tieuDe), thuTu: thuTu++ }),
    );
    for (let i = 0; i < dsLoaiXe.length; i++) {
      const giaK = dv.giaK[i];
      await giaRepo.save(
        giaRepo.create({
          dichVuId: dichVu.id,
          loaiXeId: dsLoaiXe[i].id,
          gia: giaK ? giaK * 1000 : null,
        }),
      );
    }
  }

  // 4) Cấu hình liên hệ: có rồi thì cập nhật, chưa có thì thêm
  for (const ch of CAU_HINH_MAU) {
    const cu = await cauHinhRepo.findOne({ where: { khoa: ch.khoa } });
    if (cu) {
      cu.giaTri = ch.giaTri;
      await cauHinhRepo.save(cu);
    } else {
      await cauHinhRepo.save(cauHinhRepo.create(ch));
    }
  }

  console.log(
    `Đã nạp: ${dsLoaiXe.length} loại xe, ${DICH_VU_MAU.length} dịch vụ (kèm giá), ${CAU_HINH_MAU.length} cấu hình.`,
  );
  await app.close();
}

nap().catch((loi) => {
  console.error('Nạp dữ liệu mẫu thất bại:', loi);
  process.exit(1);
});
