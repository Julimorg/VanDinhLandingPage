import SearchIcon from '@mui/icons-material/Search';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';

import { colorBrands, getColorBrand } from '@/data/colors';
import { HUE_GROUPS, type HueGroup } from '@/utils/color';

interface Props {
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
  brand,
  collection,
  hue,
  query,
  onBrand,
  onCollection,
  onHue,
  onQuery,
}: Props) {
  const b = getColorBrand(brand);
  return (
    <div className="border-line bg-paper mb-8 space-y-5 rounded-2xl border p-4 md:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          value={brand}
          onChange={(_, v: string) => onBrand(v)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{ '& .MuiTab-root': { fontWeight: 700, fontSize: 16 } }}
        >
          {colorBrands.map((x) => (
            <Tab key={x.id} value={x.id} label={x.name} />
          ))}
        </Tabs>
        <TextField
          size="small"
          placeholder="Tìm theo mã hoặc tên màu..."
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          sx={{ maxWidth: { lg: 300 } }}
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
      </div>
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
      <div className="border-line flex flex-wrap items-center gap-2 border-t pt-4">
        <Chip
          label="Tất cả màu"
          color={hue === 'all' ? 'primary' : 'default'}
          variant={hue === 'all' ? 'filled' : 'outlined'}
          onClick={() => onHue('all')}
        />
        {HUE_GROUPS.map((h) => (
          <Chip
            key={h.id}
            label={h.label}
            color={hue === h.id ? 'primary' : 'default'}
            variant={hue === h.id ? 'filled' : 'outlined'}
            avatar={
              <span
                className="border-ink/20 !ml-1 !h-4 !w-4 rounded-full border"
                style={{ background: h.swatch }}
              />
            }
            onClick={() => onHue(h.id)}
          />
        ))}
      </div>
    </div>
  );
}
