import ChatIcon from '@mui/icons-material/Chat';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

import { CONTACT } from '@/config/site';
import { productPath } from '@/constant/routes';
import { getProduct } from '@/data/products';

import type { PigConfig } from '../scene/config';
import { describe, neededProductIds } from '../scene/summary';

export default function TrialSummary({ cfg, drew }: { cfg: PigConfig; drew: boolean }) {
  const items = neededProductIds(cfg, drew)
    .map(getProduct)
    .filter((p) => !!p);
  const text = `Tôi muốn đặt vật tư vẽ heo đất – ${describe(cfg, drew).join('; ')}`;
  const send = async () => {
    try {
      await navigator.clipboard?.writeText(text);
    } catch {
      /* ignore */
    }
    window.open(CONTACT.zalo, '_blank', 'noreferrer');
  };
  return (
    <div className="border-line bg-cream rounded-3xl border p-4">
      <h3 className="font-bold">Vật tư cho cấu hình này</h3>
      <p className="text-ink/60 mt-1 text-xs">{describe(cfg, drew).join(' · ')}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {items.map((p) => (
          <Link
            key={p!.id}
            to={productPath(p!)}
            className="border-line bg-paper hover:border-brand-600 hover:text-brand-600 rounded-full border px-3 py-2 text-sm font-medium active:scale-95"
          >
            {p!.name}
          </Link>
        ))}
      </div>
      <Button
        fullWidth
        variant="contained"
        size="large"
        onClick={send}
        startIcon={<ChatIcon />}
        sx={{ mt: 2, minHeight: 48 }}
      >
        Gửi cấu hình cho tiệm qua Zalo
      </Button>
      <p className="text-ink/50 mt-2 text-center text-[11px]">
        Cấu hình được sao chép sẵn – chỉ cần dán vào Zalo.
      </p>
    </div>
  );
}
