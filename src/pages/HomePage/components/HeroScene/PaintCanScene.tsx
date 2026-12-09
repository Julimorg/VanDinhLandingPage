import { useEffect, useRef } from 'react';

import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import type { SceneHandle } from './paintCanScene';

type NavConn = Navigator & { connection?: { saveData?: boolean } };

// three.js is loaded lazily (own chunk) after the first paint, and skipped on data-saver.
export default function PaintCanScene({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = host.current;
    if (!el || (navigator as NavConn).connection?.saveData) return;
    let handle: SceneHandle | null = null;
    let cancelled = false;
    const start = () => {
      import('./paintCanScene')
        .then((m) => {
          if (cancelled) return;
          handle = m.createPaintCanScene(el, prefersReducedMotion());
        })
        .catch((e) => console.error('WebGL unavailable', e));
    };
    const id = window.setTimeout(start, 200);
    return () => {
      cancelled = true;
      window.clearTimeout(id);
      handle?.dispose();
    };
  }, []);
  return <div ref={host} className={className} aria-hidden />;
}
