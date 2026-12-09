import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SavingsIcon from '@mui/icons-material/Savings';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import Reveal from '@/components/Reveal';
import { ROUTES } from '@/constant/routes';
import { getCategoriesByEdition } from '@/data/groups';

export default function PiggyHero() {
  const cats = getCategoriesByEdition('piggy');
  return (
    <section className="from-brand-50 to-paper bg-linear-to-b pt-28 pb-12 md:pt-36 md:pb-20">
      <div className="container-x grid items-center gap-10 md:grid-cols-2">
        <Reveal variant="left">
          <span className="bg-brand-100 text-brand-700 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
            Phiên bản Heo đất
          </span>
          <h1 className="mt-5 text-4xl leading-tight font-bold md:text-5xl">
            Vật tư cho thợ vẽ heo đất
          </h1>
          <p className="text-ink/70 mt-4 max-w-lg md:text-lg">
            Nhũ, Kamai, kim tuyến, xăng nhật, xăng NC, bóng PU, bóng NC, keo tìm và dụng cụ vẽ – đủ
            bộ tại một địa chỉ, giá tốt cho xưởng và thợ vẽ.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button
              component={Link}
              to={ROUTES.piggyProducts}
              size="large"
              variant="contained"
              endIcon={<ArrowForwardIcon />}
            >
              Xem vật tư
            </Button>
            <Button component={Link} to={ROUTES.piggyContact} size="large" variant="outlined">
              Liên hệ báo giá
            </Button>
          </div>
        </Reveal>
        <Reveal variant="right" className="hidden md:block">
          <div className="bg-brand-100 relative mx-auto flex aspect-square max-w-sm items-center justify-center rounded-full">
            <SavingsIcon sx={{ fontSize: 200 }} className="animate-float text-brand-600" />
            <div className="border-brand-500/40 absolute inset-4 rounded-full border-2 border-dashed" />
          </div>
        </Reveal>
      </div>
      <div className="container-x mt-10 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <Link
            key={c.id}
            to={`${ROUTES.piggyProducts}?category=${c.id}`}
            className="border-line bg-paper hover:border-brand-600 hover:text-brand-600 rounded-full border px-4 py-2 text-sm font-medium transition"
          >
            {c.name}
          </Link>
        ))}
      </div>
    </section>
  );
}
