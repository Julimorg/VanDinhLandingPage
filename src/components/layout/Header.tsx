import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { NAV_ITEMS, ROUTES } from '@/constant/routes';
import { useEdition } from '@/hooks/useEdition';
import { useScrolled } from '@/hooks/useScrollPosition';

import Logo from '../Logo';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `relative px-1 py-2 text-sm font-semibold transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-ink after:transition-all ${
    isActive ? 'text-ink after:w-full' : 'text-ink/60 after:w-0 hover:text-ink hover:after:w-full'
  }`;

export default function Header() {
  const scrolled = useScrolled();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const { edition, routes } = useEdition();
  const items = NAV_ITEMS[edition];
  const solid = scrolled || pathname !== routes.home;
  const switchTo = edition === 'main' ? ROUTES.piggyHome : ROUTES.home;
  const switchLabel = edition === 'main' ? 'Xem phiên bản Heo đất' : 'Xem phiên bản Sơn nước';
  const switchShort = edition === 'main' ? 'Heo đất' : 'Sơn nước';

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          solid ? 'glass border-line border-b py-2' : 'bg-transparent py-4'
        }`}
      >
        <div className="container-x flex items-center justify-between gap-3">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex">
            {items.map((i) => (
              <NavLink key={i.to} to={i.to} end={i.to === routes.home} className={linkClass}>
                {i.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <Button
              component={Link}
              to={switchTo}
              variant="contained"
              startIcon={<SwapHorizIcon />}
              size="small"
              sx={{ py: 1 }}
            >
              <span className="hidden sm:inline">{switchLabel}</span>
              <span className="sm:hidden">{switchShort}</span>
            </Button>
            <IconButton aria-label="Mở menu" onClick={() => setOpen(true)} className="lg:hidden!">
              <MenuIcon />
            </IconButton>
          </div>
        </div>
      </header>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { width: 'min(320px, 85vw)' } } }}
      >
        <div className="flex items-center justify-between p-4">
          <Logo />
          <IconButton aria-label="Đóng menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </div>
        <nav className="flex flex-col gap-1 p-4">
          {items.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === routes.home}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-ink text-paper' : 'text-ink hover:bg-ink/5'}`
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto p-4">
          <Button
            fullWidth
            component={Link}
            to={switchTo}
            onClick={() => setOpen(false)}
            variant="contained"
            size="large"
            startIcon={<SwapHorizIcon />}
          >
            {switchLabel}
          </Button>
        </div>
      </Drawer>
    </>
  );
}
