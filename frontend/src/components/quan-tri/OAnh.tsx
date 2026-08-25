import { useRef, useState } from 'react';
import { apiQuanTri } from '../../lib/apiQuanTri';

type Props = { nhan: string; giaTri: string; doi: (duongDan: string) => void };

const NHAN = 'block text-xs font-display font-bold uppercase tracking-widest text-white/50 mb-2';

/** Chọn ảnh từ máy (hoặc dán đường dẫn ảnh có sẵn). Ảnh được nén trước khi lưu. */
export default function OAnh({ nhan, giaTri, doi }: Props) {
  const [dangTai, setDangTai] = useState(false);
  const [loi, setLoi] = useState<string | null>(null);
  const [keoVao, setKeoVao] = useState(false);
  const oTep = useRef<HTMLInputElement>(null);

  const xuLyTep = async (tep: File | undefined) => {
    if (!tep) return;
    setLoi(null);
    setDangTai(true);
    try {
      const kq = await apiQuanTri.taiAnh(tep);
      doi(kq.duongDan);
    } catch (e) {
      setLoi((e as Error).message);
    } finally {
      setDangTai(false);
      if (oTep.current) oTep.current.value = '';
    }
  };

  const go = () => {
    // Ảnh đã tải lên máy chủ thì xoá luôn tệp cho đỡ rác
    if (giaTri.startsWith('/uploads/')) {
      apiQuanTri.xoaAnh(giaTri).catch(() => undefined);
    }
    doi('');
  };

  return (
    <div>
      <label className={NHAN}>{nhan}</label>

      {giaTri ? (
        <div className="flex items-start gap-4">
          <img
            src={giaTri}
            alt="Ảnh đã chọn"
            className="w-40 h-28 object-cover border border-white/10 bg-midnight"
          />
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => oTep.current?.click()}
              className="border border-white/20 px-4 py-2 text-sm font-display uppercase tracking-widest hover:border-neon-pink hover:text-neon-pink transition-colors"
            >
              Đổi ảnh
            </button>
            <button
              type="button"
              onClick={go}
              className="border border-white/20 px-4 py-2 text-sm font-display uppercase tracking-widest text-white/50 hover:border-neon-pink hover:text-neon-pink transition-colors"
            >
              Gỡ ảnh
            </button>
            <span className="text-[11px] text-white/30 break-all max-w-[220px]">{giaTri}</span>
          </div>
        </div>
      ) : (
        <div
          onClick={() => oTep.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setKeoVao(true);
          }}
          onDragLeave={() => setKeoVao(false)}
          onDrop={(e) => {
            e.preventDefault();
            setKeoVao(false);
            xuLyTep(e.dataTransfer.files?.[0]);
          }}
          className={`border-2 border-dashed px-6 py-8 text-center cursor-pointer transition-colors ${
            keoVao ? 'border-neon-pink bg-neon-pink/5' : 'border-white/15 hover:border-white/40'
          }`}
        >
          <p className="font-display uppercase tracking-widest text-sm text-white/60">
            {dangTai ? 'Đang tải ảnh lên...' : 'Kéo ảnh vào đây hoặc bấm để chọn'}
          </p>
          <p className="text-[11px] text-white/30 mt-2">JPG · PNG · WebP — tối đa 10 MB</p>
        </div>
      )}

      {loi && <p className="text-neon-pink text-sm mt-2">{loi}</p>}

      <input
        ref={oTep}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => xuLyTep(e.target.files?.[0])}
      />

      <input
        value={giaTri}
        onChange={(e) => doi(e.target.value)}
        placeholder="Hoặc dán đường dẫn ảnh có sẵn: https://..."
        className="w-full bg-midnight border border-white/10 px-4 py-2 mt-3 text-sm text-white/70 font-sans focus:border-neon-pink outline-none transition-colors"
      />
    </div>
  );
}
