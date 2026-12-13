import SearchOffIcon from '@mui/icons-material/SearchOff';
import { useState } from 'react';

import QuickView from '@/components/QuickView';
import ShopCard from '@/components/ShopCard';
import type { ShopItem } from '@/data/shopItems';
import { askShopOnZalo, inquiryText } from '@/utils/inquiry';

export function ShopSkeleton({ n = 8 }: { n?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: n }, (_, i) => (
        <div key={i} className="border-line bg-cream/60 h-80 animate-pulse rounded-2xl border" />
      ))}
    </div>
  );
}

interface Props {
  items: ShopItem[];
  /** Hiển thị thêm ở dưới lưới (nút "Xem thêm"...) */
  children?: React.ReactNode;
  cols?: string;
}

/** Lưới thẻ sản phẩm + xem nhanh / hỏi giá. */
export default function ShopGrid({ items, children, cols }: Props) {
  const [view, setView] = useState<ShopItem | null>(null);
  if (!items.length) {
    return (
      <div className="text-ink/60 py-16 text-center">
        <SearchOffIcon sx={{ fontSize: 56 }} />
        <p className="mt-2 text-lg font-semibold">Không tìm thấy sản phẩm phù hợp</p>
        <p className="text-sm">Hãy thử từ khóa khác hoặc liên hệ để được tư vấn.</p>
      </div>
    );
  }
  return (
    <>
      <div
        className={
          cols ?? 'grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
        }
      >
        {items.map((it) => (
          <ShopCard
            key={it.id}
            item={it}
            onView={setView}
            onAsk={(i) => askShopOnZalo(inquiryText(i))}
          />
        ))}
      </div>
      {children}
      <QuickView item={view} onClose={() => setView(null)} />
    </>
  );
}
