import type { Brand, BrandKind } from '@/interface/product';

const L = (kind: BrandKind, file: string) => `/images/brands/${kind}/${file}`;

/**
 * Các hãng cửa hàng đang bán.
 * - kinds: 'paint' = sơn nước, 'putty' = bột trét xi măng
 * - popular: hãng được ưa chuộng / mua nhiều nhất
 * - logos: file logo trong public/images/brands/<paint|putty>/ (để trống nếu chưa có → hiển thị tên hãng)
 */
export const brands: Brand[] = [
  {
    id: 'dulux',
    name: 'Dulux',
    tagline: 'Sơn nước & bột trét',
    kinds: ['paint', 'putty'],
    popular: ['paint'],
    logos: { paint: L('paint', 'dulux.png'), putty: L('putty', 'dulux.png') },
  },
  {
    id: 'jotun',
    name: 'Jotun',
    tagline: 'Sơn nước cao cấp',
    kinds: ['paint'],
    popular: ['paint'],
    logos: { paint: L('paint', 'jotun.svg') },
  },
  {
    id: 'mykolor',
    name: 'MyKolor',
    tagline: 'Sơn nước cao cấp',
    kinds: ['paint'],
    popular: ['paint'],
    logos: { paint: L('paint', 'mykolor.svg') },
  },
  {
    id: 'nippon',
    name: 'Nippon',
    tagline: 'Sơn nước & chống thấm',
    kinds: ['paint'],
    logos: { paint: L('paint', 'nippon.svg') },
  },
  {
    id: 'bach-tuyet',
    name: 'Bạch Tuyết',
    tagline: 'Sơn nước & sơn dầu',
    kinds: ['paint'],
    logos: { paint: L('paint', 'bach-tuyet.png') },
  },
  {
    id: 'kova',
    name: 'Kova',
    tagline: 'Sơn & chống thấm',
    kinds: ['paint'],
    logos: { paint: L('paint', 'kova.png') },
  },
  {
    id: 'toa',
    name: 'TOA',
    tagline: 'Sơn nước & công trình',
    kinds: ['paint'],
    logos: { paint: L('paint', 'toa.png') },
  },
  {
    id: 'ajmeco',
    name: 'Jymec',
    tagline: 'Sơn của người Việt',
    kinds: ['paint'],
    logos: { paint: L('paint', 'jymec.png') },
  },
  { id: 'mika', name: 'Mika', tagline: 'Sơn nước', kinds: ['paint'] },
  { id: 'redsun', name: 'Redsun', tagline: 'Sơn nước', kinds: ['paint'] },
  {
    id: 'atm',
    name: 'ATM',
    tagline: 'Sơn nước & sơn xịt',
    kinds: ['paint'],
    logos: { paint: L('paint', 'atm.png') },
  },
  {
    id: 'expo',
    name: 'Expo',
    tagline: 'Sơn nước dân dụng',
    kinds: ['paint'],
    logos: { paint: L('paint', 'expo.png') },
  },
  {
    id: 'propan',
    name: 'Propan',
    tagline: 'Sơn công trình',
    kinds: ['paint'],
    logos: { paint: L('paint', 'propan.png') },
  },
  { id: 'sapa-epoxy', name: 'Sapa Epoxy', tagline: 'Sơn epoxy', kinds: ['paint'] },
  { id: 'yako', name: 'Yako', tagline: 'Sơn nước', kinds: ['paint'] },
  { id: 'apm', name: 'APM', tagline: 'Sơn nước', kinds: ['paint'] },
  {
    id: 'son-asia',
    name: 'Sơn Asia',
    tagline: 'Sơn nước',
    kinds: ['paint'],
    logos: { paint: L('paint', 'asia.png') },
  },
  {
    id: 'viet-my',
    name: 'Việt Mỹ',
    tagline: 'Bột trét xi măng',
    kinds: ['putty'],
    popular: ['putty'],
    logos: { putty: L('putty', 'viet-my.png') },
  },
  {
    id: 'maxilite',
    name: 'Maxilite',
    tagline: 'Bột trét xi măng',
    kinds: ['paint', 'putty'],
    popular: ['putty'],
    logos: { paint: L('putty', 'maxilite.png'), putty: L('putty', 'maxilite.png') },
  },
];

export const getBrand = (id: string) => brands.find((b) => b.id === id);
export const getBrandsByKind = (kind: BrandKind) => brands.filter((b) => b.kinds.includes(kind));
export const getPopularBrands = (kind: BrandKind) =>
  brands.filter((b) => b.popular?.includes(kind));
export const isPopular = (b: Brand, kind: BrandKind) => !!b.popular?.includes(kind);
/** Popular brands first, keeping the declared order otherwise. */
export const sortByPopularity = (list: Brand[], kind: BrandKind) =>
  [...list].sort((a, b) => Number(isPopular(b, kind)) - Number(isPopular(a, kind)));
