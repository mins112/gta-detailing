import { Link } from 'react-router-dom';

/** Blog — sẽ làm ở đợt sau. Giữ mục menu để bố cục không đổi. */
export default function TrangBlog() {
  return (
    <div className="content-section bg-midnight lg:pt-32 min-h-screen">
      <h2 className="text-neon-pink font-display font-bold tracking-[0.4em] block mb-6 uppercase text-sm">
        The Journal
      </h2>
      <h2 className="text-5xl lg:text-7xl font-display font-extrabold leading-none mb-12 uppercase">
        BLOG <br /> CHĂM SÓC XE.
      </h2>
      <p className="text-white/50 font-sans text-lg mb-10 max-w-2xl">
        Phần Blog sẽ được bổ sung ở đợt phát triển tiếp theo.
      </p>
      <Link to="/dich-vu" className="neon-btn inline-block">
        Xem tất cả dịch vụ
      </Link>
    </div>
  );
}
