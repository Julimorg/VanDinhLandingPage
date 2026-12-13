import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import SectionHeading from '@/components/SectionHeading';
import ShopGrid, { ShopSkeleton } from '@/components/ShopGrid';
import { ROUTES } from '@/constant/routes';
import { getFeaturedProducts } from '@/data/products';
import { useShopItems } from '@/hooks/useShopItems';

export default function PiggyFeatured() {
  const { items, loading } = useShopItems('piggy');
  const featured = new Set(getFeaturedProducts().map((p) => p.id));
  const hand = items.filter((i) => featured.has(i.id));
  const catalog = items.filter((i) => !i.href);
  // Xen kẽ sản phẩm nổi bật và mặt hàng danh mục (nhũ, xăng, phủ bóng)
  const list = [...hand.slice(0, 4), ...catalog.filter((_, i) => i % 3 === 0).slice(0, 4)];
  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-x">
        <SectionHeading title="Sản phẩm" highlight="bán chạy" />
        {loading ? (
          <ShopSkeleton n={4} />
        ) : (
          <ShopGrid items={list}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Button component={Link} to={ROUTES.piggyProducts} variant="contained" size="large">
                Xem tất cả vật tư
              </Button>
              <Button component={Link} to={ROUTES.piggyCatalog} variant="outlined" size="large">
                Danh mục nhũ – xăng – phủ bóng
              </Button>
            </div>
          </ShopGrid>
        )}
      </div>
    </section>
  );
}
