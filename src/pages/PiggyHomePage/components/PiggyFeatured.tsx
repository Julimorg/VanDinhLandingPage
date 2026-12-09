import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { getFeaturedProducts } from '@/data/products';

export default function PiggyFeatured() {
  const list = getFeaturedProducts().filter((p) => p.group === 'heo-dat');
  return (
    <section className="bg-cream py-14 md:py-20">
      <div className="container-x">
        <SectionHeading title="Sản phẩm" highlight="bán chạy" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p, i) => (
            <Reveal key={p.id} delay={(i % 4) * 80}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button component={Link} to={ROUTES.piggyProducts} variant="outlined" size="large">
            Xem tất cả vật tư
          </Button>
        </div>
      </div>
    </section>
  );
}
