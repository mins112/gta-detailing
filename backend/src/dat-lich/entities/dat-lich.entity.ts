import {
  Column, CreateDateColumn, Entity, JoinColumn, ManyToOne,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { DichVu } from '../../dich-vu/entities/dich-vu.entity';

export type TrangThaiDatLich = 'moi' | 'da_goi' | 'hoan_thanh' | 'huy';

/** Đơn đặt lịch — thay cho post type `customer_info` của WordPress */
@Entity('dat_lich')
export class DatLich {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 200 })
  hoTen: string;

  @Column({ length: 30 })
  soDienThoai: string;

  @Column({ length: 200 })
  dongXe: string;

  @Column({ type: 'int', nullable: true })
  dichVuId: number | null;

  @ManyToOne(() => DichVu, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'dichVuId' })
  dichVu: DichVu | null;

  /** Chép lại tên gói lúc đặt, để sau này đổi tên gói vẫn tra được đơn cũ */
  @Column({ length: 300, default: 'Tư Vấn Riêng' })
  tenDichVu: string;

  @Column({ type: 'text', nullable: true })
  ghiChu: string | null;

  @Column({
    type: 'enum',
    enum: ['moi', 'da_goi', 'hoan_thanh', 'huy'],
    default: 'moi',
  })
  trangThai: TrangThaiDatLich;

  @CreateDateColumn()
  taoLuc: Date;

  @UpdateDateColumn()
  suaLuc: Date;
}
