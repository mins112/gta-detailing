import { Link, useSearchParams } from 'react-router-dom';

/** Trang tìm kiếm — sẽ làm ở đợt sau, hiện chỉ báo trạng thái. */
export default function TrangTimKiem() {
  const [thamSo] = useSearchParams();
  const tuKhoa = thamSo.get('tu') ?? '';

  return (
    <div className="content-section bg-midnight lg:pt-32 min-h-screen">
      <h2 className="text-neon-pink font-display font-bold tracking-[0.4em] block mb-6 uppercase text-sm">
        Search
      </h2>
      <h2 className="text-3xl lg:text-5xl font-display font-extrabold leading-tight mb-8 uppercase text-white">
        Kết quả cho: {tuKhoa}
      </h2>
      <p className="text-white/50 font-sans text-lg mb-10">
        Chức năng tìm kiếm sẽ được bổ sung ở đợt phát triển tiếp theo cùng với Blog.
      </p>
      <Link to="/dich-vu" className="neon-btn inline-block">
        Xem tất cả dịch vụ
      </Link>
    </div>
  );
}
