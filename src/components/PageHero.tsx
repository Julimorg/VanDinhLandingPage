import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import { animate, stagger } from 'animejs';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

import { useEdition } from '@/hooks/useEdition';

interface Props {
  title: string;
  description?: string;
  crumbs?: { label: string; to?: string }[];
}

/** Banner used at the top of every inner page. */
export default function PageHero({ title, description, crumbs = [] }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { routes } = useEdition();
  useEffect(() => {
    if (!ref.current) return;
    animate(ref.current.children, {
      opacity: [0, 1],
      translateY: [30, 0],
      delay: stagger(120),
      duration: 900,
      ease: 'outExpo',
    });
  }, [title]);

  return (
    <section className="bg-night relative overflow-hidden pt-32 pb-16 text-white md:pt-40 md:pb-24">
      <div className="grid-bg absolute inset-0 opacity-60 invert" />
      <div className="from-night absolute inset-x-0 bottom-0 h-24 bg-linear-to-t to-transparent" />
      <div ref={ref} className="container-x relative">
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          sx={{ color: 'rgba(255,255,255,.6)', mb: 2, opacity: 0 }}
        >
          <Link to={routes.home} className="hover:text-white">
            Trang chủ
          </Link>
          {crumbs.map((c) =>
            c.to ? (
              <Link key={c.label} to={c.to} className="hover:text-white">
                {c.label}
              </Link>
            ) : (
              <span key={c.label} className="text-white">
                {c.label}
              </span>
            ),
          )}
        </Breadcrumbs>
        <h1 className="text-4xl font-black tracking-tight opacity-0 md:text-6xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base text-white/70 opacity-0 md:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
