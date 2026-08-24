import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import BoCuc from './layout/BoCuc';
import TrangChu from './pages/TrangChu';
import TrangDichVu from './pages/TrangDichVu';
import TrangDanhMuc from './pages/TrangDanhMuc';
import TrangChiTietDichVu from './pages/TrangChiTietDichVu';
import TrangGioiThieu from './pages/TrangGioiThieu';
import TrangBlog from './pages/TrangBlog';
import TrangTimKiem from './pages/TrangTimKiem';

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
      <Routes>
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
    </BrowserRouter>
  );
}
