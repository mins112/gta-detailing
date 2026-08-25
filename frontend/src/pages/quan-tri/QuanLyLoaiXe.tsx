import { useCallback, useEffect, useState } from 'react';
import { apiQuanTri } from '../../lib/apiQuanTri';
import type { LoaiXe } from '../../lib/api';
import { ODong, NutLuu } from '../../components/quan-tri/OForm';

const RONG = { ten: '', thuTu: 0 };

export default function QuanLyLoaiXe() {
  const [ds, setDs] = useState<LoaiXe[]>([]);
  const [bieu, setBieu] = useState(RONG);
  const [dangSua, setDangSua] = useState<number | null>(null);
  const [dangLuu, setDangLuu] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);

  const nap = useCallback(async () => {
    try {
      setDs(await apiQuanTri.dsLoaiXe());
    } catch (e) {
      setLoi((e as Error).message);
    }
  }, []);

  useEffect(() => {
    nap();
  }, [nap]);

  const huy = () => {
    setDangSua(null);
    setBieu(RONG);
  };

  const luu = async (e: React.FormEvent) => {
    e.preventDefault();
    setDangLuu(true);
    setLoi(null);
    try {
      if (dangSua) await apiQuanTri.suaLoaiXe(dangSua, bieu);
      else await apiQuanTri.taoLoaiXe(bieu);
      huy();
      await nap();
    } catch (err) {
      setLoi((err as Error).message);
    } finally {
      setDangLuu(false);
    }
  };

  const xoa = async (lx: LoaiXe) => {
    if (!confirm(`Xoá loại xe "${lx.ten}"? Giá của loại xe này ở mọi dịch vụ cũng mất.`)) return;
    try {
      await apiQuanTri.xoaLoaiXe(lx.id);
      await nap();
    } catch (e) {
      setLoi((e as Error).message);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-display font-extrabold uppercase mb-2">Loại Xe</h1>
      <p className="text-white/40 font-sans text-sm mb-6">
        Mỗi loại xe là một cột trong bảng giá (Sedan, SUV, MVP...). Thứ tự nhỏ hiện trước.
      </p>

      <form onSubmit={luu} className="border border-white/10 bg-asphalt/30 p-6 mb-10 space-y-5">
        <h2 className="text-lg font-display font-bold uppercase text-neon-pink">
          {dangSua ? 'Sửa loại xe' : 'Thêm loại xe mới'}
        </h2>
        {loi && <p className="text-neon-pink text-sm">{loi}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <ODong nhan="Tên loại xe" ten="ten" giaTri={bieu.ten}
            doi={(v) => setBieu((c) => ({ ...c, ten: String(v) }))} batBuoc goiY="Sedan" />
          <ODong nhan="Thứ tự" ten="thuTu" giaTri={String(bieu.thuTu)}
            doi={(v) => setBieu((c) => ({ ...c, thuTu: Number(v) || 0 }))} />
        </div>

        <div className="flex gap-4">
          <NutLuu dangLuu={dangLuu} nhan={dangSua ? 'Cập nhật' : 'Thêm mới'} />
          {dangSua && (
            <button type="button" onClick={huy}
              className="border border-white/20 text-white/60 font-display uppercase tracking-widest px-8 py-3 hover:text-white transition-colors">
              Huỷ
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {ds.map((lx) => (
          <div key={lx.id} className="border border-white/10 bg-asphalt/30 p-5 flex items-center gap-4">
            <span className="text-white/30 font-display w-8">{lx.thuTu}</span>
            <strong className="flex-grow text-lg font-display uppercase text-white">{lx.ten}</strong>
            <button onClick={() => { setDangSua(lx.id); setBieu({ ten: lx.ten, thuTu: lx.thuTu ?? 0 }); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="border border-white/20 px-4 py-2 text-sm hover:border-neon-pink hover:text-neon-pink transition-colors">
              Sửa
            </button>
            <button onClick={() => xoa(lx)}
              className="border border-white/20 px-4 py-2 text-sm text-white/50 hover:border-neon-pink hover:text-neon-pink transition-colors">
              Xoá
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
