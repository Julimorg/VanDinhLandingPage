import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import { Link } from 'react-router-dom';

import { ROUTES } from '@/constant/routes';
import { getCategory } from '@/data/groups';
import type { Product } from '@/interface/product';

import ProductIcon from './ProductIcon';

export default function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.categoryId);
  return (
    <Link
      to={ROUTES.productDetail(product.id)}
      className="group border-ink/10 flex h-full flex-col overflow-hidden rounded-3xl border bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
    >
      <div
        className="relative flex h-44 items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.accent}, ${product.accent}99)` }}
      >
        <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/20 transition-transform duration-500 group-hover:scale-150" />
        <div className="absolute -bottom-10 -left-6 h-28 w-28 rounded-full bg-black/10" />
        <ProductIcon
          name={product.icon}
          sx={{ fontSize: 76, color: '#fff' }}
          className="relative drop-shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6"
        />
        {product.badge && (
          <span className="text-brand-600 absolute top-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold shadow">
            {product.badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="text-brand-600 text-xs font-semibold tracking-wide uppercase">
          {category?.name}
        </span>
        <h3 className="mt-1 text-lg leading-snug font-bold">{product.name}</h3>
        <p className="text-ink/65 mt-2 line-clamp-2 text-sm">{product.short}</p>
        {product.swatches && (
          <div className="mt-3 flex gap-1.5">
            {product.swatches.slice(0, 6).map((c) => (
              <span
                key={c}
                className="border-ink/10 h-5 w-5 rounded-full border"
                style={{ background: c }}
              />
            ))}
          </div>
        )}
        <span className="text-brand-600 mt-auto flex items-center gap-1 pt-4 text-sm font-semibold">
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
