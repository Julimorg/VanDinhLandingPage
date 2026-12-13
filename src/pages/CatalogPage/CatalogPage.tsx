import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import { ROUTES } from '@/constant/routes';
import { getBrand } from '@/data/brands';
import { type CatalogGroup, loadCatalog } from '@/data/catalog';
import Seo from '@/seo/Seo';

import CatalogList from './components/CatalogList';

interface Section {
  key: string;
  title: string;
}

const PIGGY_SECTIONS: Section[] = [
  { key: 'piggy-nhu', title: 'Nhũ Kamai – Nhũ đồng' },
  { key: 'piggy-xang', title: 'Xăng' },
  { key: 'piggy-phu-bong', title: 'Các chất phủ bóng' },
];

function sectionsFor(brandId: string | undefined): { title: string; sections: Section[] } {
  if (!brandId) return { title: 'Danh mục vật tư heo đất', sections: PIGGY_SECTIONS };
  if (brandId === 'bot-tret-khac')
    return {
      title: 'Bột trét các hãng khác',
      sections: [{ key: 'putty-khac', title: 'Tavaco, Spec Walli, Boss, Joton, Meton' }],
    };
  const brand = getBrand(brandId);
  const name = brand?.name ?? brandId;
  const sections: Section[] = [];
  if (brand?.kinds.includes('paint') ?? true)
    sections.push({ key: `paint-${brandId}`, title: 'Sơn' });
  if (brand?.kinds.includes('putty')) sections.push({ key: `putty-${brandId}`, title: 'Bột trét' });
  return { title: name, sections };
}

export default function CatalogPage({ piggy = false }: { piggy?: boolean }) {
  const { brandId } = useParams();
  const { title, sections } = sectionsFor(piggy ? undefined : brandId);
  const [data, setData] = useState<Record<string, CatalogGroup[]> | null>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let cancelled = false;
    Promise.all(sections.map(async (s) => [s.key, await loadCatalog(s.key)] as const)).then(
      (res) => !cancelled && setData(Object.fromEntries(res)),
    );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [brandId, piggy]);

  const loading = !data || sections.some((s) => !(s.key in data));
  const empty = !loading && sections.every((s) => !data[s.key]?.length);
  const crumbs = piggy
    ? [{ label: 'Heo đất', to: ROUTES.piggyHome }, { label: 'Danh mục' }]
    : [{ label: 'Sản phẩm', to: ROUTES.products }, { label: title }];

  return (
    <>
      <Seo title={title} description={`Danh mục sản phẩm ${title} tại Vạn Dinh.`} />
      <PageHero
        title={title}
        description="Danh mục mặt hàng và quy cách có tại cửa hàng. Giá vui lòng liên hệ."
        crumbs={crumbs}
      />
      <section className="container-x py-10 md:py-14">
        {!empty && (
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm theo tên sản phẩm…"
            className="border-line bg-paper mb-8 w-full rounded-full border px-5 py-3 text-base md:max-w-md"
          />
        )}
        {loading && <p className="text-ink/60 text-sm">Đang tải…</p>}
        {empty && (
          <div className="border-line rounded-2xl border border-dashed p-10 text-center">
            <p className="font-semibold">Danh mục {title} đang được cập nhật.</p>
            <p className="text-ink/60 mt-1 text-sm">
              Vui lòng liên hệ cửa hàng để biết sản phẩm có sẵn.
            </p>
            <Link to={ROUTES.contact} className="mt-4 inline-block text-sm font-semibold underline">
              Liên hệ
            </Link>
          </div>
        )}
        {!loading &&
          sections.map((s) => {
            const groups = data[s.key] ?? [];
            if (!groups.length) return null;
            return (
              <div key={s.key} className="mb-14">
                {sections.length > 1 && (
                  <h2 className="mb-6 text-2xl font-black md:text-3xl">{s.title}</h2>
                )}
                <CatalogList groups={groups} query={query} />
              </div>
            );
          })}
      </section>
      <CTASection />
    </>
  );
}
