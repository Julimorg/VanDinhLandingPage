import { type RefObject, useEffect, useState } from 'react';

/** Returns true once the element has entered the viewport (one-shot). */
export function useInView<T extends Element>(
  ref: RefObject<T | null>,
  rootMargin = '0px 0px -10% 0px',
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin, threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, inView, rootMargin]);
  return inView;
}
