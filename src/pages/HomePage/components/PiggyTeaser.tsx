import SavingsIcon from '@mui/icons-material/Savings';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import Reveal from '@/components/Reveal';
import { ROUTES } from '@/constant/routes';

export default function PiggyTeaser() {
  return (
    <section className="container-x pb-16 md:pb-24">
      <Reveal variant="zoom">
        <div className="border-line bg-cream relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl border p-8 text-center md:flex-row md:justify-between md:p-12 md:text-left">
          <div className="flex items-center gap-5">
            <div className="bg-night hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-white sm:flex">
              <SavingsIcon sx={{ fontSize: 44 }} />
            </div>
            <div>
              <h2 className="text-2xl font-black tracking-tight md:text-4xl">
                Bạn làm nghề vẽ heo đất?
              </h2>
              <p className="text-ink/65 mt-2 max-w-xl">
                Nhũ, Kamai, kim tuyến, xăng nhật, xăng NC, bóng PU, bóng NC, keo tìm – xem phiên bản
                riêng dành cho thợ vẽ heo đất.
              </p>
            </div>
          </div>
          <Button
            component={Link}
            to={ROUTES.piggyHome}
            size="large"
            variant="contained"
            sx={{ flexShrink: 0 }}
          >
            Xem phiên bản Heo đất
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
