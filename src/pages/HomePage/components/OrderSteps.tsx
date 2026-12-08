import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { orderSteps } from '@/data/shop';

export default function OrderSteps() {
  return (
    <section className="bg-cream py-16 md:py-24">
      <div className="container-x">
        <SectionHeading eyebrow="Quy trình" title="Đặt hàng chỉ với" highlight="4 bước" />
        <div className="relative grid gap-6 md:grid-cols-4">
          <div className="border-brand-600/30 absolute top-8 right-[12%] left-[12%] hidden h-0.5 border-t-2 border-dashed md:block" />
          {orderSteps.map((s, i) => (
            <Reveal key={s.title} delay={i * 140}>
              <div className="relative text-center">
                <div className="bg-brand-600 font-display shadow-brand-600/30 ring-cream mx-auto flex h-16 w-16 items-center justify-center rounded-full text-2xl font-bold text-white shadow-lg ring-8">
                  {i + 1}
                </div>
                <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                <p className="text-ink/65 mt-2 text-sm">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
