// Turns a rendered Dutch page into its French or English version.
// The translations live in vertalingen/fr.json and en.json, with the exact Dutch text as key:
// change a Dutch text and the build reports that its translation is missing.
import fs from 'node:fs';
import { lees, bewerk, ontsnap } from './segmenten.mjs';
import { inTaal } from './paden.mjs';

const SITE = 'https://www.medicalmattresscare.com';
const kaal = (s) => s.replace(/\u00ad|&shy;/g, '').trim();
const laagEerste = (s) => (/^\p{Lu}\p{Ll}/u.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

// Sentences the templates build around a product or category name.
const zinnen = {
  fr: {
    titel: (x) => `${x} | Medical Mattress Care`,
    meta: (n, c, k) => `${n}${c ? ` (${c})` : ''}\u00a0: ${k} De Medical Mattress Care. Demandez votre devis.`,
    prijs: (x) => `Demandez votre prix pour ${laagEerste(x)}.`,
    meer: (x) => `Plus d’infos sur ${laagEerste(x)}.`,
    foto: (x) => `Afficher la photo\u00a0: ${x}`,
    ook: (x) => `Voir aussi\u00a0: ${laagEerste(x)}.`,
  },
  en: {
    titel: (x) => `${x} | Medical Mattress Care`,
    meta: (n, c, k) => `${n}${c ? ` (${c})` : ''}: ${k} From Medical Mattress Care. Request your quote.`,
    prijs: (x) => `Request your price for ${laagEerste(x)}.`,
    meer: (x) => `More about ${laagEerste(x)}.`,
    foto: (x) => `Show photo: ${x}`,
    ook: (x) => `Also in ${laagEerste(x)}.`,
  },
};

export const woordenboek = (taal) => {
  const ruw = JSON.parse(fs.readFileSync(new URL(`./vertalingen/${taal}.json`, import.meta.url), 'utf8'));
  return new Map(Object.entries(ruw).map(([k, v]) => [kaal(k), v]));
};

/** Looks a Dutch text up, or takes a template sentence apart. undefined = no translation. */
export function zoek(ruw, taal, boek) {
  const k = kaal(ruw);
  const z = zinnen[taal];
  const deel = (s) => zoek(s, taal, boek);
  if (boek.has(k)) return boek.get(k);
  // numbers, sizes, codes and names are the same in every language
  if (!/\p{Ll}{2,}/u.test(k.replace(/<[^>]*>/g, '')) || /^\S+@\S+$/.test(k)) return k;
  if (/^[\d\s.,x×/+<>%()³²-]+(cm|mm|kg\/m³|g\/m²|g|kg)?$/.test(k)) return k;
  if (/^(Art\. \d+|\d+ cm (CMHR|Visco|HR) \d+( \+ \d+ cm Visco \d+)?)$/.test(k)) return k;
  let m;
  const alle = (f, ...xs) => { const t = xs.map((x) => (x === undefined ? '' : deel(x))); return t.includes(undefined) ? undefined : f(...t); };
  if ((m = k.match(/^(.+) \| Medical Mattress Care$/))) return alle(z.titel, m[1]);
  if ((m = k.match(/^(.+?)(?: \((MMC[^)]*)\))?: (.+) Van Medical Mattress Care\. Vraag uw offerte aan\.$/))) return alle(z.meta, m[1], m[2], m[3]);
  if ((m = k.match(/^Vraag uw prijs voor (.+)\.$/))) return alle(z.prijs, m[1]);
  if ((m = k.match(/^Meer over (.+)\.$/))) return alle(z.meer, m[1]);
  if ((m = k.match(/^Toon foto: (.+)$/))) return alle(z.foto, m[1]);
  if ((m = k.match(/^Ook in (.+)\.$/))) return alle(z.ook, m[1][0].toUpperCase() + m[1].slice(1));
  if ((m = k.match(/^(.+?) – (.+)$/))) return alle((a, b) => `${a} – ${b}`, m[1], m[2]);
  if ((m = k.match(/^(.+)\.$/))) return alle((a) => `${a}.`, m[1]);
  return undefined;
}

/** html = the Dutch page at path pad. Returns { html, ontbreekt: [Dutch texts without translation] } */
export function vertaalPagina(html, pad, taal, boek = woordenboek(taal)) {
  const ontbreekt = new Set();
  const t = (k) => {
    if (k.startsWith('<!')) return undefined;
    const v = zoek(k, taal, boek);
    if (v === undefined) ontbreekt.add(kaal(k));
    return v;
  };
  const root = lees(html);

  // links, before the text so inline links are rewritten too
  for (const a of root.querySelectorAll('a[href], form[action]')) {
    if (a.closest('.lang')) continue;
    const at = a.hasAttribute('href') ? 'href' : 'action';
    const u = a.getAttribute(at);
    if (/^\/(?!\/)[^?#]*?(\/?)([?#].*)?$/.test(u) && /^[^?#]*\/([?#]|$)/.test(u)) a.setAttribute(at, inTaal(u, taal));
  }
  for (const a of root.querySelectorAll('.lang a')) {
    if (a.getAttribute('lang') === taal) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
  }
  for (const el of root.querySelectorAll('[data-uitvoeringen]')) {
    el.setAttribute('data-uitvoeringen', JSON.stringify(JSON.parse(ontsnap(el.getAttribute('data-uitvoeringen'))).map((s) => t(s) ?? s)));
  }
  for (const el of root.querySelectorAll('input[data-label]')) el.setAttribute('data-label', t(el.getAttribute('data-label')) ?? el.getAttribute('data-label'));

  bewerk(root, t);

  // search: the translated words on top of the Dutch ones
  for (const el of root.querySelectorAll('[data-zoek]')) {
    el.setAttribute('data-zoek', `${el.getAttribute('data-zoek')} ${el.textContent.replace(/\s+/g, ' ').trim().toLowerCase()}`);
  }

  // head
  root.querySelector('html').setAttribute('lang', taal);
  const hier = SITE + inTaal(pad, taal);
  root.querySelector('link[rel="canonical"]')?.setAttribute('href', hier);
  root.querySelector('meta[property="og:url"]')?.setAttribute('content', hier);
  root.querySelector('meta[property="og:locale"]')?.setAttribute('content', { fr: 'fr_BE', en: 'en_GB' }[taal]);
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    const loop = (v, key) => {
      if (Array.isArray(v)) return v.map((x) => loop(x, key));
      if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, loop(x, k)]));
      if (typeof v !== 'string' || key?.startsWith('@')) return v;
      if (v.startsWith(`${SITE}/`) && v.endsWith('/')) return SITE + inTaal(v.slice(SITE.length), taal);
      // a description put together from several texts: the translated meta description says the same, shorter
      if (key === 'description') return zoek(v, taal, boek) ?? ontsnap(root.querySelector('meta[name="description"]').getAttribute('content'));
      return ['name', 'category', 'alternateName'].includes(key) ? zoek(v, taal, boek) ?? v : v;
    };
    s.textContent = JSON.stringify(loop(JSON.parse(s.textContent))).replace(/</g, '\\u003c');
  }
  return { html: root.toString(), ontbreekt: [...ontbreekt] };
}
