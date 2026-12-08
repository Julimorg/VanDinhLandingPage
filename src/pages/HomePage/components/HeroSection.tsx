import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CallIcon from '@mui/icons-material/Call';
import Button from '@mui/material/Button';
import { animate, stagger } from 'animejs';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { CONTACT } from '@/config/site';
import { ROUTES } from '@/constant/routes';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import HeroScene from './HeroScene/HeroScene';
import { PIG_COLORS } from './HeroScene/piggyScene';

export default function HeroSection() {
  const copy = useRef<HTMLDivElement>(null);
  const [color, setColor] = useState(PIG_COLORS[0]);

  useEffect(() => {
    if (!copy.current || prefersReducedMotion()) {
      copy.current
        ?.querySelectorAll<HTMLElement>('[data-hero]')
        .forEach((el) => (el.style.opacity = '1'));
      return;
    }
    const a = animate(copy.current.querySelectorAll('[data-hero]'), {
      opacity: [0, 1],
      translateY: [40, 0],
      delay: stagger(130, { start: 200 }),
      duration: 1000,
      ease: 'outExpo',
    });
    return () => {
      a.revert();
    };
  }, []);

  return (
    <section className="from-cream to-brand-50 relative min-h-svh overflow-hidden bg-linear-to-br via-white pt-28 md:pt-32">
      <div className="paint-blob bg-gold absolute -top-24 -left-24 h-96 w-96 rounded-full" />
      <div className="paint-blob bg-brand-500 absolute right-0 bottom-0 h-96 w-96 rounded-full" />
      <div className="dots-bg absolute inset-0" />

      <div className="container-x relative grid items-center gap-6 lg:grid-cols-2">
        <div ref={copy} className="order-2 pb-16 text-center lg:order-1 lg:pb-0 lg:text-left">
          <span
            data-hero
            className="text-brand-600 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold tracking-widest uppercase opacity-0 shadow"
          >
            🎨 Nhà phân phối sơn & vật tư
          </span>
          <h1
            data-hero
            className="font-display mt-5 text-4xl leading-[1.1] font-extrabold opacity-0 sm:text-5xl xl:text-7xl"
          >
            Sơn đẹp cho <span className="text-gradient">ngôi nhà</span>,<br />
            màu rực cho <span className="text-gradient">chú heo đất</span>
          </h1>
          <p
            data-hero
            className="text-ink/70 mx-auto mt-6 max-w-xl text-base opacity-0 md:text-lg lg:mx-0"
          >
            Sơn nội – ngoại thất, chống thấm, vật tư xây dựng và trọn bộ nguyên liệu vẽ heo đất:
            nhũ, Kamai, kim tuyến, bóng PU, bóng NC, xăng nhật, xăng NC…
          </p>
          <div
            data-hero
            className="mt-8 flex flex-col justify-center gap-3 opacity-0 sm:flex-row lg:justify-start"
          >
            <Button
              component={Link}
              to={ROUTES.products}
              size="large"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
            >
              Xem sản phẩm
            </Button>
            <Button
              size="large"
              variant="outlined"
              href={`tel:${CONTACT.phoneRaw}`}
              startIcon={<CallIcon />}
            >
              {CONTACT.phone}
            </Button>
          </div>
          <div
            data-hero
            className="mt-8 flex items-center justify-center gap-3 opacity-0 lg:justify-start"
          >
            <span className="text-ink/60 text-sm font-semibold">Chọn màu heo:</span>
            {PIG_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                aria-label={`Màu ${c}`}
                onClick={() => setColor(c)}
                className={`h-7 w-7 rounded-full border-2 transition-transform hover:scale-125 ${color === c ? 'border-ink scale-125' : 'border-white'}`}
                style={{ background: c, boxShadow: '0 2px 8px rgb(0 0 0 / .25)' }}
              />
            ))}
          </div>
        </div>

        <div className="order-1 h-[320px] sm:h-[420px] lg:order-2 lg:h-[640px]">
          <HeroScene color={color} className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
