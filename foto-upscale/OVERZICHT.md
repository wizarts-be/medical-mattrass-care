# Foto-upscale MMC: overzicht

Productfoto's die opnieuw gemaakt zijn als studiofoto en opgeschaald. Op de site (`site/public/img/producten/`) staan ze als JPG van maximaal 1400 px onder de naam `<naam>-studio.jpg`. De oude bestandsnaam (`<naam>.jpg`) blijft bestaan met dezelfde nieuwe foto erin, zodat pagina's die nog in een cache zitten geen kapotte afbeelding tonen.

- `origineel/`: de foto zoals ze vroeger op de site stond
- `upscaled/`: huidige versie, studiostijl (PNG, volle resolutie)
- `upscaled/v1-lichte-achtergrond/`: eerste versie met effen lichte achtergrond (archief, niet meer gebruikt)
- `voor-na-overzicht.jpg`: alle foto's naast elkaar, links oud, rechts nieuw

## Studiostijl (versie 2, 2026-12-08)

Alle foto's hebben dezelfde achtergrond: een matte lavendelgrijze achterwand met schuine lichtbanen en zachte schaduwstrepen van linksboven (zoals raamlicht door lamellen), een lichte gebroken witte studiovloer tot aan de onderrand en een zachte contactschaduw onder het product.

## Werkwijze

Weavy (Figma Weave), workflow **"MMC dekbedden studiofoto upscale"**: File-node (foto) + Prompt-node, naar Gemini 3 (Nano Banana Pro), resolutie 2K, aspect ratio auto. 11 credits per run.

Per foto een eigen prompt: eerst beschrijven wat er precies op de foto staat (anders verzint het model een ander product), het product, de kleuren, de textuur en de kijkhoek letterlijk behouden, en alleen de achtergrond vervangen door de studioset hierboven. Bij matrassen en kussens staat erbij dat de textuur (wafelprofiel, quiltnaden, gebreide hoes) scherp zichtbaar moet blijven. Als input diende de versie 1-foto, behalve voor de onrusthekkenbeschermer (origineel).

Dekbedden (versie 2b): de vijf Bicolor-kleuren zijn nu exact dezelfde foto. De bordeaux/grijs-foto is de basis; die is in Weavy alleen herkleurd naar de andere vier kleurcombinaties, zodat vorm, plooien, hoek en studio overal identiek zijn. Kleuren afgestemd op de originele foto's. MMC Thuis matras is opnieuw gemaakt zodat de matras echt op de vloer ligt (iets uitgezoomd, met contactschaduw). Site-bestanden: `<naam>-studio2.jpg`, met kopieën onder de oudere namen.

Eerder opnieuw gedaan: donkerbruin/beige (eerste poging had een spiegelbeeld in de vloer), classic kussen (eerste poging veranderde de kijkhoek; van de tweede is een donkere rand onderaan weggesneden), tv-kussen (eerste poging stond rechtop in plaats van plat).

## Status

| Product | Variant | Origineel | Nieuw | Datum |
|---|---|---|---|---|
| MMC Bicolor dekbed | navy blauw / grijs | 496 x 519 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | kastanjebruin / beige | 484 x 519 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | bordeaux / grijs (basisfoto) | 496 x 530 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | azur / hemelsblauw | 484 x 530 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | donkerbruin / beige | 491 x 519 | 1984 x 2144 | 2026-12-08 |
| MMC Flex | wafelprofiel schuim | 1400 x 628 | 3104 x 1376 | 2026-12-08 |
| MMC Thuis matras | gequilte hoes | 1400 x 924 | 2560 x 1664 | 2026-12-08 |
| MMC classic kussen (cp-18) | wit, gebreide hoes | 640 x 427 | 2250 x 1500 | 2026-12-08 |
| MMC neck support kussen (nsp-17) | wit, contourvorm | 640 x 427 | 2528 x 1696 | 2026-12-08 |
| MMC tv- en reiskussen (tvp-24) | wit, U-vorm | 640 x 427 | 2528 x 1696 | 2026-12-08 |
| MMC onrusthekkenbeschermer (ob-09) | lichtgeel | 320 x 480 | 1696 x 2528 | 2026-12-08 |
| Positioneringsrol (ck-01) | zwart PU | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Positioneringsrol dik (cg-02) | zwart PU | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Halfrolkussen (hr-03) | zwart PU | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Hoofdsteun C-vorm (hp-04) | blauw, met riem | 320 x 480 | 1696 x 2528 | 2026-12-09 |
| Zitpositionering (zp-05) | zwart PU | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Wigkussen (pk-08) | schuim + hoes | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Rolstoelkussen (r3dv-07) | schuim + hoes | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Rolstoelkussen schuim (r3dv-07) | freesprofiel | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Rolstoelkussen nieuw (r3dv-07-hoes) | blauw, hoes dicht, hoofdfoto | 666 x 377 | 2528 x 1696 | 2026-12-18 |
| Rolstoelkussen nieuw (r3dv-07-open) | blauw, hoes half open | 628 x 366 | 2528 x 1696 | 2026-12-18 |
| Rolstoelkussen nieuw (r3dv-07-onderkant) | onderkant met handvat | 626 x 377 | 2528 x 1696 | 2026-12-18 |
| Positioneringskussen (ak-01a) | blauw | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Positioneringskussen (abp-02a) | blauw | 320 x 480 | 1696 x 2528 | 2026-12-09 |
| Positioneringskussen (uk-03a) | blauw | 320 x 480 | 1696 x 2528 | 2026-12-09 |
| Positioneringskussen (ug-04a) | blauw | 320 x 480 | 1696 x 2528 | 2026-12-09 |
| Positioneringskussen S-vorm (ps-05a) | blauw | 320 x 480 | 1696 x 2528 | 2026-12-09 |
| Positioneringskussen U-vorm (up-06a) | blauw | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Positioneringsrol (cg-07a) | blauw | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Fall out matras (fo-10) | blauw, met riemen | 320 x 480 | 1696 x 2528 | 2026-12-09 |
| Positioneringsset (p3-11) | beige wiggen | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Zijwaartse positionering (sw-12) | blauw | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Hoofdkussen 60x60 (pup-23) | wit | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Kindermatras (km14) | navy, logo | 320 x 480 | 1696 x 2528 | 2026-12-09 |
| Rolstoelkussen (bwk-13) | zwart, logo | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Incopad | bovenaanzicht | 640 x 426 | 2752 x 1536 | 2026-12-09 |
| MMC V10 (close-up) | enkel opgeschaald | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| PU-hoes flap (close-up) | enkel opgeschaald | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| PU-hoes rits (close-up) | enkel opgeschaald, ook mmc-210-pu-hoes | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| Hoeslaken (close-up) | enkel opgeschaald | 640 x 427 | 2528 x 1696 | 2026-12-09 |
| AT-cover (close-up) | enkel opgeschaald | 640 x 426 | 2528 x 1696 | 2026-12-09 |

## Ronde 2 (2026-12-09)

27 foto's erbij, zelfde studiostijl en werkwijze. Bij de close-ups (V10, PU-hoes flap en rits, hoeslaken, AT-cover) is de uitsnede behouden en is de foto enkel scherper en groter gemaakt, omdat daar nauwelijks achtergrond te zien is. De incopad is een bovenaanzicht gebleven, op de lichte studiovloer met lichtbanen (zonder achterwand). `mmc-210-pu-hoes` is dezelfde foto als `mmc-pu-hoes-rits`.

Opnieuw gedaan: S-vormig positioneringskussen ps-05a (eerste poging veranderde de vorm en kijkhoek), hoofdkussen pup-23 (twee pogingen: eerst te rechthoekig, dan gedraaid met een hoek omhoog), rolstoelkussen bwk-13 (logotekst was verzonnen; nu staat 'Medical Mattress Care' juist), incopad (eerste poging was schuin in plaats van bovenaanzicht). De verworpen versies staan in `upscaled/verworpen/`.

Bij bwk-13 en het kindermatras km14 is de piepkleine tekst onder het logo (website en wasvoorschriften, op het origineel ook onleesbaar) lichtjes vervaagd, omdat het model daar onzintekst van maakte.

Niet omgezet: de vijf icoontjes van de wasbare kledij, de mondmasker-stockfoto, de groepsfoto in schorten en de Normocare-ruimte. Dat zijn geen productfoto's.

## Rolstoelkussen R3DV 07 vervangen (2026-12-18)

De zwarte versie was verouderd. Nieuwe bronfoto's: `assets/fotos-origineel/rolstoekussen/` (wit hoekje rechtsonder vooraf weggewerkt). Aspect ratio in Weavy op 3:2. De onderkant is twee keer gedaan: de eerste poging veranderde het handvat, de kleur en de kijkhoek. De oude foto's `mmc-r3dv-07-studio` (zwart) en `mmc-r3dv-07-schuim-studio` staan niet meer op de productpagina.

## Bicolor dekbedden versie 3 (2026-12-18)

Feedback klant: taupe/beige ontbrak, twee kleuren leken gelijk, dekbed kwam niet tot zijn recht. De vijfde kleur heet nu taupe / beige. Eén nieuwe basisfoto in Weavy (`upscaled/bicolor-basisfoto-v3.png`, 1984 x 2176), met de uitsnede van de folder (catalogus p. 16) en zonder lichtstrepen. Daarna per stofzijde ingekleurd met een masker, zonder AI. Vergelijking: `bicolor-v3-folder-vs-nieuw.jpg`. Site-bestanden: `bicolor-<kleur>-studio3.jpg`, met kopieën onder de oudere namen.

Doelkleuren (buitenkant, flap; sRGB): navy 21,27,62 en 172,162,162; kastanje 74,37,27 en 186,151,126; taupe 82,68,66 en 180,156,143; bordeaux 106,11,22 en 168,160,156; azur 12,68,134 en 84,130,176.
