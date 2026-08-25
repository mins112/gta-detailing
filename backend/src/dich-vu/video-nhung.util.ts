/** Nhận diện link YouTube / TikTok và đổi thành link nhúng (iframe) */

export type NenTangVideo = 'youtube' | 'tiktok' | null;

export interface VideoNhung {
  url: string;
  nenTang: NenTangVideo;
  /** Link để nhúng vào iframe; null nếu không nhận diện được */
  urlNhung: string | null;
}

/** Lấy mã video YouTube từ nhiều dạng link khác nhau */
function maYouTube(url: string): string | null {
  const m =
    url.match(/[?&]v=([\w-]{6,})/) || // watch?v=ID
    url.match(/youtu\.be\/([\w-]{6,})/) || // youtu.be/ID
    url.match(/\/shorts\/([\w-]{6,})/) || // shorts/ID
    url.match(/\/embed\/([\w-]{6,})/); // embed/ID
  return m ? m[1] : null;
}

/** Lấy mã video TikTok (dãy số) từ link đầy đủ dạng .../video/1234567 */
function maTikTok(url: string): string | null {
  const m = url.match(/\/video\/(\d{6,})/) || url.match(/[?&]item_id=(\d{6,})/);
  return m ? m[1] : null;
}

export function taoNhungVideo(url: string): VideoNhung {
  const sach = (url ?? '').trim();

  const yt = maYouTube(sach);
  if (/youtube\.com|youtu\.be/i.test(sach) && yt) {
    return { url: sach, nenTang: 'youtube', urlNhung: `https://www.youtube.com/embed/${yt}` };
  }

  const tt = maTikTok(sach);
  if (/tiktok\.com/i.test(sach) && tt) {
    return { url: sach, nenTang: 'tiktok', urlNhung: `https://www.tiktok.com/embed/v2/${tt}` };
  }

  // Nhận ra nền tảng nhưng không tách được mã (ví dụ link rút gọn vt.tiktok.com)
  if (/tiktok\.com/i.test(sach)) return { url: sach, nenTang: 'tiktok', urlNhung: null };
  if (/youtube\.com|youtu\.be/i.test(sach)) return { url: sach, nenTang: 'youtube', urlNhung: null };

  return { url: sach, nenTang: null, urlNhung: null };
}
