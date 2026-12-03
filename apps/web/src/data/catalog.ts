import catalogJson from './catalog.json';
import type { Catalog } from '@/types';

export type CatalogData = Catalog;

export const catalog: CatalogData = catalogJson as CatalogData;