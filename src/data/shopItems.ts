import type { CatalogVariant } from '@/data/catalog';
import { loadCatalogKeys } from '@/data/catalog';
import type { BrandKind, EditionId, GroupId, IconKey, Product } from '@/interface/product';

import { getBrand } from './brands';
import { getCategory } from './groups';
import { products } from './products';

/** Một mặt hàng hiển thị trên thẻ sản phẩm (từ danh mục hãng hoặc sản phẩm viết tay). */
export interface ShopItem {
  id: string;
  brandId?: string;
  kind?: BrandKind;
  group: GroupId;
  categoryId: string;
  categoryName: string;
  /** 'Loại / Phân nhóm' gốc trong danh mục của cửa hàng */
  type: string;
  name: string;
  variants: CatalogVariant[];
  /** Nhóm kích cỡ: nho | vua | lon | rat-lon */
  bands: string[];
  /** Màu sắc (từ nhãn phiên bản) – dùng cho bộ lọc heo đất */
  colors: string[];
  /** Chuỗi tìm kiếm đã bỏ dấu */
  hay: string;
  icon: IconKey;
  /** Có trang chi tiết riêng (sản phẩm viết tay) */
  href?: string;
  blurb?: string;
  badge?: string;
}

interface Bucket {
  id: string;
  name: string;
  icon: IconKey;
  test: RegExp;
}

/** Gom các "loại" rất đa dạng trong catalogue hãng thành vài nhóm dễ lọc. Thứ tự = độ ưu tiên. */
const PAINT_BUCKETS: Bucket[] = [
  { id: 'bot-tret', name: 'Bột trét & matit', icon: 'wall', test: /bột trét|matít|mastic/i },
  { id: 'chong-tham', name: 'Chống thấm', icon: 'waterproof', test: /chống thấm/i },
  { id: 'chong-ri', name: 'Sơn chống rỉ', icon: 'shield', test: /rỉ|rỉ sét|primer sơn lót chống/i },
  { id: 'son-lot', name: 'Sơn lót', icon: 'layers', test: /lót/i },
  { id: 'epoxy', name: 'Sơn epoxy', icon: 'floor', test: /epoxy/i },
  { id: 'son-xit', name: 'Sơn xịt', icon: 'paint', test: /xịt/i },
  { id: 'keo', name: 'Keo & phụ trợ', icon: 'glue', test: /\bkeo\b|chà ron|\btint\b|màu pha/i },
  {
    id: 'dau-kim-loai',
    name: 'Sơn dầu & kim loại',
    icon: 'metal',
    test: /dầu|kẽm|kim loại|alkyd|phản quang/i,
  },
  { id: 'go-pu', name: 'Sơn gỗ & PU', icon: 'brush', test: /gỗ|pu\b|ultran/i },
  {
    id: 'ngoai-that',
    name: 'Sơn ngoại thất',
    icon: 'building',
    test: /ngoại thất|(?<!\p{L})ngoài(?!\p{L})/iu,
  },
  {
    id: 'noi-that',
    name: 'Sơn nội thất',
    icon: 'home',
    test: /nội thất|trần|(?<!\p{L})trong(?!\p{L})/iu,
  },
  { id: 'khac', name: 'Sơn khác', icon: 'paint', test: /./ },
];

const PIGGY_BUCKETS: Bucket[] = [
  { id: 'nhu', name: 'Nhũ', icon: 'sparkle', test: /nhũ|nhủ/i },
  {
    id: 'mau-pha',
    name: 'Màu pha (Kamai, Exel, tinh màu)',
    icon: 'palette',
    test: /kamai|exel|tinh màu/i,
  },
  { id: 'bot-chu', name: 'Bột chu', icon: 'glitter', test: /bột chu|bột phủ/i },
  { id: 'kim-tuyen', name: 'Kim tuyến', icon: 'glitter', test: /kim tuyến/i },
  { id: 'xang', name: 'Xăng & dung môi', icon: 'solvent', test: /xăng/i },
  { id: 'keo', name: 'Keo tìm & keo dán', icon: 'glue', test: /keo/i },
  { id: 'dung-cu', name: 'Cọ & dụng cụ vẽ', icon: 'brush', test: /cọ|bút|dụng cụ/i },
  { id: 'phu-bong', name: 'Chất phủ bóng (PU, NC)', icon: 'gloss', test: /./ },
];

/** Danh mục sản phẩm viết tay → nhóm heo đất thống nhất (tránh trùng nhóm với danh mục hãng). */
const PIGGY_FROM_CATEGORY: Record<string, string> = {
  'mau-nhu': 'nhu',
  kamai: 'mau-pha',
  'kim-tuyen': 'kim-tuyen',
  'dung-moi': 'xang',
  'bong-phu': 'phu-bong',
  'keo-ket-dinh': 'keo',
  'dung-cu-ve': 'dung-cu',
};

/** Tên màu gọn từ nhãn phiên bản: "Xanh Dương (đậm)" → "Xanh dương". */
const colorOf = (label: string) => {
  const c = label
    .replace(/\(.*?\)/g, '')
    .trim()
    .toLowerCase();
  return c ? c.charAt(0).toUpperCase() + c.slice(1) : '';
};

const TOOLS_BUCKET: Bucket = {
  id: 'dung-cu-son',
  name: getCategory('dung-cu-son')?.name ?? 'Dụng cụ sơn',
  icon: 'brush',
  test: /./,
};

const bucketOf = (list: Bucket[], type: string) => list.find((b) => b.test.test(type)) ?? list[0];

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const SIZE_BANDS = [
  { id: 'nho', name: 'Nhỏ (≤ 1 lít/kg)' },
  { id: 'vua', name: 'Vừa (2 – 5 lít/kg)' },
  { id: 'lon', name: 'Lớn (6 – 20 lít/kg)' },
  { id: 'rat-lon', name: 'Rất lớn (> 20 lít/kg)' },
];

/** '5L', 'Bộ 1KG', '0.8LIT', '750ml' → nhóm kích cỡ theo lít/kg. */
function bandOf(size: string): string | undefined {
  const m = size.match(/(\d+(?:[.,]\d+)?)\s*(ml|lit|lít|l|kg|g)\b/i);
  if (!m) return undefined;
  let n = parseFloat(m[1].replace(',', '.'));
  const u = m[2].toLowerCase();
  if (u === 'ml' || u === 'g') n /= 1000;
  if (n <= 1) return 'nho';
  if (n <= 5) return 'vua';
  if (n <= 20) return 'lon';
  return 'rat-lon';
}

const bandsOf = (variants: CatalogVariant[]) => [
  ...new Set(variants.flatMap((v) => v.sizes.map(bandOf)).filter((b): b is string => !!b)),
];

const hayOf = (...parts: (string | undefined)[]) =>
  parts
    .filter(Boolean)
    .join(' ')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .toLowerCase();

const fromProduct = (p: Product): ShopItem => {
  const pb =
    p.group === 'heo-dat'
      ? PIGGY_BUCKETS.find((b) => b.id === PIGGY_FROM_CATEGORY[p.categoryId])
      : undefined;
  return buildHandwritten(p, pb);
};

const buildHandwritten = (p: Product, pb?: Bucket): ShopItem => ({
  id: p.id,
  group: p.group,
  categoryId: pb?.id ?? p.categoryId,
  categoryName: pb?.name ?? getCategory(p.categoryId)?.name ?? '',
  colors: [],
  type: getCategory(p.categoryId)?.name ?? '',
  name: p.name,
  variants: [{ label: '', sizes: p.packaging }],
  bands: [],
  hay: hayOf(p.name, p.short, getCategory(p.categoryId)?.name),
  icon: p.icon,
  href: p.group === 'heo-dat' ? `/heo-dat/san-pham/${p.id}` : `/san-pham/${p.id}`,
  blurb: p.short,
  badge: p.badge,
});

const cache: Partial<Record<EditionId, Promise<ShopItem[]>>> = {};

/** Xen kẽ theo hãng để trang "Tất cả" thấy đa dạng thay vì dồn một hãng. */
function interleave(items: ShopItem[]): ShopItem[] {
  const queues = new Map<string, ShopItem[]>();
  items.forEach((it) => {
    const k = it.brandId ?? '_';
    queues.set(k, [...(queues.get(k) ?? []), it]);
  });
  const lists = [...queues.values()];
  const out: ShopItem[] = [];
  for (let i = 0; out.length < items.length; i++) {
    lists.forEach((l) => l[i] && out.push(l[i]));
  }
  return out;
}

export function loadShopItems(edition: EditionId): Promise<ShopItem[]> {
  cache[edition] ??= (async () => {
    const piggy = edition === 'piggy';
    const handwritten = products
      .filter((p) => (piggy ? p.group === 'heo-dat' : p.group === 'vat-tu'))
      .map(fromProduct);
    const files = await loadCatalogKeys(piggy ? ['piggy-'] : ['paint-', 'putty-', 'tools-']);
    const catalog: ShopItem[] = files.flatMap(({ key, groups }) => {
      const [kindRaw, ...rest] = key.split('-');
      const tools = kindRaw === 'tools';
      const brandId =
        piggy || tools ? undefined : rest.join('-') === 'khac' ? 'bot-tret-khac' : rest.join('-');
      const buckets = piggy ? PIGGY_BUCKETS : PAINT_BUCKETS;
      return groups.flatMap((g) =>
        g.items.map((it): ShopItem => {
          let pg = tools
            ? TOOLS_BUCKET
            : bucketOf(buckets, kindRaw === 'putty' ? 'bột trét' : g.type);
          if (!tools && pg.id === 'khac') pg = bucketOf(buckets, it.name);
          return {
            id: `${key}-${slug(it.name)}`,
            brandId,
            kind: piggy || tools ? undefined : (kindRaw as BrandKind),
            group: piggy ? 'heo-dat' : tools ? 'vat-tu' : 'son-nuoc',
            categoryId: pg.id,
            categoryName: pg.name,
            type: g.type,
            name: it.name,
            variants: it.variants,
            bands: bandsOf(it.variants),
            colors: piggy
              ? [...new Set(it.variants.map((v) => colorOf(v.label)).filter(Boolean))]
              : [],
            hay: hayOf(
              it.name,
              g.type,
              pg.name,
              brandId && getBrand(brandId)?.name,
              ...it.variants.map((v) => v.label),
            ),
            icon: pg.icon,
            blurb: g.type,
          };
        }),
      );
    });
    if (piggy) {
      // Heo đất: xếp theo nhóm hàng (nhũ → màu → bóng…) cho dễ tìm
      const order = (i: ShopItem) => PIGGY_BUCKETS.findIndex((b) => b.id === i.categoryId);
      return [...catalog, ...handwritten].sort((a, b) => order(a) - order(b));
    }
    return [...interleave(catalog), ...handwritten];
  })();
  return cache[edition]!;
}
