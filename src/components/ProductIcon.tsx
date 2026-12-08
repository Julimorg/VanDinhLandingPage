import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import BackHandIcon from '@mui/icons-material/BackHand';
import BrushIcon from '@mui/icons-material/Brush';
import BusinessIcon from '@mui/icons-material/Business';
import ConstructionIcon from '@mui/icons-material/Construction';
import DiamondIcon from '@mui/icons-material/Diamond';
import FormatPaintIcon from '@mui/icons-material/FormatPaint';
import GestureIcon from '@mui/icons-material/Gesture';
import HomeIcon from '@mui/icons-material/Home';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import LayersIcon from '@mui/icons-material/Layers';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import PaletteIcon from '@mui/icons-material/Palette';
import SavingsIcon from '@mui/icons-material/Savings';
import ShieldIcon from '@mui/icons-material/Shield';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import TextureIcon from '@mui/icons-material/Texture';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import WaterfallChartIcon from '@mui/icons-material/WaterfallChart';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import type { ComponentType } from 'react';

import type { IconKey } from '@/interface/product';

const map: Record<IconKey, ComponentType<SvgIconProps>> = {
  paint: FormatPaintIcon,
  gloves: BackHandIcon,
  home: HomeIcon,
  building: BusinessIcon,
  layers: LayersIcon,
  waterproof: WaterDropIcon,
  wall: TextureIcon,
  metal: ConstructionIcon,
  floor: SquareFootIcon,
  brush: BrushIcon,
  roller: FormatPaintIcon,
  tape: WaterfallChartIcon,
  sandpaper: TextureIcon,
  glue: GestureIcon,
  tools: ConstructionIcon,
  shield: ShieldIcon,
  sparkle: AutoAwesomeIcon,
  glitter: DiamondIcon,
  palette: PaletteIcon,
  solvent: LocalGasStationIcon,
  gloss: AutoAwesomeIcon,
  piggy: SavingsIcon,
  box: Inventory2Icon,
};

export default function ProductIcon({ name, ...props }: { name: IconKey } & SvgIconProps) {
  const Icon = map[name];
  return <Icon {...props} />;
}
