export type GroupId = 'son-nha' | 'vat-tu-xay-dung' | 'heo-dat';

export type IconKey =
  | 'paint'
  | 'home'
  | 'building'
  | 'layers'
  | 'waterproof'
  | 'wall'
  | 'metal'
  | 'floor'
  | 'brush'
  | 'roller'
  | 'tape'
  | 'sandpaper'
  | 'glue'
  | 'tools'
  | 'shield'
  | 'sparkle'
  | 'glitter'
  | 'palette'
  | 'solvent'
  | 'gloss'
  | 'piggy'
  | 'box';

export interface Group {
  id: GroupId;
  name: string;
  tagline: string;
  description: string;
  icon: IconKey;
  /** Gradient colours used by cards/banners */
  gradient: [string, string];
}

export interface Category {
  id: string;
  group: GroupId;
  name: string;
  description: string;
  icon: IconKey;
}

export interface Product {
  /** Used as URL slug as well */
  id: string;
  name: string;
  categoryId: string;
  group: GroupId;
  short: string;
  description: string;
  features: string[];
  uses: string[];
  packaging: string[];
  /** Colour swatches to display (hex) */
  swatches?: string[];
  icon: IconKey;
  /** Main accent colour of the product visual */
  accent: string;
  badge?: string;
  featured?: boolean;
}

export type ProductSeed = Omit<Product, 'group'>;
