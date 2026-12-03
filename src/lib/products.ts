import data from '../../content/products.json';
import type { Lang, Localized } from './i18n';
import { pick } from './i18n';

export type Spec = { label: Localized; value: Localized };
export type Category = 'basin' | 'shower' | 'kitchen' | 'accessories';
export type Product = {
  slug: string;
  /** Catalogue code, e.g. "B01-35". Some catalogue items have none yet. */
  code: string | null;
  category: Category;
  /** Shown on the site only when true. */
  published: boolean;
  featured: boolean;
  name: { ar: string; en: string };
  description: { ar: string; en: string };
  specs: Spec[];
  finishes: string[];
  images: string[];
  datasheet: { ar: string; en: string };
};

const COLORED = new Set(['matte-black', 'gold', 'rose-gold']);

/** Published products only; unpublished entries stay in the data until they are ready. */
export const products = (data.items as Product[]).filter((p) => p.published);
/** A product belongs to the coloured range when it is offered only in coloured finishes. */
export const isColored = (p: Product) => p.finishes.length > 0 && p.finishes.every((f) => COLORED.has(f));
export const chromeRange = products.filter((p) => !isColored(p));
export const coloredRange = products.filter(isColored);
/** Categories that have at least one published chrome product, in catalogue order. */
export const categories = (data.categories as Category[]).filter((c) => chromeRange.some((p) => p.category === c));
export const featured = chromeRange.filter((p) => p.featured);

const MIXERS = new Set(['basin', 'shower', 'kitchen']);

/** Product specs, with the shared mixer specs appended for mixer categories. */
export function specsFor(p: Product, lang: Lang) {
  const all: Spec[] = [...p.specs, ...(MIXERS.has(p.category) ? (data.defaults.mixerSpecs as Spec[]) : [])];
  return all.map((s) => ({ label: pick(s.label, lang)!, value: pick(s.value, lang)! }));
}

/** "Name (CODE)" or just the name when the item has no code yet. */
export const labelOf = (p: Product, lang: Lang) => (p.code ? `${pick(p.name, lang)} (${p.code})` : pick(p.name, lang)!);

export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
