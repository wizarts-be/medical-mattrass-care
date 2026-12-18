// Splits a rendered Dutch page into translatable segments, and puts translations back.
// A segment is the text of one element, inline tags included as markers: "Was op <1>95 °C</1>".
import { parse, NodeType } from 'node-html-parser';

const INLINE = new Set(['a', 'b', 'strong', 'em', 'i', 'span', 'br', 'small', 'sup', 'sub', 'svg', 'img', 'abbr', 'time', 'code', 'wbr', 'mark']);
const SKIP = new Set(['script', 'style', 'svg', 'noscript']);
export const ATTRS = ['alt', 'title', 'aria-label', 'placeholder', 'data-naam', 'data-vraag', 'data-hint', 'data-alt', 'data-basis', 'data-cat-count', 'data-label-text'];
const META = new Set(['description', 'og:title', 'og:description']);

export const lees = (html) => parse(html, { comment: true, blockTextElements: { script: true, style: true, pre: true } });
const tag = (n) => (n.rawTagName ?? '').toLowerCase();
const isText = (n) => n.nodeType === NodeType.TEXT_NODE;
const isEl = (n) => n.nodeType === NodeType.ELEMENT_NODE;
const letters = (s) => /\p{L}{2,}/u.test(s.replace(/&[a-z#0-9]+;/gi, ' '));
const ENT = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&#34;': '"', '&#38;': '&', '&nbsp;': '\u00a0' };
export const ontsnap = (s) => s.replace(/&(amp|lt|gt|quot|#39|#34|#38|nbsp);/g, (m) => ENT[m]);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s) => esc(s).replace(/"/g, '&quot;');
const norm = (s) => s.replace(/[ \t\r\n]+/g, ' ');

const alleenInline = (el) => el.childNodes.every((c) => !isEl(c) || (INLINE.has(tag(c)) && (tag(c) === 'svg' || alleenInline(c))));

/** key and the list of inline elements behind the markers */
function codeer(nodes) {
  const els = [];
  const loop = (ns) => ns.map((n) => {
    if (isText(n)) return norm(ontsnap(n.rawText));
    if (!isEl(n)) return '';
    const i = els.push(n);
    return !letters(n.textContent) || tag(n) === 'svg' ? `<${i}/>` : `<${i}>${loop(n.childNodes)}</${i}>`;
  }).join('');
  return { key: loop(nodes), els };
}

/** Walks the page; vertaal(key, els) returns the translation or undefined. */
export function bewerk(root, vertaal) {
  const doeSegment = (el) => {
    // strip wordless nodes (icons, spaces) at both ends
    const k = [...el.childNodes]; let a = 0; let b = k.length;
    const leeg = (n) => !letters(isText(n) ? n.rawText : isEl(n) && tag(n) !== 'svg' ? n.textContent : '') && !(isText(n) && n.rawText.trim());
    while (a < b && leeg(k[a])) a++;
    while (b > a && leeg(k[b - 1])) b--;
    const deel = k.slice(a, b);
    const { key, els } = codeer(deel);
    const voor = /^ /.test(key) ? ' ' : ''; const na = / $/.test(key) ? ' ' : '';
    const t = vertaal(key.trim(), 'tekst');
    // attributes of the inline elements first: they are serialised below
    els.forEach(doeAttrs);
    if (t === undefined || t === key.trim()) return;
    const html = t.split(/(<\/?\d+\/?>)/).map((p) => {
      const m = p.match(/^<(\/?)(\d+)(\/?)>$/);
      if (!m) return esc(p);
      const n = els[m[2] - 1];
      if (!n) throw new Error(`Onbekende markering ${p} in: ${t}`);
      if (m[3]) return n.toString();
      const at = n.rawAttrs ? ` ${n.rawAttrs}` : '';
      return m[1] ? `</${n.rawTagName}>` : `<${n.rawTagName}${at}>`;
    }).join('');
    el.innerHTML = k.slice(0, a).join('') + voor + html + na + k.slice(b).join('');
  };
  const doeAttrs = (el) => {
    for (const at of ATTRS) {
      const v = el.getAttribute(at);
      if (!v || !letters(v)) continue;
      const t = vertaal(norm(v).trim(), 'attribuut');
      if (t !== undefined && t !== v) el.setAttribute(at, t);
    }
  };
  const loop = (el) => {
    const tn = tag(el);
    if (tn === 'meta' && META.has(el.getAttribute('name') ?? el.getAttribute('property'))) {
      const t = vertaal(el.getAttribute('content'), 'meta');
      if (t !== undefined) el.setAttribute('content', t);
      return;
    }
    if (SKIP.has(tn) || el.getAttribute?.('translate') === 'no') return;
    if (tn) doeAttrs(el);
    const tekst = el.childNodes.some((c) => isText(c) && letters(c.rawText));
    if (tn && tekst && alleenInline(el)) { doeSegment(el); return; }
    for (const c of [...el.childNodes]) {
      if (isEl(c)) loop(c);
      else if (tekst && isText(c) && letters(c.rawText)) {
        const t = vertaal(norm(ontsnap(c.rawText)).trim(), 'tekst');
        if (t !== undefined) c.rawText = c.rawText.replace(/\S[\s\S]*\S|\S/, () => esc(t));
      }
    }
  };
  loop(root);
  return root;
}
