/**
 * Danh mục chi tiết (mã / tên / quy cách) theo hãng – dữ liệu nằm trong ./data/<kind>-<brand>.ts
 * và chỉ được tải khi người dùng mở trang tương ứng. Chưa có giá.
 * Thêm hãng mới: tạo file ./data/paint-<id hãng>.ts (cùng định dạng) – không cần khai báo thêm.
 */
const loaders = import.meta.glob<{ default: string[] }>('./data/*.ts');

export interface CatalogVariant {
  label: string;
  sizes: string[];
}
export interface CatalogItem {
  name: string;
  variants: CatalogVariant[];
}
export interface CatalogGroup {
  type: string;
  items: CatalogItem[];
}

export const hasCatalog = (key: string) => `./data/${key}.ts` in loaders;

/** Tách "Tên – Biến thể" (màu / base) khi biến thể ngắn gọn. */
function splitVariant(name: string): [string, string] {
  const i = name.lastIndexOf(' – ');
  if (i < 0) return [name, ''];
  const v = name.slice(i + 3).trim();
  if (v.length <= 24 || /^Màu/i.test(v)) return [name.slice(0, i).trim(), v];
  return [name, ''];
}

export function groupCatalog(rows: string[]): CatalogGroup[] {
  const groups = new Map<string, Map<string, Map<string, string[]>>>();
  for (const row of rows) {
    const [type, rawName, size] = row.split('|');
    const [name, variant] = splitVariant(rawName);
    const items = groups.get(type) ?? new Map<string, Map<string, string[]>>();
    const variants = items.get(name) ?? new Map<string, string[]>();
    const sizes = variants.get(variant) ?? [];
    if (size && !sizes.includes(size)) sizes.push(size);
    variants.set(variant, sizes);
    items.set(name, variants);
    groups.set(type, items);
  }
  return [...groups].map(([type, items]) => ({
    type,
    items: [...items].map(([name, variants]) => ({
      name,
      variants: [...variants].map(([label, sizes]) => ({ label, sizes })),
    })),
  }));
}

export async function loadCatalog(key: string): Promise<CatalogGroup[]> {
  const load = loaders[`./data/${key}.ts`];
  if (!load) return [];
  return groupCatalog((await load()).default);
}

/** Tải nhiều file danh mục theo tiền tố khoá (vd 'paint-', 'putty-'). */
export async function loadCatalogKeys(prefixes: string[]) {
  const keys = Object.keys(loaders)
    .map((f) => f.replace('./data/', '').replace('.ts', ''))
    .filter((k) => prefixes.some((p) => k.startsWith(p)));
  return Promise.all(keys.map(async (key) => ({ key, groups: await loadCatalog(key) })));
}
