import data from '../../content/certifications.json';
import type { Lang } from './i18n';

export type Cert = {
  id: string;
  kind: 'certificate' | 'license';
  published: boolean;
  name: { ar: string; en: string };
  issuer: { ar: string; en: string };
  /** Thumbnail shown in the gallery (under public/). */
  image: string;
  /** Optional PDF or full-size image opened by "View certificate". */
  file: string;
};

/** Only items marked published (and with something to show) appear on the site. */
export const certs = (data.items as Cert[]).filter((c) => c.published && (c.image || c.file));
export const certName = (c: Cert, lang: Lang) => c.name[lang];
