import {
  Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn,
} from 'typeorm';
import { DichVu } from './dich-vu.entity';

/** Video giới thiệu dịch vụ — lưu link gốc (YouTube/TikTok), nhúng tính khi đọc */
@Entity('video_dich_vu')
export class VideoDichVu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  dichVuId: number;

  /** Link gốc người dùng dán vào (youtube.com, youtu.be, tiktok.com...) */
  @Column({ length: 512 })
  url: string;

  @Column({ default: 0 })
  thuTu: number;

  @ManyToOne(() => DichVu, (dv) => dv.video, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'dichVuId' })
  dichVu: DichVu;
}
