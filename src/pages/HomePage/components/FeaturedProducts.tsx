import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useState } from 'react';

import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { getGroupsByEdition } from '@/data/groups';
import { getFeaturedProducts } from '@/data/products';
import type { GroupId } from '@/interface/product';

export default function FeaturedProducts() {
  const [group, setGroup] = useState<GroupId>('son-nuoc');
  const list = getFeaturedProducts().filter((p) => p.group === group);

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
        <div key={group} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={i * 100}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
