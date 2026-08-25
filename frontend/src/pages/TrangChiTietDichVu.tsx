import { Link, useOutletContext, useParams } from 'react-router-dom';
import { api } from '../lib/api';
import { useDuLieu } from '../lib/useDuLieu';
import { useHieuUngCuon } from '../lib/hieuUngCuon';
import { ANH_MAC_DINH } from '../config/noi-dung';
import { IconArrowLeft, IconCalendar, IconTag } from '../components/Icons';
import KhoiMedia from '../components/KhoiMedia';
import type { NgucanhTrang } from '../layout/BoCuc';

/** Chi tiết một gói dịch vụ — từ single-car_service.php */
export default function TrangChiTietDichVu() {
  const { slug = '' } = useParams();
  const { moDatLich } = useOutletContext<NgucanhTrang>();
  const { duLieu: dichVu, dangTai, loi } = useDuLieu(() => api.chiTietDichVu(slug), [slug]);
  useHieuUngCuon([dangTai, slug]);

  if (dangTai) {
    return <div className="content-section bg-midnight lg:pt-32 text-white/50">Đang tải...</div>;
  }

  if (loi || !dichVu) {
    return (
      <div className="content-section bg-midnight lg:pt-32 min-h-screen">
        <h2 className="text-4xl font-display font-extrabold uppercase mb-6">Không tìm thấy</h2>
        <p className="text-white/50 mb-8">{loi}</p>
        <Link to="/dich-vu" className="neon-btn inline-block">
          Về trang dịch vụ
        </Link>
      </div>
    );
  }

  const tenDanhMuc = dichVu.danhMuc?.ten ?? 'Dịch Vụ';
  const linkDanhMuc = dichVu.danhMuc ? `/dich-vu/${dichVu.danhMuc.slug}` : '/dich-vu';

  return (
    <div className="bg-midnight min-h-screen w-full">
      {/* Ảnh lớn đầu trang */}
      <div className="relative h-[50vh] lg:h-[60vh] w-full overflow-hidden sharp-border">
        <img
          src={dichVu.anh || ANH_MAC_DINH}
          alt={dichVu.tieuDe}
          className="w-full h-full object-cover grayscale opacity-40 hover:grayscale-0 hover:opacity-80 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/60 to-transparent" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 lg:px-16 pb-6 lg:pb-10">
          <Link
            to={linkDanhMuc}
            className="flex items-center gap-2 text-neon-pink font-display font-bold uppercase tracking-widest text-xs mb-8 hover:gap-4 transition-all w-fit"
          >
            <IconArrowLeft size={16} />
            Quay lại danh mục
          </Link>

          <div className="flex items-center gap-6 mb-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-white/40">
              <IconTag size={12} className="text-neon-pink" />
              {tenDanhMuc}
            </div>
          </div>

          <h1 className="text-4xl lg:text-6xl font-display font-extrabold text-white uppercase leading-tight max-w-4xl">
            {dichVu.tieuDe}
          </h1>
        </div>
      </div>

      <div className="flex flex-col px-6 lg:px-16 pt-10 pb-20 lg:pt-16 lg:pb-32 gap-12">
        {/* Nội dung */}
        <div className="w-full border-l border-white/5 pl-8 lg:pl-12">
          <h2 className="text-2xl font-display font-bold uppercase tracking-widest mb-8 text-neon-pink flex items-center gap-4">
            <div className="w-8 h-1 bg-neon-pink" />
            Chi Tiết Gói Dịch Vụ
          </h2>
          <div className="prose prose-invert max-w-none text-white/70 font-sans leading-relaxed text-lg">
            {dichVu.noiDung ? (
              <div dangerouslySetInnerHTML={{ __html: dichVu.noiDung }} />
            ) : (
              <p>
                Nội dung chi tiết cho gói dịch vụ này đang được cập nhật. Vui lòng liên hệ trực tiếp
                với đội ngũ GTA Detailing để được tư vấn cụ thể nhất.
              </p>
            )}
          </div>
        </div>

        {/* Ảnh trước/sau + video */}
        <KhoiMedia anhTruocSau={dichVu.anhTruocSau} video={dichVu.video} />

        {/* Khối thông tin + đặt lịch */}
        <div className="w-full">
          <div className="p-8 sharp-border bg-asphalt/20 sticky top-32 border-white/10 border hover:border-neon-pink transition-colors group">
            <h3 className="text-2xl font-display font-bold uppercase text-white mb-6 group-hover:text-neon-pink transition-colors">
              Thông Tin Thêm
            </h3>
            <ul className="space-y-4 mb-8">
              {[
                ['Thời gian', dichVu.thoiGian],
                ['Bảo hành', dichVu.baoHanh],
              ].map(([nhan, giaTri]) => (
                <li key={nhan} className="flex items-center justify-between border-b border-white/5 pb-4">
                  <span className="text-white/50 text-sm uppercase font-display tracking-widest">
                    {nhan}
                  </span>
                  <span className="text-white font-bold text-right text-sm uppercase">{giaTri}</span>
                </li>
              ))}
            </ul>

            {dichVu.gia && dichVu.gia.length > 0 && (
              <div className="mb-8">
                <span className="text-white/50 text-sm uppercase font-display tracking-widest block mb-4">
                  Bảng giá theo loại xe
                </span>
                <ul className="space-y-3">
                  {dichVu.gia.map((g) => (
                    <li key={g.loaiXeId} className="flex items-center justify-between border-b border-white/5 pb-3">
                      <span className="text-white/70 text-sm uppercase font-display tracking-widest">
                        {g.loaiXe?.ten ?? 'Loại xe'}
                      </span>
                      <span className="text-neon-pink font-bold text-sm">
                        {g.gia == null ? 'Liên hệ' : `${(g.gia / 1000).toLocaleString('vi-VN')}K`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={() => moDatLich(dichVu.id)}
              className="w-full neon-btn py-4 text-center font-display font-bold uppercase transition-all flex items-center justify-center gap-3"
            >
              <IconCalendar size={18} />
              Đặt Lịch Dịch Vụ Này
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
