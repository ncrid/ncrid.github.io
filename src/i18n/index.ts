import { id } from './id';
import { en } from './en';

export type Lang = 'id' | 'en';
const dictionaries = { id, en };

export const t = (lang: Lang) => dictionaries[lang];

/** Used by every page under pages/[...lang]: English at /, Indonesian at /id/. */
export const langPaths = () => [
  { params: { lang: undefined }, props: { lang: 'en' as Lang } },
  { params: { lang: 'id' }, props: { lang: 'id' as Lang } },
];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Path to a file in public/. */
export const asset = (path: string) => `${base}/${path}`;

/** Path to a page. `page` has no slashes at either end: '' is home, 'products/cexas'. */
export const href = (lang: Lang, page = '') =>
  `${base}/${[lang === 'id' ? 'id' : '', page].filter(Boolean).join('/')}/`.replace(/\/{2,}$/, '/');
