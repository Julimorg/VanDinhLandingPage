import { Link } from 'react-router-dom';

import { SITE } from '@/config/site';
import { useEdition } from '@/hooks/useEdition';

export default function Logo({ light }: { light?: boolean }) {
  const { routes } = useEdition();
  return (
    <Link to={routes.home} className="flex items-center gap-2.5" aria-label={SITE.name}>
      <span className="bg-brand-600 text-onbrand flex h-10 w-10 items-center justify-center rounded-lg">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden fill="currentColor">
          <path d="M10 14h12l10 28 10-28h12L38 52h-12z" />
        </svg>
      </span>
      <span
        className={`text-xl leading-none font-black tracking-tight uppercase ${light ? 'text-white' : 'text-ink'}`}
      >
        {SITE.name}
      </span>
    </Link>
  );
}
