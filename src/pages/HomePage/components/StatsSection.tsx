import { useRef } from 'react';

import { getBrandsByKind } from '@/data/brands';
import { getCategoriesByEdition } from '@/data/groups';
import { products } from '@/data/products';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';

const stats = [
  { value: getBrandsByKind('paint').length, suffix: '+', label: 'Hãng sơn phân phối' },
  { value: getCategoriesByEdition('main').length, suffix: '', label: 'Danh mục sản phẩm' },
  {
    value: products.filter((p) => p.group !== 'heo-dat').length,
    suffix: '+',
    label: 'Mặt hàng trong kho',
  },
  { value: 7, suffix: '', label: 'Ngày mở cửa mỗi tuần' },
];

function Stat({ value, suffix, label, start }: (typeof stats)[number] & { start: boolean }) {
  const n = useCountUp(value, start);
  return (
    <div className="text-center">
      <div className="text-4xl font-extrabold text-white md:text-6xl">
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
    <section className="bg-night relative overflow-hidden py-14 md:py-20">
      <div className="grid-bg absolute inset-0 opacity-40 invert" />
      <div ref={ref} className="container-x relative grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s) => (
          <Stat key={s.label} {...s} start={inView} />
        ))}
      </div>
    </section>
  );
}
