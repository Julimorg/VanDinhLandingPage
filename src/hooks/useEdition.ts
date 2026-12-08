import { useLocation } from 'react-router-dom';

import { EDITION_ROUTES, ROUTES } from '@/constant/routes';
import type { EditionId } from '@/interface/product';

/** 'piggy' for everything under /heo-dat, otherwise 'main' (sơn nước). */
export function useEdition() {
  const { pathname } = useLocation();
  const edition: EditionId = pathname.startsWith(ROUTES.piggyHome) ? 'piggy' : 'main';
  return { edition, routes: EDITION_ROUTES[edition] };
}
