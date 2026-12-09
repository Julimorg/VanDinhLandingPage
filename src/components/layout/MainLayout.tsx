import { ThemeProvider } from '@mui/material/styles';
import { animate } from 'animejs';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { ROUTES } from '@/constant/routes';
import { prefersReducedMotion } from '@/hooks/useReducedMotion';
import type { EditionId } from '@/interface/product';
import { lightTheme, piggyTheme } from '@/themes/theme';

import FloatingContact from './FloatingContact';
import Footer from './Footer';
import Header from './Header';

/** Shared shell. The piggy-bank edition uses a warm, simple light theme; the paint edition is monochrome. */
export default function MainLayout({ edition }: { edition: EditionId }) {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const piggy = edition === 'piggy';

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (main.current && !prefersReducedMotion()) {
      animate(main.current, { opacity: [0, 1], duration: 500, ease: 'outQuad' });
    }
  }, [pathname]);

  return (
    <ThemeProvider theme={piggy ? piggyTheme : lightTheme}>
      <div className={`${piggy ? 'edition-piggy' : ''} bg-paper text-ink min-h-screen`}>
        <Header />
        <main ref={main}>
          <Outlet />
        </main>
        <Footer />
        {pathname !== ROUTES.piggyTrial && <FloatingContact />}
      </div>
    </ThemeProvider>
  );
}
