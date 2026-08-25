import {
  Column, CreateDateColumn, Entity, OneToMany,
  PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';
import { GiaDichVu } from './gia-dich-vu.entity';

/** Loại xe — làm các CỘT của bảng giá (Sedan, SUV, MVP...). Thêm/bớt tuỳ ý. */
@Entity('loai_xe')
export class LoaiXe {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  ten: string;

  @Column({ default: 0 })
  thuTu: number;

  @Column({ default: true })
  hienThi: boolean;

  @OneToMany(() => GiaDichVu, (g) => g.loaiXe)
  gia: GiaDichVu[];

  @CreateDateColumn()
  taoLuc: Date;

  @UpdateDateColumn()
  suaLuc: Date;
}
