import { getBrand, isPopular } from '@/data/brands';
import { type ShopItem, SIZE_BANDS } from '@/data/shopItems';

export type FacetKey = 'cats' | 'types' | 'brands' | 'bands' | 'colors';
export type SortKey = 'default' | 'name' | 'variants';

export interface FilterState {
  group: string;
  q: string;
  sort: SortKey;
  cats: string[];
  types: string[];
  brands: string[];
  bands: string[];
  colors: string[];
}

export interface FacetOption {
  id: string;
  name: string;
  count: number;
}

const list = (v: string | null) => (v ? v.split(',').filter(Boolean) : []);

/** Màu hiển thị chấm tròn trong bộ lọc màu (heo đất). */
export const COLOR_HEX: Record<string, string> = {
  Đỏ: '#d62839',
  Hồng: '#f06292',
  Tím: '#8e44ad',
  Vàng: '#f5c518',
  'Vàng chanh': '#d4e21f',
  'Vàng lợt': '#f8e9a1',
  'Xanh lá': '#2e9e57',
  'Xanh dương': '#1e6fd9',
  Cam: '#f57c00',
  Đen: '#111111',
  Trắng: '#f4f1ea',
};

export const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

export function parseFilters(p: URLSearchParams): FilterState {
  return {
    group: p.get('group') ?? 'all',
    q: p.get('q') ?? '',
    sort: (p.get('sort') as SortKey) || 'default',
    cats: list(p.get('cat') ?? p.get('category')),
    types: list(p.get('type')),
    brands: list(p.get('brand')),
    bands: list(p.get('size')),
    colors: list(p.get('color')),
  };
}

const PARAM: Record<FacetKey, string> = {
  cats: 'cat',
  types: 'type',
  brands: 'brand',
  bands: 'size',
  colors: 'color',
};

export function writeFilters(prev: URLSearchParams, next: Partial<FilterState>) {
  const p = new URLSearchParams(prev);
  p.delete('category');
  const set = (k: string, v: string) =>
    v && v !== 'all' && v !== 'default' ? p.set(k, v) : p.delete(k);
  if ('group' in next) set('group', next.group!);
  if ('q' in next) set('q', next.q!);
  if ('sort' in next) set('sort', next.sort!);
  (Object.keys(PARAM) as FacetKey[]).forEach((k) => {
    if (k in next) set(PARAM[k], (next[k] as string[]).join(','));
  });
  return p;
}

const tokens = (q: string) => normalize(q.trim()).split(/\s+/).filter(Boolean);

function facetValues(it: ShopItem, key: FacetKey): (string | undefined)[] {
  if (key === 'cats') return [it.categoryId];
  if (key === 'types') return [it.type];
  if (key === 'brands') return [it.brandId];
  if (key === 'colors') return it.colors;
  return it.bands;
}

/** Item có khớp bộ lọc không (có thể bỏ qua một nhóm lọc để đếm số lượng cho nhóm đó). */
export function matches(it: ShopItem, f: FilterState, skip?: FacetKey) {
  if (f.group !== 'all' && it.group !== f.group) return false;
  const t = tokens(f.q);
  if (t.length && !t.every((w) => it.hay.includes(w))) return false;
  return (['cats', 'types', 'brands', 'bands', 'colors'] as FacetKey[]).every((k) => {
    if (k === skip || !f[k].length) return true;
    return facetValues(it, k).some((v) => v && f[k].includes(v));
  });
}

/** Đếm theo từng nhóm lọc với các bộ lọc còn lại đang áp dụng (đếm "thông minh"). */
export function facet(items: ShopItem[], f: FilterState, key: FacetKey): FacetOption[] {
  const m = new Map<string, FacetOption>();
  for (const it of items) {
    if (!matches(it, f, key)) continue;
    for (const v of facetValues(it, key)) {
      if (!v) continue;
      const name =
        key === 'cats'
          ? it.categoryName
          : key === 'types'
            ? it.type
            : key === 'brands'
              ? (getBrand(v)?.name ?? (v === 'bot-tret-khac' ? 'Bột trét hãng khác' : v))
              : key === 'colors'
                ? v
                : (SIZE_BANDS.find((b) => b.id === v)?.name ?? v);
      const o = m.get(v) ?? { id: v, name, count: 0 };
      o.count++;
      m.set(v, o);
    }
  }
  // giữ lại lựa chọn đang chọn dù số lượng = 0
  f[key].forEach((id) => {
    if (!m.has(id)) m.set(id, { id, name: id, count: 0 });
  });
  const out = [...m.values()];
  if (key === 'bands')
    return out.sort(
      (a, b) =>
        SIZE_BANDS.findIndex((x) => x.id === a.id) - SIZE_BANDS.findIndex((x) => x.id === b.id),
    );
  if (key === 'brands') {
    const pop = (id: string) => {
      const b = getBrand(id);
      return b && (isPopular(b, 'paint') || isPopular(b, 'putty')) ? 1 : 0;
    };
    return out.sort((a, b) => pop(b.id) - pop(a.id) || b.count - a.count);
  }
  return out.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'vi'));
}

export function sortItems(items: ShopItem[], sort: SortKey) {
  if (sort === 'name') return [...items].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  if (sort === 'variants')
    return [...items].sort(
      (a, b) =>
        b.variants.reduce((n, v) => n + Math.max(v.sizes.length, 1), 0) -
        a.variants.reduce((n, v) => n + Math.max(v.sizes.length, 1), 0),
    );
  return items;
}

export const activeCount = (f: FilterState) =>
  f.cats.length + f.types.length + f.brands.length + f.bands.length + f.colors.length;
