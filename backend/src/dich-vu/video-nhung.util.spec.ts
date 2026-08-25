import { taoNhungVideo } from './video-nhung.util';

describe('taoNhungVideo', () => {
  it('nhận link YouTube watch', () => {
    const kq = taoNhungVideo('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(kq.nenTang).toBe('youtube');
    expect(kq.urlNhung).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
  });

  it('nhận link youtu.be rút gọn', () => {
    const kq = taoNhungVideo('https://youtu.be/dQw4w9WgXcQ');
    expect(kq.urlNhung).toBe('https://www.youtube.com/embed/dQw4w9WgXcQ');
  });

  it('nhận link YouTube Shorts', () => {
    const kq = taoNhungVideo('https://www.youtube.com/shorts/abc123XYZ');
    expect(kq.urlNhung).toBe('https://www.youtube.com/embed/abc123XYZ');
  });

  it('nhận link TikTok đầy đủ', () => {
    const kq = taoNhungVideo('https://www.tiktok.com/@gta/video/7412345678901234567');
    expect(kq.nenTang).toBe('tiktok');
    expect(kq.urlNhung).toBe('https://www.tiktok.com/embed/v2/7412345678901234567');
  });

  it('TikTok link rút gọn: nhận nền tảng nhưng không nhúng được', () => {
    const kq = taoNhungVideo('https://vt.tiktok.com/ZS123abc/');
    expect(kq.nenTang).toBe('tiktok');
    expect(kq.urlNhung).toBeNull();
  });

  it('link lạ: không nhận nền tảng', () => {
    const kq = taoNhungVideo('https://example.com/video');
    expect(kq.nenTang).toBeNull();
    expect(kq.urlNhung).toBeNull();
  });
});
