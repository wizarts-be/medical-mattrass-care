import { producten } from '../data/producten.mjs';
import { categorieen, hoezen, kussenSoorten } from '../data/site.mjs';

export const zichtbaar = producten.filter((p) => p.status !== 'uit-gamma');

export const productUrl = (p) => p.eigenPagina ?? `/producten/${p.categorie}/${p.slug}/`;
export const categorieUrl = (c) => `/producten/${typeof c === 'string' ? c : c.slug}/`;
export const fotoUrl = (f) => (f ? `/img/producten/${f}` : null);

/** Soft hyphen before the tail of long compound names, so they break as Positionerings-hulpstukken. */
export const afbreekbaar = (naam) => naam.replace(/(?<=\p{L}{6})(hulpstukken|zitkussens?|kussens|matrassen|bescherming|beschermer)(?=[\s.,!?]|$)/gu, '\u00AD$1');

export const perCategorie = (slug) => zichtbaar.filter((p) => p.categorie === slug);
export const categorie = (slug) => categorieen.find((c) => c.slug === slug);

/** Colour name as a URL value: 'navy blauw / grijs' → 'navy-blauw-grijs'. */
export const kleurSlug = (naam) => naam.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Cards for a list of products: a product with colours (the Bicolor duvets) becomes one card
 *  per colour, so every duvet is visible at a glance (Jasper, 2026-12-10). */
export const perKleur = (items) => items.flatMap((p) => p.kleuren?.length
  ? p.kleuren.map((k) => ({ ...p, foto: k.foto, fotoAlt: `${p.naam} in ${k.naam}`, kleur: k.naam, kleurUrl: `${productUrl(p)}?kleur=${kleurSlug(k.naam)}` }))
  : [p]);

/** Kind of cushion (zitkussens, hoofdkussens, positioneringskussens), or null. */
export const kussenSoort = (p) => kussenSoorten.find((k) => k.slug === p.categorie) ?? null;
/** All cushions, grouped by kind. */
export const kussens = kussenSoorten.flatMap((k) => zichtbaar.filter((p) => kussenSoort(p) === k));
const kussenCategorieen = kussenSoorten.map((k) => k.slug);

/**
 * Families as visitors see them: the three cushion categories form one family "Kussens".
 * The categories keep their own page and URL.
 */
export const rubrieken = [
  ...categorieen.filter((c) => c.slug === 'matrassen'),
  { slug: 'kussens', naam: 'Kussens', kort: 'Zitkussens, hoofdkussens en positioneringskussens.', beeld: 'mmc-pup-23-studio.jpg' },
  ...categorieen.filter((c) => c.slug !== 'matrassen' && !kussenCategorieen.includes(c.slug)),
];
export const rubriekVan = (p) => (kussenSoort(p) ? 'kussens' : p.categorie);
export const perRubriek = (slug) => slug === 'kussens' ? kussens : zichtbaar.filter((p) => rubriekVan(p) === slug);

/** Cushions delivered as cushion + cover. Post-its 2026-12-01: not the HP 04, ZP 05 and R3DV 07. */
const zonderHoes = ['mmc-hp-04', 'mmc-zp-05', 'mmc-r3dv-07'];
export const kussenEnHoes = (p) => !!kussenSoort(p) && !zonderHoes.includes(p.slug);

/** Breadcrumb step for a cushion category: these sit under Kussens. */
export const kussenKruimel = (slug) => (kussenCategorieen.includes(slug) ? [{ href: '/producten/kussens/', label: 'Kussens' }] : []);

/** The filters of the products page this product answers to. */
export const filtersVan = (p) => {
  const k = kussenSoort(p);
  const vast = { matrassen: 'matrassen', 'wasbare-dekbedden': 'dekbedden', 'onderleggers-en-hoeslakens': 'bedtextiel', beschermingsmaterialen: 'bescherming' }[p.categorie];
  return [...(k ? ['kussens', k.slug] : []), ...(vast ? [vast] : []), ...(p.toepassingen ?? []).filter((t) => ['val', 'hygiene', 'kinderen'].includes(t))];
};

export const hoes = (key) => (key ? hoezen[key] : null);

export const offerteUrl = (p, type = 'offerte') => {
  const q = new URLSearchParams({ type });
  if (p) q.set('product', p.code ?? p.naam);
  return `/offerte/?${q}`;
};

/** Toppers volgens de klant: V10, PUP 23, dekbedden, zitkussens. */
export const toppers = ['mmc-v10', 'mmc-pup-23', 'mmc-bicolor', 'mmc-r3dv-07']
  .map((s) => zichtbaar.find((p) => p.slug === s))
  .filter(Boolean);

export { categorieen, producten };
