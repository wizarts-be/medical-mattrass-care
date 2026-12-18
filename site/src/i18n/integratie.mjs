// Astro integration: French and English follow the Dutch site.
// Build: every Dutch page is written again as /fr/... and /en/...  Dev: the same, on request.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { talen, inTaal, naarNl, heeftVertaling } from './paden.mjs';
import { vertaalPagina, woordenboek } from './vertaal.mjs';

export default function vertalingen() {
  return {
    name: 'mmc-vertalingen',
    hooks: {
      'astro:server:setup': ({ server, logger }) => {
        server.middlewares.use(async (req, res, next) => {
          const [pad, query] = (req.url ?? '').split('?');
          const nl = naarNl(pad);
          if (!nl || /\.\w+$/.test(pad)) return next();
          try {
            const r = await fetch(`http://${req.headers.host}${nl.pad}${query ? `?${query}` : ''}`);
            if (!r.ok || !(r.headers.get('content-type') ?? '').includes('html')) return next();
            const { html, ontbreekt } = vertaalPagina(await r.text(), nl.pad, nl.taal);
            if (ontbreekt.length) logger.warn(`${pad}: ${ontbreekt.length} zonder vertaling: ${ontbreekt.join(' | ')}`);
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(html);
          } catch (e) { next(e); }
        });
      },
      'astro:build:done': ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const paginas = fs.readdirSync(dist, { recursive: true }).map(String)
          .filter((f) => f.endsWith('index.html') && !/^(fr|en)\//.test(f))
          .map((f) => ({ pad: `/${f.slice(0, -'index.html'.length)}`, html: fs.readFileSync(path.join(dist, f), 'utf8') }))
          .filter((p) => heeftVertaling(p.pad) && !p.html.includes('http-equiv="refresh"'));
        for (const taal of talen) {
          const boek = woordenboek(taal);
          const mist = new Map();
          for (const p of paginas) {
            const { html, ontbreekt } = vertaalPagina(p.html, p.pad, taal, boek);
            ontbreekt.forEach((k) => mist.has(k) || mist.set(k, p.pad));
            const doel = path.join(dist, inTaal(p.pad, taal), 'index.html');
            fs.mkdirSync(path.dirname(doel), { recursive: true });
            fs.writeFileSync(doel, html);
          }
          logger.info(`${taal}: ${paginas.length} pagina's`);
          if (mist.size) logger.warn(`${taal}: ${mist.size} teksten ZONDER VERTALING (staan er in het Nederlands):\n${[...mist].map(([k, p]) => `  ${p}  "${k}"`).join('\n')}`);
        }
      },
    },
  };
}
