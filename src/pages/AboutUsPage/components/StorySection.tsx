import CheckCircleIcon from '@mui/icons-material/CheckCircle';

import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { commitments, storyParagraphs } from '@/data/shop';

export default function StorySection() {
  return (
    <section className="container-x py-16 md:py-24">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal variant="left">
          <div className="relative">
            <div className="from-brand-600 to-gold aspect-4/5 rounded-[2rem] bg-linear-to-br via-[#f77f00] p-1.5 shadow-2xl">
              <div className="bg-cream flex h-full w-full flex-col items-center justify-center rounded-[1.7rem] p-8 text-center">
                <div className="animate-float text-8xl">🎨</div>
                <p className="font-display mt-6 text-2xl font-bold">
                  Một tiệm sơn,
                  <br />
                  đủ mọi sắc màu
                </p>
                <p className="text-ink/60 mt-2 text-sm">
                  (Thay bằng ảnh cửa hàng thật trong src/assets)
                </p>
              </div>
            </div>
            <div className="bg-ink absolute -right-3 -bottom-5 rounded-2xl px-5 py-3 text-white shadow-xl md:-right-6">
              <div className="text-xs text-white/70">Phân phối</div>
              <div className="font-bold">Sơn nhà & Vẽ heo đất</div>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Câu chuyện"
            title="Về cửa hàng"
            highlight="của chúng tôi"
          />
          <div className="text-ink/75 -mt-6 space-y-4 md:-mt-8">
            {storyParagraphs.map((p, i) => (
              <Reveal key={i} delay={i * 120}>
                <p className="leading-relaxed">{p}</p>
              </Reveal>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {commitments.map((c, i) => (
              <Reveal key={c} delay={i * 100}>
                <li className="bg-brand-50 flex items-start gap-2 rounded-2xl p-4 text-sm font-medium">
                  <CheckCircleIcon color="primary" fontSize="small" /> {c}
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
