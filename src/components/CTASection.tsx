import CallIcon from '@mui/icons-material/Call';
import ChatIcon from '@mui/icons-material/Chat';
import Button from '@mui/material/Button';

import { CONTACT } from '@/config/site';

import Reveal from './Reveal';

export default function CTASection() {
  return (
    <section className="container-x py-16 md:py-24">
      <Reveal variant="zoom">
        <div className="from-brand-600 via-brand-700 to-ink relative overflow-hidden rounded-[2rem] bg-linear-to-br p-8 text-center text-white md:p-16">
          <div className="paint-blob bg-gold absolute -top-16 -right-16 h-64 w-64 rounded-full" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-bold md:text-5xl">
              Cần tư vấn sơn & vật tư?
            </h2>
            <p className="mt-4 text-white/85 md:text-lg">
              Gọi ngay hoặc nhắn Zalo để được tư vấn, phối màu và nhận báo giá nhanh trong ngày.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button
                size="large"
                variant="contained"
                href={`tel:${CONTACT.phoneRaw}`}
                startIcon={<CallIcon />}
                sx={{ bgcolor: '#fff', color: 'primary.main', '&:hover': { bgcolor: '#fff8f0' } }}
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
                  borderColor: 'rgba(255,255,255,.6)',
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
