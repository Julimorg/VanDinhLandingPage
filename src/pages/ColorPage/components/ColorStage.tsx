import CircularProgress from '@mui/material/CircularProgress';
import { useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import type { ColorScene, SurfaceId } from '../scene/parts';

interface Props {
  surface: SurfaceId;
  colors: Record<string, string>;
  active: string;
  glossy: boolean;
  onPick: (part: string) => void;
  sceneRef: React.RefObject<ColorScene | null>;
  className?: string;
}

/** Khung 3D: three.js chỉ được tải khi cần (chunk riêng cho từng cảnh). */
export default function ColorStage({
  surface,
  colors,
  active,
  glossy,
  onPick,
  sceneRef,
  className,
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading');
  const latest = useRef({ colors, glossy, onPick });
  useEffect(() => {
    latest.current = { colors, glossy, onPick };
  });

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let cancelled = false;
    let scene: ColorScene | null = null;
    setState('loading');
    const load = surface === 'wall' ? import('../scene/houseScene') : import('../scene/ironScene');
    load
      .then((m) => {
        if (cancelled) return;
        const create = 'createHouseScene' in m ? m.createHouseScene : m.createIronScene;
        scene = create(el, {
          reducedMotion: prefersReducedMotion(),
          initial: latest.current.colors,
          onPick: (p) => latest.current.onPick(p),
        });
        scene.setGloss(latest.current.glossy);
        sceneRef.current = scene;
        setState('ready');
      })
      .catch(() => !cancelled && setState('error'));
    return () => {
      cancelled = true;
      scene?.dispose();
      sceneRef.current = null;
    };
  }, [surface, sceneRef]);

  useEffect(() => {
    sceneRef.current?.setActive(active);
  }, [active, sceneRef]);
  useEffect(() => {
    sceneRef.current?.setGloss(glossy);
  }, [glossy, sceneRef, state]);

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`}>
      <div ref={host} className="absolute inset-0" aria-label="Mô hình 3D thử màu" role="img" />
      {state === 'loading' && (
        <div className="absolute inset-0 grid place-items-center">
          <CircularProgress size={32} />
        </div>
      )}
      {state === 'error' && (
        <p className="text-ink/60 absolute inset-0 grid place-items-center p-6 text-center text-sm">
          Không hiển thị được mô hình 3D trên thiết bị này. Bạn vẫn có thể xem bảng màu bên dưới.
        </p>
      )}
    </div>
  );
}
