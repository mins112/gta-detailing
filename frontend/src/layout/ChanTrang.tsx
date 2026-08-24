import { Link } from 'react-router-dom';
import { CHAN_TRANG_CHUYEN_MON, LIEN_HE, MENU, THUONG_HIEU } from '../config/noi-dung';

export default function ChanTrang() {
  return (
    <footer className="bg-asphalt/40 border-t border-white/5 pt-20 pb-10 px-8 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-20">
        {/* Cột thương hiệu */}
        <div className="lg:col-span-1">
          <Link to="/">
            <img
              src="/images/logo.png"
              alt="GTA Detailing Logo"
              className="h-10 w-auto hover:scale-105 transition-transform mb-8 cursor-pointer"
            />
          </Link>
          <p className="text-white/50 text-sm leading-relaxed mb-8">{THUONG_HIEU.moTaChanTrang}</p>
          <div className="flex gap-4">
            {['instagram', 'facebook', 'youtube'].map((m) => (
              <a
                key={m}
                href="#"
                className="w-10 h-10 sharp-border flex items-center justify-center hover:bg-neon-pink hover:text-midnight transition-colors group"
              >
                <span className="sr-only">{m}</span>
                <div className="w-4 h-4 bg-current" />
              </a>
            ))}
          </div>
        </div>

        {/* Cột điều hướng */}
        <div>
          <h4 className="text-neon-pink font-display font-bold uppercase tracking-widest text-sm mb-8">
            Navigation
          </h4>
          <ul className="space-y-4">
            {MENU.map((m) => (
              <li key={m.duongDan}>
                <Link
                  to={m.duongDan}
                  className="uppercase text-sm font-display tracking-wider transition-colors inline-block group text-white/50 hover:text-white"
                >
                  {m.nhan}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Cột chuyên môn */}
        <div>
          <h4 className="text-white font-display font-bold uppercase tracking-widest text-sm mb-8">
            Expertise
          </h4>
          <ul className="space-y-4">
            {CHAN_TRANG_CHUYEN_MON.map((c) => (
              <li key={c}>
                <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Cột liên hệ */}
        <div>
          <h4 className="text-white font-display font-bold uppercase tracking-widest text-sm mb-8">
            Garage
          </h4>
          <address className="not-italic space-y-6">
            <div className="group cursor-pointer">
              <span className="block text-xs uppercase text-white/30 font-display mb-1">
                Location
              </span>
              <p className="text-white/80 group-hover:text-neon-pink transition-colors">
                {LIEN_HE.diaChiDong1} <br />
                {LIEN_HE.diaChiDong2}
              </p>
            </div>
            <div className="group cursor-pointer">
              <span className="block text-xs uppercase text-white/30 font-display mb-1">
                Enquiries
              </span>
              <p className="text-white/80 group-hover:text-neon-pink transition-colors">
                {LIEN_HE.dienThoaiDayDu} <br />
                {LIEN_HE.email}
              </p>
            </div>
          </address>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
        <p className="text-[10px] text-white/20 font-display uppercase tracking-[0.5em]">
          {THUONG_HIEU.banQuyen}
        </p>
        <div className="flex gap-8">
          <a
            href="#"
            className="text-[10px] text-white/20 hover:text-white uppercase tracking-widest transition-colors"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="text-[10px] text-white/20 hover:text-white uppercase tracking-widest transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
