import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CallIcon from '@mui/icons-material/Call';
import Button from '@mui/material/Button';
import { animate, stagger } from 'animejs';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import { CONTACT } from '@/config/site';
import { ROUTES } from '@/constant/routes';
import { getPopularBrands } from '@/data/brands';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import PaintCanScene from './HeroScene/PaintCanScene';

export default function HeroSection() {
  const copy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = copy.current?.querySelectorAll<HTMLElement>('[data-hero]');
    if (!els) return;
    if (prefersReducedMotion()) {
      els.forEach((el) => (el.style.opacity = '1'));
      return;
    }
    const a = animate(els, {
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
    <section className="bg-paper relative min-h-svh overflow-hidden pt-28 md:pt-32">
      <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="container-x relative grid items-center gap-6 lg:grid-cols-2">
        <div ref={copy} className="order-2 pb-16 text-center lg:order-1 lg:pb-0 lg:text-left">
          <span
            data-hero
            className="border-ink/20 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-bold tracking-[0.2em] uppercase opacity-0"
          >
            <span className="bg-ink h-1.5 w-1.5 rounded-full" /> Đại lý sơn nước chính hãng
          </span>
          <h1
            data-hero
            className="mt-5 text-4xl leading-[1.05] font-black tracking-tight opacity-0 sm:text-5xl xl:text-7xl"
          >
            Sơn nước
            <br />
            <span className="text-ink/35">đủ hãng, đủ dòng.</span>
          </h1>
          <p
            data-hero
            className="text-ink/65 mx-auto mt-6 max-w-xl text-base opacity-0 md:text-lg lg:mx-0"
          >
            {getPopularBrands('paint')
              .map((b) => b.name)
              .join(', ')}{' '}
            và nhiều hãng khác – cùng bột trét xi măng, rulo lăn sơn dầu, cọ, bao tay và vật tư công
            trình cho thợ và nhà thầu.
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
              color="primary"
              href={`tel:${CONTACT.phoneRaw}`}
              startIcon={<CallIcon />}
            >
              {CONTACT.phone}
            </Button>
          </div>
        </div>
        <div className="order-1 h-[300px] sm:h-[420px] lg:order-2 lg:h-[640px]">
          <PaintCanScene className="h-full w-full" />
        </div>
      </div>
    </section>
  );
}
