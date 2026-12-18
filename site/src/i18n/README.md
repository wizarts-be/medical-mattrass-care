# French and English

Dutch is the source. `/fr/` and `/en/` are made from the finished Dutch pages, at build time and in `npm run dev`. There are no separate pages to maintain: design, photos and structure follow by themselves.

- `vertalingen/fr.json`, `vertalingen/en.json`: the translations, with the exact Dutch text as key. `<1>…</1>` stands for an inline tag (link, bold), `<1/>` for a line break.
- `tekst.ts`: texts that scripts put on the page (quote form, search, copy button).
- `paden.mjs`: the URLs per language. `vertaal.mjs`: sentences built around a product name.

**After changing a Dutch text**: run `npm run build`. Texts without translation are listed as `ZONDER VERTALING` (they show in Dutch until then). Add the new Dutch text as key in both files and remove the old key.

Terms: decubitus = escarres / pressure ulcers, traagschuim = mousse à mémoire de forme / memory foam, koudschuim = mousse froide / cold foam, woonzorgcentrum = maison de repos / care home, onrusthek = barrière de lit / bed rail, staal = échantillon / sample.
