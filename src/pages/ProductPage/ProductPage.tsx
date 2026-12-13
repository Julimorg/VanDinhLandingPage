import Button from '@mui/material/Button';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import ShopGrid, { ShopSkeleton } from '@/components/ShopGrid';
import { ROUTES } from '@/constant/routes';
import { getBrand, isPopular } from '@/data/brands';
import { getGroupsByEdition } from '@/data/groups';
import type { ShopItem } from '@/data/shopItems';
import { useEdition } from '@/hooks/useEdition';
import { useShopItems } from '@/hooks/useShopItems';
import Seo from '@/seo/Seo';

import ProductFilters, { type FilterOption } from './components/ProductFilters';

const PAGE = 24;
const BRAND_PREVIEW = 12;

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

const count = (
  items: ShopItem[],
  key: (i: ShopItem) => string | undefined,
  name: (id: string) => string,
) => {
  const m = new Map<string, number>();
  items.forEach((i) => {
    const k = key(i);
    if (k) m.set(k, (m.get(k) ?? 0) + 1);
  });
  return [...m].map(([id, n]): FilterOption => ({ id, name: name(id), count: n }));
};

export default function ProductPage() {
  const [params, setParams] = useSearchParams();
  const group = params.get('group') ?? 'all';
  const category = params.get('category') ?? 'all';
  const brand = params.get('brand') ?? 'all';
  const query = params.get('q') ?? '';
  const { edition } = useEdition();
  const isPiggy = edition === 'piggy';
  const { items: all, loading } = useShopItems(edition);
  const [shown, setShown] = useState({ key: '', n: PAGE });

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v && v !== 'all' ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  const allowed = useMemo(() => getGroupsByEdition(edition).map((g) => g.id), [edition]);
  const q = normalize(query.trim());

  // Lọc theo nhóm + hãng + từ khóa (chưa lọc loại) để đếm số lượng cho chip "loại".
  const base = useMemo(
    () =>
      all.filter((p) => {
        if (!allowed.includes(p.group)) return false;
        if (group !== 'all' && p.group !== group) return false;
        if (brand !== 'all' && p.brandId !== brand) return false;
        return !q || normalize(`${p.name} ${p.categoryName} ${p.blurb ?? ''}`).includes(q);
      }),
    [all, allowed, group, brand, q],
  );
  const items = useMemo(
    () => (category === 'all' ? base : base.filter((p) => p.categoryId === category)),
    [base, category],
  );

  const categories = useMemo(
    () =>
      count(
        base,
        (i) => i.categoryId,
        (id) => base.find((i) => i.categoryId === id)?.categoryName ?? id,
      ),
    [base],
  );
  const brandOptions = useMemo(() => {
    if (isPiggy || group === 'vat-tu') return [];
    const scope = all.filter(
      (p) =>
        p.brandId &&
        (category === 'all' || p.categoryId === category) &&
        (!q || normalize(`${p.name} ${p.categoryName}`).includes(q)),
    );
    return count(
      scope,
      (i) => i.brandId,
      (id) => getBrand(id)?.name ?? 'Bột trét khác',
    ).sort(
      (a, b) =>
        Number(!!getBrand(b.id) && isPopular(getBrand(b.id)!, 'paint')) -
          Number(!!getBrand(a.id) && isPopular(getBrand(a.id)!, 'paint')) || b.count - a.count,
    );
  }, [all, isPiggy, group, category, q]);

  const filterKey = `${edition}|${group}|${category}|${brand}|${query}`;
  const limit = brand !== 'all' ? BRAND_PREVIEW : shown.key === filterKey ? shown.n : PAGE;
  const visible = items.slice(0, limit);
  const more = items.length - visible.length;
  const brandName = getBrand(brand)?.name;

  return (
    <>
      <Seo
        title={isPiggy ? 'Vật tư vẽ heo đất' : 'Sản phẩm'}
        description={
          isPiggy
            ? 'Nhũ, Kamai, kim tuyến, bóng PU, bóng NC, xăng nhật, xăng NC, keo tìm và dụng cụ vẽ heo đất.'
            : 'Sơn nước Dulux, Jotun, MyKolor, Nippon, TOA và nhiều hãng khác, bột trét, lăn sơn, cọ, bao tay và vật tư công trình.'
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
      <section className="container-x py-10 md:py-14">
        <ProductFilters
          group={group}
          category={category}
          brand={brand}
          query={query}
          categories={categories}
          brandOptions={brandOptions}
          onGroup={(g) => update({ group: g, category: 'all', brand: 'all' })}
          onCategory={(c) => update({ category: c })}
          onBrand={(b) => update({ brand: b })}
          onQuery={(v) => update({ q: v })}
        />
        <p className="text-ink/60 mb-5 text-sm">
          {loading ? (
            'Đang tải sản phẩm…'
          ) : (
            <>
              Hiển thị <b>{visible.length}</b> / {items.length} sản phẩm
            </>
          )}
        </p>
        {loading ? (
          <ShopSkeleton />
        ) : (
          <ShopGrid items={visible}>
            {more > 0 && (
              <div className="mt-10 text-center">
                {brand !== 'all' ? (
                  <Button
                    component={Link}
                    to={ROUTES.brand(brand)}
                    variant="contained"
                    size="large"
                  >
                    Xem thêm sản phẩm {brandName} ({more}+)
                  </Button>
                ) : (
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => setShown({ key: filterKey, n: limit + PAGE })}
                  >
                    Xem thêm ({more} sản phẩm)
                  </Button>
                )}
              </div>
            )}
          </ShopGrid>
        )}
      </section>
      <CTASection />
    </>
  );
}
