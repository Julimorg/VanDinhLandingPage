import { useEffect, useRef } from 'react';

import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import { createPaintCanScene, type SceneHandle } from './paintCanScene';

export default function PaintCanScene({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current) return;
    let handle: SceneHandle | null = null;
    try {
      handle = createPaintCanScene(host.current, prefersReducedMotion());
    } catch (e) {
      console.error('WebGL unavailable', e);
    }
    return () => handle?.dispose();
  }, []);
  return <div ref={host} className={className} aria-hidden />;
}
