import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiQuanTri, LoiChuaDangNhap, type NguoiDung } from './apiQuanTri';

type Phien = {
  nguoiDung: NguoiDung | null;
  dangKiemTra: boolean;
  dangNhap: (ten: string, matKhau: string) => Promise<void>;
  dangXuat: () => Promise<void>;
};

const NgucanhPhien = createContext<Phien | null>(null);

/** Giữ thông tin người đang đăng nhập cho cả khu quản trị. */
export function CungCapPhien({ children }: { children: React.ReactNode }) {
  const [nguoiDung, setNguoiDung] = useState<NguoiDung | null>(null);
  const [dangKiemTra, setDangKiemTra] = useState(true);

  useEffect(() => {
    apiQuanTri
      .toi()
      .then(setNguoiDung)
      .catch((loi) => {
        if (!(loi instanceof LoiChuaDangNhap)) console.error(loi);
        setNguoiDung(null);
      })
      .finally(() => setDangKiemTra(false));
  }, []);

  const dangNhap = useCallback(async (ten: string, matKhau: string) => {
    const { nguoiDung: nd } = await apiQuanTri.dangNhap(ten, matKhau);
    setNguoiDung(nd);
  }, []);

  const dangXuat = useCallback(async () => {
    await apiQuanTri.dangXuat().catch(() => undefined);
    setNguoiDung(null);
  }, []);

  return (
    <NgucanhPhien.Provider value={{ nguoiDung, dangKiemTra, dangNhap, dangXuat }}>
      {children}
    </NgucanhPhien.Provider>
  );
}

export function usePhien(): Phien {
  const phien = useContext(NgucanhPhien);
  if (!phien) throw new Error('usePhien phải nằm trong CungCapPhien');
  return phien;
}
