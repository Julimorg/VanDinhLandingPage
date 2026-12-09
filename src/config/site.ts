import type { ContactInfo } from '@/interface/shop';

/**
 * ⚠️ Cập nhật thông tin thật của cửa hàng tại đây – toàn bộ website sẽ tự đổi theo.
 */
export const SITE = {
  name: 'Vạn Dinh',
  slogan: 'Nhà phân phối sơn nước & vật tư công trình',
  url: 'https://example.com',
} as const;

/** Ghi chú hiển thị cạnh giá sản phẩm */
export const PRICE_NOTE =
  'Giá chỉ mang tính tham khảo, có thể thay đổi theo thời điểm và số lượng.';

export const CONTACT: ContactInfo = {
  phone: '0900 000 000',
  phoneRaw: '0900000000',
  zalo: 'https://zalo.me/0900000000',
  email: 'lienhe@example.com',
  address: 'Số 1, Đường ABC, Quận/Huyện, Tỉnh/Thành phố (cập nhật địa chỉ thật)',
  hours: '07:00 – 18:30 (Thứ 2 – Chủ nhật)',
  facebook: 'https://facebook.com',
};
