import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, OneToMany,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { DanhMucDichVu } from './danh-muc.entity';
import { GiaDichVu } from './gia-dich-vu.entity';
import { AnhTruocSau } from './anh-truoc-sau.entity';
import { VideoDichVu } from './video-dich-vu.entity';

/** Gói dịch vụ — thay cho post type `car_service` của WordPress */
@Entity('dich_vu')
export class DichVu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 300 })
  tieuDe: string;

  @Column({ length: 300, unique: true })
  slug: string;

  /** Đoạn tóm tắt hiện trong thẻ danh sách */
  @Column({ type: 'text', nullable: true })
  moTaNgan: string | null;

  /** Nội dung chi tiết (cho phép HTML) */
  @Column({ type: 'longtext', nullable: true })
  noiDung: string | null;

  @Column({ type: 'varchar', length: 512, nullable: true })
  anh: string | null;

  @Column({ type: 'int', nullable: true })
  danhMucId: number | null;

  @ManyToOne(() => DanhMucDichVu, (dm) => dm.dichVus, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'danhMucId' })
  danhMuc: DanhMucDichVu | null;

  @Column({ length: 100, default: 'Liên hệ' })
  thoiGian: string;

  @Column({ length: 100, default: 'GTA Standard' })
  baoHanh: string;

  @Column({ default: 0 })
  thuTu: number;

  @Column({ default: true })
  hienThi: boolean;

  /** Giá theo từng loại xe (Sedan/SUV/MVP...) */
  @OneToMany(() => GiaDichVu, (g) => g.dichVu, { cascade: true })
  gia: GiaDichVu[];

  /** Các cặp ảnh trước — sau */
  @OneToMany(() => AnhTruocSau, (a) => a.dichVu, { cascade: true })
  anhTruocSau: AnhTruocSau[];

  /** Video giới thiệu (YouTube/TikTok) */
  @OneToMany(() => VideoDichVu, (v) => v.dichVu, { cascade: true })
  video: VideoDichVu[];

  @CreateDateColumn()
  taoLuc: Date;

  @UpdateDateColumn()
  suaLuc: Date;
}
