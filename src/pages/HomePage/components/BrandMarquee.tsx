import { brands } from '@/data/brands';

export default function BrandMarquee() {
  const items = [...brands, ...brands];
  return (
    <div className="border-line bg-night overflow-hidden border-y py-5 text-white">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
        {items.map((b, i) => (
          <span
            key={`${b.id}-${i}`}
            className="flex items-center gap-12 text-xl font-black tracking-tight uppercase md:text-2xl"
          >
            {b.name} <span className="text-white/30">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
