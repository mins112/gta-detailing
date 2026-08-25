/** Các ô nhập dùng chung cho biểu mẫu quản trị */

const O =
  'w-full bg-midnight border border-white/10 px-4 py-3 text-white font-sans focus:border-neon-pink outline-none transition-colors';
const NHAN = 'block text-xs font-display font-bold uppercase tracking-widest text-white/50 mb-2';

type ChungProps = { nhan: string; ten: string; giaTri: string; doi: (v: string) => void };

export function ODong({ nhan, ten, giaTri, doi, batBuoc = false, goiY = '' }:
  ChungProps & { batBuoc?: boolean; goiY?: string }) {
  return (
    <div>
      <label className={NHAN}>{nhan}</label>
      <input
        name={ten}
        value={giaTri}
        required={batBuoc}
        placeholder={goiY}
        onChange={(e) => doi(e.target.value)}
        className={O}
      />
    </div>
  );
}

export function ONhieuDong({ nhan, ten, giaTri, doi, cao = 100 }: ChungProps & { cao?: number }) {
  return (
    <div>
      <label className={NHAN}>{nhan}</label>
      <textarea
        name={ten}
        value={giaTri}
        onChange={(e) => doi(e.target.value)}
        style={{ minHeight: cao }}
        className={O}
      />
    </div>
  );
}

export function OChon({ nhan, ten, giaTri, doi, luaChon }:
  ChungProps & { luaChon: { giaTri: string; nhan: string }[] }) {
  return (
    <div>
      <label className={NHAN}>{nhan}</label>
      <select name={ten} value={giaTri} onChange={(e) => doi(e.target.value)} className={O}>
        {luaChon.map((l) => (
          <option key={l.giaTri} value={l.giaTri}>{l.nhan}</option>
        ))}
      </select>
    </div>
  );
}

export function ODanhDau({ nhan, giaTri, doi }: { nhan: string; giaTri: boolean; doi: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer">
      <input
        type="checkbox"
        checked={giaTri}
        onChange={(e) => doi(e.target.checked)}
        className="w-5 h-5 accent-[#ff00ff]"
      />
      <span className="text-sm font-display uppercase tracking-widest text-white/70">{nhan}</span>
    </label>
  );
}

export function NutLuu({ dangLuu, nhan = 'Lưu' }: { dangLuu: boolean; nhan?: string }) {
  return (
    <button
      type="submit"
      disabled={dangLuu}
      className="border border-neon-pink text-neon-pink font-display font-bold uppercase tracking-widest px-8 py-3 shadow-[4px_4px_0_#ff00ff] hover:bg-neon-pink hover:text-midnight hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_#ff00ff] transition-all disabled:opacity-50"
    >
      {dangLuu ? 'Đang lưu...' : nhan}
    </button>
  );
}
