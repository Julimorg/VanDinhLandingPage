import CallIcon from '@mui/icons-material/Call';
import CloseIcon from '@mui/icons-material/Close';
import MenuIcon from '@mui/icons-material/Menu';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { CONTACT } from '@/config/site';
import { NAV_ITEMS } from '@/constant/routes';
import { useScrolled } from '@/hooks/useScrollPosition';

import Logo from '../Logo';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `relative px-1 py-2 text-sm font-semibold transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-brand-600 after:transition-all ${
    isActive
      ? 'text-brand-600 after:w-full'
      : 'text-ink/80 after:w-0 hover:text-brand-600 hover:after:w-full'
  }`;

export default function Header() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass py-2 shadow-md' : 'bg-transparent py-4'
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((i) => (
              <NavLink key={i.to} to={i.to} end={i.to === '/'} className={linkClass}>
                {i.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button
              variant="contained"
              href={`tel:${CONTACT.phoneRaw}`}
              startIcon={<CallIcon />}
              className="hidden! sm:inline-flex!"
            >
              {CONTACT.phone}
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
          {NAV_ITEMS.map((i) => (
            <NavLink
              key={i.to}
              to={i.to}
              end={i.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-2xl px-4 py-3 text-base font-semibold ${isActive ? 'bg-brand-50 text-brand-600' : 'text-ink hover:bg-ink/5'}`
              }
            >
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto p-4">
          <Button
            fullWidth
            variant="contained"
            size="large"
            href={`tel:${CONTACT.phoneRaw}`}
            startIcon={<CallIcon />}
          >
            Gọi {CONTACT.phone}
          </Button>
        </div>
      </Drawer>
    </>
  );
}
