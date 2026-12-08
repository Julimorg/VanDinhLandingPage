import { useRef } from 'react';

import { categories, groups } from '@/data/groups';
import { products } from '@/data/products';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';

const stats = [
  { value: groups.length, suffix: '', label: 'Nhóm ngành hàng' },
  { value: categories.length, suffix: '', label: 'Danh mục sản phẩm' },
  { value: products.length, suffix: '+', label: 'Mặt hàng trong kho' },
  { value: 7, suffix: '', label: 'Ngày mở cửa mỗi tuần' },
];

function Stat({ value, suffix, label, start }: (typeof stats)[number] & { start: boolean }) {
  const n = useCountUp(value, start);
  return (
    <div className="text-center">
      <div className="font-display text-gold text-4xl font-extrabold md:text-6xl">
        {n}
        {suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-white/80 md:text-base">{label}</div>
    </div>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  return (
    <section className="from-ink to-ink relative overflow-hidden bg-linear-to-r via-[#1d2e57] py-14 md:py-20">
      <div className="dots-bg absolute inset-0 opacity-30 invert" />
      <div ref={ref} className="container-x relative grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s) => (
          <Stat key={s.label} {...s} start={inView} />
        ))}
      </div>
    </section>
  );
}
