import ProductIcon from '@/components/ProductIcon';
import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { getCategoriesByGroup, groups } from '@/data/groups';

export default function BusinessLines() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Lĩnh vực kinh doanh" title="Chúng tôi" highlight="phân phối gì?" />
        <div className="grid gap-6 lg:grid-cols-3">
          {groups.map((g, i) => (
            <Reveal key={g.id} delay={i * 130}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl text-white"
                  style={{
                    background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})`,
                  }}
                >
                  <ProductIcon name={g.icon} />
                </div>
                <h3 className="mt-5 text-xl font-bold">{g.name}</h3>
                <p className="text-ink/65 mt-2 text-sm">{g.description}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  {getCategoriesByGroup(g.id).map((c) => (
                    <li key={c.id} className="flex items-center gap-2">
                      <span className="bg-brand-600 h-1.5 w-1.5 rounded-full" />
                      {c.name}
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
