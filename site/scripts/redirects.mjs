// Writes public/_redirects (Netlify/Cloudflare) from src/lib/redirects.mjs. Run: node scripts/redirects.mjs
import fs from 'node:fs';
import { alleRedirects } from '../src/lib/redirects.mjs';
const lines = Object.entries(alleRedirects()).flatMap(([from, to]) => [`${from} ${to} 301`, `${from.replace(/\/$/, '')} ${to} 301`]);
fs.writeFileSync(new URL('../public/_redirects', import.meta.url), lines.join('\n') + '\n');
console.log(`public/_redirects: ${lines.length / 2} redirects`);
