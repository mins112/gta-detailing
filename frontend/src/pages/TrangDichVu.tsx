import { api } from '../lib/api';
import { useDuLieu } from '../lib/useDuLieu';
import { useHieuUngCuon } from '../lib/hieuUngCuon';
import { QUY_TRINH } from '../config/noi-dung';
import BangGiaDichVu from '../components/BangGiaDichVu';

export default function TrangDichVu() {
  const { duLieu: bangGia, dangTai } = useDuLieu(() => api.bangGia());
  useHieuUngCuon([dangTai]);

  return (
    <div className="content-section bg-midnight lg:pt-32 min-h-screen">
      <div className="mb-20">
        <h2 className="text-neon-pink font-display font-bold tracking-[0.4em] block mb-6 uppercase text-sm">
          All Services
        </h2>
        <h2 className="text-5xl lg:text-7xl font-display font-extrabold leading-none mb-12 uppercase">
          TẤT CẢ <br /> DỊCH VỤ.
        </h2>
        <p className="text-xl text-white/50 max-w-2xl leading-relaxed font-sans">
          Bảng giá chăm sóc và bảo vệ xe chuyên nghiệp tại GTA Detailing — theo từng loại xe.
        </p>
      </div>

      <div className="mb-24">
        {dangTai && <p className="text-white/50">Đang tải bảng giá...</p>}
        {!dangTai && bangGia && <BangGiaDichVu bangGia={bangGia} />}
        <p className="text-white/40 text-sm font-sans mt-4 italic">
          * Giá tham khảo, có thể thay đổi theo tình trạng thực tế của xe. Bấm vào tên dịch vụ để xem chi tiết.
        </p>
      </div>

      {/* Quy trình chuẩn */}
      <div className="border-t border-white/5 pt-20">
        <h3 className="text-3xl font-display font-bold mb-12 uppercase">Quy Trình Chuẩn</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {QUY_TRINH.map((p) => (
            <div key={p.buoc} className="group">
              <span className="text-5xl font-display font-black text-white/5 group-hover:text-neon-pink/20 transition-colors block mb-4">
                {p.buoc}
              </span>
              <h4 className="text-xl font-display font-bold mb-4 uppercase">{p.tieuDe}</h4>
              <p className="text-white/50 text-sm leading-relaxed font-sans">{p.moTa}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
