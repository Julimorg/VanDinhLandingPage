import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';

import ProductIcon from '@/components/ProductIcon';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { getCategoriesByGroup, getGroupsByEdition } from '@/data/groups';

export default function CategoryShowcase() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Ngành hàng"
          title="Sơn nước &"
          highlight="vật tư công trình"
          description="Phân loại rõ ràng để bạn tìm đúng sản phẩm nhanh nhất."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {getGroupsByEdition('main').map((g, i) => (
            <Reveal key={g.id} delay={i * 150}>
              <div
                className={`flex h-full flex-col rounded-3xl p-7 md:p-9 ${i === 0 ? 'bg-night text-white' : 'border-line bg-paper border'}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${i === 0 ? 'bg-white/10' : 'bg-ink text-paper'}`}
                  >
                    <ProductIcon name={g.icon} fontSize="large" />
                  </div>
                  <span className="text-xs font-bold tracking-[0.25em] uppercase opacity-50">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-3xl font-black tracking-tight">{g.name}</h3>
                <p
                  className={`mt-3 text-sm leading-relaxed ${i === 0 ? 'text-white/70' : 'text-ink/60'}`}
                >
                  {g.description}
                </p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {getCategoriesByGroup(g.id).map((c) => (
                    <li key={c.id}>
                      <Link
                        to={`${ROUTES.products}?group=${g.id}&category=${c.id}`}
                        className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm font-semibold transition ${i === 0 ? 'border-white/15 hover:bg-white hover:text-black' : 'border-line hover:bg-ink hover:text-paper'}`}
                      >
                        {c.name} <ArrowForwardIcon sx={{ fontSize: 16 }} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
