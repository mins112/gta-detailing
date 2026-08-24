import { Link, useOutletContext, useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { useDuLieu } from '../lib/useDuLieu';
import { useHieuUngCuon } from '../lib/hieuUngCuon';
import { IconArrowLeft } from '../components/Icons';
import type { NgucanhTrang } from '../layout/BoCuc';

/** Danh sách gói dịch vụ thuộc một danh mục — từ taxonomy-car_service_category.php */
export default function TrangDanhMuc() {
  const { slug = '' } = useParams();
  const { moDatLich } = useOutletContext<NgucanhTrang>();
  const { duLieu: danhMuc, dangTai, loi } = useDuLieu(() => api.chiTietDanhMuc(slug), [slug]);
  useHieuUngCuon([dangTai, slug]);

  return (
    <div className="content-section bg-midnight lg:pt-32 min-h-screen">
      <div className="mb-20">
        <Link
          to="/dich-vu"
          className="flex items-center gap-2 text-neon-pink font-display font-bold uppercase tracking-widest text-xs mb-8 hover:gap-4 transition-all w-fit"
        >
          <IconArrowLeft size={16} />
          Tất Cả Dịch Vụ
        </Link>
        <h2 className="text-neon-pink font-display font-bold tracking-[0.4em] block mb-6 uppercase text-sm">
          Danh Mục Dịch Vụ
        </h2>
        <h2 className="text-5xl lg:text-7xl font-display font-extrabold leading-none mb-12 uppercase">
          {loi ? 'Không tìm thấy' : (danhMuc?.ten ?? '...')}
        </h2>
        {danhMuc?.moTa && (
          <p className="text-xl text-white/50 max-w-2xl leading-relaxed font-sans">{danhMuc.moTa}</p>
        )}
        {loi && <p className="text-white/50 font-sans italic text-lg">{loi}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        {dangTai && <p className="text-white/50 col-span-full">Đang tải...</p>}
        {!dangTai && danhMuc?.dichVus.length === 0 && (
          <div className="col-span-full">
            <p className="text-white/50 font-sans italic text-lg">
              Hiện chưa có gói dịch vụ nào trong danh mục này.
            </p>
          </div>
        )}
        {danhMuc?.dichVus.map((dv) => (
          <div
            key={dv.id}
            className="p-8 sharp-border bg-asphalt/20 relative flex flex-col border-white/20 hover:border-neon-pink transition-colors group"
          >
            {dv.anh && (
              <div className="w-full h-48 mb-6 overflow-hidden sharp-border">
                <img
                  src={dv.anh}
                  alt={dv.tieuDe}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            )}

            <h3 className="text-3xl font-display font-bold mb-4 uppercase text-white group-hover:text-neon-pink transition-colors">
              <Link to={`/goi-dich-vu/${dv.slug}`}>{dv.tieuDe}</Link>
            </h3>

            <div className="text-white/60 text-sm mb-8 font-sans flex-grow leading-relaxed">
              {dv.moTaNgan}
            </div>

            <div className="flex flex-col gap-3 mt-auto pt-4">
              <Link
                to={`/goi-dich-vu/${dv.slug}`}
                className="w-full py-3 text-center font-display font-bold uppercase transition-all bg-white text-midnight hover:bg-neon-pink hover:text-white"
              >
                Xem Chi Tiết
              </Link>
              <button
                onClick={() => moDatLich(dv.id)}
                className="w-full py-3 text-center font-display font-bold uppercase transition-all border border-white/20 text-white hover:border-neon-pink hover:text-neon-pink"
              >
                Đặt Lịch Ngay
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
