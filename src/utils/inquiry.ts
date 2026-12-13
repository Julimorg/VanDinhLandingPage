import { CONTACT } from '@/config/site';
import { getBrand } from '@/data/brands';
import type { ShopItem } from '@/data/shopItems';

/** Sao chép nội dung hỏi hàng rồi mở Zalo cửa hàng (không có thanh toán online). */
export async function askShopOnZalo(text: string) {
  try {
    await navigator.clipboard?.writeText(text);
  } catch {
    /* ignore */
  }
  window.open(CONTACT.zalo, '_blank', 'noreferrer');
}

export const inquiryText = (item: ShopItem, variant?: string, size?: string) => {
  const brand = item.brandId ? getBrand(item.brandId)?.name : '';
  const parts = [brand, item.name, variant, size].filter(Boolean);
  return `Tôi muốn hỏi giá: ${parts.join(' – ')}`;
};
