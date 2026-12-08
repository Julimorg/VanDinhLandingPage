import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { getFeaturedProducts } from '@/data/products';

/** Horizontal scroll-snap carousel (different layout from the paint edition's grid). */
export default function PiggyFeatured() {
  const list = getFeaturedProducts().filter((p) => p.group === 'heo-dat');
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Bán chạy" title="Vật tư" highlight="thợ hay dùng" />
      </div>
      <Reveal>
        <div className="flex snap-x snap-mandatory [scrollbar-width:thin] gap-5 overflow-x-auto px-4 pb-6 md:px-[max(2rem,calc((100vw-1200px)/2+2rem))]">
          {list.map((p) => (
            <div key={p.id} className="w-72 shrink-0 snap-start sm:w-80">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
