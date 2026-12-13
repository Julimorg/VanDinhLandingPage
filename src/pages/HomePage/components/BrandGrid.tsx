import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import StarIcon from '@mui/icons-material/Star';
import { Link } from 'react-router-dom';

import BrandLogo from '@/components/BrandLogo';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { getBrandsByKind, getPopularBrands, isPopular } from '@/data/brands';
import { useShopItems } from '@/hooks/useShopItems';
import type { Brand, BrandKind } from '@/interface/product';

function BrandTile({
  brand,
  kind,
  big,
  count,
}: {
  brand: Brand;
  kind: BrandKind;
  big?: boolean;
  count?: number;
}) {
  return (
    <Link
      to={ROUTES.brand(brand.id)}
      className={`group border-line bg-paper hover:border-ink relative flex h-full flex-col justify-between rounded-2xl border p-5 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${big ? 'min-h-52' : 'min-h-36'}`}
    >
      <div className="flex items-start justify-between">
        {isPopular(brand, kind) ? (
          <span className="bg-brand-600 text-onbrand inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide uppercase">
            <StarIcon sx={{ fontSize: 12 }} /> Ưa chuộng
          </span>
        ) : (
          <span />
        )}
        <ArrowOutwardIcon className="opacity-30 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
      </div>
      <div
        className={`flex flex-1 items-center justify-center py-3 ${big ? 'min-h-20' : 'min-h-12'}`}
      >
        <BrandLogo brand={brand} kind={kind} className={big ? 'h-16 md:h-20' : 'h-10'} />
      </div>
      <div className="text-ink/55 text-center text-xs">
        {brand.tagline}
        {count === undefined ? '' : count > 0 ? ` · ${count} mặt hàng` : ' · đang cập nhật'}
      </div>
    </Link>
  );
}

export default function BrandGrid() {
  const { items } = useShopItems('main');
  const counts = new Map<string, number>();
  items.forEach((i) => i.brandId && counts.set(i.brandId, (counts.get(i.brandId) ?? 0) + 1));
  const ready = items.length > 0;
  const popular = getPopularBrands('paint');
  const others = getBrandsByKind('paint').filter((b) => !isPopular(b, 'paint'));
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading
        eyebrow="Thương hiệu"
        title="Hãng sơn nước"
        highlight="chúng tôi phân phối"
        description="Hơn 15 hãng sơn nước phổ biến – bấm vào hãng để xem các dòng sản phẩm có sẵn."
      />
      <Reveal>
        <h3 className="text-ink/50 mb-4 text-sm font-bold tracking-[0.2em] uppercase">
          Được ưa chuộng nhất
        </h3>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-3">
        {popular.map((b, i) => (
          <Reveal key={b.id} delay={i * 100}>
            <BrandTile
              brand={b}
              kind="paint"
              big
              count={ready ? (counts.get(b.id) ?? 0) : undefined}
            />
          </Reveal>
        ))}
      </div>
      <Reveal>
        <h3 className="text-ink/50 mt-12 mb-4 text-sm font-bold tracking-[0.2em] uppercase">
          Các hãng khác
        </h3>
      </Reveal>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
        {others.map((b, i) => (
          <Reveal key={b.id} delay={(i % 5) * 70}>
            <BrandTile brand={b} kind="paint" count={ready ? (counts.get(b.id) ?? 0) : undefined} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
