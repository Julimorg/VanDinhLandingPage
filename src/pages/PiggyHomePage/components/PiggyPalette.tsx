import { animate } from 'animejs';
import { useEffect, useRef, useState } from 'react';

import Reveal from '@/components/Reveal';
import SectionHeading from '@/components/SectionHeading';
import { products } from '@/data/products';

const swatches = products
  .filter((p) => p.group === 'heo-dat' && p.swatches)
  .flatMap((p) => p.swatches!.map((hex) => ({ hex, source: p.name })))
  .filter((s, i, arr) => arr.findIndex((x) => x.hex === s.hex) === i);

/** Interactive colour picker – pick a swatch to preview it on a big tile. */
export default function PiggyPalette() {
  const [active, setActive] = useState(swatches[0]);
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (preview.current)
      animate(preview.current, { scale: [0.92, 1], duration: 600, ease: 'outBack' });
  }, [active]);

  return (
    <section className="container-x py-16 md:py-24">
      <SectionHeading
        eyebrow="Bảng màu"
        title="Chọn màu"
        highlight="cho chú heo"
        description="Một số màu nhũ, Kamai, kim tuyến có sẵn. Chạm vào ô màu để xem trước."
      />
      <div className="grid items-center gap-8 lg:grid-cols-5">
        <Reveal variant="left" className="lg:col-span-2">
          <div
            ref={preview}
            className="border-line relative flex aspect-square items-end rounded-[2rem] border p-6 shadow-2xl"
            style={{ background: active.hex }}
          >
            <div className="bg-night/80 rounded-xl px-4 py-2 text-sm text-white backdrop-blur">
              <div className="font-bold">{active.hex.toUpperCase()}</div>
              <div className="text-white/60">{active.source}</div>
            </div>
          </div>
        </Reveal>
        <Reveal variant="right" className="lg:col-span-3">
          <div className="grid grid-cols-6 gap-3 sm:grid-cols-8">
            {swatches.map((s) => (
              <button
                key={s.hex}
                type="button"
                aria-label={s.hex}
                onClick={() => setActive(s)}
                className={`aspect-square rounded-full border-2 transition-transform hover:scale-110 ${active.hex === s.hex ? 'border-ink ring-ink/30 scale-110 ring-2' : 'border-line'}`}
                style={{ background: s.hex }}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
