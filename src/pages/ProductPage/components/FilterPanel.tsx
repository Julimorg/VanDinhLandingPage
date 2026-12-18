import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useState } from 'react';

import type { ShopItem } from '@/data/shopItems';
import {
  COLOR_HEX,
  facet,
  type FacetKey,
  type FacetOption,
  type FilterState,
} from '@/utils/shopFilter';

const SHOW = 6;

interface SectionProps {
  title: string;
  hint?: string;
  options: FacetOption[];
  selected: string[];
  onToggle: (id: string) => void;
  onClear: () => void;
  swatches?: boolean;
}

function Section({ title, hint, options, selected, onToggle, onClear, swatches }: SectionProps) {
  const [open, setOpen] = useState(false);
  if (!options.length) return null;
  // luôn hiện các mục đang chọn ở đầu danh sách thu gọn
  const sorted = [
    ...options.filter((o) => selected.includes(o.id)),
    ...options.filter((o) => !selected.includes(o.id)),
  ];
  const shown = open ? sorted : sorted.slice(0, SHOW);
  return (
    <fieldset className="border-line border-b py-4 first:pt-0 last:border-b-0">
      <legend className="sr-only">{title}</legend>
      <div className="mb-1 flex items-baseline justify-between">
        <h3 className="text-xs font-bold tracking-widest uppercase">{title}</h3>
        {selected.length > 0 && (
          <button type="button" onClick={onClear} className="text-ink/60 text-xs underline">
            Bỏ chọn
          </button>
        )}
      </div>
      {hint && <p className="text-ink/50 mb-1 text-xs">{hint}</p>}
      <div className="flex flex-col">
        {shown.map((o) => (
          <FormControlLabel
            key={o.id}
            sx={{ m: 0, alignItems: 'flex-start', '& .MuiFormControlLabel-label': { flex: 1 } }}
            control={
              <Checkbox
                size="small"
                checked={selected.includes(o.id)}
                onChange={() => onToggle(o.id)}
                sx={{ py: 0.75 }}
              />
            }
            label={
              <span className="flex items-baseline justify-between gap-3 py-1 text-sm leading-snug">
                <span className={`flex items-center gap-2 ${o.count === 0 ? 'text-ink/40' : ''}`}>
                  {swatches && (
                    <span
                      className="border-line size-4 shrink-0 rounded-full border"
                      style={{ background: COLOR_HEX[o.name] ?? '#ddd' }}
                    />
                  )}
                  {o.name}
                </span>
                <span className="text-ink/45 shrink-0 text-xs">{o.count}</span>
              </span>
            }
          />
        ))}
      </div>
      {sorted.length > SHOW && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="text-brand-600 mt-1 text-sm font-semibold"
        >
          {open ? 'Thu gọn' : `Xem thêm (${sorted.length - SHOW})`}
        </button>
      )}
    </fieldset>
  );
}

interface Props {
  items: ShopItem[];
  filters: FilterState;
  showBrands: boolean;
  showColors?: boolean;
  onChange: (next: Partial<FilterState>) => void;
}

/** Bộ lọc nhiều nhóm: số lượng cập nhật theo các bộ lọc còn lại, chọn được nhiều mục mỗi nhóm. */
export default function FilterPanel({ items, filters, showBrands, showColors, onChange }: Props) {
  const toggle = (key: FacetKey) => (id: string) => {
    const cur = filters[key];
    onChange({ [key]: cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id] });
  };
  const clear = (key: FacetKey) => () => onChange({ [key]: [] });
  const sec = (key: FacetKey, title: string, hint?: string, swatches?: boolean) => (
    <Section
      title={title}
      hint={hint}
      options={facet(items, filters, key)}
      selected={filters[key]}
      onToggle={toggle(key)}
      onClear={clear(key)}
      swatches={swatches}
    />
  );
  return (
    <div>
      {sec('cats', 'Nhóm sản phẩm')}
      {showColors && sec('colors', 'Màu sắc', 'Màu Exel, tinh màu nước, bột chu…', true)}
      {sec('types', 'Loại / Phân nhóm', 'Phân loại chi tiết theo danh mục của cửa hàng')}
      {showBrands && sec('brands', 'Hãng')}
      {sec('bands', 'Quy cách')}
    </div>
  );
}
