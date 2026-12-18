# Feedback log, client meeting (branch `feedback`)

State on 2026-12-04. Branch `feedback`, started from `main` (fd077e3). On 2026-12-04 merged into `main` and pushed. The old version is kept in branch `pre-feedback` (fd077e3): go back to it if the client is not happy. The GitHub Pages preview shows this version since 2026-12-04.
Sources: Jasper's meeting notes, an AI summary, and the full transcript (bad recording: the client sat far from the microphone). Meeting with Jasper, Stijn and the client.

## Done (one commit per point, so each can be reverted)

| What | Commit |
|---|---|
| Furniture gone: 18 products, the category and 17 photos. Old links go to `/producten/` | 7e9f069 |
| Kussens is one family (19): labels and sub-filters Zitkussen 2, Hoofdkussen 5, Positioneringskussen 12. Page `/producten/kussens/`. Slaapcomfort and Drukverlaging filters gone. "Onderleggers en hoeslakens" is now called Bedtextiel | 1119ec7, 83775d3 |
| MMC ZP 05 moved to category zitkussens (old link redirects). Category Rolstoelkussens is now called Zitkussens | ce20c0f |
| Zitkussens page: title and intro cover both cushions | (last commit) |
| Home: section "Dekbedden met kleur." with the 5 Bicolor colours | 9b5bf97 |
| Every mattress page (6): block pointing to the Bicolor duvets (no popup) | 974a802 |
| `/matras-op-maat/`: only about mattresses | 010867c |
| Quote page: photo head, intro and button on the right, 3 steps; beside the form a "Waarom MMC?" card; certificates band at the bottom | d66c200, 6674faa + this round |
| Hygiene filter (4): 210 PU cover, AT cover, masks type II, washable apron. Jasper confirmed on 2026-12-04: voorbindschort, capuchon, overmouwen and overall are not in it | 6ec68d5 |
| Filter Valpreventie renamed Valbescherming, same as the category | this round |
| Politiecelmatras no longer under the Valbescherming filter (Jasper, 2026-12-10); stays under Matrassen | 76574ba |
| Dekbedden: one card per Bicolor colour (5) on the duvets page and in the overview, all in one row; each card and the home photos open the product page on that colour (Jasper, 2026-12-10) | 098d336 |
| Phone number shown as +32 473 59 11 71 (header, menu, footer, quote band) (client, 2026-12-14) | 395a23b |
| Coronaproducten renamed **Beschermingsmaterialen**; URL now /producten/beschermingsmaterialen/, old /producten/corona/ links redirect (client, 2026-12-14) | 3e06f69 |
| Overview /producten/: Beschermingsmaterialen shown as a block again, between Hoezen and Normocare (Jasper, 2026-12-14). Category head: long titles stay in their column | 2c970fb, a854bc4 |
| Filter **Beschermingsmaterialen** after Hygiëne: all 6 products (mask and apron stay in Hygiëne too) (Jasper, 2026-12-14) | latest |
| Page **/algemene-voorwaarden/**: the 19 articles verbatim (NL), grouped by subject with their own numbers kept, contents list beside them, PDF (NL, EN, FR) to download. Link in the footer beside Disclaimer (Jasper, 2026-12-16) | latest |
| Overview /producten/: the Coronaproducten block is gone. Mask and apron still show under the Hygiëne filter, all corona products still turn up in a search; /producten/corona/ and the product pages stay (Jasper, 2026-12-10) | 5f2d3e8 |
| Beschermingsmaterialen: only the mask and the washable apron stay; voorbindschort, capuchon, overmouwen and overall removed, their links go to the category page (Jasper, 2026-12-18) | 2026-12-18 |
| Bicolor duvets: fifth colour is taupe / beige (was donkerbruin / beige); new close-up photos in all 5 colours, matched to p. 16 of the catalogue (client, 2026-12-18) | 2026-12-18 |

| Post-it: MMC baby dekbed removed (old links go to the duvets) | e415d17 |
| "Kussen + hoes" line on 16 cushions (card and product page). Not on HP 04, ZP 05, R3DV 07 (post-its) | latest |

Filters now: Alles, Matrassen, Kussens (Zitkussens, Hoofdkussens, Positioneringskussens), Valbescherming, Hygiëne, Beschermingsmaterialen, Dekbedden, Bedtextiel, Kinderen. No filter: Normocare.
Category URLs are unchanged (SEO). Families and filters: `site/src/lib/catalogus.mjs` and `site/src/data/site.mjs`.

## Decided

- All furniture goes. All other products and their photos stay.
- Page for nicest clients: skipped.
- Duvets, children, loose covers, corona and Normocare keep their families.
- Duvets keep the name MMC Bicolor (transcript 21:25).
- Bedtextiel stays as it is (hoeslaken + Incopad). No pillowcases exist; the fabric covers (B codes) stay as a line on the bead-cushion pages (Jasper, 2026-12-04).

## Waiting for Jasper / the client

1. **Hulpstukken**: which products? In the transcript the client links hulpstukken to positioning (3:30, 14:34) and says "hulpstukken is maybe the wrong word". It may already be covered by Kussens > Positioneringskussens. Jasper's notes still name it separately. Nothing built yet.
2. **Algemene voorwaarden**: done, see the table above.
3. **Post-it 2026-12-10** "politiecelmatras hoort hier niet thuis", pinned on the police-cell mattress in the Matrassen block of the overview. Still open: does it leave Matrassen too?
Post-its: all 5 open ones from 2026-12-01 are processed (police-cell mattress was already under mattresses).

## Claude's choices, to check

- 8 cushion product pages still say "Maatwerk mogelijk" (true: visco cushions can be made to measure). Only the custom page was limited to mattresses.
- Bedtextiel page: H1 is still "Onderleggers en hoeslakens voor zorgbedden" (Amber's SEO title).
- The police-cell mattress is not in "Ook op maat" on the custom page, so the grid is full.
- The word "hulpstukken" is still in general sentences ("matrassen en hulpstukken"), until question 1 is answered.
- Duvet photos are about 490 px wide.

## From the transcript, not for the site

- Story about the masks during corona, and group figures (the recording is too unclear to quote).
- Largest client group: "6 of the 7" buy from MMC. That is for the clients page, which was skipped.
- Competitors as in PRODUCT.md.

## To do outside the site

- Photos: request them from the supplier. The transcript (18:58) does not make clear whether Jasper or the client does this.
- Send the client the mail with the changes.

## French and English (2026-12-18)

- The whole site in French and English (62 pages each), with own URLs, hreflang, sitemap and language links in the footer to the same page. How it works: `site/src/i18n/README.md`.
- Fixed on the way: "200 x 90 cm – undefined" in the quote form (MMC AT cover), phone number running off the page on tablet (Contact) and in the footer at about 1280 px.
