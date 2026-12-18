// URL segments per language. Dutch is the source; a segment that is not listed stays as it is.
export const talen = ['fr', 'en'];

const segmenten = {
  producten: ['produits', 'products'],
  matrassen: ['matelas', 'mattresses'],
  kussens: ['coussins', 'cushions'],
  zitkussens: ['coussins-assise', 'seat-cushions'],
  hoofdkussens: ['oreillers', 'pillows'],
  positioneringskussens: ['coussins-positionnement', 'positioning-cushions'],
  valbescherming: ['protection-antichute', 'fall-protection'],
  'wasbare-dekbedden': ['couettes-lavables', 'washable-duvets'],
  'onderleggers-en-hoeslakens': ['aleses-et-draps-housses', 'bed-pads-and-fitted-sheets'],
  'verzorgingskussen-en-kindermatras': ['coussins-a-langer-et-matelas-enfants', 'changing-mats-and-childrens-mattresses'],
  hoezen: ['housses', 'covers'],
  beschermingsmaterialen: ['materiel-de-protection', 'protective-equipment'],
  'mmc-210-pu-hoes': ['housse-mmc-210-pu', 'mmc-210-pu-cover'],
  'matras-op-maat': ['matelas-sur-mesure', 'custom-mattress'],
  kwaliteit: ['qualite', 'quality'],
  'over-mmc': ['a-propos', 'about'],
  offerte: ['devis', 'quote'],
  'algemene-voorwaarden': ['conditions-generales', 'general-conditions'],
  privacybeleid: ['confidentialite', 'privacy-policy'],
  cookiebeleid: ['cookies', 'cookie-policy'],
  'mmc-mondmasker': ['mmc-masque-buccal', 'mmc-face-mask'],
  'mmc-wasbare-schort': ['mmc-blouse-lavable', 'mmc-washable-gown'],
  'mmc-s-reeks': ['mmc-serie-s', 'mmc-s-series'],
  'mmc-thuis-matras': ['matelas-mmc-thuis', 'mmc-thuis-mattress'],
  politiecelmatras: ['matelas-cellule-de-police', 'police-cell-mattress'],
  'mmc-hoeslaken': ['mmc-drap-housse', 'mmc-fitted-sheet'],
};

// Pages that only exist in Dutch (the 404 page is served for every language).
const alleenNl = ['/404/', '/hero-origineel/'];
export const heeftVertaling = (pad) => !alleenNl.includes(pad.replace(/\/?$/, '/'));

/** '/producten/hoezen/?x=1' → '/fr/produits/housses/?x=1' */
export function inTaal(url, taal) {
  if (taal === 'nl') return url;
  const [, pad, rest] = url.match(/^([^?#]*)(.*)$/s);
  if (!heeftVertaling(pad)) return `/${taal}/`;
  const i = talen.indexOf(taal);
  return `/${taal}${pad.split('/').map((s) => segmenten[s]?.[i] ?? s).join('/')}${rest}`;
}

/** '/fr/produits/housses/' → { taal: 'fr', pad: '/producten/hoezen/' }, or null for a Dutch URL */
export function naarNl(pad) {
  const m = pad.match(/^\/(fr|en)(\/.*)?$/);
  if (!m) return null;
  const i = talen.indexOf(m[1]);
  const terug = Object.fromEntries(Object.entries(segmenten).map(([nl, t]) => [t[i], nl]));
  return { taal: m[1], pad: (m[2] ?? '/').split('/').map((s) => terug[s] ?? s).join('/') };
}
