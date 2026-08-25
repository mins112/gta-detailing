import {
  Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn,
} from 'typeorm';
import { DichVu } from './dich-vu.entity';

/** Một cặp ảnh trước — sau của một dịch vụ */
@Entity('anh_truoc_sau')
export class AnhTruocSau {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  dichVuId: number;

  @Column({ length: 512 })
  anhTruoc: string;

  @Column({ length: 512 })
  anhSau: string;

  @Column({ type: 'varchar', length: 300, nullable: true })
  moTa: string | null;

  @Column({ default: 0 })
  thuTu: number;

  @ManyToOne(() => DichVu, (dv) => dv.anhTruocSau, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'dichVuId' })
  dichVu: DichVu;
}
