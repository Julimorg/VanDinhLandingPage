import AutorenewIcon from '@mui/icons-material/Autorenew';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PaymentsIcon from '@mui/icons-material/Payments';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import VerifiedIcon from '@mui/icons-material/Verified';
import type { ReactNode } from 'react';

import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { features } from '@/data/shop';
import type { Feature } from '@/interface/shop';

const icons: Record<Feature['icon'], ReactNode> = {
  stock: <AutorenewIcon fontSize="large" />,
  quality: <VerifiedIcon fontSize="large" />,
  price: <PaymentsIcon fontSize="large" />,
  color: <ColorLensIcon fontSize="large" />,
  advice: <SupportAgentIcon fontSize="large" />,
  delivery: <LocalShippingIcon fontSize="large" />,
};

export default function WhyUsSection() {
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading
        eyebrow="Vì sao chọn chúng tôi"
        title="Mua sắm"
        highlight="tiện lợi & yên tâm"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 120}>
            <div className="group border-ink/10 h-full rounded-3xl border bg-white p-7 transition duration-300 hover:border-transparent hover:shadow-2xl">
              <div className="bg-brand-50 text-brand-600 group-hover:bg-brand-600 mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 group-hover:rotate-6 group-hover:text-white">
                {icons[f.icon]}
              </div>
              <h3 className="text-xl font-bold">{f.title}</h3>
              <p className="text-ink/65 mt-2 text-sm leading-relaxed">{f.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
