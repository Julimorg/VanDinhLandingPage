export type Finish = 'none' | 'nc' | 'pu';
export type PatternId = 'none' | 'swirl' | 'flower' | 'stripe' | 'dot' | 'lattice';

export interface PigConfig {
  baseId: string;
  metallic: boolean;
  finish: Finish;
  glitter: { on: boolean; color: string; density: number };
  pattern: { id: PatternId; color: string; width: number };
  brush: { color: string; size: number };
}

export interface BaseColor {
  id: string;
  name: string;
  hex: string;
  /** Nhũ (ánh kim) – tự bật hiệu ứng ánh kim khi chọn */
  metal?: boolean;
  /** Sản phẩm trong cửa hàng tương ứng */
  productId: string;
}

export const BASE_COLORS: BaseColor[] = [
  { id: 'nhu-vang', name: 'Nhũ vàng', hex: '#d4af37', metal: true, productId: 'nhu-vang' },
  { id: 'nhu-bac', name: 'Nhũ bạc', hex: '#c9ced6', metal: true, productId: 'nhu-bac' },
  { id: 'nhu-dong', name: 'Nhũ đồng', hex: '#b87333', metal: true, productId: 'nhu-dong' },
  { id: 'do', name: 'Đỏ', hex: '#d62839', productId: 'kamai-bang-mau' },
  { id: 'hong', name: 'Hồng', hex: '#f0629b', productId: 'kamai-bang-mau' },
  { id: 'tim', name: 'Tím', hex: '#7b3fb5', productId: 'kamai-bang-mau' },
  { id: 'xanh-la', name: 'Xanh lá', hex: '#2e9e5b', productId: 'kamai-bang-mau' },
  { id: 'xanh-dam', name: 'Xanh đậm', hex: '#0b3d6b', productId: 'kamai-bang-mau' },
  { id: 'xanh-duong', name: 'Xanh dương', hex: '#2f80ed', productId: 'kamai-bang-mau' },
  { id: 'cam', name: 'Cam', hex: '#f77f00', productId: 'kamai-bang-mau' },
  { id: 'den', name: 'Đen', hex: '#16161a', productId: 'kamai-bang-mau' },
  { id: 'trang', name: 'Trắng', hex: '#f4f1ea', productId: 'kamai-bang-mau' },
];

export const GLITTER_COLORS = [
  { id: 'bac', name: 'Bạc', value: '#e5e7eb' },
  { id: 'vang', name: 'Vàng', value: '#ffd54a' },
  { id: 'hong', name: 'Hồng', value: '#ff5fa2' },
  { id: 'xanh', name: 'Xanh dương', value: '#4cc9f0' },
  { id: 'tim', name: 'Tím', value: '#b66bff' },
  { id: 'rainbow', name: 'Ngũ sắc', value: 'rainbow' },
];

export const LINE_COLORS = [
  { id: 'trang', name: 'Trắng', value: '#ffffff' },
  { id: 'vang', name: 'Vàng', value: '#f5c542' },
  { id: 'den', name: 'Đen', value: '#111111' },
  { id: 'do', name: 'Đỏ', value: '#d62839' },
  { id: 'xanh', name: 'Xanh đậm', value: '#0b3d6b' },
];

export const PATTERNS: { id: PatternId; name: string }[] = [
  { id: 'none', name: 'Không' },
  { id: 'swirl', name: 'Xoáy' },
  { id: 'flower', name: 'Hoa' },
  { id: 'stripe', name: 'Sọc' },
  { id: 'dot', name: 'Chấm bi' },
  { id: 'lattice', name: 'Lưới' },
];

export const FINISHES: { id: Finish; name: string; hint: string }[] = [
  { id: 'none', name: 'Không phủ', hint: 'Mờ, màu thật' },
  { id: 'nc', name: 'Bóng NC', hint: 'Bóng vừa, khô nhanh' },
  { id: 'pu', name: 'Bóng PU', hint: 'Bóng sâu như gương' },
];

export const DEFAULT_CONFIG: PigConfig = {
  baseId: 'nhu-vang',
  metallic: true,
  finish: 'pu',
  glitter: { on: false, color: 'rainbow', density: 0.5 },
  pattern: { id: 'swirl', color: '#ffffff', width: 2 },
  brush: { color: '#ffffff', size: 3 },
};

export const getBase = (id: string) => BASE_COLORS.find((b) => b.id === id) ?? BASE_COLORS[0];
