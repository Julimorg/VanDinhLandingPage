import { categories } from '@/data/groups';

export default function MarqueeStrip() {
  const items = [...categories, ...categories];
  return (
    <div className="bg-ink overflow-hidden py-4 text-white">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {items.map((c, i) => (
          <span
            key={`${c.id}-${i}`}
            className="flex items-center gap-10 text-sm font-semibold tracking-wide uppercase"
          >
            {c.name} <span className="text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
