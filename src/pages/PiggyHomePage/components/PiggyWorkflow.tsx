import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { piggySteps } from '@/data/shop';

export default function PiggyWorkflow() {
  return (
    <section className="bg-night py-16 text-white md:py-24">
      <div className="container-x">
        <SectionHeading light eyebrow="Quy trình" title="Từ mộc đến" highlight="thành phẩm" />
        <div className="grid gap-px overflow-hidden rounded-3xl border border-white/15 bg-white/15 md:grid-cols-4">
          {piggySteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className="bg-night">
              <div className="h-full p-7">
                <div className="text-6xl font-black text-white/15">0{i + 1}</div>
                <h3 className="mt-4 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm text-white/65">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
