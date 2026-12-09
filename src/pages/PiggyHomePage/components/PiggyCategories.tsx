import { Link } from 'react-router-dom';

import ProductIcon from '@/components/ProductIcon';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { getCategoriesByEdition } from '@/data/groups';
import { products } from '@/data/products';

export default function PiggyCategories() {
  return (
    <section className="container-x py-14 md:py-20">
      <SectionHeading title="Danh mục" highlight="sản phẩm" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {getCategoriesByEdition('piggy').map((c, i) => (
          <Reveal key={c.id} delay={(i % 4) * 80}>
            <Link
              to={`${ROUTES.piggyProducts}?category=${c.id}`}
              className="group border-line bg-paper hover:border-brand-600 flex h-full flex-col rounded-2xl border p-6 text-center transition hover:shadow-lg"
            >
              <div className="bg-brand-100 text-brand-600 group-hover:bg-brand-600 group-hover:text-onbrand mx-auto flex h-16 w-16 items-center justify-center rounded-full transition">
                <ProductIcon name={c.icon} fontSize="large" />
              </div>
              <h3 className="mt-4 text-lg font-bold">{c.name}</h3>
              <p className="text-ink/60 mt-1 text-sm">{c.description}</p>
              <p className="text-brand-600 mt-auto pt-3 text-xs font-semibold">
                {products.filter((p) => p.categoryId === c.id).length} mặt hàng
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
