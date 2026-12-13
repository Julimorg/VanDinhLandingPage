import type { CatalogGroup } from '@/data/catalog';

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

interface Props {
  groups: CatalogGroup[];
  query: string;
}

/** Danh sách sản phẩm gom theo loại → tên → biến thể/quy cách. */
export default function CatalogList({ groups, query }: Props) {
  const q = normalize(query.trim());
  const shown = groups
    .map((g) => ({
      ...g,
      items: q ? g.items.filter((it) => normalize(`${g.type} ${it.name}`).includes(q)) : g.items,
    }))
    .filter((g) => g.items.length > 0);

  if (!shown.length)
    return <p className="text-ink/60 py-8 text-sm">Không tìm thấy sản phẩm nào.</p>;

  return (
    <div className="space-y-10">
      {shown.map((g) => (
        <section key={g.type} className="defer-render">
          <h3 className="border-line mb-4 flex items-baseline justify-between gap-3 border-b pb-2 text-lg font-bold md:text-xl">
            <span>{g.type}</span>
            <span className="text-ink/45 shrink-0 text-xs font-medium">
              {g.items.length} mặt hàng
            </span>
          </h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {g.items.map((it) => (
              <li key={it.name} className="border-line bg-paper rounded-xl border p-4">
                <p className="text-[15px] leading-snug font-semibold">{it.name}</p>
                <div className="mt-2.5 space-y-1.5">
                  {it.variants.map((v) => (
                    <div key={v.label} className="flex flex-wrap items-center gap-1.5">
                      {v.label && (
                        <span className="bg-cream text-ink/80 rounded-md px-2 py-0.5 text-xs font-semibold">
                          {v.label}
                        </span>
                      )}
                      {v.sizes.map((s) => (
                        <span
                          key={s}
                          className="border-line text-ink/70 rounded-full border px-2.5 py-0.5 text-xs"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
