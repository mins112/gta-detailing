import {
  Column, CreateDateColumn, Entity, OneToMany,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { DichVu } from './dich-vu.entity';

/** Danh mục dịch vụ — thay cho taxonomy `car_service_category` của WordPress */
@Entity('danh_muc_dich_vu')
export class DanhMucDichVu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  ten: string;

  /** Đường dẫn thân thiện, ví dụ: phu-ceramic */
  @Column({ length: 200, unique: true })
  slug: string;

  @Column({ type: 'text', nullable: true })
  moTa: string | null;

  /** Ảnh đại diện danh mục (icon dịch vụ trong bản WordPress) */
  @Column({ type: 'varchar', length: 512, nullable: true })
  anh: string | null;

  /** Ví dụ: "2 giờ" */
  @Column({ type: 'varchar', length: 100, nullable: true })
  thoiGian: string | null;

  /** Ví dụ: "500,000 VND" */
  @Column({ type: 'varchar', length: 100, nullable: true })
  giaTu: string | null;

  @Column({ default: 0 })
  thuTu: number;

  @Column({ default: true })
  hienThi: boolean;

  @OneToMany(() => DichVu, (dv) => dv.danhMuc)
  dichVus: DichVu[];

  @CreateDateColumn()
  taoLuc: Date;

  @UpdateDateColumn()
  suaLuc: Date;
}
