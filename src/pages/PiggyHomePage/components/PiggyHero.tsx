import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Button from '@mui/material/Button';
import { animate, stagger } from 'animejs';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { ROUTES } from '@/constant/routes';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import PiggyScene from './PiggyScene';
import { PIG_COLORS } from './piggyScene';

export default function PiggyHero() {
  const copy = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState(PIG_COLORS[0]);

  useEffect(() => {
    const els = copy.current?.querySelectorAll<HTMLElement>('[data-hero]');
    if (!els) return;
    if (prefersReducedMotion()) {
      els.forEach((el) => (el.style.opacity = '1'));
      return;
    }
    const a = animate(els, {
      opacity: [0, 1],
      translateX: [-50, 0],
      delay: stagger(120, { start: 150 }),
      duration: 1000,
      ease: 'outExpo',
    });
    return () => {
      a.revert();
    };
  }, []);

  return (
    <section className="relative min-h-svh overflow-hidden pt-24 md:pt-28">
      <div className="paint-blob absolute top-1/4 left-1/2 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-white" />
      <div className="dots-bg absolute inset-0" />
      <div className="container-x relative flex min-h-[calc(100svh-6rem)] flex-col justify-center">
        <div className="text-ink/[0.04] pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[22vw] leading-none font-black tracking-tighter select-none">
          HEO ĐẤT
        </div>
        <div className="relative z-10 mx-auto h-[340px] w-full max-w-3xl sm:h-[460px] lg:h-[560px]">
          <PiggyScene color={color} className="h-full w-full" />
        </div>
        <div ref={copy} className="relative z-10 mx-auto -mt-4 max-w-2xl pb-12 text-center">
          <p
            data-hero
            className="text-ink/50 text-xs font-bold tracking-[0.3em] uppercase opacity-0"
          >
            Vạn Dinh · Phiên bản Heo đất
          </p>
          <h1 data-hero className="mt-3 text-4xl font-black tracking-tight opacity-0 md:text-6xl">
            Vật tư cho thợ vẽ heo đất
          </h1>
          <p data-hero className="text-ink/65 mt-4 opacity-0 md:text-lg">
            Nhũ, Kamai, kim tuyến, xăng nhật, xăng NC, bóng PU, bóng NC, keo tìm và dụng cụ vẽ – đủ
            bộ một chỗ.
          </p>
          <div
            data-hero
            className="mt-7 flex flex-wrap items-center justify-center gap-4 opacity-0"
          >
            <Button
              component={Link}
              to={ROUTES.piggyProducts}
              size="large"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
            >
              Xem vật tư
            </Button>
            <div className="flex items-center gap-2">
              {PIG_COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={`Màu ${c}`}
                  onClick={() => setColor(c)}
                  className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-125 ${color === c ? 'border-ink scale-125' : 'border-ink/30'}`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
