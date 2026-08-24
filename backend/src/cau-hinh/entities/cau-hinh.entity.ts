import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';

/** Cấu hình chung: số điện thoại, địa chỉ, liên kết mạng xã hội… */
@Entity('cau_hinh')
export class CauHinh {
  @PrimaryColumn({ length: 100 })
  khoa: string;

  @Column({ type: 'text', nullable: true })
  giaTri: string | null;

  @Column({ type: 'varchar', length: 300, nullable: true })
  moTa: string | null;

  @UpdateDateColumn()
  suaLuc: Date;
}
