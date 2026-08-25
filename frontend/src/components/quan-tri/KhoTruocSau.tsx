import type { CapAnhTruocSau } from '../../lib/api';
import OAnh from './OAnh';

type Props = { ds: CapAnhTruocSau[]; doi: (ds: CapAnhTruocSau[]) => void };

const NHAN = 'block text-xs font-display font-bold uppercase tracking-widest text-white/50 mb-2';

/** Quản lý các cặp ảnh trước — sau của một dịch vụ */
export default function KhoTruocSau({ ds, doi }: Props) {
  const suaCap = (i: number, phan: Partial<CapAnhTruocSau>) =>
    doi(ds.map((c, idx) => (idx === i ? { ...c, ...phan } : c)));

  const themCap = () => doi([...ds, { anhTruoc: '', anhSau: '', moTa: '' }]);
  const xoaCap = (i: number) => doi(ds.filter((_, idx) => idx !== i));

  return (
    <div>
      <label className={NHAN}>Ảnh trước — sau</label>

      <div className="space-y-6">
        {ds.map((c, i) => (
          <div key={i} className="border border-white/10 bg-midnight p-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-display uppercase tracking-widest text-white/60">
                Cặp {i + 1}
              </span>
              <button
                type="button"
                onClick={() => xoaCap(i)}
                className="text-xs font-display uppercase tracking-widest text-white/40 hover:text-neon-pink transition-colors"
              >
                Xoá cặp
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <OAnh nhan="Ảnh TRƯỚC" giaTri={c.anhTruoc} doi={(v) => suaCap(i, { anhTruoc: v })} />
              <OAnh nhan="Ảnh SAU" giaTri={c.anhSau} doi={(v) => suaCap(i, { anhSau: v })} />
            </div>

            <input
              value={c.moTa ?? ''}
              onChange={(e) => suaCap(i, { moTa: e.target.value })}
              placeholder="Ghi chú ngắn cho cặp ảnh (không bắt buộc)"
              className="w-full bg-asphalt/30 border border-white/10 px-4 py-2 mt-4 text-sm text-white/70 font-sans focus:border-neon-pink outline-none transition-colors"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={themCap}
        className="mt-4 border border-white/20 px-5 py-2 text-sm font-display uppercase tracking-widest hover:border-neon-pink hover:text-neon-pink transition-colors"
      >
        + Thêm cặp ảnh
      </button>
    </div>
  );
}
