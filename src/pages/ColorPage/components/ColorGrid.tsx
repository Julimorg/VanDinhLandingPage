import Button from '@mui/material/Button';
import { useState } from 'react';

import type { PaintColor } from '@/interface/product';
import { isLight } from '@/utils/color';

const PAGE = 90;

interface Props {
  colors: PaintColor[];
  onSelect: (c: PaintColor) => void;
  selectedHex?: string;
}

export default function ColorGrid({ colors, onSelect, selectedHex }: Props) {
  const [limit, setLimit] = useState(PAGE);

  if (!colors.length) {
    return <p className="text-ink/60 py-16 text-center">Không có màu phù hợp.</p>;
  }
  return (
    <>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {colors.slice(0, limit).map((c) => (
          <button
            key={c.code}
            type="button"
            onClick={() => onSelect(c)}
            aria-label={`${c.code} ${c.name}`}
            className={`group bg-paper overflow-hidden rounded-xl border text-left transition hover:-translate-y-1 hover:shadow-xl ${selectedHex === c.hex ? 'border-ink ring-ink ring-2' : 'border-line'}`}
          >
            <div className="h-20 sm:h-24 xl:h-28" style={{ background: c.hex }}>
              <span
                className={`m-2 hidden rounded px-1.5 py-0.5 text-[10px] font-bold group-hover:inline-block ${isLight(c.hex) ? 'bg-black/10 text-black' : 'bg-white/20 text-white'}`}
              >
                {c.hex.toUpperCase()}
              </span>
            </div>
            <div className="p-2">
              <div className="truncate text-xs font-bold">{c.code}</div>
              <div className="text-ink/60 truncate text-xs">{c.name}</div>
            </div>
          </button>
        ))}
      </div>
      {limit < colors.length && (
        <div className="mt-8 text-center">
          <Button variant="outlined" size="large" onClick={() => setLimit((l) => l + PAGE)}>
            Xem thêm ({colors.length - limit} màu)
          </Button>
        </div>
      )}
    </>
  );
}
