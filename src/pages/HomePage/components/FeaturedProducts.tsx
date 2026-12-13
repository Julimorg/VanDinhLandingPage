import Button from '@mui/material/Button';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useState } from 'react';
import { Link } from 'react-router-dom';

import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import ShopGrid, { ShopSkeleton } from '@/components/ShopGrid';
import { ROUTES } from '@/constant/routes';
import { getBrand, isPopular } from '@/data/brands';
import { getGroupsByEdition } from '@/data/groups';
import { getFeaturedProducts } from '@/data/products';
import type { ShopItem } from '@/data/shopItems';
import { useShopItems } from '@/hooks/useShopItems';
import type { GroupId } from '@/interface/product';

export default function FeaturedProducts() {
  const [group, setGroup] = useState<GroupId>('son-nuoc');
  const { items, loading } = useShopItems('main');
  const list: ShopItem[] = (() => {
    if (group === 'vat-tu') {
      const ids = new Set(getFeaturedProducts().map((p) => p.id));
      return items.filter((i) => i.group === 'vat-tu' && ids.has(i.id)).slice(0, 8);
    }
    // Mỗi hãng một mặt hàng, hãng ưa chuộng lên trước.
    const seen = new Set<string>();
    const picks = items.filter((i) => {
      if (i.group !== 'son-nuoc' || !i.brandId || seen.has(i.brandId)) return false;
      seen.add(i.brandId);
      return true;
    });
    const pop = (i: ShopItem) => {
      const b = i.brandId ? getBrand(i.brandId) : undefined;
      return b && (isPopular(b, 'paint') || isPopular(b, 'putty')) ? 1 : 0;
    };
    return picks.sort((a, b) => pop(b) - pop(a)).slice(0, 8);
  })();

  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Nổi bật" title="Sản phẩm" highlight="được chọn nhiều" />
        <Reveal className="mb-10 flex justify-center">
          <Tabs
            value={group}
            onChange={(_, v: GroupId) => setGroup(v)}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            sx={{
              bgcolor: '#fff',
              borderRadius: 999,
              px: 1,
              boxShadow: 1,
              maxWidth: '100%',
              '& .MuiTabs-indicator': { display: 'none' },
              '& .MuiTab-root': { borderRadius: 999, minHeight: 44, my: 0.5, fontWeight: 600 },
              '& .Mui-selected': {
                bgcolor: 'primary.main',
                color: '#fff !important',
              },
            }}
          >
            {getGroupsByEdition('main').map((g) => (
              <Tab key={g.id} value={g.id} label={g.name} />
            ))}
          </Tabs>
        </Reveal>
        {loading ? (
          <ShopSkeleton n={4} />
        ) : (
          <ShopGrid key={group} items={list}>
            <div className="mt-10 text-center">
              <Button component={Link} to={ROUTES.products} variant="outlined" size="large">
                Xem tất cả sản phẩm
              </Button>
            </div>
          </ShopGrid>
        )}
      </div>
    </section>
  );
}
