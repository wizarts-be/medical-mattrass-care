# Foto-upscale MMC: overzicht

Productfoto's die al opnieuw gemaakt zijn als studiofoto en opgeschaald. De site zelf gebruikt nog de oude foto's in `site/public/img/producten/`; hier is niets vervangen.

- `origineel/`: kopie van de foto zoals ze nu op de site staat
- `upscaled/`: nieuwe versie (PNG, ongeveer 2000 x 2100 px)
- `voor-na-overzicht.jpg`: alle foto's naast elkaar, links oud, rechts nieuw

## Werkwijze

Weavy (Figma Weave), workflow **"MMC dekbedden studiofoto upscale"**: Import-node (originele foto) + Prompt-node, naar Gemini 3 (Nano Banana Pro), resolutie 2K, aspect ratio auto. 11 credits per foto.

Prompt: dezelfde foto, hetzelfde dekbed, kleuren, hoek, uitsnede en omgeslagen hoek behouden; alleen de kwaliteit verbeteren naar een professionele studiofoto met zacht studiolicht, juiste kleuren, scherpe focus en een propere microvezeltextuur met stiksels.

## Status

| Product | Kleur | Origineel | Nieuw | Datum |
|---|---|---|---|---|
| MMC Bicolor dekbed | navy blauw / grijs | 496 x 519 | 2016 x 2112 | 2026-12-08 |
| MMC Bicolor dekbed | kastanjebruin / beige | 484 x 519 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | bordeaux / grijs | 496 x 530 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | azur / hemelsblauw | 484 x 530 | 1984 x 2176 | 2026-12-08 |
| MMC Bicolor dekbed | donkerbruin / beige | 491 x 519 | 2016 x 2112 | 2026-12-08 |

Nog niet gedaan: alle andere productfoto's.
