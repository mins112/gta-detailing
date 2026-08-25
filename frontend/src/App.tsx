import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import BoCuc from './layout/BoCuc';
import BoCucQuanTri from './layout/BoCucQuanTri';
import { CungCapPhien } from './lib/PhienDangNhap';
import TrangChu from './pages/TrangChu';
import TrangDichVu from './pages/TrangDichVu';
import TrangDanhMuc from './pages/TrangDanhMuc';
import TrangChiTietDichVu from './pages/TrangChiTietDichVu';
import TrangGioiThieu from './pages/TrangGioiThieu';
import TrangBlog from './pages/TrangBlog';
import TrangTimKiem from './pages/TrangTimKiem';
import DangNhap from './pages/quan-tri/DangNhap';
import DonDatLich from './pages/quan-tri/DonDatLich';
import QuanLyDanhMuc from './pages/quan-tri/QuanLyDanhMuc';
import QuanLyDichVu from './pages/quan-tri/QuanLyDichVu';
import QuanLyLoaiXe from './pages/quan-tri/QuanLyLoaiXe';

/** Mỗi lần đổi trang thì cuộn lên đầu. */
function CuonLenDau() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <CuonLenDau />
      <CungCapPhien>
        <Routes>
          {/* Khu quản trị — phải đăng nhập */}
          <Route path="/quan-tri/dang-nhap" element={<DangNhap />} />
          <Route path="/quan-tri" element={<BoCucQuanTri />}>
            <Route index element={<DonDatLich />} />
            <Route path="loai-xe" element={<QuanLyLoaiXe />} />
            <Route path="danh-muc" element={<QuanLyDanhMuc />} />
            <Route path="dich-vu" element={<QuanLyDichVu />} />
          </Route>

          {/* Web khách */}
          <Route element={<BoCuc />}>
            <Route path="/" element={<TrangChu />} />
            <Route path="/dich-vu" element={<TrangDichVu />} />
            <Route path="/dich-vu/:slug" element={<TrangDanhMuc />} />
            <Route path="/goi-dich-vu/:slug" element={<TrangChiTietDichVu />} />
            <Route path="/gioi-thieu" element={<TrangGioiThieu />} />
            <Route path="/blog" element={<TrangBlog />} />
            <Route path="/tim-kiem" element={<TrangTimKiem />} />
            <Route path="*" element={<TrangChu />} />
          </Route>
        </Routes>
      </CungCapPhien>
    </BrowserRouter>
  );
}
