import SearchIcon from '@mui/icons-material/Search';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';

import { brands, isPopular, sortByPopularity } from '@/data/brands';
import { getCategoriesByGroup, getGroupsByEdition } from '@/data/groups';
import { useEdition } from '@/hooks/useEdition';

interface Props {
  group: string;
  category: string;
  brand: string;
  query: string;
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
  onGroup,
  onCategory,
  onBrand,
  onQuery,
}: Props) {
  const { edition } = useEdition();
  const edGroups = getGroupsByEdition(edition);
  const single = edGroups.length === 1;
  const activeGroups = group === 'all' ? edGroups : edGroups.filter((g) => g.id === group);
  const cats = activeGroups.flatMap((g) => getCategoriesByGroup(g.id));
  const showBrands = edition === 'main' && (group === 'all' || group === 'son-nuoc');

  return (
    <div className="border-line bg-paper mb-10 space-y-5 rounded-2xl border p-4 md:p-6">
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
          sx={{ maxWidth: { lg: 280 } }}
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
        {cats.map((c) => (
          <Chip
            key={c.id}
            label={c.name}
            color={category === c.id ? 'primary' : 'default'}
            onClick={() => onCategory(c.id)}
          />
        ))}
      </div>
      {showBrands && (
        <div className="border-line border-t pt-4">
          <p className="text-ink/50 mb-2 text-xs font-bold tracking-widest uppercase">
            Hãng sơn & bột trét (★ = được ưa chuộng)
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip
              variant="outlined"
              label="Tất cả hãng"
              color={brand === 'all' ? 'primary' : 'default'}
              onClick={() => onBrand('all')}
            />
            {sortByPopularity(brands, 'paint').map((b) => (
              <Chip
                key={b.id}
                variant={brand === b.id ? 'filled' : 'outlined'}
                label={isPopular(b, 'paint') || isPopular(b, 'putty') ? `★ ${b.name}` : b.name}
                color={brand === b.id ? 'primary' : 'default'}
                onClick={() => onBrand(b.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
