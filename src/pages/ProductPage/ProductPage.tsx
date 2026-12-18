import Button from '@mui/material/Button';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import ShopGrid, { ShopSkeleton } from '@/components/ShopGrid';
import { ROUTES } from '@/constant/routes';
import { getBrand } from '@/data/brands';
import { getGroupsByEdition } from '@/data/groups';
import { useEdition } from '@/hooks/useEdition';
import { useShopItems } from '@/hooks/useShopItems';
import Seo from '@/seo/Seo';
import {
  type FilterState,
  matches,
  parseFilters,
  sortItems,
  writeFilters,
} from '@/utils/shopFilter';

import ProductFilters from './components/ProductFilters';

const PAGE = 24;
const BRAND_PREVIEW = 12;

export default function ProductPage() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);
  const { edition } = useEdition();
  const isPiggy = edition === 'piggy';
  const { items: all, loading } = useShopItems(edition);
  const [shown, setShown] = useState({ key: '', n: PAGE });

  const onChange = (next: Partial<FilterState>) =>
    setParams(writeFilters(params, next), { replace: true });
  const onReset = () =>
    setParams(
      writeFilters(params, {
        q: '',
        cats: [],
        types: [],
        brands: [],
        bands: [],
        colors: [],
        sort: 'default',
      }),
      { replace: true },
    );

  const allowed = useMemo(() => getGroupsByEdition(edition).map((g) => g.id), [edition]);
  const scope = useMemo(() => all.filter((i) => allowed.includes(i.group)), [all, allowed]);
  const items = useMemo(
    () =>
      sortItems(
        scope.filter((i) => matches(i, filters)),
        filters.sort,
      ),
    [scope, filters],
  );

  const showBrands = !isPiggy && filters.group !== 'vat-tu';
  const filterKey = params.toString();
  const single = showBrands && filters.brands.length === 1 ? filters.brands[0] : null;
  const limit = single ? BRAND_PREVIEW : shown.key === filterKey ? shown.n : PAGE;
  const visible = items.slice(0, limit);
  const more = items.length - visible.length;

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
      <section className="container-x py-8 md:py-12">
        <ProductFilters
          items={scope}
          filters={filters}
          total={items.length}
          showBrands={showBrands}
          showColors={isPiggy}
          onChange={onChange}
          onReset={onReset}
        >
          <p className="text-ink/60 mb-4 text-sm" aria-live="polite">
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
            <ShopGrid
              items={visible}
              cols="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 xl:grid-cols-3"
            >
              {more > 0 && (
                <div className="mt-10 text-center">
                  {single ? (
                    <Button
                      component={Link}
                      to={ROUTES.brand(single)}
                      variant="contained"
                      size="large"
                    >
                      Xem thêm sản phẩm {getBrand(single)?.name ?? 'hãng này'} ({more}+)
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
        </ProductFilters>
      </section>
      <CTASection />
    </>
  );
}
