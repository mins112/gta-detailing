type Props = { ds: string[]; doi: (ds: string[]) => void };

const NHAN = 'block text-xs font-display font-bold uppercase tracking-widest text-white/50 mb-2';

/** Nhận nền tảng để hiện nhãn nhỏ cạnh ô nhập */
function nhanNenTang(url: string): string {
  if (/tiktok\.com/i.test(url)) return 'TikTok';
  if (/youtube\.com|youtu\.be/i.test(url)) return 'YouTube';
  return url.trim() ? 'Chưa nhận ra' : '';
}

/** Quản lý danh sách link video (YouTube/TikTok) của một dịch vụ */
export default function KhoVideo({ ds, doi }: Props) {
  const sua = (i: number, v: string) => doi(ds.map((u, idx) => (idx === i ? v : u)));
  const them = () => doi([...ds, '']);
  const xoa = (i: number) => doi(ds.filter((_, idx) => idx !== i));

  return (
    <div>
      <label className={NHAN}>Video (dán link YouTube hoặc TikTok)</label>

      <div className="space-y-3">
        {ds.map((url, i) => {
          const nhan = nhanNenTang(url);
          return (
            <div key={i} className="flex items-center gap-3">
              <input
                value={url}
                onChange={(e) => sua(i, e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... hoặc https://www.tiktok.com/@.../video/..."
                className="flex-grow bg-midnight border border-white/10 px-4 py-2 text-sm text-white/80 font-sans focus:border-neon-pink outline-none transition-colors"
              />
              <span
                className={`text-xs font-display uppercase tracking-widest w-24 text-center ${
                  nhan === 'Chưa nhận ra' ? 'text-white/30' : 'text-neon-pink'
                }`}
              >
                {nhan}
              </span>
              <button
                type="button"
                onClick={() => xoa(i)}
                className="text-xs font-display uppercase tracking-widest text-white/40 hover:text-neon-pink transition-colors"
              >
                Xoá
              </button>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={them}
        className="mt-4 border border-white/20 px-5 py-2 text-sm font-display uppercase tracking-widest hover:border-neon-pink hover:text-neon-pink transition-colors"
      >
        + Thêm video
      </button>
    </div>
  );
}
