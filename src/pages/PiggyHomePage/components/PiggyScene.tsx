import { useEffect, useRef } from 'react';

import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import { createPiggyScene, type PiggyScene } from './piggyScene';

interface Props {
  color: string;
  className?: string;
}

/** Three.js canvas host: a glossy 3D piggy bank orbited by paint droplets. */
export default function PiggyScene({ color, className }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<PiggyScene | null>(null);
  const initialColor = useRef(color);

  useEffect(() => {
    if (!host.current) return;
    try {
      scene.current = createPiggyScene(host.current, prefersReducedMotion());
      scene.current.setColor(initialColor.current);
    } catch (e) {
      console.error('WebGL unavailable', e);
    }
    return () => {
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  useEffect(() => {
    scene.current?.setColor(color);
  }, [color]);

  return <div ref={host} className={className} aria-hidden />;
}
