import { useEffect, useState } from 'react';

import { loadShopItems, type ShopItem } from '@/data/shopItems';
import type { EditionId } from '@/interface/product';

/** Tải (lazy) toàn bộ mặt hàng của một phiên bản website. */
export function useShopItems(edition: EditionId) {
  const [state, setState] = useState<{ edition: EditionId; items: ShopItem[] } | null>(null);
  useEffect(() => {
    let alive = true;
    loadShopItems(edition).then((items) => alive && setState({ edition, items }));
    return () => {
      alive = false;
    };
  }, [edition]);
  const ready = state?.edition === edition;
  return { items: ready ? state.items : [], loading: !ready };
}
