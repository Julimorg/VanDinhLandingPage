import type { PaintColor } from '@/interface/product';

export type HueGroup =
  'trang' | 'xam-den' | 'do-hong' | 'cam-nau' | 'vang' | 'xanh-la' | 'xanh-duong' | 'tim';

export const HUE_GROUPS: { id: HueGroup; label: string; swatch: string }[] = [
  { id: 'trang', label: 'Trắng & ngà', swatch: '#f5efe3' },
  { id: 'xam-den', label: 'Xám & đen', swatch: '#8a8d91' },
  { id: 'do-hong', label: 'Đỏ & hồng', swatch: '#e07b8a' },
  { id: 'cam-nau', label: 'Cam & nâu', swatch: '#c98a5a' },
  { id: 'vang', label: 'Vàng & be', swatch: '#e6cf86' },
  { id: 'xanh-la', label: 'Xanh lá', swatch: '#8fb996' },
  { id: 'xanh-duong', label: 'Xanh dương', swatch: '#7fa7c9' },
  { id: 'tim', label: 'Tím', swatch: '#a995c7' },
];

export const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const rgbToHsl = ([r, g, b]: [number, number, number]) => {
  const rn = r / 255,
    gn = g / 255,
    bn = b / 255;
  const max = Math.max(rn, gn, bn),
    min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h = max === rn ? ((gn - bn) / d) % 6 : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
  h = (h * 60 + 360) % 360;
  return { h, s, l };
};

export const getHueGroup = (hex: string): HueGroup => {
  const { h, s, l } = rgbToHsl(hexToRgb(hex));
  if (l >= 0.88) return 'trang';
  if (s < 0.12) return 'xam-den';
  if (h < 15 || h >= 330) return 'do-hong';
  if (h < 42) return 'cam-nau';
  if (h < 70) return 'vang';
  if (h < 170) return 'xanh-la';
  if (h < 255) return 'xanh-duong';
  return 'tim';
};

/** True when dark text reads better on this background. */
export const isLight = (hex: string) => {
  const [r, g, b] = hexToRgb(hex);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150;
};

export const parseColors = (rows: string[]): PaintColor[] =>
  rows.map((row) => {
    const [code, name, hex] = row.split('|');
    return { code, name, hex: `#${hex}` };
  });
