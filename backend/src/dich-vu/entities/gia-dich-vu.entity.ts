import {
  Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique,
} from 'typeorm';
import { DichVu } from './dich-vu.entity';
import { LoaiXe } from './loai-xe.entity';

/** Giá của 1 dịch vụ cho 1 loại xe. `gia` để trống nghĩa là "Liên hệ". */
@Entity('gia_dich_vu')
@Unique(['dichVuId', 'loaiXeId'])
export class GiaDichVu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  dichVuId: number;

  @Column({ type: 'int' })
  loaiXeId: number;

  /** Giá tính bằng VNĐ (số nguyên). Trống = chưa có giá → hiện "Liên hệ" */
  @Column({ type: 'int', nullable: true })
  gia: number | null;

  @ManyToOne(() => DichVu, (dv) => dv.gia, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'dichVuId' })
  dichVu: DichVu;

  @ManyToOne(() => LoaiXe, (lx) => lx.gia, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'loaiXeId' })
  loaiXe: LoaiXe;
}
