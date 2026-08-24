import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MENU } from '../config/noi-dung';
import { IconMapPin, IconMenu, IconSearch, IconUser } from '../components/Icons';
import MenuDiDong from './MenuDiDong';

type Props = { moDatLich: () => void; moTimKiem: () => void };

export default function Header({ moDatLich, moTimKiem }: Props) {
  const [menuMo, setMenuMo] = useState(false);

  return (
    <>
      <MenuDiDong
        dangMo={menuMo}
        dong={() => setMenuMo(false)}
        moDatLich={moDatLich}
        moTimKiem={moTimKiem}
      />

      <header className="fixed top-0 z-50 w-full h-20 lg:h-24 bg-midnight/90 backdrop-blur-md border-b border-white/10 flex items-center px-6 lg:px-16 justify-between">
        <div className="flex items-center gap-4 lg:gap-0">
          <button
            onClick={() => setMenuMo(true)}
            className="lg:hidden text-white hover:text-neon-pink transition-colors"
            aria-label="Mở menu"
          >
            <IconMenu size={32} />
          </button>
          <Link to="/">
            <img
              src="/images/logo.png"
              alt="GTA Detailing Logo"
              className="h-8 lg:h-10 w-auto cursor-pointer hover:scale-105 transition-transform"
            />
          </Link>
        </div>

        <nav className="hidden lg:flex gap-10">
          {MENU.map((m) => (
            <Link
              key={m.duongDan}
              to={m.duongDan}
              className="font-display font-semibold uppercase tracking-widest text-sm transition-colors relative group text-white hover:text-neon-pink"
            >
              {m.nhan}
              <span className="absolute -bottom-1 left-0 h-0.5 bg-neon-pink transition-all w-0 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-6">
          <button
            onClick={moDatLich}
            className="hidden sm:flex items-center gap-2 neon-btn text-sm px-6 py-2"
          >
            <IconMapPin size={16} />
            ĐẶT LỊCH NGAY
          </button>
          <div className="flex gap-4">
            <button
              onClick={moTimKiem}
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
      </header>
    </>
  );
}
