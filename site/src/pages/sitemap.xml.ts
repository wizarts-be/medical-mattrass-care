import { categorieen, perCategorie, zichtbaar, productUrl, categorieUrl } from '../lib/catalogus.mjs';
import { inTaal } from '../i18n/paden.mjs';

export function GET({ site }: { site: URL }) {
  const paths = [
    '/', '/producten/', '/producten/kussens/', '/mmc-210-pu-hoes/', '/matras-op-maat/', '/kwaliteit/', '/over-mmc/', '/offerte/', '/contact/', '/algemene-voorwaarden/',
    ...categorieen.filter((c) => perCategorie(c.slug).length).map(categorieUrl),
    ...zichtbaar.filter((p) => !p.eigenPagina).map(productUrl),
  ];
  const talen = ['nl', 'fr', 'en'];
  const url = (p: string, taal: string) => new URL(inTaal(p, taal), site).href;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${talen.flatMap((taal) => paths.map((p) => `  <url><loc>${url(p, taal)}</loc>${talen.map((t) => `<xhtml:link rel="alternate" hreflang="${t}" href="${url(p, t)}"/>`).join('')}</url>`)).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
