import SearchIcon from '@mui/icons-material/Search';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';

import { getCategoriesByGroup, groups } from '@/data/groups';

interface Props {
  group: string;
  category: string;
  query: string;
  onGroup: (g: string) => void;
  onCategory: (c: string) => void;
  onQuery: (q: string) => void;
}

export default function ProductFilters({
  group,
  category,
  query,
  onGroup,
  onCategory,
  onQuery,
}: Props) {
  const cats = group === 'all' ? [] : getCategoriesByGroup(group);
  return (
    <div className="border-ink/10 mb-10 space-y-5 rounded-3xl border bg-white p-4 shadow-sm md:p-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          value={group}
          onChange={(_, v: string) => onGroup(v)}
          variant="scrollable"
          scrollButtons="auto"
          allowScrollButtonsMobile
          sx={{ minHeight: 44, '& .MuiTab-root': { fontWeight: 600 } }}
        >
          <Tab value="all" label="Tất cả" />
          {groups.map((g) => (
            <Tab key={g.id} value={g.id} label={g.name} />
          ))}
        </Tabs>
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
      {cats.length > 0 && (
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
      )}
    </div>
  );
}
