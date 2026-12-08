import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import { getCategory, getGroupsByEdition } from '@/data/groups';
import { products } from '@/data/products';
import { useEdition } from '@/hooks/useEdition';
import Seo from '@/seo/Seo';

import ProductFilters from './components/ProductFilters';
import ProductGrid from './components/ProductGrid';

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

export default function ProductPage() {
  const [params, setParams] = useSearchParams();
  const group = params.get('group') ?? 'all';
  const category = params.get('category') ?? 'all';
  const brand = params.get('brand') ?? 'all';
  const query = params.get('q') ?? '';
  const { edition } = useEdition();
  const isPiggy = edition === 'piggy';

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v && v !== 'all' ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  const items = useMemo(() => {
    const q = normalize(query.trim());
    const allowed = getGroupsByEdition(edition).map((g) => g.id);
    return products.filter((p) => {
      if (!allowed.includes(p.group)) return false;
      if (brand !== 'all' && !p.brands?.includes(brand)) return false;
      if (group !== 'all' && p.group !== group) return false;
      if (category !== 'all' && p.categoryId !== category) return false;
      if (!q) return true;
      return normalize(`${p.name} ${p.short} ${getCategory(p.categoryId)?.name ?? ''}`).includes(q);
    });
  }, [edition, group, category, brand, query]);

  return (
    <>
      <Seo
        title={isPiggy ? 'Vật tư vẽ heo đất' : 'Sản phẩm'}
        description={
          isPiggy
            ? 'Nhũ, Kamai, kim tuyến, bóng PU, bóng NC, xăng nhật, xăng NC, keo tìm và dụng cụ vẽ heo đất.'
            : 'Sơn nước Bạch Tuyết, Kova, MyKolor và nhiều hãng khác, bột trét, lăn sơn, cọ, bao tay và vật tư công trình.'
        }
      />
      <PageHero
        title={isPiggy ? 'Vật tư vẽ heo đất' : 'Sản phẩm'}
        description={
          isPiggy
            ? 'Nhũ, Kamai, kim tuyến, xăng, bóng phủ, keo và dụng cụ vẽ.'
            : 'Sơn nước nhiều hãng, bột trét, lăn sơn, cọ, bao tay và vật tư công trình.'
        }
        crumbs={[{ label: isPiggy ? 'Heo đất' : 'Sản phẩm' }]}
      />
      <section className="container-x py-12 md:py-16">
        <ProductFilters
          group={group}
          category={category}
          brand={brand}
          query={query}
          onGroup={(g) => update({ group: g, category: 'all', brand: 'all' })}
          onCategory={(c) => update({ category: c })}
          onBrand={(b) => update({ brand: b })}
          onQuery={(q) => update({ q })}
        />
        <p className="text-ink/60 mb-6 text-sm">
          Hiển thị <b>{items.length}</b> sản phẩm
        </p>
        <ProductGrid key={`${group}-${category}-${brand}-${query}`} items={items} />
      </section>
      <CTASection />
    </>
  );
}
