import { type MutableRefObject, useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import type { PigConfig } from '../scene/config';
import type { PigScene } from '../scene/pigScene';

interface Props {
  cfg: PigConfig;
  drawing: boolean;
  sceneRef: MutableRefObject<PigScene | null>;
}

/** Loads three.js on demand (separate chunk) and mounts the 3D pig. */
export default function PigCanvas({ cfg, drawing, sceneRef }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [hint, setHint] = useState(true);
  const first = useRef({ cfg, drawing });

  useEffect(() => {
    let cancelled = false;
    let scene: PigScene | null = null;
    import('../scene/pigScene')
      .then(({ createPigScene }) => {
        if (cancelled || !host.current) return;
        scene = createPigScene(host.current, prefersReducedMotion());
        scene.apply(first.current.cfg);
        scene.setDrawing(first.current.drawing);
        sceneRef.current = scene;
        setStatus('ready');
      })
      .catch((e) => {
        console.error('3D unavailable', e);
        if (!cancelled) setStatus('error');
      });
    const t = window.setTimeout(() => setHint(false), 6000);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      scene?.dispose();
      sceneRef.current = null;
    };
  }, [sceneRef]);

  useEffect(() => {
    sceneRef.current?.apply(cfg);
  }, [cfg, sceneRef, status]);

  useEffect(() => {
    sceneRef.current?.setDrawing(drawing);
  }, [drawing, sceneRef, status]);

  return (
    <div className="relative h-full w-full" onPointerDown={() => setHint(false)}>
      <div ref={host} className="h-full w-full" />
      {status === 'loading' && (
        <div className="text-ink/50 absolute inset-0 grid place-items-center text-sm">
          <div className="text-center">
            <div className="border-line border-t-brand-600 mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4" />
            Đang tải mô hình 3D…
          </div>
        </div>
      )}
      {status === 'error' && (
        <div className="text-ink/60 absolute inset-0 grid place-items-center p-6 text-center text-sm">
          Thiết bị của bạn chưa hỗ trợ hiển thị 3D. Vui lòng thử trình duyệt khác.
        </div>
      )}
      {status === 'ready' && hint && !drawing && (
        <div className="bg-night/70 pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs whitespace-nowrap text-white backdrop-blur">
          Kéo để xoay · Chụm 2 ngón để phóng to
        </div>
      )}
      {status === 'ready' && drawing && (
        <div className="bg-brand-600 text-onbrand pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap">
          Đang ở chế độ vẽ – chạm lên heo để vẽ
        </div>
      )}
    </div>
  );
}
