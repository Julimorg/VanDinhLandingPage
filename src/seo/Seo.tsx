import { useEffect } from 'react';

import { SITE } from '@/config/site';

interface SeoProps {
  title?: string;
  description?: string;
}

/** Lightweight document <title>/<meta description> manager (no extra dependency). */
export default function Seo({ title, description }: SeoProps) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} – ${SITE.slogan}`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
  return null;
}
