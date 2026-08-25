import { Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { usePhien } from '../lib/PhienDangNhap';

const MUC = [
  { nhan: 'Đơn đặt lịch', duongDan: '/quan-tri' },
  { nhan: 'Danh mục', duongDan: '/quan-tri/danh-muc' },
  { nhan: 'Gói dịch vụ', duongDan: '/quan-tri/dich-vu' },
];

/** Khung khu quản trị: thanh trên + menu ngang. Chưa đăng nhập thì đẩy về trang đăng nhập. */
export default function BoCucQuanTri() {
  const { nguoiDung, dangKiemTra, dangXuat } = usePhien();
  const viTri = useLocation();

  if (dangKiemTra) {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center text-white/50">
        Đang kiểm tra phiên đăng nhập...
      </div>
    );
  }

  if (!nguoiDung) {
    return (
      <Navigate to="/quan-tri/dang-nhap" replace state={{ tuTrang: viTri.pathname }} />
    );
  }

  return (
    <div className="min-h-screen bg-midnight">
      <header className="border-b border-white/10 bg-asphalt/40 px-6 lg:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <img src="/images/logo.png" alt="GTA Detailing" className="h-8 w-auto" />
          <span className="hidden sm:block font-display font-bold uppercase tracking-widest text-sm text-white/40">
            Khu quản trị
          </span>
        </div>

        <div className="flex items-center gap-5">
          <span className="text-sm text-white/60 font-sans">
            Xin chào, <strong className="text-white">{nguoiDung.hoTen}</strong>
          </span>
          <a
            href="/"
            className="text-xs font-display uppercase tracking-widest text-white/50 hover:text-neon-pink transition-colors"
          >
            Xem web
          </a>
          <button
            onClick={dangXuat}
            className="text-xs font-display font-bold uppercase tracking-widest border border-white/20 px-4 py-2 hover:border-neon-pink hover:text-neon-pink transition-colors"
          >
            Đăng xuất
          </button>
        </div>
      </header>

      <nav className="border-b border-white/10 px-6 lg:px-10 flex gap-8 overflow-x-auto">
        {MUC.map((m) => (
          <NavLink
            key={m.duongDan}
            to={m.duongDan}
            end={m.duongDan === '/quan-tri'}
            className={({ isActive }) =>
              `py-4 font-display font-bold uppercase tracking-widest text-sm whitespace-nowrap border-b-2 transition-colors ${
                isActive
                  ? 'border-neon-pink text-neon-pink'
                  : 'border-transparent text-white/50 hover:text-white'
              }`
            }
          >
            {m.nhan}
          </NavLink>
        ))}
      </nav>

      <main className="px-6 lg:px-10 py-8">
        <Outlet />
      </main>
    </div>
  );
}
