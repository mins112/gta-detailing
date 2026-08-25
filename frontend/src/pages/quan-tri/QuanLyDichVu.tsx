import { useCallback, useEffect, useState } from 'react';
import { apiQuanTri } from '../../lib/apiQuanTri';
import type { DanhMuc, DichVu } from '../../lib/api';
import { ODanhDau, OChon, ODong, ONhieuDong, NutLuu } from '../../components/quan-tri/OForm';
import OAnh from '../../components/quan-tri/OAnh';

const RONG = {
  tieuDe: '', moTaNgan: '', noiDung: '', anh: '',
  danhMucId: '', thoiGian: 'Liên hệ', baoHanh: 'GTA Standard', thuTu: 0, hienThi: true,
};
type Bieu = typeof RONG;

export default function QuanLyDichVu() {
  const [ds, setDs] = useState<DichVu[]>([]);
  const [dsDanhMuc, setDsDanhMuc] = useState<DanhMuc[]>([]);
  const [dangSua, setDangSua] = useState<number | null>(null);
  const [bieu, setBieu] = useState<Bieu>(RONG);
  const [dangLuu, setDangLuu] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);

  const nap = useCallback(async () => {
    try {
      const [goi, danhMuc] = await Promise.all([apiQuanTri.dsDichVu(), apiQuanTri.dsDanhMuc()]);
      setDs(goi);
      setDsDanhMuc(danhMuc);
    } catch (e) {
      setLoi((e as Error).message);
    }
  }, []);

  useEffect(() => {
    nap();
  }, [nap]);

  const doi = (khoa: keyof Bieu) => (giaTri: string | number | boolean) =>
    setBieu((cu) => ({ ...cu, [khoa]: giaTri }));

  const batDauSua = (dv: DichVu) => {
    setDangSua(dv.id);
    setBieu({
      tieuDe: dv.tieuDe,
      moTaNgan: dv.moTaNgan ?? '',
      noiDung: dv.noiDung ?? '',
      anh: dv.anh ?? '',
      danhMucId: dv.danhMuc ? String(dv.danhMuc.id) : '',
      thoiGian: dv.thoiGian,
      baoHanh: dv.baoHanh,
      thuTu: (dv as DichVu & { thuTu?: number }).thuTu ?? 0,
      hienThi: (dv as DichVu & { hienThi?: boolean }).hienThi ?? true,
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
    const duLieu = { ...bieu, danhMucId: bieu.danhMucId ? Number(bieu.danhMucId) : null };
    try {
      if (dangSua) await apiQuanTri.suaDichVu(dangSua, duLieu);
      else await apiQuanTri.taoDichVu(duLieu);
      huy();
      await nap();
    } catch (err) {
      setLoi((err as Error).message);
    } finally {
      setDangLuu(false);
    }
  };

  const xoa = async (dv: DichVu) => {
    if (!confirm(`Xoá gói "${dv.tieuDe}"? Không khôi phục lại được.`)) return;
    try {
      await apiQuanTri.xoaDichVu(dv.id);
      await nap();
    } catch (e) {
      setLoi((e as Error).message);
    }
  };

  const luaChonDanhMuc = [
    { giaTri: '', nhan: '— Không thuộc danh mục nào —' },
    ...dsDanhMuc.map((dm) => ({ giaTri: String(dm.id), nhan: dm.ten })),
  ];

  return (
    <div>
      <h1 className="text-3xl font-display font-extrabold uppercase mb-6">Gói Dịch Vụ</h1>

      <form onSubmit={luu} className="border border-white/10 bg-asphalt/30 p-6 mb-10 space-y-5">
        <h2 className="text-lg font-display font-bold uppercase text-neon-pink">
          {dangSua ? 'Sửa gói dịch vụ' : 'Thêm gói dịch vụ mới'}
        </h2>

        {loi && <p className="text-neon-pink text-sm">{loi}</p>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <ODong nhan="Tiêu đề" ten="tieuDe" giaTri={bieu.tieuDe} doi={doi('tieuDe')} batBuoc goiY="Ceramic Toàn Thân 5 Năm" />
          <OChon nhan="Danh mục" ten="danhMucId" giaTri={bieu.danhMucId} doi={doi('danhMucId')} luaChon={luaChonDanhMuc} />
          <ODong nhan="Thời gian" ten="thoiGian" giaTri={bieu.thoiGian} doi={doi('thoiGian')} />
          <ODong nhan="Bảo hành" ten="baoHanh" giaTri={bieu.baoHanh} doi={doi('baoHanh')} />
          <ODong nhan="Thứ tự" ten="thuTu" giaTri={String(bieu.thuTu)} doi={(v) => doi('thuTu')(Number(v) || 0)} />
        </div>

        <OAnh nhan="Ảnh gói dịch vụ" giaTri={bieu.anh} doi={doi('anh')} />

        <ONhieuDong nhan="Mô tả ngắn (hiện ở thẻ danh sách)" ten="moTaNgan" giaTri={bieu.moTaNgan} doi={doi('moTaNgan')} />
        <ONhieuDong nhan="Nội dung chi tiết (cho phép thẻ HTML)" ten="noiDung" giaTri={bieu.noiDung} doi={doi('noiDung')} cao={160} />

        <ODanhDau nhan="Hiện trên web" giaTri={bieu.hienThi} doi={doi('hienThi')} />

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
        {ds.map((dv) => (
          <div key={dv.id} className="border border-white/10 bg-asphalt/30 p-5 flex flex-wrap items-center gap-4">
            {dv.anh && <img src={dv.anh} alt="" className="w-20 h-14 object-cover border border-white/10" />}
            <div className="flex-grow min-w-[200px]">
              <strong className="text-lg font-display uppercase text-white">{dv.tieuDe}</strong>
              <p className="text-sm text-white/40 font-sans">
                /{dv.slug} · {dv.danhMuc?.ten ?? 'Chưa có danh mục'} · {dv.thoiGian} · BH {dv.baoHanh}
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => batDauSua(dv)} className="border border-white/20 px-4 py-2 text-sm hover:border-neon-pink hover:text-neon-pink transition-colors">
                Sửa
              </button>
              <button onClick={() => xoa(dv)} className="border border-white/20 px-4 py-2 text-sm text-white/50 hover:border-neon-pink hover:text-neon-pink transition-colors">
                Xoá
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
