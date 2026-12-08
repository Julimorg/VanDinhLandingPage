import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CallIcon from '@mui/icons-material/Call';
import PlaceIcon from '@mui/icons-material/Place';

import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { CONTACT } from '@/config/site';

const items = [
  { icon: <PlaceIcon />, label: 'Địa chỉ', value: CONTACT.address },
  { icon: <CallIcon />, label: 'Điện thoại / Zalo', value: CONTACT.phone },
  { icon: <AccessTimeIcon />, label: 'Giờ mở cửa', value: CONTACT.hours },
];

export default function VisitUs() {
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading eyebrow="Ghé thăm" title="Thông tin" highlight="cửa hàng" />
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 120}>
            <div className="border-line h-full rounded-3xl border p-7 text-center transition hover:shadow-xl">
              <div className="bg-brand-600 text-onbrand mx-auto flex h-14 w-14 items-center justify-center rounded-full">
                {it.icon}
              </div>
              <h3 className="mt-4 font-bold">{it.label}</h3>
              <p className="text-ink/70 mt-1 text-sm">{it.value}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
