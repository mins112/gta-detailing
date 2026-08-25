import { useCallback, useEffect, useState } from 'react';
import {
  apiQuanTri, type DonDatLich as Don, type ThongKeDon, type TrangThaiDon,
} from '../../lib/apiQuanTri';

const NHAN: Record<TrangThaiDon, string> = {
  moi: 'Mới',
  da_goi: 'Đã gọi',
  hoan_thanh: 'Hoàn thành',
  huy: 'Huỷ',
};

const MAU: Record<TrangThaiDon, string> = {
  moi: 'border-neon-pink text-neon-pink',
  da_goi: 'border-white/60 text-white',
  hoan_thanh: 'border-green-400 text-green-400',
  huy: 'border-white/20 text-white/40',
};

export default function DonDatLich() {
  const [dsDon, setDsDon] = useState<Don[]>([]);
  const [thongKe, setThongKe] = useState<ThongKeDon | null>(null);
  const [loc, setLoc] = useState<TrangThaiDon | ''>('');
  const [tuKhoa, setTuKhoa] = useState('');
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState<string | null>(null);

  const nap = useCallback(async () => {
    setDangTai(true);
    setLoi(null);
    try {
      const kq = await apiQuanTri.dsDon({ trangThai: loc || undefined, tuKhoa: tuKhoa || undefined });
      setDsDon(kq.dsDon);
      setThongKe(kq.thongKe);
    } catch (e) {
      setLoi((e as Error).message);
    } finally {
      setDangTai(false);
    }
  }, [loc, tuKhoa]);

  useEffect(() => {
    const hen = setTimeout(nap, tuKhoa ? 400 : 0);
    return () => clearTimeout(hen);
  }, [nap, tuKhoa]);

  const doiTrangThai = async (id: number, trangThai: TrangThaiDon) => {
    await apiQuanTri.doiTrangThaiDon(id, trangThai).catch((e: Error) => setLoi(e.message));
    nap();
  };

  const xoa = async (don: Don) => {
    if (!confirm(`Xoá đơn của "${don.hoTen}"? Không khôi phục lại được.`)) return;
    await apiQuanTri.xoaDon(don.id).catch((e: Error) => setLoi(e.message));
    nap();
  };

  return (
    <div>
      <h1 className="text-3xl font-display font-extrabold uppercase mb-6">Đơn Đặt Lịch</h1>

      {/* Thống kê nhanh */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        {(['tong', 'moi', 'da_goi', 'hoan_thanh', 'huy'] as const).map((k) => (
          <div key={k} className="border border-white/10 bg-asphalt/30 p-4">
            <div className="text-2xl font-display font-extrabold text-white">
              {thongKe ? thongKe[k as keyof ThongKeDon] : '–'}
            </div>
            <div className="text-[11px] uppercase tracking-widest text-white/40 font-display mt-1">
              {k === 'tong' ? 'Tổng' : NHAN[k as TrangThaiDon]}
            </div>
          </div>
        ))}
      </div>

      {/* Bộ lọc */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          value={tuKhoa}
          onChange={(e) => setTuKhoa(e.target.value)}
          placeholder="Tìm theo tên hoặc số điện thoại..."
          className="bg-asphalt border border-white/10 px-4 py-2 text-white font-sans focus:border-neon-pink outline-none min-w-[260px]"
        />
        <select
          value={loc}
          onChange={(e) => setLoc(e.target.value as TrangThaiDon | '')}
          className="bg-asphalt border border-white/10 px-4 py-2 text-white font-sans focus:border-neon-pink outline-none"
        >
          <option value="">Tất cả trạng thái</option>
          {(Object.keys(NHAN) as TrangThaiDon[]).map((t) => (
            <option key={t} value={t}>{NHAN[t]}</option>
          ))}
        </select>
      </div>

      {loi && <p className="text-neon-pink mb-4">{loi}</p>}
      {dangTai && <p className="text-white/40">Đang tải...</p>}
      {!dangTai && dsDon.length === 0 && (
        <p className="text-white/40 italic">Chưa có đơn đặt lịch nào.</p>
      )}

      <div className="space-y-3">
        {dsDon.map((don) => (
          <div
            key={don.id}
            className="border border-white/10 bg-asphalt/30 p-5 flex flex-col lg:flex-row lg:items-center gap-4"
          >
            <div className="flex-grow">
              <div className="flex items-center gap-3 flex-wrap mb-1">
                <strong className="text-lg text-white font-display uppercase">{don.hoTen}</strong>
                <span className={`text-[11px] uppercase tracking-widest border px-2 py-0.5 font-display ${MAU[don.trangThai]}`}>
                  {NHAN[don.trangThai]}
                </span>
              </div>
              <p className="text-sm text-white/60 font-sans">
                {don.soDienThoai} · {don.dongXe} · {don.tenDichVu}
              </p>
              {don.ghiChu && <p className="text-sm text-white/40 mt-2 italic">{don.ghiChu}</p>}
              <p className="text-[11px] text-white/30 mt-2 uppercase tracking-widest">
                {new Date(don.taoLuc).toLocaleString('vi-VN')}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <select
                value={don.trangThai}
                onChange={(e) => doiTrangThai(don.id, e.target.value as TrangThaiDon)}
                className="bg-midnight border border-white/20 px-3 py-2 text-sm text-white focus:border-neon-pink outline-none"
              >
                {(Object.keys(NHAN) as TrangThaiDon[]).map((t) => (
                  <option key={t} value={t}>{NHAN[t]}</option>
                ))}
              </select>
              <button
                onClick={() => xoa(don)}
                className="border border-white/20 px-3 py-2 text-sm text-white/50 hover:border-neon-pink hover:text-neon-pink transition-colors"
              >
                Xoá
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
