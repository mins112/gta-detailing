import { THUONG_HIEU } from '../config/noi-dung';
import { IconMapPin } from '../components/Icons';

type Props = { moDatLich: () => void };

/** Cột trái cố định 40% — chép từ template-parts/sidebar.php */
export default function CotTrai({ moDatLich }: Props) {
  return (
    <section className="lg:w-[40%] lg:fixed lg:top-24 lg:left-0 lg:bottom-0 p-8 lg:p-16 flex flex-col items-start justify-start bg-midnight border-r border-white/5 overflow-y-auto">
      <div className="w-full max-w-xl">
        <div>
          <h1 className="text-3xl lg:text-6xl font-display font-extrabold leading-[0.95] mb-4 uppercase">
            {THUONG_HIEU.tieuDeTrai}
            <br />
            <span className="text-neon-pink text-2xl lg:text-4xl">{THUONG_HIEU.khuVuc}</span>
          </h1>

          <div className="flex gap-4 mb-6 items-stretch">
            <button onClick={moDatLich} className="neon-btn min-w-[200px]">
              ĐẶT LỊCH NGAY
            </button>
            <button
              className="sharp-border px-4 flex items-center justify-center hover:bg-neon-pink hover:text-midnight transition-colors group"
              title="Google Map"
            >
              <IconMapPin size={24} />
            </button>
          </div>
        </div>

        <div className="sharp-border comic-shadow overflow-hidden aspect-[3/4] w-full bg-asphalt">
          <img
            src="/images/gta-art.png"
            alt="GTA Style Car Detailing Artwork"
            className="w-full h-full object-cover contrast-125 grayscale-[0.2]"
          />
        </div>
      </div>

      <p className="mt-12 text-sm lg:text-base opacity-40 font-display uppercase tracking-[0.2em]">
        {THUONG_HIEU.khauHieu}
      </p>
    </section>
  );
}
