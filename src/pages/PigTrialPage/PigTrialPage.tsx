import CameraAltIcon from '@mui/icons-material/CameraAlt';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import ShuffleIcon from '@mui/icons-material/Shuffle';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { useCallback, useRef, useState } from 'react';

import Seo from '@/seo/Seo';

import PigCanvas from './components/PigCanvas';
import TrialControls from './components/TrialControls';
import TrialSummary from './components/TrialSummary';
import {
  BASE_COLORS,
  DEFAULT_CONFIG,
  FINISHES,
  GLITTER_COLORS,
  LINE_COLORS,
  PATTERNS,
  type PigConfig,
} from './scene/config';
import type { PigScene } from './scene/pigScene';

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export default function PigTrialPage() {
  const [cfg, setCfg] = useState<PigConfig>(DEFAULT_CONFIG);
  const [drawing, setDrawing] = useState(false);
  const [drew, setDrew] = useState(false);
  const sceneRef = useRef<PigScene | null>(null);

  const onDrawing = useCallback((on: boolean) => {
    setDrawing(on);
    if (on) setDrew(true);
  }, []);

  const reset = () => {
    sceneRef.current?.clearStrokes();
    setCfg(DEFAULT_CONFIG);
    setDrawing(false);
    setDrew(false);
  };

  const random = () => {
    const base = pick(BASE_COLORS);
    setCfg({
      baseId: base.id,
      metallic: base.metal ? true : Math.random() > 0.5,
      finish: pick(FINISHES).id,
      glitter: {
        on: Math.random() > 0.5,
        color: pick(GLITTER_COLORS).value,
        density: 0.3 + Math.random() * 0.6,
      },
      pattern: {
        id: pick(PATTERNS.filter((p) => p.id !== 'none')).id,
        color: pick(LINE_COLORS).value,
        width: 2,
      },
      brush: cfg.brush,
    });
  };

  const shot = () => {
    const url = sceneRef.current?.capture();
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = 'heo-dat-thu-mau.png';
    a.click();
  };

  const clearStrokes = () => {
    sceneRef.current?.clearStrokes();
    setDrew(false);
  };

  return (
    <>
      <Seo
        title="Thử màu heo đất"
        description="Thử màu nhũ, kim tuyến, bóng PU/NC và họa tiết trên heo đất 3D ngay trên điện thoại."
      />
      <section className="pt-[72px] pb-24 lg:pt-24">
        <div className="mx-auto max-w-[1200px] px-3 sm:px-6">
          <header className="mb-3 flex items-end justify-between gap-3 lg:mb-5">
            <div>
              <h1 className="text-2xl font-black tracking-tight sm:text-3xl lg:text-4xl">
                Thử màu heo đất
              </h1>
              <p className="text-ink/60 text-xs sm:text-sm">
                Chọn nhũ, bóng phủ, kim tuyến và vẽ họa tiết lên heo 3D.
              </p>
            </div>
          </header>

          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start lg:gap-6">
            {/* 3D stage – sticks to the top while the panel scrolls (phones/tablets) */}
            <div className="sticky top-[60px] z-20 -mx-3 sm:mx-0 lg:top-24">
              <div className="border-line from-brand-50 via-paper to-cream relative h-[42svh] min-h-[280px] overflow-hidden border-y bg-linear-to-b sm:h-[50svh] sm:rounded-3xl sm:border md:h-[56svh] lg:h-[calc(100svh-8rem)] lg:min-h-[480px]">
                <PigCanvas cfg={cfg} drawing={drawing} sceneRef={sceneRef} />
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                  <Tooltip title="Ngẫu nhiên" placement="left">
                    <IconButton
                      aria-label="Ngẫu nhiên"
                      onClick={random}
                      sx={{
                        bgcolor: 'background.paper',
                        boxShadow: 2,
                        width: 48,
                        height: 48,
                        '&:hover': { bgcolor: 'background.paper' },
                      }}
                    >
                      <ShuffleIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Chụp ảnh" placement="left">
                    <IconButton
                      aria-label="Chụp ảnh"
                      onClick={shot}
                      sx={{
                        bgcolor: 'background.paper',
                        boxShadow: 2,
                        width: 48,
                        height: 48,
                        '&:hover': { bgcolor: 'background.paper' },
                      }}
                    >
                      <CameraAltIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Đặt lại" placement="left">
                    <IconButton
                      aria-label="Đặt lại"
                      onClick={reset}
                      sx={{
                        bgcolor: 'background.paper',
                        boxShadow: 2,
                        width: 48,
                        height: 48,
                        '&:hover': { bgcolor: 'background.paper' },
                      }}
                    >
                      <RestartAltIcon />
                    </IconButton>
                  </Tooltip>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-4 lg:mt-0">
              <TrialControls
                cfg={cfg}
                onChange={setCfg}
                drawing={drawing}
                onDrawing={onDrawing}
                onClearStrokes={clearStrokes}
              />
              <TrialSummary cfg={cfg} drew={drew} />
              <p className="text-ink/50 px-1 text-[11px] leading-relaxed">
                Màu hiển thị trên màn hình chỉ mang tính minh họa, màu thực tế có thể khác tùy loại
                nhũ, bóng và bề mặt heo đất.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
