import type { Brand } from '@/interface/product';

/**
 * Các hãng sơn nước phổ biến tại Việt Nam.
 * ⚠️ Chỉnh danh sách này đúng với các hãng thực tế cửa hàng đang bán.
 */
export const brands: Brand[] = [
  { id: 'bach-tuyet', name: 'Bạch Tuyết', tagline: 'Sơn nước phổ thông' },
  { id: 'kova', name: 'Kova', tagline: 'Sơn & chống thấm' },
  { id: 'mykolor', name: 'MyKolor', tagline: 'Sơn nước cao cấp' },
  { id: 'dulux', name: 'Dulux', tagline: 'Sơn nội – ngoại thất' },
  { id: 'jotun', name: 'Jotun', tagline: 'Sơn nước & công nghiệp' },
  { id: 'nippon', name: 'Nippon', tagline: 'Sơn nước & chống thấm' },
  { id: 'spec', name: 'Spec', tagline: 'Sơn nước kinh tế' },
  { id: 'expo', name: 'Expo', tagline: 'Sơn nước dân dụng' },
  { id: 'toa', name: 'TOA', tagline: 'Sơn nước & công trình' },
  { id: 'joton', name: 'Joton', tagline: 'Sơn nước dân dụng' },
];

export const getBrand = (id: string) => brands.find((b) => b.id === id);
