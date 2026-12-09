import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BrushIcon from '@mui/icons-material/Brush';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import DiamondIcon from '@mui/icons-material/Diamond';
import GestureIcon from '@mui/icons-material/Gesture';
import PaletteIcon from '@mui/icons-material/Palette';
import Button from '@mui/material/Button';
import Slider from '@mui/material/Slider';
import Switch from '@mui/material/Switch';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { type ReactNode, useState } from 'react';

import {
  BASE_COLORS,
  FINISHES,
  GLITTER_COLORS,
  LINE_COLORS,
  PATTERNS,
  type PigConfig,
} from '../scene/config';

interface Props {
  cfg: PigConfig;
  onChange: (next: PigConfig) => void;
  drawing: boolean;
  onDrawing: (on: boolean) => void;
  onClearStrokes: () => void;
}

type Tab = 'color' | 'finish' | 'glitter' | 'pattern' | 'draw';

function Dot({
  color,
  active,
  label,
  onClick,
  rainbow,
}: {
  color: string;
  active: boolean;
  label: string;
  onClick: () => void;
  rainbow?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className="flex min-h-[72px] flex-col items-center gap-1.5 rounded-xl p-1 active:scale-95"
    >
      <span
        className={`h-11 w-11 rounded-full border-2 transition ${active ? 'border-ink ring-ink/25 scale-110 ring-2' : 'border-line'}`}
        style={{
          background: rainbow
            ? 'conic-gradient(#ff5f6d,#ffc371,#fff75e,#5eff9b,#4cc9f0,#b66bff,#ff5f6d)'
            : color,
        }}
      />
      <span className="text-ink/70 text-[11px] leading-tight font-medium">{label}</span>
    </button>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex min-h-12 items-center justify-between gap-3">
      <span className="text-sm font-semibold">{label}</span>
      {children}
    </div>
  );
}

export default function TrialControls({
  cfg,
  onChange,
  drawing,
  onDrawing,
  onClearStrokes,
}: Props) {
  const [tab, setTab] = useState<Tab>('color');
  const set = (patch: Partial<PigConfig>) => onChange({ ...cfg, ...patch });
  const [density, setDensity] = useState(cfg.glitter.density);

  return (
    <div className="border-line bg-paper rounded-3xl border shadow-sm">
      <Tabs
        value={tab}
        onChange={(_, v: Tab) => setTab(v)}
        variant="scrollable"
        scrollButtons={false}
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          minHeight: 56,
          '& .MuiTab-root': {
            minHeight: 56,
            minWidth: 76,
            px: 1.5,
            fontSize: 12,
            fontWeight: 600,
            flexDirection: 'column',
            gap: 0.25,
          },
        }}
      >
        <Tab value="color" icon={<PaletteIcon fontSize="small" />} label="Màu" />
        <Tab value="finish" icon={<AutoAwesomeIcon fontSize="small" />} label="Bóng phủ" />
        <Tab value="glitter" icon={<DiamondIcon fontSize="small" />} label="Kim tuyến" />
        <Tab value="pattern" icon={<GestureIcon fontSize="small" />} label="Họa tiết" />
        <Tab value="draw" icon={<BrushIcon fontSize="small" />} label="Vẽ tay" />
      </Tabs>

      <div className="min-h-[260px] p-4">
        {tab === 'color' && (
          <>
            <div className="grid grid-cols-4 gap-x-1 sm:grid-cols-6 lg:grid-cols-4">
              {BASE_COLORS.map((c) => (
                <Dot
                  key={c.id}
                  color={c.hex}
                  label={c.name}
                  active={cfg.baseId === c.id}
                  onClick={() => set({ baseId: c.id, metallic: c.metal ? true : cfg.metallic })}
                />
              ))}
            </div>
            <Row label="Hiệu ứng nhũ ánh kim">
              <Switch
                checked={cfg.metallic}
                onChange={(e) => set({ metallic: e.target.checked })}
              />
            </Row>
          </>
        )}

        {tab === 'finish' && (
          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {FINISHES.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => set({ finish: f.id })}
                aria-pressed={cfg.finish === f.id}
                className={`min-h-16 rounded-2xl border-2 p-4 text-left transition active:scale-[.98] ${cfg.finish === f.id ? 'border-brand-600 bg-brand-50' : 'border-line'}`}
              >
                <div className="font-bold">{f.name}</div>
                <div className="text-ink/60 text-xs">{f.hint}</div>
              </button>
            ))}
            <p className="text-ink/55 text-xs sm:col-span-3 lg:col-span-1">
              Lớp bóng phủ lên trên nhũ/màu giúp bảo vệ và tăng độ bóng cho heo đất.
            </p>
          </div>
        )}

        {tab === 'glitter' && (
          <>
            <Row label="Rắc kim tuyến">
              <Switch
                checked={cfg.glitter.on}
                onChange={(e) => set({ glitter: { ...cfg.glitter, on: e.target.checked } })}
              />
            </Row>
            <div className={cfg.glitter.on ? '' : 'pointer-events-none opacity-40'}>
              <div className="grid grid-cols-3 gap-x-1 sm:grid-cols-6 lg:grid-cols-3">
                {GLITTER_COLORS.map((g) => (
                  <Dot
                    key={g.id}
                    color={g.value}
                    rainbow={g.value === 'rainbow'}
                    label={g.name}
                    active={cfg.glitter.color === g.value}
                    onClick={() => set({ glitter: { ...cfg.glitter, color: g.value } })}
                  />
                ))}
              </div>
              <div className="px-2 pt-2">
                <span className="text-sm font-semibold">Độ dày kim tuyến</span>
                <Slider
                  value={density}
                  min={0}
                  max={1}
                  step={0.05}
                  onChange={(_, v) => setDensity(v)}
                  onChangeCommitted={(_, v) => set({ glitter: { ...cfg.glitter, density: v } })}
                  sx={{ py: 2.5, '& .MuiSlider-thumb': { width: 24, height: 24 } }}
                />
              </div>
            </div>
          </>
        )}

        {tab === 'pattern' && (
          <>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-3">
              {PATTERNS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => set({ pattern: { ...cfg.pattern, id: p.id } })}
                  aria-pressed={cfg.pattern.id === p.id}
                  className={`min-h-12 rounded-xl border-2 px-2 text-sm font-semibold transition active:scale-95 ${cfg.pattern.id === p.id ? 'border-brand-600 bg-brand-50' : 'border-line'}`}
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className={cfg.pattern.id === 'none' ? 'pointer-events-none opacity-40' : ''}>
              <p className="mt-3 text-sm font-semibold">Màu nét vẽ</p>
              <div className="grid grid-cols-5 gap-x-1">
                {LINE_COLORS.map((c) => (
                  <Dot
                    key={c.id}
                    color={c.value}
                    label={c.name}
                    active={cfg.pattern.color === c.value}
                    onClick={() => set({ pattern: { ...cfg.pattern, color: c.value } })}
                  />
                ))}
              </div>
              <div className="px-2">
                <span className="text-sm font-semibold">Độ đậm nét</span>
                <Slider
                  value={cfg.pattern.width}
                  min={1}
                  max={4}
                  step={1}
                  marks
                  onChange={(_, v) => set({ pattern: { ...cfg.pattern, width: v } })}
                  sx={{ py: 2.5, '& .MuiSlider-thumb': { width: 24, height: 24 } }}
                />
              </div>
            </div>
          </>
        )}

        {tab === 'draw' && (
          <>
            <Row label="Bật chế độ vẽ tay">
              <Switch checked={drawing} onChange={(e) => onDrawing(e.target.checked)} />
            </Row>
            <p className="text-ink/55 mb-2 text-xs">
              Khi bật, một ngón tay sẽ vẽ lên heo thay vì xoay. Tắt để xoay lại.
            </p>
            <div className="grid grid-cols-5 gap-x-1">
              {LINE_COLORS.map((c) => (
                <Dot
                  key={c.id}
                  color={c.value}
                  label={c.name}
                  active={cfg.brush.color === c.value}
                  onClick={() => set({ brush: { ...cfg.brush, color: c.value } })}
                />
              ))}
            </div>
            <div className="px-2">
              <span className="text-sm font-semibold">Cỡ cọ</span>
              <Slider
                value={cfg.brush.size}
                min={1}
                max={10}
                step={1}
                onChange={(_, v) => set({ brush: { ...cfg.brush, size: v } })}
                sx={{ py: 2.5, '& .MuiSlider-thumb': { width: 24, height: 24 } }}
              />
            </div>
            <Button
              fullWidth
              variant="outlined"
              startIcon={<DeleteSweepIcon />}
              onClick={onClearStrokes}
              sx={{ minHeight: 48 }}
            >
              Xóa nét vẽ tay
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
