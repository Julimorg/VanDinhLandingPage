import { animate } from 'animejs';
import { type CSSProperties, type ReactNode, useEffect, useRef } from 'react';

import { useInView } from '@/hooks/useInView';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';

type Variant = 'up' | 'down' | 'left' | 'right' | 'zoom' | 'fade';

interface RevealProps {
  children: ReactNode;
  variant?: Variant;
  delay?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
}

const from = (v: Variant): Record<string, number[]> => {
  switch (v) {
    case 'up':
      return { translateY: [48, 0] };
    case 'down':
      return { translateY: [-48, 0] };
    case 'left':
      return { translateX: [-64, 0] };
    case 'right':
      return { translateX: [64, 0] };
    case 'zoom':
      return { scale: [0.88, 1] };
    default:
      return {};
  }
};

/** Scroll-triggered reveal animation powered by anime.js */
export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 900,
  className,
  style,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (!inView || !ref.current) return;
    if (prefersReducedMotion()) {
      ref.current.style.opacity = '1';
      return;
    }
    animate(ref.current, { opacity: [0, 1], ...from(variant), duration, delay, ease: 'outExpo' });
  }, [inView, variant, delay, duration]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0, ...style }}>
      {children}
    </div>
  );
}
