import {
  Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn,
} from 'typeorm';

/** Tài khoản đăng nhập khu quản trị */
@Entity('nguoi_dung')
export class NguoiDung {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, unique: true })
  tenDangNhap: string;

  /** Mật khẩu đã băm bằng bcrypt — không bao giờ lưu dạng thô */
  @Column({ length: 255 })
  matKhauMaHoa: string;

  @Column({ length: 200 })
  hoTen: string;

  @Column({ length: 30, default: 'admin' })
  vaiTro: string;

  @Column({ default: true })
  hoatDong: boolean;

  @Column({ type: 'datetime', nullable: true })
  dangNhapCuoi: Date | null;

  @CreateDateColumn()
  taoLuc: Date;

  @UpdateDateColumn()
  suaLuc: Date;
}
