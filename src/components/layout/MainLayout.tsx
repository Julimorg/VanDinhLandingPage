import { ThemeProvider } from '@mui/material/styles';
import { animate } from 'animejs';
import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { prefersReducedMotion } from '@/hooks/useReducedMotion';
import type { EditionId } from '@/interface/product';
import { darkTheme, lightTheme } from '@/themes/theme';

import FloatingContact from './FloatingContact';
import Footer from './Footer';
import Header from './Header';

/** Shared shell. The piggy-bank edition renders in a dark theme, the paint edition in a light one. */
export default function MainLayout({ edition }: { edition: EditionId }) {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const dark = edition === 'piggy';

  useEffect(() => {
    window.scrollTo({ top: 0 });
    if (main.current && !prefersReducedMotion()) {
      animate(main.current, { opacity: [0, 1], duration: 500, ease: 'outQuad' });
    }
  }, [pathname]);

  return (
    <ThemeProvider theme={dark ? darkTheme : lightTheme}>
      <div className={`${dark ? 'edition-dark' : ''} bg-paper text-ink min-h-screen`}>
        <Header />
        <main ref={main}>
          <Outlet />
        </main>
        <Footer />
        <FloatingContact />
      </div>
    </ThemeProvider>
  );
}
