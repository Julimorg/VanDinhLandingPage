import { animate } from 'animejs';
import { useEffect, useRef, useState } from 'react';

import { prefersReducedMotion } from './useReducedMotion';

export function useCountUp(target: number, start: boolean, duration = 1800) {
  const [value, setValue] = useState(0);
  const done = useRef(false);
  useEffect(() => {
    if (!start || done.current) return;
    done.current = true;
    const state = { v: 0 };
    animate(state, {
      v: target,
      duration: prefersReducedMotion() ? 0 : duration,
      ease: 'outExpo',
      onUpdate: () => setValue(Math.round(state.v)),
    });
  }, [start, target, duration]);
  return value;
}
