import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Link } from 'react-router-dom';

import ProductIcon from '@/components/ProductIcon';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { getCategoriesByGroup, groups } from '@/data/groups';

export default function CategoryShowcase() {
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading
        eyebrow="Ngành hàng"
        title="Ba nhóm hàng,"
        highlight="một địa chỉ"
        description="Phân loại rõ ràng để bạn tìm đúng sản phẩm nhanh nhất – dù là chủ nhà, thợ sơn hay xưởng vẽ heo đất."
      />
      <div className="grid gap-6 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.id} delay={i * 150}>
            <Link
              to={`${ROUTES.products}?group=${g.id}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] p-7 text-white shadow-xl transition duration-500 hover:-translate-y-2 hover:shadow-2xl md:p-8"
              style={{ background: `linear-gradient(145deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
            >
              <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full bg-white/15 transition-transform duration-700 group-hover:scale-150" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                <ProductIcon name={g.icon} fontSize="large" />
              </div>
              <h3 className="font-display relative mt-6 text-2xl font-bold">{g.name}</h3>
              <p className="relative mt-1 text-sm font-semibold text-white/80">{g.tagline}</p>
              <p className="relative mt-3 text-sm leading-relaxed text-white/85">{g.description}</p>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {getCategoriesByGroup(g.id).map((c) => (
                  <li
                    key={c.id}
                    className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur"
                  >
                    {c.name}
                  </li>
                ))}
              </ul>
              <span className="relative mt-auto flex items-center gap-2 pt-6 font-semibold">
                Khám phá{' '}
                <ArrowForwardIcon
                  fontSize="small"
                  className="transition-transform group-hover:translate-x-2"
                />
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
