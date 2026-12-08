import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Link } from 'react-router-dom';

import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { brands } from '@/data/brands';
import { products } from '@/data/products';

export default function BrandGrid() {
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading
        eyebrow="Thương hiệu"
        title="Các hãng sơn"
        highlight="chúng tôi phân phối"
        description="Chọn hãng quen thuộc – xem ngay những dòng sơn và vật tư có sẵn."
      />
      <div className="border-line bg-line grid grid-cols-2 gap-px overflow-hidden rounded-3xl border md:grid-cols-3 lg:grid-cols-5">
        {brands.map((b, i) => {
          const count = products.filter((p) => p.brands?.includes(b.id)).length;
          return (
            <Reveal key={b.id} delay={(i % 5) * 70} className="bg-paper">
              <Link
                to={`${ROUTES.products}?brand=${b.id}`}
                className="group hover:bg-night relative flex h-full min-h-40 flex-col justify-between p-5 transition-colors duration-300 hover:text-white md:min-h-48"
              >
                <ArrowOutwardIcon className="self-end opacity-30 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                <div>
                  <div className="text-2xl leading-none font-black tracking-tight md:text-3xl">
                    {b.name}
                  </div>
                  <div className="text-ink/55 mt-2 text-xs group-hover:text-white/70">
                    {b.tagline} · {count} mặt hàng
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
