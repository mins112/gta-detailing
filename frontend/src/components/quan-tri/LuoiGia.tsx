import type { LoaiXe } from '../../lib/api';

type Props = {
  dsLoaiXe: LoaiXe[];
  /** Giá nhập theo NGHÌN ĐỒNG (K), khoá theo loaiXeId. Chuỗi rỗng = Liên hệ. */
  gia: Record<number, string>;
  doi: (loaiXeId: number, giaK: string) => void;
};

const NHAN = 'block text-xs font-display font-bold uppercase tracking-widest text-white/50 mb-2';

/** Lưới nhập giá: mỗi loại xe một ô, đơn vị nghìn đồng (110 = 110.000đ) */
export default function LuoiGia({ dsLoaiXe, gia, doi }: Props) {
  if (dsLoaiXe.length === 0) {
    return (
      <div>
        <label className={NHAN}>Bảng giá theo loại xe</label>
        <p className="text-sm text-white/40 border border-white/10 bg-midnight px-4 py-3">
          Chưa có loại xe nào. Vào mục <strong className="text-neon-pink">Loại xe</strong> để thêm
          Sedan / SUV / MVP trước.
        </p>
      </div>
    );
  }

  return (
    <div>
      <label className={NHAN}>Bảng giá theo loại xe — đơn vị: nghìn đồng (K)</label>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {dsLoaiXe.map((lx) => {
          const giaK = gia[lx.id] ?? '';
          const dong = giaK ? Number(giaK) * 1000 : 0;
          return (
            <div key={lx.id}>
              <span className="block text-xs font-display uppercase tracking-widest text-white/70 mb-1">
                {lx.ten}
              </span>
              <div className="flex items-center border border-white/10 bg-midnight focus-within:border-neon-pink transition-colors">
                <input
                  type="number"
                  min={0}
                  value={giaK}
                  onChange={(e) => doi(lx.id, e.target.value)}
                  placeholder="Liên hệ"
                  className="w-full bg-transparent px-3 py-2 text-sm text-white outline-none"
                />
                <span className="px-3 text-xs text-white/40 font-display">K</span>
              </div>
              <span className="text-[11px] text-white/30 mt-1 block">
                {dong > 0 ? `= ${dong.toLocaleString('vi-VN')} đ` : 'Bỏ trống = Liên hệ'}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
