import ChatIcon from '@mui/icons-material/Chat';
import { memo } from 'react';
import { Link } from 'react-router-dom';

import { getBrand } from '@/data/brands';
import type { ShopItem } from '@/data/shopItems';

import ProductIcon from './ProductIcon';

interface Props {
  item: ShopItem;
  onView: (item: ShopItem) => void;
  onAsk: (item: ShopItem) => void;
}

const MAX_CHIPS = 4;

/** Thẻ sản phẩm kiểu cửa hàng online (không thanh toán): ảnh mặc định, hãng, quy cách, báo giá. */
function ShopCard({ item, onView, onAsk }: Props) {
  const brand = item.brandId ? getBrand(item.brandId) : undefined;
  const logo = brand && item.kind ? brand.logos?.[item.kind] : undefined;
  const sizes = [...new Set(item.variants.flatMap((v) => v.sizes))];
  const variantCount = item.variants.filter((v) => v.label).length;

  return (
    <article className="group border-line bg-paper hover:border-ink flex h-full flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <button
        type="button"
        onClick={() => onView(item)}
        aria-label={`Xem ${item.name}`}
        className="from-cream to-line relative flex aspect-4/3 w-full items-center justify-center overflow-hidden bg-linear-to-br"
      >
        <div className="grid-bg absolute inset-0 opacity-50" />
        {logo ? (
          <img
            src={logo}
            alt=""
            loading="lazy"
            decoding="async"
            className="relative h-14 max-w-[60%] object-contain opacity-90 transition duration-500 group-hover:scale-105"
          />
        ) : (
          <ProductIcon
            name={item.icon}
            sx={{ fontSize: 64 }}
            className="text-ink/80 relative transition duration-500 group-hover:scale-110 group-hover:-rotate-6"
          />
        )}
        {brand && (
          <span className="bg-paper/90 text-ink absolute top-3 left-3 rounded-full px-2.5 py-1 text-[11px] font-bold tracking-wide uppercase shadow-sm">
            {brand.name}
          </span>
        )}
        {item.badge && (
          <span className="bg-brand-600 text-onbrand absolute top-3 right-3 rounded-full px-2.5 py-1 text-[11px] font-bold">
            {item.badge}
          </span>
        )}
        <span className="text-ink/45 absolute right-3 bottom-2 text-[10px]">Ảnh đang cập nhật</span>
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-ink/50 text-[11px] font-bold tracking-wider uppercase">
          {item.categoryName}
        </p>
        <h3 className="mt-1 line-clamp-2 min-h-[2.6em] text-[15px] leading-snug font-bold">
          {item.href ? (
            <Link to={item.href} className="hover:underline">
              {item.name}
            </Link>
          ) : (
            <button
              type="button"
              onClick={() => onView(item)}
              className="text-left hover:underline"
            >
              {item.name}
            </button>
          )}
        </h3>
        {item.blurb && item.href && (
          <p className="text-ink/60 mt-1 line-clamp-2 text-xs">{item.blurb}</p>
        )}
        {(variantCount > 0 || sizes.length > 0) && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {variantCount > 0 && (
              <span className="bg-cream text-ink/80 rounded-md px-2 py-0.5 text-[11px] font-semibold">
                {variantCount} phiên bản
              </span>
            )}
            {sizes.slice(0, MAX_CHIPS).map((s) => (
              <span
                key={s}
                className="border-line text-ink/70 rounded-full border px-2 py-0.5 text-[11px]"
              >
                {s}
              </span>
            ))}
            {sizes.length > MAX_CHIPS && (
              <span className="text-ink/50 text-[11px]">+{sizes.length - MAX_CHIPS}</span>
            )}
          </div>
        )}
        <div className="border-line mt-auto flex items-center justify-between gap-2 border-t pt-3">
          <div className="mt-3">
            <p className="text-ink/45 text-[10px] tracking-wider uppercase">Giá</p>
            <p className="text-sm font-bold">Liên hệ báo giá</p>
          </div>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => onAsk(item)}
              aria-label={`Hỏi giá ${item.name} qua Zalo`}
              className="border-line hover:bg-ink hover:text-paper grid size-10 place-items-center rounded-full border transition"
            >
              <ChatIcon sx={{ fontSize: 18 }} />
            </button>
            {item.href ? (
              <Link
                to={item.href}
                className="bg-ink text-paper inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold"
              >
                Chi tiết
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => onView(item)}
                className="bg-ink text-paper h-10 rounded-full px-4 text-sm font-semibold"
              >
                Chi tiết
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default memo(ShopCard);
