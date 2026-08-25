/** Đổi tiêu đề tiếng Việt thành đường dẫn thân thiện: "Phủ Ceramic" → "phu-ceramic" */
export function taoSlug(chuoi: string): string {
  return chuoi
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 190);
}

/** Thêm đuôi -2, -3… nếu slug đã có người dùng */
export async function slugDuyNhat(
  goc: string,
  daTonTai: (slug: string) => Promise<boolean>,
): Promise<string> {
  const co_ban = taoSlug(goc) || 'muc';
  let slug = co_ban;
  let dem = 2;
  while (await daTonTai(slug)) {
    slug = `${co_ban}-${dem++}`;
  }
  return slug;
}
