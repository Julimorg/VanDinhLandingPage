/** Các phần có thể sơn trong từng cảnh 3D (không import three để giữ nhẹ). */
export type SurfaceId = 'wall' | 'iron';
/** Cảnh 3D: nhà ngoài trời, phòng trong nhà (sơn tường) hoặc đồ sắt */
export type SceneId = 'house' | 'room' | 'iron';

export interface PartDef {
  id: string;
  label: string;
  /** Màu mặc định (chưa sơn) */
  color: string;
}

export const HOUSE_PARTS: PartDef[] = [
  { id: 'wall', label: 'Tường chính', color: '#ece6da' },
  { id: 'accent', label: 'Tường điểm nhấn', color: '#c9bfae' },
  { id: 'trim', label: 'Viền & chân tường', color: '#f6f3ec' },
  { id: 'roof', label: 'Mái', color: '#7a4b3a' },
];

export const IRON_PARTS: PartDef[] = [
  { id: 'gate', label: 'Cổng sắt', color: '#2b2b2e' },
  { id: 'window', label: 'Cửa sổ khung sắt', color: '#2b2b2e' },
  { id: 'rail', label: 'Lan can sắt', color: '#2b2b2e' },
  { id: 'furniture', label: 'Giá & bàn ghế sắt', color: '#2b2b2e' },
];

export const ROOM_PARTS: PartDef[] = [
  { id: 'wall', label: 'Tường chính', color: '#ece6da' },
  { id: 'accent', label: 'Tường điểm nhấn', color: '#c9bfae' },
  { id: 'ceiling', label: 'Trần', color: '#fbfaf6' },
  { id: 'trim', label: 'Phào & chân tường', color: '#f6f3ec' },
];

export const PARTS: Record<SceneId, PartDef[]> = {
  house: HOUSE_PARTS,
  room: ROOM_PARTS,
  iron: IRON_PARTS,
};

export interface ColorScene {
  setColor: (part: string, hex: string) => void;
  setActive: (part: string) => void;
  setGloss: (glossy: boolean) => void;
  capture: () => string;
  dispose: () => void;
}

export interface SceneOptions {
  reducedMotion: boolean;
  initial: Record<string, string>;
  onPick: (part: string) => void;
}
