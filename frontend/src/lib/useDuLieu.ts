import { useEffect, useState } from 'react';

/** Gọi API một lần khi mở trang, trả về dữ liệu + trạng thái đang tải + lỗi. */
export function useDuLieu<T>(nap: () => Promise<T>, phuThuoc: unknown[] = []) {
  const [duLieu, setDuLieu] = useState<T | null>(null);
  const [dangTai, setDangTai] = useState(true);
  const [loi, setLoi] = useState<string | null>(null);

  useEffect(() => {
    let conHieuLuc = true;
    setDangTai(true);
    setLoi(null);

    nap()
      .then((kq) => conHieuLuc && setDuLieu(kq))
      .catch((e: Error) => conHieuLuc && setLoi(e.message))
      .finally(() => conHieuLuc && setDangTai(false));

    return () => {
      conHieuLuc = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, phuThuoc);

  return { duLieu, dangTai, loi };
}
