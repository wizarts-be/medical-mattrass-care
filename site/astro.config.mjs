import { defineConfig } from 'astro/config';
import vertalingen from './src/i18n/integratie.mjs';
import { alleRedirects } from './src/lib/redirects.mjs';

// Statische site. Oude WordPress-URL's worden doorverwezen (ook in public/_redirects en .htaccess).
export default defineConfig({
  site: 'https://www.medicalmattresscare.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: Object.fromEntries(Object.entries(alleRedirects()).map(([from, to]) => [from.replace(/\/$/, ''), to])),
  // Frans en Engels volgen het Nederlands: zie src/i18n/
  integrations: [vertalingen()],
  devToolbar: { enabled: false },
});
