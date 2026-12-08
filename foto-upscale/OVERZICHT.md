# Foto-upscale MMC: overzicht

Productfoto's die al opnieuw gemaakt zijn als studiofoto en opgeschaald. De versies op de site (`site/public/img/producten/`, dezelfde bestandsnaam) zijn JPG's van maximaal 1400 px, gemaakt uit de PNG's in `upscaled/`.

- `origineel/`: kopie van de foto zoals ze nu op de site staat
- `upscaled/`: nieuwe versie (PNG, volle resolutie)
- `voor-na-overzicht.jpg`: alle foto's naast elkaar, links oud, rechts nieuw

## Werkwijze

Weavy (Figma Weave), workflow **"MMC dekbedden studiofoto upscale"**: Import-node (originele foto) + Prompt-node, naar Gemini 3 (Nano Banana Pro), resolutie 2K, aspect ratio auto. 11 credits per foto.

Prompt dekbedden: dezelfde foto, hetzelfde dekbed, kleuren, hoek, uitsnede en omgeslagen hoek behouden; alleen de kwaliteit verbeteren naar een professionele studiofoto met zacht studiolicht, juiste kleuren, scherpe focus en een propere microvezeltextuur met stiksels.

Prompt matrassen: per foto een eigen prompt die beschrijft wat er precies op staat (anders verzint het model een ander product), met de nadruk dat het wafelprofiel en de zijsleuven (MMC Flex) of de golvende quiltnaden en de taupe zijband (MMC Thuis) scherp zichtbaar blijven. De eerste poging voor de MMC Flex met een algemene prompt gaf een ander product en is niet gebruikt.

## Status

| Product | Kleur | Origineel | Nieuw | Datum |
|---|---|---|---|---|
| MMC Bicolor dekbed | navy blauw / grijs | 496 x 519 | 2016 x 2112 | 2026-12-08 |
| MMC Bicolor dekbed | kastanjebruin / beige | 484 x 519 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | bordeaux / grijs | 496 x 530 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | azur / hemelsblauw | 484 x 530 | 1984 x 2176 | 2026-12-08 |
| MMC Bicolor dekbed | donkerbruin / beige | 491 x 519 | 2016 x 2112 | 2026-12-08 |
| MMC Flex | wafelprofiel schuim | 1400 x 628 | 3104 x 1376 | 2026-12-08 |
| MMC Thuis matras | gequilte hoes | 1400 x 924 | 2560 x 1664 | 2026-12-08 |

Nog niet gedaan: alle andere productfoto's.
