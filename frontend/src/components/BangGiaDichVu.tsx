import { Link } from 'react-router-dom';
import type { BangGia } from '../lib/api';

/** Hiện giá kiểu poster: 110000đ → "110K"; trống → "Liên hệ" */
function dinhDang(gia: number | null): string {
  if (gia == null) return 'Liên hệ';
  return `${(gia / 1000).toLocaleString('vi-VN')}K`;
}

/** Bảng giá phẳng: cột = loại xe, hàng = dịch vụ. Phong cách đen viền neon. */
export default function BangGiaDichVu({ bangGia }: { bangGia: BangGia }) {
  const { loaiXe, dichVu } = bangGia;

  if (loaiXe.length === 0 || dichVu.length === 0) {
    return (
      <p className="text-white/50 font-sans italic text-lg">
        Bảng giá đang được cập nhật. Vui lòng liên hệ để được báo giá.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto border-2 border-neon-pink/40 bg-black">
      <table className="w-full border-collapse text-sm sm:text-base">
        <thead>
          <tr className="border-b-2 border-neon-pink/40">
            <th className="text-left font-display font-bold uppercase tracking-widest text-white/80 px-4 py-4">
              Dịch vụ
            </th>
            {loaiXe.map((lx) => (
              <th
                key={lx.id}
                className="text-center font-display font-bold uppercase tracking-widest text-neon-pink px-4 py-4 whitespace-nowrap"
              >
                {lx.ten}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dichVu.map((dv) => (
            <tr key={dv.id} className="border-b border-white/10 hover:bg-neon-pink/5 transition-colors">
              <td className="px-4 py-3 font-display uppercase text-white/90 tracking-wide">
                <Link to={`/goi-dich-vu/${dv.slug}`} className="hover:text-neon-pink transition-colors">
                  {dv.tieuDe}
                </Link>
              </td>
              {loaiXe.map((lx) => {
                const o = dv.gia.find((g) => g.loaiXeId === lx.id);
                return (
                  <td key={lx.id} className="text-center px-4 py-3 font-sans text-white/70 whitespace-nowrap">
                    {dinhDang(o?.gia ?? null)}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
