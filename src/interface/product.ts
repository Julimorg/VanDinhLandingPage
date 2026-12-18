export type GroupId = 'son-nuoc' | 'vat-tu' | 'heo-dat';
export type EditionId = 'main' | 'piggy';

export type IconKey =
  | 'paint'
  | 'gloves'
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
  edition: EditionId;
  name: string;
  tagline: string;
  description: string;
  icon: IconKey;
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
  /** Brand ids (see data/brands.ts) this product is available in */
  brands?: string[];
  short: string;
  description: string;
  features: string[];
  uses: string[];
  packaging: string[];
  /** Colour swatches to display (hex) */
  swatches?: string[];
  icon: IconKey;
  badge?: string;
  featured?: boolean;
  /** Optional reference price text, e.g. 'từ 250.000đ'. Leave empty to show 'liên hệ'. */
  price?: string;
}

export type ProductSeed = Omit<Product, 'group'>;

export type BrandKind = 'paint' | 'putty';

export interface Brand {
  id: string;
  name: string;
  /** Short descriptor shown under the wordmark */
  tagline: string;
  /** Which product lines the shop sells from this brand */
  kinds: BrandKind[];
  /** Kinds in which this brand is a best seller */
  popular?: BrandKind[];
  /** Logo files under /public/images/brands/<kind>/ */
  logos?: Partial<Record<BrandKind, string>>;
}

export interface PaintColor {
  code: string;
  name: string;
  hex: string;
}

export interface ColorCollection {
  id: string;
  name: string;
  description: string;
  load: () => Promise<PaintColor[]>;
}

/** wall = sơn nước / sơn tường; iron = sơn sắt – sơn dầu */
export type ColorSurface = 'wall' | 'iron';

export interface ColorBrand {
  id: string;
  name: string;
  surface: ColorSurface;
  source?: { label: string; url: string };
  collections: ColorCollection[];
}
