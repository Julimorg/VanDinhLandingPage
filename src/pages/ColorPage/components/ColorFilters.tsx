import SearchIcon from '@mui/icons-material/Search';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';

import type { ColorBrand } from '@/interface/product';
import { HUE_GROUPS, type HueGroup } from '@/utils/color';

interface Props {
  brands: ColorBrand[];
  brand: string;
  collection: string;
  hue: HueGroup | 'all';
  query: string;
  onBrand: (id: string) => void;
  onCollection: (id: string) => void;
  onHue: (h: HueGroup | 'all') => void;
  onQuery: (q: string) => void;
}

export default function ColorFilters({
  brands,
  brand,
  collection,
  hue,
  query,
  onBrand,
  onCollection,
  onHue,
  onQuery,
}: Props) {
  const b = brands.find((x) => x.id === brand);
  return (
    <div className="space-y-4">
      <Tabs
        value={brand}
        onChange={(_, v: string) => onBrand(v)}
        variant="scrollable"
        scrollButtons="auto"
        allowScrollButtonsMobile
        sx={{ '& .MuiTab-root': { fontWeight: 700, fontSize: 15, minHeight: 44 } }}
      >
        {brands.map((x) => (
          <Tab key={x.id} value={x.id} label={x.name} />
        ))}
      </Tabs>
      {b && b.collections.length > 1 && (
        <div className="flex flex-wrap gap-2">
          {b.collections.map((c) => (
            <Chip
              key={c.id}
              label={c.name}
              color={collection === c.id ? 'primary' : 'default'}
              onClick={() => onCollection(c.id)}
            />
          ))}
        </div>
      )}
      <TextField
        size="small"
        fullWidth
        placeholder="Tìm theo mã hoặc tên màu..."
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          },
        }}
      />
      <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:flex-wrap sm:overflow-visible">
        <Chip
          label="Tất cả"
          size="small"
          color={hue === 'all' ? 'primary' : 'default'}
          variant={hue === 'all' ? 'filled' : 'outlined'}
          onClick={() => onHue('all')}
          sx={{ flexShrink: 0 }}
        />
        {HUE_GROUPS.map((h) => (
          <Chip
            key={h.id}
            size="small"
            label={h.label}
            color={hue === h.id ? 'primary' : 'default'}
            variant={hue === h.id ? 'filled' : 'outlined'}
            avatar={
              <span
                className="border-ink/20 !ml-1 !h-3.5 !w-3.5 rounded-full border"
                style={{ background: h.swatch }}
              />
            }
            onClick={() => onHue(h.id)}
            sx={{ flexShrink: 0 }}
          />
        ))}
      </div>
    </div>
  );
}
