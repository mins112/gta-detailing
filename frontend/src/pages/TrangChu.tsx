import { Link, useOutletContext } from 'react-router-dom';
import { api } from '../lib/api';
import { useDuLieu } from '../lib/useDuLieu';
import { useHieuUngCuon } from '../lib/hieuUngCuon';
import { TRANG_CHU } from '../config/noi-dung';
import BangGiaDichVu from '../components/BangGiaDichVu';
import type { NgucanhTrang } from '../layout/BoCuc';

export default function TrangChu() {
  const { duLieu: bangGia, dangTai } = useDuLieu(() => api.bangGia());
  useHieuUngCuon([dangTai]);
  useOutletContext<NgucanhTrang>();

  return (
    <>
      {/* Về chúng tôi */}
      <section className="content-section bg-midnight lg:pt-32">
        <h2 className="text-3xl lg:text-4xl font-display mb-10 text-white uppercase">
          Về Chúng Tôi
        </h2>
        <div className="space-y-8 text-lg lg:text-xl text-white/70 max-w-2xl leading-relaxed font-sans">
          <p>
            Chào mừng đến với <strong className="text-white">GTA Detailing</strong>. Chúng tôi đại
            diện cho đỉnh cao của việc chăm sóc xe hơi giữa lòng thành phố. Ra đời từ niềm đam mê sự
            chính xác và hiểu biết sâu sắc về các dòng xe hiệu suất cao, studio của chúng tôi không
            chỉ là một cửa hàng—nó là một thánh địa dành cho những người đam mê sự hoàn hảo.
          </p>
          <p>{TRANG_CHU.veChungToi[1]}</p>
        </div>
      </section>

      {/* Dịch vụ */}
      <section className="content-section bg-asphalt/10">
        <h2 className="text-3xl lg:text-4xl font-display mb-4 uppercase">Bảng Giá Dịch Vụ</h2>
        <p className="text-white/50 font-sans mb-10 max-w-2xl">
          Báo giá theo từng loại xe. Bấm vào tên dịch vụ để xem chi tiết quy trình.
        </p>
        {dangTai && <p className="text-white/50">Đang tải bảng giá...</p>}
        {!dangTai && bangGia && <BangGiaDichVu bangGia={bangGia} />}
        <Link
          to="/dich-vu"
          className="inline-flex items-center gap-4 mt-8 text-neon-pink font-display font-bold uppercase group tracking-widest cursor-pointer w-fit"
        >
          Xem tất cả dịch vụ
          <div className="w-12 h-0.5 bg-neon-pink group-hover:w-20 transition-all" />
        </Link>
      </section>

      {/* Sứ mệnh */}
      <section className="content-section bg-midnight">
        <div className="max-w-3xl">
          <span className="text-neon-pink font-display font-bold tracking-[0.4em] block mb-6 uppercase text-sm">
            The DNA
          </span>
          <h2 className="text-5xl lg:text-7xl font-display font-extrabold leading-none mb-10 uppercase">
            SỰ <br />
            <span className="text-white">HOÀN HẢO</span> <br />
            TỐI THƯỢNG
          </h2>
          <p className="text-xl text-white/60 mb-12 leading-relaxed max-w-xl">
            {TRANG_CHU.suMenhMoTa}
          </p>
          <Link
            to="/gioi-thieu"
            className="flex items-center gap-4 text-neon-pink font-display font-bold uppercase group text-lg tracking-widest cursor-pointer w-fit"
          >
            Khám phá phương pháp của chúng tôi
            <div className="w-12 h-0.5 bg-neon-pink group-hover:w-20 transition-all" />
          </Link>
        </div>
      </section>
    </>
  );
}
