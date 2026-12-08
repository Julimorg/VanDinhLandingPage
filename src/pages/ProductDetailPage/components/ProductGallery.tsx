import { animate } from 'animejs';
import { useEffect, useRef } from 'react';

import ProductIcon from '@/components/ProductIcon';
import type { Product } from '@/interface/product';

export default function ProductGallery({ product }: { product: Product }) {
  const icon = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!icon.current) return;
    const a = animate(icon.current, {
      translateY: [-10, 10],
      rotate: [-4, 4],
      duration: 2600,
      alternate: true,
      loop: true,
      ease: 'inOutSine',
    });
    return () => {
      a.revert();
    };
  }, []);

  return (
    <div
      className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] shadow-2xl"
      style={{ background: `linear-gradient(135deg, ${product.accent}, ${product.accent}88)` }}
    >
      <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/20" />
      <div className="absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-black/10" />
      <div ref={icon}>
        <ProductIcon
          name={product.icon}
          sx={{ fontSize: { xs: 140, md: 200 }, color: '#fff' }}
          className="drop-shadow-2xl"
        />
      </div>
      {product.swatches && (
        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2 px-4">
          {product.swatches.map((c) => (
            <span
              key={c}
              className="h-8 w-8 rounded-full border-2 border-white shadow-lg"
              style={{ background: c }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
