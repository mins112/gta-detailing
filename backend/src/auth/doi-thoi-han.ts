/**
 * Đổi cách viết thời hạn thân thiện thành số giây.
 * "7d" → 604800 · "12h" → 43200 · "30m" → 1800 · "3600" → 3600
 */
export function doiThoiHanRaGiay(thoiHan: string, macDinh = 7 * 24 * 3600): number {
  const khop = /^(\d+)\s*([smhd]?)$/i.exec(thoiHan.trim());
  if (!khop) return macDinh;

  const so = Number(khop[1]);
  const donVi = khop[2].toLowerCase();
  const heSo: Record<string, number> = { '': 1, s: 1, m: 60, h: 3600, d: 86400 };

  return so * (heSo[donVi] ?? 1);
}
