import { Link } from 'react-router-dom';
import { ANH_MAC_DINH } from '../config/noi-dung';
import { IconPlayCircle } from './Icons';
import type { DanhMuc } from '../lib/api';

/** Thẻ danh mục dịch vụ — dùng ở trang chủ và trang dịch vụ. */
export default function TheDanhMuc({ danhMuc }: { danhMuc: DanhMuc }) {
  return (
    <Link
      to={`/dich-vu/${danhMuc.slug}`}
      className="group relative aspect-[16/10] sharp-border overflow-hidden cursor-pointer bg-midnight block hover-animation-wrapper"
    >
      <div className="w-full h-full transition-transform duration-300 hover:-translate-y-2">
        <img
          src={danhMuc.anh || ANH_MAC_DINH}
          alt={danhMuc.ten}
          className="w-full h-full object-cover opacity-40 group-hover:opacity-80 transition-all duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <IconPlayCircle
            size={48}
            className="text-white scale-90 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300"
          />
        </div>
        <div className="absolute bottom-0 left-0 p-8 w-full">
          <h3 className="text-2xl font-display font-bold group-hover:text-neon-pink transition-colors">
            {danhMuc.ten}
          </h3>
        </div>
      </div>
    </Link>
  );
}
