import { Link } from 'react-router-dom';
import { MENU } from '../config/noi-dung';
import { IconSearch, IconUser, IconX } from '../components/Icons';

type Props = {
  dangMo: boolean;
  dong: () => void;
  moDatLich: () => void;
  moTimKiem: () => void;
};

/** Ngăn kéo menu trên điện thoại — trượt từ trái sang. */
export default function MenuDiDong({ dangMo, dong, moDatLich, moTimKiem }: Props) {
  return (
    <>
      <div
        onClick={dong}
        className={`fixed inset-0 bg-midnight/90 backdrop-blur-sm z-[60] transition-opacity duration-300 ${
          dangMo ? 'opacity-100' : 'hidden opacity-0'
        }`}
      />

      <div
        className={`fixed top-0 left-0 bottom-0 w-[80%] max-w-sm bg-asphalt z-[70] p-8 sharp-border border-l-0 transition-transform duration-300 ${
          dangMo ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex justify-between items-center mb-12">
          <Link to="/" onClick={dong}>
            <img
              src="/images/logo.png"
              alt="Logo"
              className="h-8 w-auto hover:scale-105 transition-transform"
            />
          </Link>
          <button onClick={dong} className="text-white hover:text-neon-pink">
            <IconX size={32} />
          </button>
        </div>

        <nav className="flex flex-col gap-6">
          {MENU.map((m) => (
            <Link
              key={m.duongDan}
              to={m.duongDan}
              onClick={dong}
              className="text-2xl font-display font-bold uppercase hover:text-neon-pink transition-colors text-white"
            >
              {m.nhan}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 left-8 right-8">
          <button
            onClick={() => {
              dong();
              moDatLich();
            }}
            className="w-full neon-btn mb-4"
          >
            ĐẶT LỊCH NGAY
          </button>
          <div className="flex justify-center gap-6 text-white/50">
            <button
              onClick={() => {
                dong();
                moTimKiem();
              }}
              className="cursor-pointer hover:text-neon-pink transition-colors"
              aria-label="Tìm kiếm"
            >
              <IconSearch />
            </button>
            <button
              className="cursor-pointer hover:text-neon-pink transition-colors"
              aria-label="Tài khoản"
            >
              <IconUser />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
