import CameraAltIcon from '@mui/icons-material/CameraAlt';
import ChatIcon from '@mui/icons-material/Chat';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

import CTASection from '@/components/CTASection';
import PageHero from '@/components/PageHero';
import { colorBrands } from '@/data/colors';
import type { PaintColor } from '@/interface/product';
import Seo from '@/seo/Seo';
import { getHueGroup, type HueGroup } from '@/utils/color';
import { askShopOnZalo } from '@/utils/inquiry';

import ColorFilters from './components/ColorFilters';
import ColorGrid from './components/ColorGrid';
import ColorStage from './components/ColorStage';
import { type ColorScene, PARTS, type SceneId, type SurfaceId } from './scene/parts';

const normalize = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').toLowerCase();

const SURFACES: { id: SurfaceId; title: string; sub: string }[] = [
  { id: 'wall', title: 'Sơn nước – sơn tường', sub: 'MyKolor · Jotun · Dulux · Maxilite · Expo' },
  { id: 'iron', title: 'Sơn sắt – sơn dầu', sub: 'Bạch Tuyết · ATM · Cầu Vòng' },
];

const defaults = (s: SceneId) => Object.fromEntries(PARTS[s].map((p) => [p.id, p.color]));

export default function ColorPage() {
  const [params, setParams] = useSearchParams();
  const surface: SurfaceId = params.get('type') === 'iron' ? 'iron' : 'wall';
  const scene: SceneId =
    surface === 'iron' ? 'iron' : params.get('view') === 'room' ? 'room' : 'house';
  const brands = useMemo(() => colorBrands.filter((b) => b.surface === surface), [surface]);
  const brand = brands.find((b) => b.id === params.get('brand')) ?? brands[0];
  const collection =
    brand.collections.find((c) => c.id === params.get('collection')) ?? brand.collections[0];
  const hue = (params.get('hue') ?? 'all') as HueGroup | 'all';
  const query = params.get('q') ?? '';

  // Màu đã sơn từng phần (giữ nguyên khi chuyển qua lại giữa hai loại)
  const [paint, setPaint] = useState<Record<SceneId, Record<string, string>>>({
    house: defaults('house'),
    room: defaults('room'),
    iron: defaults('iron'),
  });
  const [labels, setLabels] = useState<Record<string, string>>({});
  const [activePart, setActivePart] = useState<Record<SceneId, string>>({
    house: 'wall',
    room: 'wall',
    iron: 'gate',
  });
  const [glossy, setGlossy] = useState(true);
  const sceneRef = useRef<ColorScene | null>(null);

  const key = `${brand.id}/${collection.id}`;
  const [loaded, setLoaded] = useState<{ key: string; colors: PaintColor[] } | null>(null);
  const loading = loaded?.key !== key;
  const colors = useMemo(() => (loaded && !loading ? loaded.colors : []), [loaded, loading]);

  useEffect(() => {
    let alive = true;
    collection.load().then((c) => alive && setLoaded({ key, colors: c }));
    return () => {
      alive = false;
    };
  }, [collection, key]);

  const update = (next: Record<string, string>) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v && v !== 'all' ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };

  const hueOf = useMemo(() => new Map(colors.map((c) => [c.code, getHueGroup(c.hex)])), [colors]);
  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return colors.filter(
      (c) =>
        (hue === 'all' || hueOf.get(c.code) === hue) &&
        (!q || normalize(`${c.code} ${c.name}`).includes(q)),
    );
  }, [colors, hue, query, hueOf]);

  const part = activePart[scene];
  const parts = PARTS[scene];

  const apply = (hex: string, label: string) => {
    setPaint((p) => ({ ...p, [scene]: { ...p[scene], [part]: hex } }));
    setLabels((l) => ({ ...l, [`${scene}.${part}`]: label }));
    sceneRef.current?.setColor(part, hex);
  };
  const onSelect = (c: PaintColor) => apply(c.hex, `${brand.name} ${c.code} – ${c.name}`);

  const reset = () => {
    const d = defaults(scene);
    setPaint((p) => ({ ...p, [scene]: d }));
    setLabels((l) =>
      Object.fromEntries(Object.entries(l).filter(([k]) => !k.startsWith(`${scene}.`))),
    );
    Object.entries(d).forEach(([p, hex]) => sceneRef.current?.setColor(p, hex));
  };

  const summary = parts
    .filter((p) => labels[`${scene}.${p.id}`])
    .map((p) => `${p.label}: ${labels[`${scene}.${p.id}`]} (${paint[scene][p.id].toUpperCase()})`);

  const save = () => {
    const url = sceneRef.current?.capture();
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `thu-mau-${scene}.png`;
    a.click();
  };

  return (
    <>
      <Seo
        title="Bảng màu & thử màu 3D"
        description="Thử màu MyKolor, Jotun, Dulux, Bạch Tuyết, ATM… lên nhà 3D và cổng, lan can sắt trước khi chọn sơn."
      />
      <PageHero
        title="Bảng màu & thử màu 3D"
        description="Chọn màu của các hãng sơn rồi xem ngay trên ngôi nhà hoặc cổng, cửa, lan can sắt."
        crumbs={[{ label: 'Bảng màu' }]}
      />
      <section className="mx-auto w-full max-w-[1680px] px-4 py-8 md:px-8 md:py-12">
        {/* Chọn loại sơn */}
        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          {SURFACES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() =>
                update({
                  type: s.id === 'wall' ? '' : s.id,
                  brand: '',
                  collection: '',
                  hue: '',
                  q: '',
                  view: '',
                })
              }
              className={`rounded-2xl border p-4 text-left transition md:p-5 ${surface === s.id ? 'bg-ink text-paper border-ink shadow-lg' : 'border-line bg-paper hover:border-ink'}`}
              aria-pressed={surface === s.id}
            >
              <span className="block text-lg font-black md:text-xl">{s.title}</span>
              <span
                className={`mt-1 block text-sm ${surface === s.id ? 'text-paper/70' : 'text-ink/55'}`}
              >
                {s.sub}
              </span>
            </button>
          ))}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] xl:gap-8">
          {/* Cột 3D – dính khi cuộn bảng màu */}
          <div className="bg-paper sticky top-14 z-20 -mx-4 min-w-0 px-4 pb-3 md:top-20 md:-mx-8 md:px-8 lg:mx-0 lg:px-0 lg:pb-0">
            <div className="border-line from-cream to-line overflow-hidden rounded-3xl border bg-linear-to-b">
              <ColorStage
                scene={scene}
                colors={paint[scene]}
                active={part}
                glossy={glossy}
                onPick={(p) => setActivePart((a) => ({ ...a, [scene]: p }))}
                sceneRef={sceneRef}
                className="h-[30svh] min-h-[220px] sm:h-[44svh] lg:h-[calc(100svh-17rem)] lg:min-h-[420px]"
              />
            </div>
            {/* Chọn phần cần sơn */}
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible">
              {parts.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePart((a) => ({ ...a, [scene]: p.id }))}
                  aria-pressed={part === p.id}
                  className={`flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-3 text-sm font-semibold transition ${part === p.id ? 'bg-ink text-paper border-ink' : 'border-line bg-paper hover:border-ink'}`}
                >
                  <span
                    className="border-ink/20 size-5 rounded-full border"
                    style={{ background: paint[scene][p.id] }}
                  />
                  {p.label}
                </button>
              ))}
            </div>
            <div className="mt-2 flex items-center gap-2 overflow-x-auto pb-1 lg:flex-wrap lg:overflow-visible [&>*]:shrink-0">
              {surface === 'wall' && (
                <ToggleButtonGroup
                  size="small"
                  exclusive
                  value={scene}
                  onChange={(_, v: string | null) =>
                    v && update({ view: v === 'room' ? 'room' : '' })
                  }
                >
                  <ToggleButton value="house">Ngoài trời</ToggleButton>
                  <ToggleButton value="room">Trong nhà</ToggleButton>
                </ToggleButtonGroup>
              )}
              {surface === 'iron' && (
                <ToggleButtonGroup
                  size="small"
                  exclusive
                  value={glossy ? 'gloss' : 'matte'}
                  onChange={(_, v: string | null) => v && setGlossy(v === 'gloss')}
                >
                  <ToggleButton value="gloss">Bóng</ToggleButton>
                  <ToggleButton value="matte">Mờ</ToggleButton>
                </ToggleButtonGroup>
              )}
              <label className="border-line bg-paper inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm font-medium">
                Màu tự chọn
                <input
                  type="color"
                  value={paint[scene][part]}
                  onChange={(e) =>
                    apply(e.target.value, `Màu tự chọn ${e.target.value.toUpperCase()}`)
                  }
                  className="size-6 cursor-pointer border-0 bg-transparent p-0"
                  aria-label="Chọn màu tự do"
                />
              </label>
              <Button size="small" startIcon={<RestartAltIcon />} onClick={reset}>
                Đặt lại
              </Button>
              <Button size="small" startIcon={<CameraAltIcon />} onClick={save}>
                Lưu ảnh
              </Button>
            </div>
          </div>

          {/* Cột bảng màu */}
          <div className="min-w-0">
            <div className="border-line bg-paper rounded-3xl border p-4 md:p-6">
              <ColorFilters
                brands={brands}
                brand={brand.id}
                collection={collection.id}
                hue={hue}
                query={query}
                onBrand={(id) => update({ brand: id, collection: '', hue: '' })}
                onCollection={(id) => update({ collection: id })}
                onHue={(h) => update({ hue: h })}
                onQuery={(q) => update({ q })}
              />
            </div>
            <div className="text-ink/60 my-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span>
                {loading ? (
                  'Đang tải...'
                ) : (
                  <>
                    Hiển thị <b>{filtered.length}</b> màu · {collection.name} · bấm màu để sơn{' '}
                    <b>{parts.find((p) => p.id === part)?.label.toLowerCase()}</b>
                  </>
                )}
              </span>
              {brand.source && (
                <a
                  href={brand.source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-ink underline"
                >
                  Nguồn: {brand.source.label}
                </a>
              )}
            </div>
            {loading ? (
              <div className="grid place-items-center py-24">
                <CircularProgress />
              </div>
            ) : colors.length === 0 ? (
              <div className="border-line text-ink/60 rounded-2xl border border-dashed py-16 text-center">
                <p className="text-lg font-semibold">Bảng màu {brand.name} đang được cập nhật</p>
                <p className="mt-1 text-sm">
                  Bạn vẫn thử được bằng nút “Màu tự chọn”, hoặc liên hệ cửa hàng xem bảng màu mẫu.
                </p>
              </div>
            ) : (
              <ColorGrid
                key={`${key}-${hue}-${query}`}
                colors={filtered}
                onSelect={onSelect}
                selectedHex={paint[scene][part]}
              />
            )}
          </div>
        </div>

        {/* Tóm tắt màu đã chọn */}
        {summary.length > 0 && (
          <div className="border-line bg-cream mt-10 rounded-3xl border p-5 md:p-6">
            <h2 className="font-bold">Bảng màu bạn đã chọn</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {summary.map((s) => (
                <li key={s}>• {s}</li>
              ))}
            </ul>
            <Button
              sx={{ mt: 2 }}
              variant="contained"
              startIcon={<ChatIcon />}
              onClick={() =>
                askShopOnZalo(`Tôi muốn pha màu sơn theo bảng chọn:\n${summary.join('\n')}`)
              }
            >
              Gửi bảng màu cho tiệm qua Zalo
            </Button>
            <p className="text-ink/50 mt-2 text-xs">
              Nội dung được sao chép sẵn – chỉ cần dán vào Zalo.
            </p>
          </div>
        )}
        <p className="text-ink/50 mt-8 text-xs">
          Mã màu, tên màu và mã hex được tham khảo từ thông tin công bố của từng hãng hoặc lấy mẫu
          từ bảng màu in. Mô hình 3D chỉ mang tính minh họa; màu hiển thị trên màn hình có thể khác
          màu sơn thực tế, vui lòng xem bảng màu mẫu tại cửa hàng trước khi quyết định. Tên và nhãn
          hiệu thuộc về chủ sở hữu tương ứng.
        </p>
      </section>
      <CTASection />
    </>
  );
}
