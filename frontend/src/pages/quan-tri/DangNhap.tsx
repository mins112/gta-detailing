import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { usePhien } from '../../lib/PhienDangNhap';

/** Trang đăng nhập — dựng theo phong cách trang đăng nhập của bản WordPress cũ. */
export default function DangNhap() {
  const { nguoiDung, dangKiemTra, dangNhap } = usePhien();
  const [loi, setLoi] = useState<string | null>(null);
  const [dangGui, setDangGui] = useState(false);
  const viTri = useLocation();
  const chuyenTrang = useNavigate();

  const dichDen = (viTri.state as { tuTrang?: string } | null)?.tuTrang ?? '/quan-tri';

  if (!dangKiemTra && nguoiDung) {
    return <Navigate to={dichDen} replace />;
  }

  const gui = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const duLieu = new FormData(e.currentTarget);
    setLoi(null);
    setDangGui(true);
    try {
      await dangNhap(
        String(duLieu.get('tenDangNhap') ?? '').trim(),
        String(duLieu.get('matKhau') ?? ''),
      );
      chuyenTrang(dichDen, { replace: true });
    } catch (e) {
      setLoi((e as Error).message);
    } finally {
      setDangGui(false);
    }
  };

  return (
    <div className="min-h-screen bg-midnight flex flex-col items-center justify-center px-6 py-16">
      <img src="/images/logo.png" alt="GTA Detailing" className="h-20 w-auto mb-10" />

      <form
        onSubmit={gui}
        className="w-full max-w-md bg-asphalt border border-white/10 comic-shadow p-8 space-y-6"
      >
        <h1 className="text-2xl font-display font-bold uppercase tracking-tight mb-2">
          Đăng Nhập <span className="text-neon-pink">Quản Trị</span>
        </h1>

        {loi && (
          <div className="bg-midnight border-l-4 border-neon-pink px-4 py-3 text-sm text-white">
            {loi}
          </div>
        )}

        <div className="space-y-2">
          <label className="block text-xs font-display font-bold uppercase tracking-widest text-white/70">
            Tên đăng nhập
          </label>
          <input
            required
            autoFocus
            name="tenDangNhap"
            autoComplete="username"
            className="w-full bg-midnight border border-white/10 px-4 py-3 text-white font-sans focus:border-neon-pink focus:shadow-[0_0_10px_rgba(255,0,255,0.2)] outline-none transition-all"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-display font-bold uppercase tracking-widest text-white/70">
            Mật khẩu
          </label>
          <input
            required
            type="password"
            name="matKhau"
            autoComplete="current-password"
            className="w-full bg-midnight border border-white/10 px-4 py-3 text-white font-sans focus:border-neon-pink focus:shadow-[0_0_10px_rgba(255,0,255,0.2)] outline-none transition-all"
          />
        </div>

        <button
          type="submit"
          disabled={dangGui}
          className="w-full border border-neon-pink text-neon-pink font-display font-bold uppercase tracking-widest py-3 shadow-[4px_4px_0_#ff00ff] hover:bg-neon-pink hover:text-midnight hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#ff00ff] transition-all disabled:opacity-50"
        >
          {dangGui ? 'Đang kiểm tra...' : 'Đăng nhập'}
        </button>
      </form>

      <a
        href="/"
        className="mt-8 text-sm text-white/50 hover:text-neon-pink transition-colors uppercase tracking-widest font-display"
      >
        ← Về trang chủ
      </a>
    </div>
  );
}
