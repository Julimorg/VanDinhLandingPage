import { Link } from 'react-router-dom';

import { SITE } from '@/config/site';
import { ROUTES } from '@/constant/routes';

export default function Logo({ light }: { light?: boolean }) {
  return (
    <Link to={ROUTES.home} className="flex items-center gap-2.5" aria-label={SITE.name}>
      <span className="bg-brand-600 shadow-brand-600/30 flex h-10 w-10 items-center justify-center rounded-xl shadow-lg">
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden>
          <path d="M14 42c0-9 8-16 18-16s18 7 18 16H14z" fill="#fff" />
          <circle cx="32" cy="20" r="6" fill="#fcbf49" />
        </svg>
      </span>
      <span
        className={`font-display text-xl leading-none font-bold ${light ? 'text-white' : 'text-ink'}`}
      >
        {SITE.name}
      </span>
    </Link>
  );
}
