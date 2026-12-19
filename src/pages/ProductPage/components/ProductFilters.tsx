import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import { useState } from 'react';

import { getGroupsByEdition } from '@/data/groups';
import type { ShopItem } from '@/data/shopItems';
import { useEdition } from '@/hooks/useEdition';
import {
  activeCount,
  facet,
  type FacetKey,
  type FilterState,
  type SortKey,
} from '@/utils/shopFilter';

import FilterPanel from './FilterPanel';

interface Props {
  items: ShopItem[];
  filters: FilterState;
  total: number;
  showBrands: boolean;
  showColors?: boolean;
  showGroups?: boolean;
  searchPlaceholder?: string;
  onChange: (next: Partial<FilterState>) => void;
  onReset: () => void;
  children?: React.ReactNode;
}

const LABEL: Record<FacetKey, string> = {
  cats: 'Nhóm',
  types: 'Loại',
  brands: 'Hãng',
  bands: 'Quy cách',
  colors: 'Màu',
};

export default function ProductFilters({
  items,
  filters,
  total,
  showBrands,
  showColors,
  showGroups = true,
  searchPlaceholder = 'Tìm: tên, hãng, màu, base…',
  onChange,
  onReset,
  children,
}: Props) {
  const { edition } = useEdition();
  const [open, setOpen] = useState(false);
  const edGroups = getGroupsByEdition(edition);
  const n = activeCount(filters);
  const quick = facet(items, filters, 'cats').slice(0, 10);

  const nameOf = (key: FacetKey, id: string) =>
    facet(items, { ...filters, [key]: [] }, key).find((o) => o.id === id)?.name ?? id;
  const chips = (Object.keys(LABEL) as FacetKey[]).flatMap((k) =>
    (k === 'brands' && !showBrands) || (k === 'colors' && !showColors)
      ? []
      : filters[k].map((id) => ({ k, id, label: `${LABEL[k]}: ${nameOf(k, id)}` })),
  );

  const panel = (
    <FilterPanel
      items={items}
      filters={filters}
      showBrands={showBrands}
      showColors={showColors}
      onChange={onChange}
    />
  );

  return (
    <div className="grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
      {/* Cột lọc – desktop */}
      <aside className="hidden lg:block">
        <div className="border-line bg-paper sticky top-24 max-h-[calc(100svh-7rem)] overflow-y-auto rounded-2xl border p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-bold">Bộ lọc</h2>
            {n > 0 && (
              <button type="button" onClick={onReset} className="text-ink/60 text-sm underline">
                Xóa tất cả
              </button>
            )}
          </div>
          {panel}
        </div>
      </aside>

      <div className="min-w-0">
        {/* Thanh công cụ */}
        <div className="mb-4 space-y-3">
          {showGroups && edGroups.length > 1 && (
            <Tabs
              value={filters.group}
              onChange={(_, v: string) =>
                onChange({ group: v, cats: [], types: [], brands: [], bands: [], colors: [] })
              }
              variant="scrollable"
              scrollButtons="auto"
              allowScrollButtonsMobile
              sx={{ minHeight: 44, '& .MuiTab-root': { fontWeight: 600 } }}
            >
              <Tab value="all" label="Tất cả" />
              {edGroups.map((g) => (
                <Tab key={g.id} value={g.id} label={g.name} />
              ))}
            </Tabs>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <TextField
              size="small"
              placeholder={searchPlaceholder}
              value={filters.q}
              onChange={(e) => onChange({ q: e.target.value })}
              sx={{ flexGrow: 1, flexBasis: 220, minWidth: 0 }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                  endAdornment: filters.q ? (
                    <IconButton
                      size="small"
                      aria-label="Xóa từ khóa"
                      onClick={() => onChange({ q: '' })}
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  ) : null,
                },
              }}
            />
            <TextField
              select
              size="small"
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as SortKey })}
              sx={{ width: 190, flexShrink: 0 }}
              aria-label="Sắp xếp"
            >
              <MenuItem value="default">Đề xuất</MenuItem>
              <MenuItem value="name">Tên A → Z</MenuItem>
              <MenuItem value="variants">Nhiều lựa chọn nhất</MenuItem>
            </TextField>
            <Button
              className="lg:hidden!"
              variant="outlined"
              onClick={() => setOpen(true)}
              startIcon={
                <Badge badgeContent={n} color="primary">
                  <TuneIcon />
                </Badge>
              }
              sx={{ minHeight: 40 }}
            >
              Bộ lọc
            </Button>
          </div>

          {/* Lọc nhanh theo nhóm – vuốt ngang trên mobile */}
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:hidden">
            {quick.map((o) => (
              <Chip
                key={o.id}
                size="medium"
                label={`${o.name} (${o.count})`}
                color={filters.cats.includes(o.id) ? 'primary' : 'default'}
                onClick={() =>
                  onChange({
                    cats: filters.cats.includes(o.id)
                      ? filters.cats.filter((x) => x !== o.id)
                      : [...filters.cats, o.id],
                  })
                }
                sx={{ flexShrink: 0 }}
              />
            ))}
          </div>

          {chips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <Chip
                  key={`${c.k}-${c.id}`}
                  size="small"
                  label={c.label}
                  onDelete={() => onChange({ [c.k]: filters[c.k].filter((x) => x !== c.id) })}
                />
              ))}
              <button type="button" onClick={onReset} className="text-ink/60 text-sm underline">
                Xóa tất cả
              </button>
            </div>
          )}
        </div>
        {children}
      </div>

      {/* Ngăn kéo lọc – mobile/tablet */}
      <Drawer
        anchor="bottom"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{ paper: { sx: { maxHeight: '88svh', borderRadius: '20px 20px 0 0' } } }}
      >
        <div className="flex items-center justify-between px-5 pt-4 pb-2">
          <h2 className="text-lg font-bold">Bộ lọc</h2>
          <IconButton aria-label="Đóng" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </div>
        <div className="overflow-y-auto px-5 pb-4">{panel}</div>
        <div className="border-line bg-paper flex gap-3 border-t p-4">
          <Button
            variant="outlined"
            onClick={onReset}
            disabled={n === 0}
            sx={{ minHeight: 48, flexShrink: 0, whiteSpace: 'nowrap' }}
          >
            Xóa lọc
          </Button>
          <Button
            variant="contained"
            fullWidth
            onClick={() => setOpen(false)}
            sx={{ minHeight: 48 }}
          >
            Xem {total} sản phẩm
          </Button>
        </div>
      </Drawer>
    </div>
  );
}
