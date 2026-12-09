import { FINISHES, getBase, GLITTER_COLORS, PATTERNS, type PigConfig } from './config';

export function describe(cfg: PigConfig, hasStrokes: boolean) {
  const base = getBase(cfg.baseId);
  const parts = [`Màu: ${base.name}${cfg.metallic && !base.metal ? ' (nhũ ánh kim)' : ''}`];
  parts.push(`Bóng phủ: ${FINISHES.find((f) => f.id === cfg.finish)?.name}`);
  if (cfg.glitter.on)
    parts.push(`Kim tuyến: ${GLITTER_COLORS.find((g) => g.value === cfg.glitter.color)?.name}`);
  if (cfg.pattern.id !== 'none')
    parts.push(`Họa tiết: ${PATTERNS.find((p) => p.id === cfg.pattern.id)?.name}`);
  if (hasStrokes) parts.push('Có vẽ tay');
  return parts;
}

export function neededProductIds(cfg: PigConfig, drew: boolean) {
  const ids = new Set<string>([getBase(cfg.baseId).productId]);
  if (cfg.metallic && !getBase(cfg.baseId).metal) ids.add('nhu-vang');
  if (cfg.finish === 'pu') ids.add('bong-pu');
  if (cfg.finish === 'nc') ids.add('bong-nc').add('xang-nc');
  ids.add('xang-nhat');
  if (cfg.glitter.on) ids.add('kim-tuyen-min').add('keo-tim');
  if (cfg.pattern.id !== 'none' || drew) ids.add('co-ve-heo').add('but-ve-chi-tiet');
  return [...ids];
}
