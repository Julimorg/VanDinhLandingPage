import CircularProgress from '@mui/material/CircularProgress';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import { colorBrands, getColorBrand } from '@/data/colors';
import type { PaintColor } from '@/interface/product';
import Seo from '@/seo/Seo';
import { getHueGroup, type HueGroup } from '@/utils/color';

import ColorDialog from './components/ColorDialog';
import ColorFilters from './components/ColorFilters';
import ColorGrid from './components/ColorGrid';

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

export default function ColorPage() {
  const [params, setParams] = useSearchParams();
  const brandId = getColorBrand(params.get('brand') ?? '')
    ? params.get('brand')!
    : colorBrands[0].id;
  const brand = getColorBrand(brandId)!;
  const collection =
    brand.collections.find((c) => c.id === params.get('collection')) ?? brand.collections[0];
  const hue = (params.get('hue') ?? 'all') as HueGroup | 'all';
  const query = params.get('q') ?? '';

  const key = `${brand.id}/${collection.id}`;
  const [loaded, setLoaded] = useState<{ key: string; colors: PaintColor[] } | null>(null);
  const [selected, setSelected] = useState<PaintColor | null>(null);
  const loading = loaded?.key !== key;
  const colors = useMemo(() => (loaded && !loading ? loaded.colors : []), [loaded, loading]);

  useEffect(() => {
    let alive = true;
    collection.load().then((c) => {
      if (alive) setLoaded({ key, colors: c });
    });
    return () => {
      alive = false;
    };
  }, [collection, key]);

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v && v !== 'all' ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  const hexGroups = useMemo(
    () => new Map(colors.map((c) => [c.code, getHueGroup(c.hex)])),
    [colors],
  );
  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return colors.filter(
      (c) =>
        (hue === 'all' || hexGroups.get(c.code) === hue) &&
        (!q || normalize(`${c.code} ${c.name}`).includes(q)),
    );
  }, [colors, hue, query, hexGroups]);

  return (
    <>
      <Seo
        title="Bảng màu sơn"
        description="Bảng màu sơn MyKolor, Jotun, Bạch Tuyết: tra cứu mã màu, tên màu và mã hex."
      />
      <PageHero
        title="Bảng màu sơn"
        description="Tra cứu mã màu của các hãng sơn, chọn màu rồi liên hệ để được pha đúng mã."
        crumbs={[{ label: 'Bảng màu' }]}
      />
      <section className="container-x py-12 md:py-16">
        <ColorFilters
          brand={brand.id}
          collection={collection.id}
          hue={hue}
          query={query}
          onBrand={(id) => update({ brand: id, collection: 'all', hue: 'all' })}
          onCollection={(id) => update({ collection: id })}
          onHue={(h) => update({ hue: h })}
          onQuery={(q) => update({ q })}
        />
        <div className="text-ink/60 mb-6 flex flex-wrap items-center justify-between gap-2 text-sm">
          <span>
            {loading ? (
              'Đang tải...'
            ) : (
              <>
                Hiển thị <b>{filtered.length}</b> màu · {collection.name}
              </>
            )}
          </span>
          {brand.source && (
            <a
              href={brand.source.url}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink underline"
            >
              Nguồn: {brand.source.label}
            </a>
          )}
        </div>
        {loading ? (
          <div className="grid place-items-center py-24">
            <CircularProgress />
          </div>
        ) : colors.length === 0 ? (
          <div className="border-line text-ink/60 rounded-2xl border border-dashed py-20 text-center">
            <p className="text-lg font-semibold">Bảng màu {brand.name} đang được cập nhật</p>
            <p className="mt-1 text-sm">Vui lòng liên hệ cửa hàng để xem bảng màu mẫu thực tế.</p>
          </div>
        ) : (
          <ColorGrid key={`${key}-${hue}-${query}`} colors={filtered} onSelect={setSelected} />
        )}
        <p className="text-ink/50 mt-10 text-xs">
          Mã màu, tên màu và mã hex được tham khảo từ thông tin công bố trên website của từng hãng.
          Màu hiển thị trên màn hình có thể khác màu sơn thực tế; vui lòng xem bảng màu mẫu tại cửa
          hàng trước khi quyết định. Tên và nhãn hiệu thuộc về chủ sở hữu tương ứng.
        </p>
      </section>
      <ColorDialog
        color={selected}
        brandName={brand.name}
        collectionName={collection.name}
        onClose={() => setSelected(null)}
      />
      <CTASection />
    </>
  );
}
