import type { CapAnhTruocSau, VideoDichVu } from '../lib/api';

type Props = { anhTruocSau?: CapAnhTruocSau[]; video?: VideoDichVu[] };

const TIEU_DE = 'text-2xl font-display font-bold uppercase tracking-widest mb-8 text-neon-pink flex items-center gap-4';

/** Ảnh trước/sau (đặt cạnh nhau) + video nhúng cho trang chi tiết dịch vụ */
export default function KhoiMedia({ anhTruocSau = [], video = [] }: Props) {
  const coAnh = anhTruocSau.length > 0;
  const coVideo = video.length > 0;
  if (!coAnh && !coVideo) return null;

  return (
    <>
      {coAnh && (
        <div className="w-full border-l border-white/5 pl-8 lg:pl-12">
          <h2 className={TIEU_DE}>
            <div className="w-8 h-1 bg-neon-pink" />
            Trước &amp; Sau
          </h2>
          <div className="space-y-10">
            {anhTruocSau.map((c, i) => (
              <div key={c.id ?? i}>
                <div className="grid grid-cols-2 gap-3 sm:gap-5">
                  <Anh nhan="Trước" src={c.anhTruoc} />
                  <Anh nhan="Sau" src={c.anhSau} />
                </div>
                {c.moTa && (
                  <p className="text-white/50 font-sans text-sm mt-3 italic">{c.moTa}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {coVideo && (
        <div className="w-full border-l border-white/5 pl-8 lg:pl-12">
          <h2 className={TIEU_DE}>
            <div className="w-8 h-1 bg-neon-pink" />
            Video
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {video.map((v, i) => (
              <KhungVideo key={v.id ?? i} video={v} />
            ))}
          </div>
        </div>
      )}
    </>
  );
}

function Anh({ nhan, src }: { nhan: string; src: string }) {
  return (
    <div className="relative">
      <img src={src} alt={nhan} className="w-full aspect-[4/3] object-cover border border-white/10" />
      <span className="absolute top-2 left-2 bg-neon-pink text-midnight text-xs font-display font-bold uppercase tracking-widest px-3 py-1">
        {nhan}
      </span>
    </div>
  );
}

function KhungVideo({ video }: { video: VideoDichVu }) {
  if (!video.urlNhung) {
    return (
      <a href={video.url} target="_blank" rel="noreferrer"
        className="block border border-white/10 bg-asphalt/20 p-6 text-neon-pink font-display uppercase tracking-widest text-sm hover:border-neon-pink transition-colors">
        Mở video ({video.nenTang ?? 'ngoài'}) →
      </a>
    );
  }

  // TikTok là video dọc, YouTube là ngang
  const dong = video.nenTang === 'tiktok';
  return (
    <div
      className={`w-full border border-white/10 overflow-hidden ${dong ? 'max-w-[325px] mx-auto' : ''}`}
      style={{ aspectRatio: dong ? '9 / 16' : '16 / 9' }}
    >
      <iframe
        src={video.urlNhung}
        title="Video dịch vụ"
        className="w-full h-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
