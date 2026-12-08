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
    <div className="border-line from-cream to-line relative flex aspect-square items-center justify-center overflow-hidden rounded-[2rem] border bg-linear-to-br">
      <div className="grid-bg absolute inset-0" />
      <div className="border-ink/10 absolute -top-16 -right-16 h-64 w-64 rounded-full border" />
      <div className="border-ink/10 absolute -bottom-20 -left-10 h-60 w-60 rounded-full border" />
      <div ref={icon}>
        <ProductIcon
          name={product.icon}
          sx={{ fontSize: { xs: 140, md: 200 } }}
          className="text-ink"
        />
      </div>
      {product.swatches && (
        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2 px-4">
          {product.swatches.map((c) => (
            <span
              key={c}
              className="border-paper h-8 w-8 rounded-full border-2 shadow-lg"
              style={{ background: c }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
