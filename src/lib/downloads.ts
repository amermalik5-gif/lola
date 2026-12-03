import { t, type Lang } from './i18n';
import { products } from './products';

/** Downloadable files that actually exist for a language. The Downloads page and its links only appear when there is at least one. */
export function downloadsFor(lang: Lang) {
  const groups = t(lang)
    .downloads.groups.map((g) => ({ ...g, items: g.items.filter((i) => i.file) }))
    .filter((g) => g.items.length);
  const sheets = products.filter((p) => p.datasheet[lang]);
  return { groups, sheets, any: groups.length > 0 || sheets.length > 0 };
}
