import ChatIcon from '@mui/icons-material/Chat';
import PaletteIcon from '@mui/icons-material/Palette';
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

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

const PAGE = 24;
const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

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
  const [category, setCategory] = useState('all');
  const [type, setType] = useState('all');
  const [query, setQuery] = useState('');
  const [limit, setLimit] = useState(PAGE);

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
  const q = normalize(query.trim());
  const base = useMemo(
    () => own.filter((i) => !q || normalize(`${i.name} ${i.categoryName}`).includes(q)),
    [own, q],
  );
  const inCat = category === 'all' ? base : base.filter((i) => i.categoryId === category);
  const types = useMemo(() => {
    const m = new Map<string, number>();
    inCat.forEach((i) => m.set(i.type, (m.get(i.type) ?? 0) + 1));
    return [...m].sort((a, b) => b[1] - a[1]);
  }, [inCat]);
  const items = type === 'all' ? inCat : inCat.filter((i) => i.type === type);
  const cats = useMemo(() => {
    const m = new Map<string, { name: string; n: number }>();
    base.forEach((i) =>
      m.set(i.categoryId, { name: i.categoryName, n: (m.get(i.categoryId)?.n ?? 0) + 1 }),
    );
    return [...m];
  }, [base]);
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
                  {loading ? '…' : `${own.length} mặt hàng · ${cats.length} nhóm sản phẩm`}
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
            <div className="mb-6 space-y-4">
              <TextField
                size="small"
                placeholder={`Tìm trong ${title}...`}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setLimit(PAGE);
                }}
                sx={{ width: { xs: '100%', md: 340 } }}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                  },
                }}
              />
              <div className="flex flex-wrap gap-2">
                <Chip
                  label="Tất cả"
                  color={category === 'all' ? 'primary' : 'default'}
                  onClick={() => {
                    setCategory('all');
                    setType('all');
                    setLimit(PAGE);
                  }}
                />
                {cats.map(([id, c]) => (
                  <Chip
                    key={id}
                    label={`${c.name} (${c.n})`}
                    color={category === id ? 'primary' : 'default'}
                    onClick={() => {
                      setCategory(id);
                      setType('all');
                      setLimit(PAGE);
                    }}
                  />
                ))}
              </div>
              {types.length > 1 && (
                <div className="border-line flex flex-wrap items-center gap-2 border-t pt-3">
                  <span className="text-ink/50 text-xs font-bold tracking-widest uppercase">
                    Phân nhóm
                  </span>
                  <Chip
                    size="small"
                    variant="outlined"
                    label="Tất cả"
                    color={type === 'all' ? 'primary' : 'default'}
                    onClick={() => setType('all')}
                  />
                  {types.map(([t, n]) => (
                    <Chip
                      key={t}
                      size="small"
                      variant="outlined"
                      label={`${t} (${n})`}
                      color={type === t ? 'primary' : 'default'}
                      onClick={() => {
                        setType(t);
                        setLimit(PAGE);
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
            {loading ? (
              <ShopSkeleton />
            ) : (
              <ShopGrid items={visible}>
                <p className="text-ink/55 mt-8 text-center text-sm">
                  Hiển thị {visible.length} / {items.length} sản phẩm
                </p>
                {items.length > visible.length && (
                  <div className="mt-3 text-center">
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => setLimit((n) => n + PAGE)}
                    >
                      Xem thêm sản phẩm
                    </Button>
                  </div>
                )}
              </ShopGrid>
            )}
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
