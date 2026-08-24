import { LIEN_HE } from '../config/noi-dung';
import { IconPhone } from '../components/Icons';

/** Nút gọi tròn nổi ở góc phải dưới. */
export default function NutGoiNoi() {
  return (
    <a
      href={LIEN_HE.dienThoaiGoi}
      className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-[80] w-14 h-14 bg-neon-pink text-midnight flex items-center justify-center sharp-border shadow-[0_0_20px_rgba(255,0,127,0.3)] group cursor-pointer hover:scale-110 active:scale-95 transition-transform"
    >
      <div className="absolute inset-0 bg-neon-pink animate-ping opacity-20 -z-10" />
      <span className="sr-only">Call us</span>
      <IconPhone size={24} className="group-hover:rotate-12 transition-transform" />
      <span className="absolute right-full mr-4 bg-midnight border border-neon-pink text-neon-pink px-3 py-1 text-xs font-display font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        GỌI NGAY: {LIEN_HE.dienThoai}
      </span>
    </a>
  );
}
