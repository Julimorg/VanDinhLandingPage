import type { EditionId } from '@/interface/product';

export const ROUTES = {
  home: '/',
  products: '/san-pham',
  productDetail: (id = ':id') => `/san-pham/${id}`,
  brand: (id = ':brandId') => `/thuong-hieu/${id}`,
  colors: '/bang-mau',
  about: '/gioi-thieu',
  contact: '/lien-he',
  piggyHome: '/heo-dat',
  piggyProducts: '/heo-dat/san-pham',
  piggyProductDetail: (id = ':id') => `/heo-dat/san-pham/${id}`,
  piggyContact: '/heo-dat/lien-he',
  piggyTrial: '/heo-dat/thu-mau',
  piggyCatalog: '/heo-dat/danh-muc',
} as const;

export const EDITION_ROUTES = {
  main: {
    home: ROUTES.home,
    products: ROUTES.products,
    detail: ROUTES.productDetail,
    contact: ROUTES.contact,
  },
  piggy: {
    home: ROUTES.piggyHome,
    products: ROUTES.piggyProducts,
    detail: ROUTES.piggyProductDetail,
    contact: ROUTES.piggyContact,
  },
} as const;

export const NAV_ITEMS: Record<EditionId, { label: string; to: string }[]> = {
  main: [
    { label: 'Trang chủ', to: ROUTES.home },
    { label: 'Sản phẩm', to: ROUTES.products },
    { label: 'Bảng màu', to: ROUTES.colors },
    { label: 'Giới thiệu', to: ROUTES.about },
    { label: 'Liên hệ', to: ROUTES.contact },
  ],
  piggy: [
    { label: 'Trang chủ', to: ROUTES.piggyHome },
    { label: 'Sản phẩm', to: ROUTES.piggyProducts },
    { label: 'Danh mục', to: ROUTES.piggyCatalog },
    { label: 'Thử màu', to: ROUTES.piggyTrial },
    { label: 'Liên hệ', to: ROUTES.piggyContact },
  ],
};

export const productPath = (p: { id: string; group: string }) =>
  p.group === 'heo-dat' ? ROUTES.piggyProductDetail(p.id) : ROUTES.productDetail(p.id);
