import CallIcon from '@mui/icons-material/Call';
import ChatIcon from '@mui/icons-material/Chat';
import Button from '@mui/material/Button';

import { CONTACT } from '@/config/site';

import Reveal from './Reveal';

export default function CTASection() {
  return (
    <section className="container-x py-16 md:py-24">
      <Reveal variant="zoom">
        <div className="bg-night relative overflow-hidden rounded-[2rem] p-8 text-center text-white md:p-16">
          <div className="grid-bg absolute inset-0 opacity-50 invert" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-black tracking-tight md:text-5xl">
              Cần tư vấn & báo giá?
            </h2>
            <p className="mt-4 text-white/70 md:text-lg">
              Gọi ngay hoặc nhắn Zalo để được tư vấn, báo giá nhanh trong ngày.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                size="large"
                variant="contained"
                href={`tel:${CONTACT.phoneRaw}`}
                startIcon={<CallIcon />}
                sx={{ bgcolor: '#fff', color: '#0a0a0a', '&:hover': { bgcolor: '#e5e5e5' } }}
              >
                {CONTACT.phone}
              </Button>
              <Button
                size="large"
                variant="outlined"
                href={CONTACT.zalo}
                target="_blank"
                rel="noreferrer"
                startIcon={<ChatIcon />}
                sx={{
                  color: '#fff',
                  borderColor: 'rgba(255,255,255,.5)',
                  '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,.1)' },
                }}
              >
                Nhắn Zalo
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
