import ChatIcon from '@mui/icons-material/Chat';
import PaletteIcon from '@mui/icons-material/Palette';
import StarIcon from '@mui/icons-material/Star';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';

import BrandLogo from '@/components/BrandLogo';
import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import ShopGrid, { ShopSkeleton } from '@/components/ShopGrid';
import { ROUTES } from '@/constant/routes';
import { brands, getBrand, isPopular } from '@/data/brands';
import { colorBrands } from '@/data/colors';
import { useShopItems } from '@/hooks/useShopItems';
import Seo from '@/seo/Seo';
import { askShopOnZalo } from '@/utils/inquiry';
import {
  type FilterState,
  matches,
  parseFilters,
  sortItems,
  writeFilters,
} from '@/utils/shopFilter';

import ProductFilters from '../ProductPage/components/ProductFilters';

const PAGE = 24;

const PERKS = [
  'Báo giá nhanh qua Zalo / điện thoại',
  'Tư vấn chọn đúng dòng & định mức',
  'Giá sỉ cho thợ, nhà thầu',
];

/** Trang chi tiết một hãng (hoặc danh mục heo đất): banner hãng + lưới thẻ sản phẩm. */
export default function CatalogPage({ piggy = false }: { piggy?: boolean }) {
  const { brandId = '' } = useParams();
  const edition = piggy ? 'piggy' : 'main';
  const { items: all, loading } = useShopItems(edition);
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);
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

  const special = brandId === 'bot-tret-khac';
  const brand = getBrand(brandId);
  const title = piggy
    ? 'Danh mục vật tư heo đất'
    : special
      ? 'Bột trét các hãng khác'
      : (brand?.name ?? 'Thương hiệu');

  const own = useMemo(
    () => (piggy ? all : all.filter((i) => i.brandId === brandId)),
    [all, piggy, brandId],
  );
  const items = useMemo(
    () =>
      sortItems(
        own.filter((i) => matches(i, filters)),
        filters.sort,
      ),
    [own, filters],
  );
  const cats = useMemo(() => new Set(own.map((i) => i.categoryId)), [own]);
  const filterKey = params.toString();
  const limit = shown.key === filterKey ? shown.n : PAGE;
  const visible = items.slice(0, limit);
  const colorBrand = colorBrands.find((c) => c.id === brandId);
  const popular = brand && (isPopular(brand, 'paint') || isPopular(brand, 'putty'));
  const others = brands.filter((b) => b.id !== brandId).slice(0, 12);
  const unknown = !piggy && !special && !brand;

  return (
    <>
      <Seo title={title} description={`Sản phẩm ${title} tại Vạn Dinh – liên hệ báo giá.`} />
      <PageHero
        title={title}
        description={
          piggy
            ? 'Nhũ, xăng, chất phủ bóng và vật tư vẽ heo đất – bấm vào sản phẩm để chọn quy cách và hỏi giá.'
            : (brand?.tagline ?? 'Chọn sản phẩm, xem quy cách và hỏi giá nhanh qua Zalo.')
        }
        crumbs={
          piggy
            ? [{ label: 'Heo đất', to: ROUTES.piggyHome }, { label: 'Danh mục' }]
            : [{ label: 'Sản phẩm', to: ROUTES.products }, { label: title }]
        }
      />
      <section className="container-x py-8 md:py-12">
        {!piggy && (
          <div className="border-line bg-paper mb-8 flex flex-col gap-5 rounded-3xl border p-5 md:flex-row md:items-center md:justify-between md:p-7">
            <div className="flex items-center gap-5">
              <div className="from-cream to-line grid h-20 w-32 shrink-0 place-items-center rounded-2xl bg-linear-to-br p-3">
                {brand ? (
                  <BrandLogo brand={brand} kind={brand.kinds[0]} className="max-h-12" />
                ) : (
                  <span className="font-black">Bột trét</span>
                )}
              </div>
              <div>
                {popular && (
                  <span className="bg-brand-600 text-onbrand mb-1 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    <StarIcon sx={{ fontSize: 12 }} /> Ưa chuộng
                  </span>
                )}
                <h2 className="text-xl font-black md:text-2xl">{title}</h2>
                <p className="text-ink/60 text-sm">
                  {loading ? '…' : `${own.length} mặt hàng · ${cats.size} nhóm sản phẩm`}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="contained"
                startIcon={<ChatIcon />}
                onClick={() => askShopOnZalo(`Tôi muốn hỏi giá sản phẩm hãng ${title}`)}
              >
                Hỏi giá hãng này
              </Button>
              {colorBrand && (
                <Button
                  component={Link}
                  to={`${ROUTES.colors}?brand=${colorBrand.id}`}
                  variant="outlined"
                  startIcon={<PaletteIcon />}
                >
                  Xem bảng màu
                </Button>
              )}
            </div>
          </div>
        )}
        <ul className="mb-8 grid gap-2 sm:grid-cols-3">
          {PERKS.map((p) => (
            <li key={p} className="bg-cream rounded-xl px-4 py-3 text-sm font-medium">
              ✓ {p}
            </li>
          ))}
        </ul>

        {!loading && own.length === 0 ? (
          <div className="border-line rounded-2xl border border-dashed p-10 text-center">
            <p className="font-semibold">
              {unknown ? 'Không tìm thấy hãng này.' : `Sản phẩm ${title} đang được cập nhật.`}
            </p>
            <p className="text-ink/60 mt-1 text-sm">
              Vui lòng liên hệ cửa hàng để biết sản phẩm có sẵn.
            </p>
            <Button component={Link} to={ROUTES.products} sx={{ mt: 2 }} variant="outlined">
              Xem tất cả sản phẩm
            </Button>
          </div>
        ) : (
          <>
            <ProductFilters
              items={own}
              filters={filters}
              total={items.length}
              showBrands={false}
              showColors={piggy}
              showGroups={false}
              searchPlaceholder={`Tìm trong ${title}...`}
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
                  {items.length > visible.length && (
                    <div className="mt-10 text-center">
                      <Button
                        variant="outlined"
                        size="large"
                        onClick={() => setShown({ key: filterKey, n: limit + PAGE })}
                      >
                        Xem thêm ({items.length - visible.length} sản phẩm)
                      </Button>
                    </div>
                  )}
                </ShopGrid>
              )}
            </ProductFilters>
          </>
        )}

        {!piggy && (
          <div className="mt-16">
            <h3 className="mb-4 text-lg font-bold">Các hãng khác</h3>
            <div className="flex flex-wrap gap-2">
              {others.map((b) => (
                <Chip
                  key={b.id}
                  component={Link}
                  to={ROUTES.brand(b.id)}
                  label={b.name}
                  variant="outlined"
                  clickable
                />
              ))}
            </div>
          </div>
        )}
      </section>
      <CTASection />
    </>
  );
}
