import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';

import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import { getCategory } from '@/data/groups';
import { products } from '@/data/products';
import Seo from '@/seo/Seo';

import ProductFilters from './components/ProductFilters';
import ProductGrid from './components/ProductGrid';

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

export default function ProductPage() {
  const [params, setParams] = useSearchParams();
  const group = params.get('group') ?? 'all';
  const category = params.get('category') ?? 'all';
  const query = params.get('q') ?? '';

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v && v !== 'all' ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  const items = useMemo(() => {
    const q = normalize(query.trim());
    return products.filter((p) => {
      if (group !== 'all' && p.group !== group) return false;
      if (category !== 'all' && p.categoryId !== category) return false;
      if (!q) return true;
      return normalize(`${p.name} ${p.short} ${getCategory(p.categoryId)?.name ?? ''}`).includes(q);
    });
  }, [group, category, query]);

  return (
    <>
      <Seo
        title="Sản phẩm"
        description="Sơn nhà, vật tư xây dựng và nguyên liệu vẽ heo đất: nhũ, Kamai, kim tuyến, bóng PU, bóng NC, xăng nhật, xăng NC."
      />
      <PageHero
        title="Sản phẩm"
        description="Sơn nhà & công trình, vật tư xây dựng và trọn bộ nguyên liệu vẽ heo đất."
        crumbs={[{ label: 'Sản phẩm' }]}
      />
      <section className="container-x py-12 md:py-16">
        <ProductFilters
          group={group}
          category={category}
          query={query}
          onGroup={(g) => update({ group: g, category: 'all' })}
          onCategory={(c) => update({ category: c })}
          onQuery={(q) => update({ q })}
        />
        <p className="text-ink/60 mb-6 text-sm">
          Hiển thị <b>{items.length}</b> sản phẩm
        </p>
        <ProductGrid key={`${group}-${category}-${query}`} items={items} />
      </section>
      <CTASection />
    </>
  );
}
