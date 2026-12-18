// Every redirect the site needs, as { '/from/': '/to/' }:
// - old WordPress URLs (site.mjs oudeUrls)
// - category slugs used earlier on the preview, for the category page and each product under it
// - products that moved to another category
// - products taken out of the range (status 'uit-gamma'): to their category page
// Used by astro.config.mjs (redirect pages) and scripts/redirects.mjs (public/_redirects).
import { oudeUrls, vorigeCategorieSlugs } from '../data/site.mjs';
import { producten } from '../data/producten.mjs';

// product slug → category slug it lived under before
const vorigeProductCategorie = {
  'mmc-at-cover': ['verzorgingskussen-en-kindermatras'],
  'mmc-zp-05': ['positioneringskussens'],
};

export function alleRedirects() {
  const r = { ...oudeUrls };
  for (const [oud, nieuw] of Object.entries(vorigeCategorieSlugs)) {
    r[`/producten/${oud}/`] = `/producten/${nieuw}/`;
    for (const p of producten.filter((x) => x.categorie === nieuw && !x.eigenPagina && x.status !== 'uit-gamma')) {
      r[`/producten/${oud}/${p.slug}/`] = `/producten/${nieuw}/${p.slug}/`;
    }
  }
  for (const [slug, oude] of Object.entries(vorigeProductCategorie)) {
    const p = producten.find((x) => x.slug === slug);
    for (const o of [...oude, ...Object.keys(vorigeCategorieSlugs).filter((k) => vorigeCategorieSlugs[k] === oude[0])]) {
      r[`/producten/${o}/${slug}/`] = `/producten/${p.categorie}/${slug}/`;
    }
  }
  for (const p of producten.filter((x) => x.status === 'uit-gamma')) {
    const doel = `/producten/${p.categorie}/`;
    const vorige = Object.keys(vorigeCategorieSlugs).filter((k) => vorigeCategorieSlugs[k] === p.categorie);
    for (const c of [p.categorie, ...vorige]) r[`/producten/${c}/${p.slug}/`] ??= doel;
  }
  return Object.fromEntries(Object.entries(r).filter(([from, to]) => from !== to));
}
