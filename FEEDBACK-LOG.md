# Feedback log, client meeting (branch `feedback`)

State on 2026-12-03. Branch `feedback`, started from `main` (fd077e3). Local only: not pushed, not merged, not deployed.
Sources: Jasper's meeting notes and an AI summary of a poorly recorded meeting. Not everything is certain.

## Done (one commit per point, so each can be reverted)

| Commit | What |
|---|---|
| 7e9f069 | Furniture: 18 products, category and 17 photos removed; old links go to `/producten/` |
| 6ec68d5 | Filter Hygiëne: only AT cover, masks type II, washable apron, 210 PU cover |
| 1119ec7 | One family Kussens (19): labels and sub-filters zit 2, hoofd 5, positionering 12; page `/producten/kussens/`. Slaapcomfort filter gone. "Onderleggers en hoeslakens" is now called Bedtextiel |
| 9b5bf97 | Home: duvet section with the 5 Bicolor colours |
| 974a802 | Mattress pages: block pointing to the Bicolor (no popup) |
| 010867c | `/matras-op-maat/`: only about mattresses |
| d66c200 | Quote page: photo head and 3 steps |
| 6674faa | Polish: quote head, word breaks, even grids |
| 83775d3 | Kussens: label always visible on all 19 cards, sorted by kind, breadcrumb Producten > Kussens > kind |
| (latest) | MMC ZP 05 moved to category zitkussens (old link redirects); category Rolstoelkussens is now called Zitkussens |

Filters now: Alles, Matrassen, Kussens, Valpreventie, Hygiëne, Dekbedden, Bedtextiel, Kinderen.
Category URLs are unchanged (SEO); families and filters are in `site/src/lib/catalogus.mjs` and `site/src/data/site.mjs`.

## Decided by Jasper

- All furniture goes. Other products and their photos stay.
- Page for nicest clients: skipped.
- Duvets, children, loose covers, corona and Normocare keep their families; duvets get a filter.

## Waiting for Jasper

1. **Hulpstukken**: which products? No family or filter yet.
2. **"kussens + hoes"** line on cushions: which ones do not get it ("niet kussens + hoes" in the post-its)? The post-it Sheet could not be opened. Nothing added yet.

## To check with Jasper (Claude's choices)

- Filters Drukverlaging and Zitten were dropped; they were not in the new structure.
- No filter (only Alles, search or family): Normocare, voorbindschort, capuchon, overmouwen, overall.
- Some cushion product pages still say "Maatwerk mogelijk"; the home custom section was not changed.
- Duvet photos are about 490 px wide: ask the supplier for better ones.
- Bedtextiel: no pillowcases exist in the data, so none added.
- Jasper's note for "positionering" breaks off ("komt er een filter met:"); read as the three cushion labels.

## For Jasper himself

- Ask the supplier for photos.
- Send the client the mail with the changes.
