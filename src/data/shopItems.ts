import type { CatalogVariant } from '@/data/catalog';
import { loadCatalogKeys } from '@/data/catalog';
import type { BrandKind, EditionId, GroupId, IconKey, Product } from '@/interface/product';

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
  name: string;
  variants: CatalogVariant[];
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
  { id: 'xang', name: 'Xăng', icon: 'solvent', test: /xăng/i },
  { id: 'phu-bong', name: 'Chất phủ bóng', icon: 'gloss', test: /./ },
];

const bucketOf = (list: Bucket[], type: string) => list.find((b) => b.test.test(type)) ?? list[0];

const slug = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const fromProduct = (p: Product): ShopItem => ({
  id: p.id,
  group: p.group,
  categoryId: p.categoryId,
  categoryName: getCategory(p.categoryId)?.name ?? '',
  name: p.name,
  variants: [{ label: '', sizes: p.packaging }],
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
    const files = await loadCatalogKeys(piggy ? ['piggy-'] : ['paint-', 'putty-']);
    const catalog: ShopItem[] = files.flatMap(({ key, groups }) => {
      const [kindRaw, ...rest] = key.split('-');
      const brandId = piggy
        ? undefined
        : rest.join('-') === 'khac'
          ? 'bot-tret-khac'
          : rest.join('-');
      const buckets = piggy ? PIGGY_BUCKETS : PAINT_BUCKETS;
      return groups.flatMap((g) =>
        g.items.map((it): ShopItem => {
          let pg = bucketOf(buckets, kindRaw === 'putty' ? 'bột trét' : g.type);
          if (pg.id === 'khac') pg = bucketOf(buckets, it.name);
          return {
            id: `${key}-${slug(it.name)}`,
            brandId,
            kind: piggy ? undefined : (kindRaw as BrandKind),
            group: piggy ? 'heo-dat' : 'son-nuoc',
            categoryId: pg.id,
            categoryName: pg.name,
            name: it.name,
            variants: it.variants,
            icon: pg.icon,
            blurb: g.type,
          };
        }),
      );
    });
    return [...interleave(catalog), ...handwritten];
  })();
  return cache[edition]!;
}
