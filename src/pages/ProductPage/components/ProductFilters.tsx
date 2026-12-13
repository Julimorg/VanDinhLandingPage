import SearchIcon from '@mui/icons-material/Search';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';

import { getBrand, isPopular } from '@/data/brands';
import { getGroupsByEdition } from '@/data/groups';
import { useEdition } from '@/hooks/useEdition';

export interface FilterOption {
  id: string;
  name: string;
  count: number;
}

interface Props {
  group: string;
  category: string;
  brand: string;
  query: string;
  categories: FilterOption[];
  brandOptions: FilterOption[];
  onGroup: (g: string) => void;
  onCategory: (c: string) => void;
  onBrand: (b: string) => void;
  onQuery: (q: string) => void;
}

export default function ProductFilters({
  group,
  category,
  brand,
  query,
  categories,
  brandOptions,
  onGroup,
  onCategory,
  onBrand,
  onQuery,
}: Props) {
  const { edition } = useEdition();
  const edGroups = getGroupsByEdition(edition);
  const single = edGroups.length === 1;

  return (
    <div className="border-line bg-paper mb-8 space-y-5 rounded-2xl border p-4 md:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {!single ? (
          <Tabs
            value={group}
            onChange={(_, v: string) => onGroup(v)}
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
        ) : (
          <div />
        )}
        <TextField
          size="small"
          placeholder="Tìm sản phẩm..."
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
      <div className="flex flex-wrap gap-2">
        <Chip
          label="Tất cả loại"
          color={category === 'all' ? 'primary' : 'default'}
          onClick={() => onCategory('all')}
        />
        {categories.map((c) => (
          <Chip
            key={c.id}
            label={`${c.name} (${c.count})`}
            color={category === c.id ? 'primary' : 'default'}
            onClick={() => onCategory(c.id)}
          />
        ))}
      </div>
      {brandOptions.length > 0 && (
        <div className="border-line border-t pt-4">
          <p className="text-ink/50 mb-2 text-xs font-bold tracking-widest uppercase">
            Hãng (★ = được ưa chuộng)
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip
              variant="outlined"
              label="Tất cả hãng"
              color={brand === 'all' ? 'primary' : 'default'}
              onClick={() => onBrand('all')}
            />
            {brandOptions.map((o) => {
              const b = getBrand(o.id);
              const star = b && (isPopular(b, 'paint') || isPopular(b, 'putty'));
              return (
                <Chip
                  key={o.id}
                  variant={brand === o.id ? 'filled' : 'outlined'}
                  label={`${star ? '★ ' : ''}${o.name} (${o.count})`}
                  color={brand === o.id ? 'primary' : 'default'}
                  onClick={() => onBrand(o.id)}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
