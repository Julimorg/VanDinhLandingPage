import type { Product, ProductSeed } from '@/interface/product';

import { getCategory } from '../groups';
import { hardwareProducts } from './hardware';
import { piggyBankProducts } from './piggyBank';
import { wallPaintProducts } from './wallPaint';

const withGroup = (seed: ProductSeed): Product => {
  const category = getCategory(seed.categoryId);
  if (!category) throw new Error(`Unknown category "${seed.categoryId}" for product "${seed.id}"`);
  return { ...seed, group: category.group };
};

export const products: Product[] = [
  ...wallPaintProducts,
  ...piggyBankProducts,
  ...hardwareProducts,
].map(withGroup);

export const getProduct = (id: string) => products.find((p) => p.id === id);
export const getFeaturedProducts = () => products.filter((p) => p.featured);
export const getProductsByGroup = (groupId: string) => products.filter((p) => p.group === groupId);
export const getRelatedProducts = (product: Product, limit = 4) =>
  products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .concat(
      products.filter((p) => p.group === product.group && p.categoryId !== product.categoryId),
    )
    .slice(0, limit);
