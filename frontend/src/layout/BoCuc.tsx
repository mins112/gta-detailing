import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import CotTrai from './CotTrai';
import ChanTrang from './ChanTrang';
import NutGoiNoi from './NutGoiNoi';
import ModalTimKiem from './ModalTimKiem';
import ModalDatLich from '../components/ModalDatLich';
import { HIEN_COT_TRAI } from '../config/noi-dung';

/** Khung chung mọi trang: header + cột trái + nội dung + chân trang + các modal. */
export default function BoCuc() {
  const [timKiemMo, setTimKiemMo] = useState(false);
  const [datLichMo, setDatLichMo] = useState(false);
  const [dichVuChon, setDichVuChon] = useState<number | null>(null);
  const viTri = useLocation();

  const moDatLich = (dichVuId?: number | null) => {
    setDichVuChon(dichVuId ?? null);
    setDatLichMo(true);
  };

  return (
    <div id="page" className="site">
      <Header moDatLich={() => moDatLich()} moTimKiem={() => setTimKiemMo(true)} />

      <main className="pt-20 lg:pt-24 flex flex-col lg:flex-row">
        {HIEN_COT_TRAI && <CotTrai moDatLich={() => moDatLich()} />}

        <div
          className={`min-h-screen flex flex-col ${
            HIEN_COT_TRAI ? 'lg:ml-[40%] lg:w-[60%]' : 'w-full'
          }`}
        >
          <div className="flex-grow content-wrapper" key={viTri.pathname}>
            <Outlet context={{ moDatLich }} />
          </div>
          <ChanTrang />
        </div>
      </main>

      <NutGoiNoi />
      <ModalTimKiem dangMo={timKiemMo} dong={() => setTimKiemMo(false)} />
      <ModalDatLich
        dangMo={datLichMo}
        dong={() => setDatLichMo(false)}
        dichVuIdMacDinh={dichVuChon}
      />
    </div>
  );
}

/** Kiểu dữ liệu truyền xuống các trang con qua Outlet. */
export type NgucanhTrang = { moDatLich: (dichVuId?: number | null) => void };
