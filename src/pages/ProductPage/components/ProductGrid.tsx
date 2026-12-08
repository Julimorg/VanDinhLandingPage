import SearchOffIcon from '@mui/icons-material/SearchOff';

import ProductCard from '@/components/ProductCard';
import Reveal from '@/components/Reveal';
import type { Product } from '@/interface/product';

export default function ProductGrid({ items }: { items: Product[] }) {
  if (!items.length) {
    return (
      <div className="text-ink/60 py-20 text-center">
        <SearchOffIcon sx={{ fontSize: 64 }} />
        <p className="mt-2 text-lg font-semibold">Không tìm thấy sản phẩm phù hợp</p>
        <p className="text-sm">Hãy thử từ khóa khác hoặc liên hệ để được tư vấn.</p>
      </div>
    );
  }
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 80}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
