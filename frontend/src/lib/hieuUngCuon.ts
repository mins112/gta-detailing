import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hiệu ứng hiện dần khi cuộn — chép lại từ assets/js/main.js của theme cũ.
 * Gọi lại mỗi khi đổi trang để bắt các khối mới.
 */
export function useHieuUngCuon(phuThuoc: unknown[] = []) {
  useEffect(() => {
    // Cho phép tắt hiệu ứng khi cần chụp/kiểm giao diện: thêm ?khongHieuUng=1 vào địa chỉ
    if (new URLSearchParams(window.location.search).has('khongHieuUng')) return;

    const ngucanh = gsap.context(() => {
      gsap.utils
        .toArray<HTMLElement>('.content-section > div, .content-section > h2, .content-section > p')
        .forEach((el) => {
          gsap.from(el, {
            scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
          });
        });

      document.querySelectorAll<HTMLElement>('.grid').forEach((luoi) => {
        const items = luoi.children;
        if (items.length > 0) {
          gsap.from(items, {
            scrollTrigger: { trigger: luoi, start: 'top 80%' },
            y: 20,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
          });
        }
      });
    });

    // Ảnh tải xong thì trang dài ra, phải đo lại vị trí — nếu không
    // các khối phía dưới (nhất là chân trang) sẽ kẹt ở trạng thái ẩn.
    const doLai = () => ScrollTrigger.refresh();
    const hen = window.setTimeout(doLai, 300);
    window.addEventListener('load', doLai);

    const anhChuaTai = Array.from(document.images).filter((a) => !a.complete);
    anhChuaTai.forEach((a) => {
      a.addEventListener('load', doLai, { once: true });
      a.addEventListener('error', doLai, { once: true });
    });

    return () => {
      window.clearTimeout(hen);
      window.removeEventListener('load', doLai);
      anhChuaTai.forEach((a) => {
        a.removeEventListener('load', doLai);
        a.removeEventListener('error', doLai);
      });
      ngucanh.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, phuThuoc);
}
