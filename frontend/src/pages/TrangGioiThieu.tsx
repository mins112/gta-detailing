import { GIOI_THIEU } from '../config/noi-dung';
import { useHieuUngCuon } from '../lib/hieuUngCuon';

export default function TrangGioiThieu() {
  useHieuUngCuon();

  return (
    <div className="content-section bg-midnight lg:pt-32">
      <div className="mb-20">
        <h2 className="text-neon-pink font-display font-bold tracking-[0.4em] block mb-6 uppercase text-sm">
          Our Story
        </h2>
        <h2 className="text-5xl lg:text-7xl font-display font-extrabold leading-none mb-12 uppercase">
          BEYOND THE <br /> BRIGHT LIGHTS.
        </h2>
        <div className="space-y-12 max-w-2xl">
          {GIOI_THIEU.map((khoi) => (
            <div key={khoi.tieuDe} className="group">
              <h3 className="text-2xl font-display font-bold mb-4 uppercase group-hover:text-neon-pink transition-colors flex items-center gap-4">
                <div className="w-8 h-1 bg-neon-pink" />
                {khoi.tieuDe}
              </h3>
              <p
                className={`text-lg text-white/60 leading-relaxed ${
                  khoi.inNghieng ? 'italic' : 'font-sans'
                }`}
              >
                {khoi.noiDung}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
