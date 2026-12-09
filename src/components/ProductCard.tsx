import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { memo } from 'react';
import { Link } from 'react-router-dom';

import { productPath } from '@/constant/routes';
import { getBrand } from '@/data/brands';
import { getCategory } from '@/data/groups';
import type { Product } from '@/interface/product';

import ProductIcon from './ProductIcon';

function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  return (
    <Link
      to={productPath(product)}
      className="group border-line bg-paper hover:border-ink flex h-full flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
    >
      <div className="from-cream to-line relative flex h-40 items-center justify-center overflow-hidden bg-linear-to-br">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <ProductIcon
          name={product.icon}
          sx={{ fontSize: 68 }}
          className="text-ink relative transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
        />
        {product.badge && (
          <span className="bg-brand-600 text-onbrand absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-ink/50 text-xs font-semibold tracking-widest uppercase">
          {category?.name}
        </span>
        <h3 className="mt-1 text-lg leading-snug font-bold">{product.name}</h3>
        <p className="text-ink/60 mt-2 line-clamp-2 text-sm">{product.short}</p>
        {product.brands && (
          <p className="text-ink/70 mt-3 line-clamp-1 text-xs font-medium">
            {product.brands
              .slice(0, 4)
              .map((b) => getBrand(b)?.name)
              .join(' · ')}
            {product.brands.length > 4 && ` +${product.brands.length - 4} hãng`}
          </p>
        )}
        {product.swatches && (
          <div className="mt-3 flex gap-1.5">
            {product.swatches.slice(0, 6).map((c) => (
              <span
                key={c}
                className="border-ink/20 h-5 w-5 rounded-full border"
                style={{ background: c }}
              />
            ))}
          </div>
        )}
        <p className="mt-3 text-sm font-semibold">
          <span className="text-ink/50 text-xs font-normal">Giá tham khảo: </span>
          {product.price ?? 'Liên hệ'}
        </p>
        <span className="mt-auto flex items-center gap-1 pt-3 text-sm font-semibold">
          Xem chi tiết{' '}
          <ArrowOutwardIcon
            sx={{ fontSize: 16 }}
            className="transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

export default memo(ProductCard);
