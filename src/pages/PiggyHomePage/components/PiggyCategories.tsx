import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Link } from 'react-router-dom';

import ProductIcon from '@/components/ProductIcon';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { getCategoriesByEdition } from '@/data/groups';
import { products } from '@/data/products';

/** Bento grid – first tile spans 2 columns on large screens. */
export default function PiggyCategories() {
  const cats = getCategoriesByEdition('piggy');
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading eyebrow="Danh mục" title="Mọi thứ cho" highlight="một chú heo đất" />
      <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cats.map((c, i) => (
          <Reveal key={c.id} delay={(i % 4) * 80} className={i === 0 ? 'lg:col-span-2' : ''}>
            <Link
              to={`${ROUTES.piggyProducts}?category=${c.id}`}
              className={`group border-line hover:border-ink flex h-full min-h-44 flex-col justify-between rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 ${i === 0 ? 'bg-ink text-paper' : 'bg-cream'}`}
            >
              <div className="flex items-start justify-between">
                <ProductIcon name={c.icon} sx={{ fontSize: 40 }} />
                <ArrowOutwardIcon className="opacity-40 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
              </div>
              <div>
                <h3 className="text-xl font-black tracking-tight">{c.name}</h3>
                <p className="mt-1 text-sm opacity-60">{c.description}</p>
                <p className="mt-2 text-xs font-bold tracking-widest uppercase opacity-50">
                  {products.filter((p) => p.categoryId === c.id).length} mặt hàng
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
