import { useCallback, useEffect, useState } from 'react';
import { apiQuanTri } from '../../lib/apiQuanTri';
import type { DanhMuc } from '../../lib/api';
import { ODanhDau, ODong, ONhieuDong, NutLuu } from '../../components/quan-tri/OForm';
import OAnh from '../../components/quan-tri/OAnh';

const RONG = { ten: '', moTa: '', anh: '', thoiGian: '', giaTu: '', thuTu: 0, hienThi: true };
type Bieu = typeof RONG;

export default function QuanLyDanhMuc() {
  const [ds, setDs] = useState<DanhMuc[]>([]);
  const [dangSua, setDangSua] = useState<number | null>(null);
  const [bieu, setBieu] = useState<Bieu>(RONG);
  const [dangLuu, setDangLuu] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);

  const nap = useCallback(async () => {
    try {
      setDs(await apiQuanTri.dsDanhMuc());
    } catch (e) {
      setLoi((e as Error).message);
    }
  }, []);

  useEffect(() => {
    nap();
  }, [nap]);

  const doi = (khoa: keyof Bieu) => (giaTri: string | number | boolean) =>
    setBieu((cu) => ({ ...cu, [khoa]: giaTri }));

  const batDauSua = (dm: DanhMuc) => {
    setDangSua(dm.id);
    setBieu({
      ten: dm.ten,
      moTa: dm.moTa ?? '',
      anh: dm.anh ?? '',
      thoiGian: dm.thoiGian ?? '',
      giaTu: dm.giaTu ?? '',
      thuTu: (dm as DanhMuc & { thuTu?: number }).thuTu ?? 0,
      hienThi: (dm as DanhMuc & { hienThi?: boolean }).hienThi ?? true,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const huy = () => {
    setDangSua(null);
    setBieu(RONG);
  };

  const luu = async (e: React.FormEvent) => {
    e.preventDefault();
    setDangLuu(true);
    setLoi(null);
    try {
      if (dangSua) await apiQuanTri.suaDanhMuc(dangSua, bieu);
      else await apiQuanTri.taoDanhMuc(bieu);
      huy();
      await nap();
    } catch (err) {
      setLoi((err as Error).message);
    } finally {
      setDangLuu(false);
    }
  };

  const xoa = async (dm: DanhMuc) => {
    if (!confirm(`Xoá danh mục "${dm.ten}"? Các gói bên trong sẽ không còn thuộc danh mục nào.`)) return;
    try {
      await apiQuanTri.xoaDanhMuc(dm.id);
      await nap();
    } catch (e) {
      setLoi((e as Error).message);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-display font-extrabold uppercase mb-6">Danh Mục Dịch Vụ</h1>

      <form onSubmit={luu} className="border border-white/10 bg-asphalt/30 p-6 mb-10 space-y-5">
        <h2 className="text-lg font-display font-bold uppercase text-neon-pink">
          {dangSua ? 'Sửa danh mục' : 'Thêm danh mục mới'}
        </h2>

        {loi && <p className="text-neon-pink text-sm">{loi}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ODong nhan="Tên danh mục" ten="ten" giaTri={bieu.ten} doi={doi('ten')} batBuoc goiY="Phủ Ceramic" />
          <ODong nhan="Thời gian" ten="thoiGian" giaTri={bieu.thoiGian} doi={doi('thoiGian')} goiY="2 giờ" />
          <ODong nhan="Giá từ" ten="giaTu" giaTri={bieu.giaTu} doi={doi('giaTu')} goiY="500,000 VND" />
        </div>

        <OAnh nhan="Ảnh danh mục" giaTri={bieu.anh} doi={doi('anh')} />

        <ONhieuDong nhan="Mô tả" ten="moTa" giaTri={bieu.moTa} doi={doi('moTa')} />

        <div className="flex flex-wrap items-center gap-6">
          <ODong nhan="Thứ tự" ten="thuTu" giaTri={String(bieu.thuTu)} doi={(v) => doi('thuTu')(Number(v) || 0)} />
          <ODanhDau nhan="Hiện trên web" giaTri={bieu.hienThi} doi={doi('hienThi')} />
        </div>

        <div className="flex gap-4">
          <NutLuu dangLuu={dangLuu} nhan={dangSua ? 'Cập nhật' : 'Thêm mới'} />
          {dangSua && (
            <button
              type="button"
              onClick={huy}
              className="border border-white/20 text-white/60 font-display uppercase tracking-widest px-8 py-3 hover:text-white transition-colors"
            >
              Huỷ
            </button>
          )}
        </div>
      </form>

      <div className="space-y-3">
        {ds.map((dm) => (
          <div key={dm.id} className="border border-white/10 bg-asphalt/30 p-5 flex flex-wrap items-center gap-4">
            {dm.anh && <img src={dm.anh} alt="" className="w-20 h-14 object-cover border border-white/10" />}
            <div className="flex-grow min-w-[200px]">
              <strong className="text-lg font-display uppercase text-white">{dm.ten}</strong>
              <p className="text-sm text-white/40 font-sans">
                /{dm.slug} · {dm.soDichVu ?? 0} gói · {dm.thoiGian || '—'} · {dm.giaTu || '—'}
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => batDauSua(dm)} className="border border-white/20 px-4 py-2 text-sm hover:border-neon-pink hover:text-neon-pink transition-colors">
                Sửa
              </button>
              <button onClick={() => xoa(dm)} className="border border-white/20 px-4 py-2 text-sm text-white/50 hover:border-neon-pink hover:text-neon-pink transition-colors">
                Xoá
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
