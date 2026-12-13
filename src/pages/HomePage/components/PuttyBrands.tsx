import { Link } from 'react-router-dom';

import BrandLogo from '@/components/BrandLogo';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { ROUTES } from '@/constant/routes';
import { getBrandsByKind, isPopular, sortByPopularity } from '@/data/brands';

export default function PuttyBrands() {
  const list = sortByPopularity(getBrandsByKind('putty'), 'putty');
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          eyebrow="Bột trét xi măng"
          title="Bột trét"
          highlight="trong nhà & ngoài trời"
          description="Việt Mỹ và Maxilite là hai hãng bột trét được dùng nhiều nhất tại cửa hàng."
        />
        <div className="grid gap-4 sm:grid-cols-3">
          {list.map((b, i) => (
            <Reveal key={b.id} delay={i * 100}>
              <Link
                to={ROUTES.brand(b.id)}
                className="group border-line bg-paper hover:border-ink flex h-full min-h-48 flex-col items-center justify-between rounded-2xl border p-6 text-center transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase ${isPopular(b, 'putty') ? 'bg-brand-600 text-onbrand' : 'bg-cream text-ink/50'}`}
                >
                  {isPopular(b, 'putty') ? '★ Ưa chuộng' : 'Bột trét'}
                </span>
                <BrandLogo brand={b} kind="putty" className="h-16" />
                <span className="text-sm font-semibold">Xem bột trét {b.name}</span>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="text-ink/60 mt-6 text-center text-sm">
          Ngoài ra còn Tavaco, Spec Walli, Boss, Joton, Meton –{' '}
          <Link to={ROUTES.brand('bot-tret-khac')} className="text-ink font-semibold underline">
            xem bột trét các hãng khác
          </Link>
        </p>
      </div>
    </section>
  );
}
