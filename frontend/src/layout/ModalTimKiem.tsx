import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { IconSearch, IconX } from '../components/Icons';

type Props = { dangMo: boolean; dong: () => void };

/** Ô tìm kiếm toàn màn hình. */
export default function ModalTimKiem({ dangMo, dong }: Props) {
  const [tuKhoa, setTuKhoa] = useState('');
  const oNhap = useRef<HTMLInputElement>(null);
  const chuyenTrang = useNavigate();

  useEffect(() => {
    if (dangMo) {
      const hen = setTimeout(() => oNhap.current?.focus(), 100);
      return () => clearTimeout(hen);
    }
  }, [dangMo]);

  const guiTim = (e: React.FormEvent) => {
    e.preventDefault();
    const tu = tuKhoa.trim();
    if (!tu) return;
    dong();
    chuyenTrang(`/tim-kiem?tu=${encodeURIComponent(tu)}`);
  };

  return (
    <div
      className={`fixed inset-0 bg-midnight/95 backdrop-blur-xl z-[120] flex items-center justify-center transition-all duration-500 ${
        dangMo ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <button
        onClick={dong}
        className="absolute top-8 right-8 text-white/50 hover:text-neon-pink transition-colors"
      >
        <IconX size={40} />
      </button>
      <div
        className={`w-full max-w-4xl px-6 transition-transform duration-500 ${
          dangMo ? 'translate-y-0' : 'translate-y-8'
        }`}
      >
        <form onSubmit={guiTim} className="relative">
          <input
            ref={oNhap}
            type="search"
            value={tuKhoa}
            onChange={(e) => setTuKhoa(e.target.value)}
            className="w-full bg-transparent border-b-2 border-white/20 text-white text-4xl lg:text-6xl font-display font-extrabold uppercase placeholder-white/20 focus:outline-none focus:border-neon-pink pb-4 transition-colors"
            placeholder="TÌM KIẾM..."
            autoComplete="off"
          />
          <button
            type="submit"
            className="absolute right-0 bottom-4 text-neon-pink hover:text-white transition-colors"
          >
            <IconSearch size={40} strokeWidth={3} />
          </button>
        </form>
        <p className="mt-6 text-white/40 font-sans tracking-widest uppercase text-sm">
          Gõ từ khóa như: Ceramic, Rửa xe, Đánh bóng...
        </p>
      </div>
    </div>
  );
}
