import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { piggySteps } from '@/data/shop';

export default function PiggyWorkflow() {
  return (
    <section className="container-x py-14 md:py-20">
      <SectionHeading
        title="Quy trình"
        highlight="vẽ heo đất"
        description="Gợi ý các bước cơ bản và vật tư tương ứng."
      />
      <div className="grid gap-5 md:grid-cols-4">
        {piggySteps.map((s, i) => (
          <Reveal key={s.title} delay={i * 100}>
            <div className="border-line bg-paper h-full rounded-2xl border p-6">
              <div className="bg-brand-600 text-onbrand flex h-10 w-10 items-center justify-center rounded-full font-bold">
                {i + 1}
              </div>
              <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
              <p className="text-ink/65 mt-1 text-sm">{s.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
