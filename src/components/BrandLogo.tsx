import type { Brand, BrandKind } from '@/interface/product';

interface Props {
  brand: Brand;
  kind: BrandKind;
  className?: string;
}

/** Shows the brand logo if we have one, otherwise a typographic wordmark. */
export default function BrandLogo({ brand, kind, className = 'h-12' }: Props) {
  const src = brand.logos?.[kind];
  if (src) {
    return (
      <img
        src={src}
        alt={brand.name}
        loading="lazy"
        decoding="async"
        className={`${className} w-auto max-w-full object-contain`}
      />
    );
  }
  return (
    <span className="text-ink text-2xl leading-none font-black tracking-tight md:text-3xl">
      {brand.name}
    </span>
  );
}
