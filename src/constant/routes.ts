export const ROUTES = {
  home: '/',
  products: '/san-pham',
  productDetail: (id = ':id') => `/san-pham/${id}`,
  about: '/gioi-thieu',
  contact: '/lien-he',
} as const;

export const NAV_ITEMS = [
  { label: 'Trang chủ', to: ROUTES.home },
  { label: 'Sản phẩm', to: ROUTES.products },
  { label: 'Giới thiệu', to: ROUTES.about },
  { label: 'Liên hệ', to: ROUTES.contact },
] as const;
