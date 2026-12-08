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
| MMC Bicolor dekbed | navy blauw / grijs | 496 x 519 | 2016 x 2112 | 2026-12-08 |
| MMC Bicolor dekbed | kastanjebruin / beige | 484 x 519 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | bordeaux / grijs (basisfoto) | 496 x 530 | 1984 x 2144 | 2026-12-08 |
| MMC Bicolor dekbed | azur / hemelsblauw | 484 x 530 | 1984 x 2176 | 2026-12-08 |
| MMC Bicolor dekbed | donkerbruin / beige | 491 x 519 | 2016 x 2112 | 2026-12-08 |
| MMC Flex | wafelprofiel schuim | 1400 x 628 | 3104 x 1376 | 2026-12-08 |
| MMC Thuis matras | gequilte hoes | 1400 x 924 | 2560 x 1664 | 2026-12-08 |
| MMC classic kussen (cp-18) | wit, gebreide hoes | 640 x 427 | 2250 x 1500 | 2026-12-08 |
| MMC neck support kussen (nsp-17) | wit, contourvorm | 640 x 427 | 2528 x 1696 | 2026-12-08 |
| MMC tv- en reiskussen (tvp-24) | wit, U-vorm | 640 x 427 | 2528 x 1696 | 2026-12-08 |
| MMC onrusthekkenbeschermer (ob-09) | lichtgeel | 320 x 480 | 1696 x 2528 | 2026-12-08 |

Nog niet gedaan: alle andere productfoto's.
