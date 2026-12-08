import { animate } from 'animejs';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { prefersReducedMotion } from '@/hooks/useReducedMotion';

import FloatingContact from './FloatingContact';
import Footer from './Footer';
import Header from './Header';

export default function MainLayout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (main.current && !prefersReducedMotion()) {
      animate(main.current, { opacity: [0, 1], duration: 500, ease: 'outQuad' });
    }
  }, [pathname]);

  return (
    <>
      <Header />
      <main ref={main}>
        <Outlet />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
