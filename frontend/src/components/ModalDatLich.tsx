import { useEffect, useState } from 'react';
import { api, type DichVu } from '../lib/api';
import { IconSend, IconX } from '../components/Icons';

type Props = { dangMo: boolean; dong: () => void; dichVuIdMacDinh?: number | null };
type KetQua = { thanhCong: boolean; loiNhan: string } | null;

const O_NHAP =
  'w-full bg-midnight sharp-border p-4 focus:border-neon-pink outline-none transition-colors font-sans text-white';
const NHAN = 'block text-xs font-display font-bold uppercase tracking-widest text-white/40';

/** Modal đặt lịch — chép từ plugin gta-booking-modal của bản WordPress. */
export default function ModalDatLich({ dangMo, dong, dichVuIdMacDinh }: Props) {
  const [dsDichVu, setDsDichVu] = useState<DichVu[]>([]);
  const [dangGui, setDangGui] = useState(false);
  const [ketQua, setKetQua] = useState<KetQua>(null);
  const [dichVuId, setDichVuId] = useState<string>('');

  useEffect(() => {
    api.dsDichVu().then(setDsDichVu).catch(() => setDsDichVu([]));
  }, []);

  useEffect(() => {
    if (dangMo) {
      setDichVuId(dichVuIdMacDinh ? String(dichVuIdMacDinh) : '');
      setKetQua(null);
    }
  }, [dangMo, dichVuIdMacDinh]);

  const gui = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const duLieu = new FormData(form);
    setDangGui(true);
    setKetQua(null);

    try {
      const kq = await api.guiDatLich({
        hoTen: String(duLieu.get('hoTen') ?? '').trim(),
        soDienThoai: String(duLieu.get('soDienThoai') ?? '').trim(),
        dongXe: String(duLieu.get('dongXe') ?? '').trim(),
        dichVuId: dichVuId ? Number(dichVuId) : null,
        ghiChu: String(duLieu.get('ghiChu') ?? '').trim(),
      });
      setKetQua({ thanhCong: true, loiNhan: kq.thongBao });
      form.reset();
      setDichVuId('');
    } catch (loi) {
      setKetQua({ thanhCong: false, loiNhan: (loi as Error).message });
    } finally {
      setDangGui(false);
    }
  };

  return (
    <>
      <div
        onClick={dong}
        className={`fixed inset-0 bg-midnight/90 backdrop-blur-md z-[100] transition-opacity duration-300 ${
          dangMo ? 'opacity-100' : 'hidden opacity-0'
        }`}
      />
      <div
        className={`fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl bg-asphalt z-[110] overflow-hidden sharp-border flex flex-col transition-all duration-300 ${
          dangMo ? 'opacity-100 scale-100 translate-y-0' : 'hidden opacity-0 scale-95 translate-y-4'
        }`}
      >
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-midnight">
          <h2 className="text-2xl font-display font-bold uppercase tracking-tight">
            Đặt Lịch Hẹn <span className="text-neon-pink">GTA</span>
          </h2>
          <button onClick={dong} className="hover:text-neon-pink transition-colors">
            <IconX size={32} />
          </button>
        </div>

        <form onSubmit={gui} className="p-8 space-y-6 overflow-y-auto max-h-[calc(100vh-12rem)] relative">
          {ketQua && (
            <div
              className={`p-4 text-sm font-bold uppercase tracking-wider mb-4 border ${
                ketQua.thanhCong
                  ? 'border-neon-pink text-neon-pink'
                  : 'border-white/40 text-white/80'
              }`}
            >
              {ketQua.loiNhan}
            </div>
          )}

          <div className="space-y-2">
            <label className={NHAN}>Họ và Tên</label>
            <input required type="text" name="hoTen" className={O_NHAP} placeholder="NGUYỄN VĂN A" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className={NHAN}>Số Điện Thoại</label>
              <input required type="tel" name="soDienThoai" className={O_NHAP} placeholder="090 123 4567" />
            </div>
            <div className="space-y-2">
              <label className={NHAN}>Dòng Xe</label>
              <input required type="text" name="dongXe" className={O_NHAP} placeholder="BMW M4" />
            </div>
          </div>

          <div className="space-y-2">
            <label className={NHAN}>Gói Dịch Vụ</label>
            <select
              name="dichVuId"
              value={dichVuId}
              onChange={(e) => setDichVuId(e.target.value)}
              className={`${O_NHAP} appearance-none`}
            >
              <option value="">-- Chọn Gói Dịch Vụ --</option>
              {dsDichVu.map((dv) => (
                <option key={dv.id} value={dv.id}>
                  {dv.tieuDe}
                  {dv.danhMuc ? ` (${dv.danhMuc.ten})` : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className={NHAN}>Ghi chú yêu cầu thêm</label>
            <textarea
              name="ghiChu"
              className={`${O_NHAP} min-h-[100px]`}
              placeholder="Ghi chú thêm về tình trạng xe..."
            />
          </div>

          <button
            type="submit"
            disabled={dangGui}
            className="w-full neon-btn py-5 flex items-center justify-center gap-3 group disabled:opacity-50"
          >
            <span>{dangGui ? 'Đang gửi...' : 'Xác Nhận Đặt Lịch'}</span>
            <IconSend size={20} />
          </button>

          <p className="text-[10px] text-center text-white/30 uppercase tracking-[0.2em]">
            Chúng tôi sẽ gọi lại để xác nhận lịch hẹn trong vòng 15 phút.
          </p>
        </form>
      </div>
    </>
  );
}
