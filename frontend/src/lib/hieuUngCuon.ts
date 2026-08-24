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

    return () => ngucanh.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, phuThuoc);
}
