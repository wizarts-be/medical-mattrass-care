// Productdata Medical Mattress Care, uit de catalogus (24 p., met correcties van de klant) en de briefing.
// Eén object per product. Pagina's worden hieruit gegenereerd door build.mjs.
// status: 'actief' | 'te-bevestigen' | 'uit-gamma' (uit-gamma wordt niet gebouwd).
// hoes: '210' (MMC 210 PU-hoes) | '120' (MMC 120 PU) | 'velours' | 'dubbeldoek' | null

const PU210 = '210';

export const producten = [
  // ───────── Matrassen ─────────
  {
    slug: 'mmc-v10', code: 'MMC V10', naam: 'MMC V10', categorie: 'matrassen', status: 'actief', uitgelicht: true,
    toepassingen: ['druk'],
    kort: 'Visco matras in vier breedtes: 10 cm koudschuim onder 5 cm traagschuim.',
    omschrijving: [
      'De MMC V10 is een van onze toppers. Een kern van 10 cm brandvertragend koudschuim (CMHR 40) draagt een toplaag van 5 cm traagschuim (Visco 50), die zich naar het lichaam vormt en de druk spreidt.',
      'De matras komt standaard in de MMC 210 PU-hoes en is geregistreerd als medisch hulpmiddel klasse I volgens de Europese verordening (EU) 2017/745.',
    ],
    specs: [['Opbouw', '10 cm CMHR 40 + 5 cm Visco 50'], ['Dikte', '15 cm'], ['Hoes', 'MMC 210 PU-hoes'], ['Classificatie', 'Medisch hulpmiddel klasse I (MDR)'], ['Norm', 'EN 12182']],
    varianten: { kolommen: ['Bestelcode', 'Afmeting'], rijen: [['MMC V10 A', '200 x 90 x 15 cm'], ['MMC V10 B', '200 x 140 x 15 cm'], ['MMC V10 C', '200 x 160 x 15 cm'], ['MMC V10 D', '200 x 180 x 15 cm']] },
    hoes: PU210, maatwerk: true,
    foto: 'mmc-v10-studio.jpg', fotoAlt: 'MMC V10 met de MMC 210 PU-hoes half opengeritst, het traagschuim zichtbaar',
    documenten: [{ label: 'EU-conformiteitsverklaring', href: '/docs/mmc-v10-eu-conformiteitsverklaring.pdf' }],
  },
  {
    slug: 'mmc-v12', code: 'MMC V12 A', naam: 'MMC V12 A', categorie: 'matrassen', status: 'actief',
    toepassingen: ['druk'],
    kort: 'Stevigere visco matras: 10 cm CMHR 50 met 4 cm Visco 85.',
    omschrijving: [
      'De MMC V12 combineert een stevige kern van koudschuim CMHR 50 met 4 cm zeer dicht traagschuim (Visco 85). Een keuze voor wie meer steun en een langere levensduur vraagt.',
    ],
    specs: [['Opbouw', '10 cm CMHR 50 + 4 cm Visco 85'], ['Afmeting', '200 x 90 x 14 cm'], ['Hoes', 'MMC 210 PU-hoes']],
    varianten: null, hoes: PU210, maatwerk: true,
    foto: 'mmc-pu-hoes-rits-studio.jpg', fotoAlt: 'Matras in de MMC 210 PU-hoes met verborgen rits', fotoIsHoes: true,
  },
  {
    slug: 'mmc-flex', code: 'MMC FLEX', naam: 'MMC Flex', categorie: 'matrassen', status: 'actief', uitgelicht: true,
    toepassingen: ['druk'],
    kort: 'Drukverdelende matras in wafelprofiel, volledig uit CMHR 70.',
    omschrijving: [
      'Hoogwaardig schuimrubber CMHR 70, gesneden in een uniek wafelprofiel. Zones volgens de anatomie van het lichaam spreiden de druk, luchtkanalen voeren warmte en vocht af.',
      'Langs vier zijden omkeerbaar, dus een langere levensduur.',
    ],
    specs: [['Afmeting', '200 x 90 x 17 cm, andere maten op aanvraag'], ['Schuim', 'volledig CMHR 70'], ['Celstructuur', '100% open cel, zeer elastisch en buigzaam'], ['Samenstelling', 'vrij van CFK’s en chloorfluorwaterstoffen, 100% latexvrij'], ['Brandveiligheid', 'CRIB 5'], ['Hoes', 'MMC 210 PU-hoes']],
    varianten: null, hoes: PU210, maatwerk: true,
    foto: 'mmc-flex-wafelprofiel-studio.jpg', fotoAlt: 'Twee lagen schuim van de MMC Flex met het wafelprofiel en de luchtkanalen',
  },
  {
    slug: 'mmc-thuis-matras', code: null, naam: 'MMC Thuis matras', categorie: 'matrassen', status: 'actief',
    toepassingen: ['druk'],
    kort: 'Luxe visco matras van ca. 22 cm, met CNK-code via de apotheek.',
    omschrijving: [
      'De MMC Thuis matras brengt het comfort van de zorgmatras naar huis. Een luxe visco matras van ongeveer 22 cm, met een zachte, volledig afritsbare dubbeldoekhoes en een 3D-ventilatiestrook voor optimale verluchting.',
      'De matras wordt opgerold geleverd en is verkrijgbaar via het apotheekkanaal met een eigen CNK-code per maat.',
    ],
    specs: [['Dikte', 'ca. 22 cm'], ['Kern', 'visco (traagschuim)'], ['Hoes', 'wasbare dubbeldoekhoes met 3D-ventilatiestrook, volledig afritsbaar'], ['Eigenschappen', 'antibacterieel en allergiearm, drukverlagend, zeer ademend, voor alle gewichten'], ['Levering', 'opgerold']],
    varianten: { kolommen: ['Afmeting', 'CNK-code'], rijen: [['200 x 80 cm', '3083169'], ['200 x 90 cm', '3058260'], ['200 x 100 cm', '3083177'], ['200 x 140 cm', '3083185'], ['200 x 160 cm', '3083193'], ['200 x 180 cm', '3083201']] },
    hoes: 'dubbeldoek', maatwerk: false,
    foto: 'mmc-thuis-matras-studio2.jpg', fotoAlt: 'MMC Thuis matras met gewatteerde dubbeldoekhoes en ventilatiestrook',
  },
  {
    slug: 'mmc-s-reeks', code: 'MMC S08 A tot S11 A', naam: 'MMC S-reeks', categorie: 'matrassen', status: 'actief',
    toepassingen: [],
    kort: 'Koudschuim matras van 15 cm, in vier densiteiten.',
    omschrijving: [
      'De matrassen van de S-reeks bestaan uit één blok brandvertragend koudschuim van 15 cm. U kiest de densiteit naar het gebruik: hoe hoger het getal, hoe steviger en duurzamer het schuim.',
    ],
    specs: [['Afmeting', '200 x 90 x 15 cm'], ['Schuim', 'CMHR, brandvertragend koudschuim'], ['Hoes', 'MMC 210 PU-hoes']],
    varianten: { kolommen: ['Bestelcode', 'Samenstelling'], rijen: [['MMC S08 A', '15 cm CMHR 35'], ['MMC S09 A', '15 cm CMHR 40'], ['MMC S10 A', '15 cm CMHR 50'], ['MMC S11 A', '15 cm CMHR 65']] },
    hoes: PU210, maatwerk: true,
    foto: 'mmc-pu-hoes-flap-studio.jpg', fotoAlt: 'Hoek van een matras in de MMC 210 PU-hoes', fotoIsHoes: true,
  },
  {
    slug: 'politiecelmatras', code: null, naam: 'Politiecelmatras', categorie: 'matrassen', status: 'actief',
    kort: 'Dichtgestikte matras van 12 cm CMHR 35, voor cellen en crisisruimtes.',
    omschrijving: [
      'Een robuuste matras van 12 cm brandvertragend koudschuim, volledig dichtgestikt in de hoes. Zonder rits, zodat er niets te openen valt en de matras snel te reinigen is.',
    ],
    specs: [['Afmeting', '195 x 90 x 12 cm'], ['Schuim', '12 cm CMHR 35'], ['Afwerking', 'dichtgestikt']],
    varianten: null, hoes: PU210, maatwerk: true,
    foto: 'mmc-pu-hoes-rits-studio.jpg', fotoAlt: 'Detail van de MMC 210 PU-hoes', fotoIsHoes: true,
    aanname: 'Bestelcode en exacte hoesuitvoering van de politiecelmatras te bevestigen.',
  },

  // ───────── Positioneringskussens: visco ─────────
  {
    slug: 'mmc-ck-01', code: 'MMC CK 01', naam: 'MMC cilinder klein', categorie: 'positioneringskussens', status: 'actief',
    toepassingen: ['positionering', 'druk'],
    kort: 'Kleine cilinder uit gesneden viscoschuim, 50 x 10 cm.',
    omschrijving: ['Een kleine steunrol uit gesneden viscoschuim, om enkels, knieën of de nek te ondersteunen en drukpunten te ontlasten.'],
    specs: [['Maat', '50 x 10 cm'], ['Schuim', 'gesneden viscoschuim'], ['Densiteit', '45 kg/m³']],
    hoes: PU210, maatwerk: true, foto: 'mmc-ck-01-studio.jpg', fotoAlt: 'MMC cilinder klein in donkere PU-hoes',
  },
  {
    slug: 'mmc-cg-02', code: 'MMC CG 02', naam: 'MMC cilinder groot', categorie: 'positioneringskussens', status: 'actief',
    toepassingen: ['positionering', 'druk'],
    kort: 'Grote cilinder uit viscoschuim, 50 x 20 cm.',
    omschrijving: ['Een grote steunrol uit viscoschuim, voor de knieholte of onder de onderbenen bij ruglig.'],
    specs: [['Maat', '50 x 20 cm'], ['Schuim', 'viscoschuim'], ['Densiteit', '50 kg/m³']],
    hoes: PU210, maatwerk: true, foto: 'mmc-cg-02-studio.jpg', fotoAlt: 'MMC cilinder groot in donkere PU-hoes',
  },
  {
    slug: 'mmc-hr-03', code: 'MMC HR 03', naam: 'MMC half rond', categorie: 'positioneringskussens', status: 'actief',
    toepassingen: ['positionering', 'druk'],
    kort: 'Halfronde steun uit in de mal gegoten viscoschuim.',
    omschrijving: ['Een halfronde steun met een vlakke onderkant, zodat hij stabiel blijft liggen. Het viscoschuim is in de mal gegoten.'],
    specs: [['Maat', '50 x 20 x 10 cm'], ['Schuim', 'viscoschuim, in de mal gegoten'], ['Densiteit', '45 kg/m³']],
    hoes: PU210, maatwerk: true, foto: 'mmc-hr-03-studio.jpg', fotoAlt: 'MMC half rond in donkere PU-hoes',
  },
  {
    slug: 'mmc-hp-04', code: 'MMC HP 04', naam: 'MMC hielpositionering', categorie: 'positioneringskussens', status: 'actief',
    toepassingen: ['druk', 'positionering'],
    kort: 'Hielbeschermer met holle vezel en klittenbandsluiting.',
    omschrijving: ['Houdt de hiel vrij van de matras en verlaagt zo de druk op een van de meest kwetsbare plekken. Gevuld met holle gesiliconiseerde polyestervezel, gesloten met klittenband.'],
    specs: [['Vulling', 'holle gesiliconiseerde polyestervezel'], ['Sluiting', 'klittenband']],
    hoes: PU210, maatwerk: true, foto: 'mmc-hp-04-studio.jpg', fotoAlt: 'MMC hielpositionering, blauw, met klittenband',
  },
  {
    slug: 'mmc-zp-05', code: 'MMC ZP 05', naam: 'MMC zitpositionering', categorie: 'zitkussens', status: 'actief', uitgelicht: true,
    toepassingen: ['zitten', 'druk'],
    kort: 'Zitkussen uit viscoschuim met anti-sliplaag, 43 x 43 x 7 cm.',
    omschrijving: ['Een zitkussen uit gesneden viscoschuim met een anti-sliplaag aan de onderkant. Ideaal als relaxzitkussen in de zetel of de rolstoel.'],
    specs: [['Maat', '43 x 43 x 7 cm'], ['Schuim', 'gesneden viscoschuim'], ['Densiteit', '50 kg/m³'], ['Onderkant', 'anti-sliplaag']],
    hoes: PU210, maatwerk: true, foto: 'mmc-zp-05-studio.jpg', fotoAlt: 'MMC zitpositionering, vierkant zitkussen in donkere hoes',
  },
  {
    slug: 'mmc-pk-08', code: 'MMC PK 08', naam: 'MMC peluwkussen', categorie: 'positioneringskussens', status: 'actief',
    toepassingen: ['positionering'],
    kort: 'Wigvormig kussen, aflopend van 8 naar 2 cm.',
    omschrijving: ['Een wigvormig kussen uit gesneden viscoschuim, aflopend van 8 naar 2 cm. Voor een licht verhoogde lighouding van hoofd of benen.'],
    specs: [['Maat', '40 x 40 x 8 cm'], ['Schuim', 'gesneden viscoschuim'], ['Densiteit', '45 kg/m³']],
    hoes: PU210, maatwerk: true, foto: 'mmc-pk-08-studio.jpg', fotoAlt: 'MMC peluwkussen met de hoes half eraf',
  },

  // ───────── Rolstoelkussens ─────────
  {
    slug: 'mmc-r3dv-07', code: 'MMC R3DV 07', naam: 'Rolstoelkussen uit viscoschuim', categorie: 'zitkussens', status: 'actief', uitgelicht: true,
    toepassingen: ['zitten', 'druk'],
    kort: 'Gegoten visco rolstoelkussen met abductieheuvel.',
    omschrijving: [
      'Gegoten Visco 60 met een anatomische vorm en een ingebouwde abductieheuvel vooraan. Die helpt rechtop zitten en houdt dijen en knieën uit elkaar.',
      'Het rasterpatroon verbetert de luchtcirculatie en vermindert schuifkrachten. De afgeronde blokjes leiden de druk weg van de drukpunten, voor een stabiele zithouding die decubitus helpt voorkomen.',
    ],
    specs: [['Schuim', 'gegoten Visco 60, brandvertragend'], ['Densiteit', '60 kg/m³'], ['Vorm', 'anatomisch, met abductieheuvel'], ['Hoes', 'MMC 210 PU met watergordijn']],
    hoes: PU210, maatwerk: false, foto: 'mmc-r3dv-07-hoes-studio.jpg', fotoAlt: 'MMC R3DV 07 rolstoelkussen met blauwe hoes en zwart handvat',
    extraFotos: [
      { src: 'mmc-r3dv-07-open-studio.jpg', alt: 'MMC R3DV 07 met de hoes half open, met zicht op het gegoten viscoschuim' },
      { src: 'mmc-r3dv-07-onderkant-studio.jpg', alt: 'Onderkant van de MMC R3DV 07 met zwarte onderhoes en handvat' },
    ],
  },

  // ───────── Positioneringskussens: polystyreenbolletjes ─────────
  ...[
    ['mmcp-ak-01a', 'MMCP AK 01A', 'MMCP AK 01B', 'MMC abductie knie (halve boog)', 'Halve boog voor de ondersteuning van de knie.', '65 x 35 cm', 'mmcp-ak-01a-studio.jpg', 'MMC abductie knie, blauwe halve boog'],
    ['mmcp-abp-02a', 'MMCP ABP 02A', 'MMCP ABP 02B', 'MMC arm/been positionering', 'Kussen voor de ondersteuning van arm of been.', '39 x 21 cm', 'mmcp-abp-02a-studio.jpg', 'Blauw positioneringskussen voor arm of been'],
    ['mmcp-uk-03a', 'MMCP UK 03A', 'MMCP UK 03B', 'MMC universeel klein', 'Klein kussen voor algemene ondersteuning.', '40 x 28,5/25,5 cm', 'mmcp-uk-03a-studio.jpg', 'MMC universeel klein, blauw kussen'],
    ['mmcp-ug-04a', 'MMCP UG 04A', 'MMCP UG 04B', 'MMC universeel groot', 'Groot kussen voor algemene ondersteuning.', '68 x 42/36 cm', 'mmcp-ug-04a-studio.jpg', 'MMC universeel groot, blauw kussen'],
    ['mmcp-ps-05a', 'MMCP PS 05A', 'MMCP PS 05B', 'MMC positionering slang', 'Lange slang voor de ondersteuning van de benen.', '179 x 34 cm', 'mmcp-ps-05a-studio.jpg', 'MMC positionering slang in S-vorm'],
    ['mmcp-up-06a', 'MMCP UP 06A', 'MMCP UP 06B', 'MMC U-pillow', 'U-vormig kussen voor nek en schouders.', '161 x 80 cm', 'mmcp-up-06a-studio.jpg', 'MMC U-pillow, lange blauwe boog'],
    ['mmcp-cg-07a', 'MMCP CG 07A', 'MMCP CG 07B', 'MMC cilinder groot', 'Cilinder voor knie of voet bij ruglig.', '50 x 20 cm', 'mmcp-cg-07a-studio.jpg', 'Blauwe cilinder gevuld met polystyreenbolletjes'],
  ].map(([slug, code, badstof, naam, kort, maat, foto, alt]) => ({
    slug, code, naam, categorie: 'positioneringskussens', status: 'actief',
    toepassingen: slug === 'mmcp-up-06a' ? ['positionering'] : ['positionering', 'druk'],
    kort,
    omschrijving: ['Gevuld met brandvertragende polystyreenbolletjes die zich naar het lichaamsdeel vormen. Zo krijgt het een volledige en constante ondersteuning, met een anti-decubituswerking.'],
    specs: [['Maat', maat], ['Vulling', 'brandvertragende polystyreenbolletjes'], ['Hoes', 'MMC 210 PU, MRSA-resistent']],
    badstof, hoes: PU210, maatwerk: false, foto, fotoAlt: alt,
  })),

  // ───────── Valbescherming ─────────
  {
    slug: 'mmc-ob-09', code: 'MMC OB 09', naam: 'MMC onrusthekkenbeschermer', categorie: 'valbescherming', status: 'actief',
    toepassingen: ['val'],
    kort: 'Zachte bekleding voor het onrusthek, 200 x 70 cm.',
    omschrijving: ['Bekleedt het onrusthek zodat armen en benen niet tussen de spijlen raken en stoten minder hard aankomen. De hoes in MMC 120 PU heeft dezelfde kwaliteit als de 210 PU, maar is lichter omdat ze minder te lijden heeft.'],
    specs: [['Maat', '200 x 70 cm'], ['Hoes', 'MMC 120 PU']],
    hoes: '120', maatwerk: true, foto: 'mmc-ob-09-studio.jpg', fotoAlt: 'MMC onrusthekkenbeschermer, gele beschermkussens',
  },
  {
    slug: 'mmc-fo-10', code: 'MMC FO 10', naam: 'MMC fall out matras', categorie: 'valbescherming', status: 'actief',
    toepassingen: ['val'],
    kort: 'Valmatras in drie delen voor naast het bed.',
    omschrijving: ['Ligt naast het bed en vangt de val op als iemand uit bed valt. Ook bruikbaar bij evacuatie: de persoon wordt op de matras verplaatst.'],
    specs: [['Maat', '3 x 60 x 60 cm'], ['Schuim', '7 cm CMHR 25, brandvertragend'], ['Opbouw', 'drie delen, plooibaar']],
    hoes: PU210, maatwerk: true, foto: 'mmc-fo-10-studio.jpg', fotoAlt: 'MMC fall out matras, blauw, in drie delen met handgrepen',
  },
  {
    slug: 'mmc-p3-11', code: 'MMC P3 11', naam: 'MMC positioneringsdriehoek', categorie: 'valbescherming', status: 'actief',
    toepassingen: ['val', 'positionering'],
    kort: 'Twee driehoeken die uit bed rollen voorkomen.',
    omschrijving: ['Twee driehoeken die voorkomen dat iemand uit bed rolt, zonder de bewegingsvrijheid te veel te remmen.'],
    specs: [['Maat', '20 x 20 x 90 cm'], ['Schuim', 'CMHR 25']],
    hoes: PU210, maatwerk: true, foto: 'mmc-p3-11-studio.jpg', fotoAlt: 'MMC positioneringsdriehoek, twee schuimdriehoeken met banden',
  },
  {
    slug: 'mmc-sw-12', code: 'MMC SW 12', naam: 'MMC side wedges', categorie: 'valbescherming', status: 'actief',
    toepassingen: ['val', 'positionering'],
    kort: 'Driehoeken met banden onder de matras door.',
    omschrijving: ['Driehoeken vastgezet met klittenband, met banden die onder de matras doorlopen. Wie op bed ligt, kan ze niet lostrekken.'],
    specs: [['Maat', '20 x 20 x 90 cm'], ['Schuim', 'CMHR 25'], ['Bevestiging', 'klittenband, banden onder de matras']],
    hoes: PU210, maatwerk: true, foto: 'mmc-sw-12-studio.jpg', fotoAlt: 'MMC side wedges, blauwe driehoeken op een basis',
  },

  // ───────── Hoofdkussens ─────────
  {
    slug: 'mmc-pup-23', code: 'MMC PUP 23', naam: 'MMC hoofdkussen (60 x 60 cm)', categorie: 'hoofdkussens', status: 'actief', uitgelicht: true,
    toepassingen: [],
    kort: 'Hoofdkussen 60 x 60 cm met holle vezel en afneembare PU-hoes.',
    omschrijving: [
      'Een soepel, zijdezacht kussen in MMC 120 PU, afneembaar en apart wasbaar dankzij een binnenhoes. De vulling is gesiliconiseerde polyester holle vezel die zo dicht mogelijk aanleunt bij natuurlijk dons.',
      'Uiterst dunne vezels met flinterdunne kanaaltjes in de kern bootsen het isolerende effect van dons na.',
    ],
    specs: [['Maat', '60 x 60 cm'], ['Gewicht', '700 g'], ['Vulling', 'gesiliconiseerde polyester holle vezel'], ['Hoes', 'MMC 120 PU, afneembaar, met binnenhoes'], ['Verpakking', 'individueel']],
    hoes: '120', maatwerk: true, foto: 'mmc-pup-23-studio.jpg', fotoAlt: 'MMC PUP 23 hoofdkussen, wit, op donkere achtergrond',
  },
  {
    slug: 'mmc-pup-23-sop', code: 'MMC PUP 23 SOP', naam: 'MMC hoofdkussen SOP (60 x 60 cm)', categorie: 'hoofdkussens', status: 'actief',
    toepassingen: [],
    kort: 'Zoals het MMC hoofdkussen PUP 23, maar volledig dichtgestikt.',
    omschrijving: ['Hetzelfde hoofdkussen als de PUP 23, met de hoes in MMC 120 PU volledig dichtgestikt. Zonder rits of opening, dus snel af te wassen en te ontsmetten.'],
    specs: [['Maat', '60 x 60 cm'], ['Gewicht', '700 g'], ['Vulling', 'gesiliconiseerde polyester holle vezel'], ['Hoes', 'MMC 120 PU, volledig dichtgestikt'], ['Verpakking', 'individueel']],
    hoes: '120', maatwerk: true, foto: 'mmc-pup-23-studio.jpg', fotoAlt: 'MMC hoofdkussen SOP, wit, op donkere achtergrond',
  },
  {
    slug: 'mmc-nsp-17', code: 'MMC NSP 17', naam: 'MMC neck support kussen', categorie: 'hoofdkussens', status: 'actief',
    toepassingen: [],
    kort: 'Visco nekkussen dat nek en schouders ontlast.',
    omschrijving: ['Ontworpen met specialisten. Het kussen vormt zich naar nek en hoofd, zodat de spieren van nek en schouders ontlast en ondersteund worden.'],
    specs: [['Kern', 'visco'], ['Hoes', 'velours, behandeld tegen huismijt, hypoallergeen, afneembaar en wasbaar'], ['Verpakking', '5 stuks per doos']],
    hoes: 'velours', maatwerk: false, foto: 'mmc-nsp-17-studio.jpg', fotoAlt: 'MMC neck support kussen, wit ergonomisch kussen met contourvorm',
  },
  {
    slug: 'mmc-cp-18', code: 'MMC CP 18', naam: 'MMC classic kussen', categorie: 'hoofdkussens', status: 'actief',
    toepassingen: [],
    kort: 'Visco kussen in traditionele vorm, voor elke slaaphouding.',
    omschrijving: ['Een steunkussen in traditionele vorm dat iets zachter aanvoelt. Drukverlagend, comfortverhogend en geschikt voor alle slaaphoudingen.'],
    specs: [['Kern', 'visco'], ['Hoes', 'velours, behandeld tegen huismijt, hypoallergeen, afneembaar en wasbaar'], ['Verpakking', '5 stuks per doos']],
    hoes: 'velours', maatwerk: false, foto: 'mmc-cp-18-studio.jpg', fotoAlt: 'MMC classic kussen, wit rechthoekig kussen',
  },
  {
    slug: 'mmc-tvp-24', code: 'MMC TVP 24', naam: 'MMC tv- en reiskussen', categorie: 'hoofdkussens', status: 'actief',
    toepassingen: ['zitten'],
    kort: 'Visco nekkussen voor onderweg of in de zetel.',
    omschrijving: ['Drukverlagende ondersteuning tijdens het reizen of tv-kijken, zodat de nekspieren ontspannen. De hoes heeft een sluiting.'],
    specs: [['Kern', 'visco'], ['Hoes', 'velours met sluiting, afneembaar en wasbaar']],
    hoes: 'velours', maatwerk: false, foto: 'mmc-tvp-24-studio.jpg', fotoAlt: 'MMC tv- en reiskussen, wit U-vormig nekkussen',
    aanname: 'Aantal per doos te bevestigen (de catalogus vermeldt 30, maar die regel is doorstreept).',
  },

  // ───────── Dekbedden ─────────
  {
    slug: 'mmc-bicolor', code: 'MMC DB 2C met flap', naam: 'MMC Bicolor', categorie: 'wasbare-dekbedden', status: 'actief', uitgelicht: true,
    toepassingen: [],
    kort: 'Tweekleurig dekbed met huiselijke warmte, 8 jaar mee.',
    omschrijving: [
      'Huiselijke warmte, langs beide zijden bruikbaar dankzij de twee kleuren. Microfiber, horizontaal gestikt met de vulling.',
      'Soft Neotherm holle vezel die aanleunt bij natuurlijk dons. Gaat 8 jaar mee bij normaal gebruik.',
    ],
    specs: [['Afmeting', '220 x 150 cm'], ['Stof', '100% polyester microfiber, 85 g/m²'], ['Vulling', '300 g/m² soft Neotherm holle vezel'], ['Onderhoud', 'wasbaar op 40 °C, niet bleken, droogkuis (P)'], ['Brandveiligheid', 'EN ISO 12952:2010 (sigarettentest)'], ['Verpakking', 'individueel, 8 stuks per kleur per doos']],
    varianten: { kolommen: ['Kleur', 'Afmeting'], rijen: [['navy blauw / grijs', '220 x 150 cm'], ['kastanjebruin / beige', '220 x 150 cm'], ['bordeaux / grijs', '220 x 150 cm'], ['azur / hemelsblauw', '220 x 150 cm'], ['taupe / beige', '220 x 150 cm']] },
    hoes: null, maatwerk: false, foto: 'bicolor-navy-grijs-studio3.jpg', fotoAlt: 'MMC Bicolor dekbed in navy blauw en grijs op een bed',
    kleuren: [
      { naam: 'navy blauw / grijs', foto: 'bicolor-navy-grijs-studio3.jpg' },
      { naam: 'kastanjebruin / beige', foto: 'bicolor-kastanje-beige-studio3.jpg' },
      { naam: 'bordeaux / grijs', foto: 'bicolor-bordeaux-grijs-studio3.jpg' },
      { naam: 'azur / hemelsblauw', foto: 'bicolor-azur-hemelsblauw-studio3.jpg' },
      { naam: 'taupe / beige', foto: 'bicolor-taupe-beige-studio3.jpg' },
    ],
  },
  {
    slug: 'mmc-baby-dekbed', code: null, naam: 'MMC baby dekbed', categorie: 'wasbare-dekbedden', status: 'uit-gamma', // post-it 2026-12-01: mag weg
    toepassingen: ['kinderen'],
    kort: 'Baby dekbed 120 x 80 cm in baby rose of baby blue.',
    omschrijving: ['Dezelfde opbouw als de MMC Bicolor, op babymaat. Wasvoorschriften zoals de MMC Bicolor.'],
    specs: [['Afmeting', '120 x 80 cm'], ['Stof', '85 g/m²'], ['Vulling', '150 g/m²'], ['Minimale afname', '200 stuks per kleur']],
    varianten: { kolommen: ['Kleur', 'Afmeting'], rijen: [['baby rose', '120 x 80 cm'], ['baby blue', '120 x 80 cm']] },
    hoes: null, maatwerk: false, foto: null,
  },

  // ───────── Onderleggers en hoeslakens ─────────
  {
    slug: 'mmc-hoeslaken', code: 'MMC HOESLAKEN', naam: 'MMC hoeslaken', categorie: 'onderleggers-en-hoeslakens', status: 'actief',
    toepassingen: ['druk'],
    kort: 'Gebreid zorghoeslaken, door één persoon op te leggen.',
    omschrijving: [
      'Een gebreid hoeslaken voor de zorg, door één persoon op te leggen en dus minder arbeidsintensief. De rek zit in de lengte van de stof, zodat het laken strak blijft zitten, ook als het bed omhoog staat.',
      'Zonder plooien, dus preventief tegen decubitus. 350 keer wasbaar zonder kwaliteitsverlies, en het hoeft nooit gestreken.',
    ],
    specs: [['Stof', 'gebreid, 100% polyester, 150 g/m², bi-elastisch'], ['Hoeken', 'elastische polyester twill tape'], ['Wasbaar', '350 keer zonder kwaliteitsverlies'], ['Brandveiligheid', 'brandvrij']],
    hoes: null, maatwerk: false, foto: 'mmc-hoeslaken-studio.jpg', fotoAlt: 'MMC hoeslaken strak over een matras gespannen',
  },
  {
    slug: 'mmc-incopad-flap', code: 'MMC Incopad Flap', naam: 'MMC Incopad met flap', categorie: 'onderleggers-en-hoeslakens', status: 'actief',
    toepassingen: [],
    kort: 'Wasbare onderlegger die tot 3 liter opvangt.',
    omschrijving: ['Een wasbare onderlegger die de persoon droog en comfortabel houdt. Drie lagen: onderaan ondoordringbaar, bovenaan uiterst zacht polyester voor een super droog gevoel. De onderlegger absorbeert pas goed na de eerste wasbeurt.'],
    specs: [['Opbouw', 'drie lagen'], ['Opvangcapaciteit', 'maximaal 3 liter'], ['Bovenlaag', 'zacht polyester']],
    hoes: null, maatwerk: false, foto: 'mmc-incopad-flap-studio.jpg', fotoAlt: 'MMC Incopad met flap, witte onderlegger met blauwe onderkant',
  },

  // ───────── Verzorgingskussens en kindermatrassen ─────────
  {
    slug: 'mmc-bwk-13', code: 'MMC BWK 13', naam: 'MMC Verzorgingskussen', categorie: 'verzorgingskussen-en-kindermatras', status: 'actief',
    toepassingen: ['kinderen'],
    kort: 'Verzorgingskussen (babywaskussen) in HR 25, met afritsbare PU-hoes.',
    omschrijving: ['Een verzorgingskussen uit HR 25, schuim met een densiteit van 25 kg/m³, brandvertragend. De MMC 210 PU-hoes ritst u eenvoudig af dankzij de L-sluiting, dus gemakkelijk wasbaar.'],
    specs: [['Schuim', 'HR 25, brandvertragend'], ['Hoes', 'MMC 210 PU-hoes met L-sluiting']],
    hoes: PU210, maatwerk: true, foto: 'mmc-bwk-13-studio.jpg', fotoAlt: 'MMC Verzorgingskussen, schuin aflopend kussen in donkere hoes',
  },
  {
    slug: 'mmc-km-14', code: 'MMC KM14', naam: 'MMC kindermatras', categorie: 'verzorgingskussen-en-kindermatras', status: 'actief',
    toepassingen: ['kinderen'],
    kort: 'Kindermatras 120 x 60 x 8 cm in HR 25.',
    omschrijving: ['Een kindermatras uit brandvertragend HR 25, in de MMC 210 PU-hoes met L-sluiting.'],
    specs: [['Afmeting', '120 x 60 x 8 cm'], ['Schuim', 'HR 25, brandvertragend'], ['Hoes', 'MMC 210 PU-hoes met L-sluiting']],
    hoes: PU210, maatwerk: true, foto: 'mmc-km14-studio.jpg', fotoAlt: 'MMC kindermatras in donkere PU-hoes met MMC-logo',
  },

  // ───────── Hoezen ─────────
  {
    slug: 'mmc-210-pu-hoes', code: 'MMC 210 PU', naam: 'MMC 210 PU-hoes', categorie: 'hoezen', status: 'actief', uitgelicht: true,
    eigenPagina: '/mmc-210-pu-hoes/',
    toepassingen: ['hygiene'],
    kort: 'MRSA-bestendig, wasbaar op 95 °C, steriliseerbaar tot 115 °C.',
    omschrijving: ['De hoes die standaard rond onze matrassen en hulpstukken zit, ook los te bestellen.'],
    specs: [], hoes: PU210, maatwerk: true, foto: 'mmc-210-pu-hoes-studio.jpg', fotoAlt: 'Verborgen rits in de MMC 210 PU-hoes',
  },
  {
    slug: 'mmc-at-cover', code: 'MMC AT cover', naam: 'MMC AT cover anti-transpiratie hoes', categorie: 'hoezen', status: 'actief',
    toepassingen: ['hygiene'],
    kort: 'Anti-transpiratiehoes met open 3D-honingraatstructuur.',
    omschrijving: ['Een volledig open 3D-honingraatstructuur met gelamineerd breiwerk, waar lucht vrij circuleert. Vermindert zweten en is veilig tegen verstikking, voor baby’s en volwassenen.'],
    specs: [['Stof', 'polykatoen met honingraattextuur'], ['Bevestiging', 'elastiek'], ['Onderhoud', 'wasbaar op 40 °C']],
    varianten: { kolommen: ['Afmeting'], rijen: [['200 x 90 cm'], ['200 x 140 cm'], ['200 x 160 cm'], ['200 x 180 cm']] },
    hoes: null, maatwerk: false, foto: 'mmc-at-cover-studio.jpg', fotoAlt: 'MMC AT cover met honingraatstructuur, omgeslagen over een matras',
    // Catalogus: doorstreept op p. 19, niet op p. 20. Onder Hoezen op vraag van Amber (SEO-plan hoezenpagina).
  },
  // ───────── Beschermingsmaterialen, vroeger Coronaproducten (oude site, niet in de catalogus) ─────────
  {
    slug: 'mmc-mondmasker', code: null, naam: 'Mondmaskers type twee', categorie: 'beschermingsmaterialen', status: 'actief', staal: false,
    toepassingen: ['hygiene'],
    kort: 'Mondmasker met drie lagen, gemaakt in België.',
    omschrijving: ['Een mondmasker type II met drie lagen, geproduceerd in België en getest volgens de Europese norm. Constante aanvoer, steeds in dezelfde kwaliteit.'],
    specs: [['Type', 'II, drie lagen'], ['Norm', 'EN 14683:2019 + AC:2019'], ['Herkomst', 'gemaakt in België']],
    hoes: null, maatwerk: false, foto: 'mmc-mondmasker.jpg', fotoAlt: 'Zorgverlener met mondmasker en haarnetje',
  },
  ...[
    ['mmc-wasbare-schort', 'Wasbare schort', 'Herbruikbare schort met lange mouwen, 30 wasbeurten op 95 °C.', 'Een herbruikbare schort met lange mouwen en elastische manchetten. Lint aan de hals, gekruiste rugsluiting en een zijriem, allemaal verstelbaar.', [['Sluiting', 'zes gestikte banden, verstelbaar'], ['Mouwen', 'lang, met elastische manchetten'], ['Classificatie', 'niet-steriel medisch hulpmiddel klasse I'], ['Maat', 'één maat (L)']], 'mmc-wasbare-schort.jpg', 'Tekening van de wasbare schort'],
    ['mmc-wasbare-voorbindschort', 'Wasbare voorbindschort', 'Herbruikbare voorbindschort, 30 wasbeurten op 95 °C.', 'Een herbruikbare voorbindschort met een opening voor het hoofd en een lint aan elke kant, dat u op de rug knoopt.', [['Sluiting', 'lint per kant, op de rug geknoopt'], ['Classificatie', 'niet-steriel medisch hulpmiddel klasse I'], ['Maat', 'één maat']], 'mmc-wasbare-voorbindschort.jpg', 'Tekening van de wasbare voorbindschort'],
    ['mmc-wasbare-capuchon', 'Wasbare capuchon', 'Herbruikbare capuchon voor hoofd, nek en schouders.', 'Een capuchon met open gezicht die hoofd, nek, schouders en borst bedekt, met elastiek rond het gezicht en in de nek.', [['Bedekking', 'hoofd, nek, schouders en borst'], ['Sluiting', 'elastiek rond het gezicht en in de nek'], ['Classificatie', 'niet-steriel medisch hulpmiddel klasse I'], ['Maat', 'één maat']], 'mmc-wasbare-capuchon.jpg', 'Tekening van de wasbare capuchon'],
    ['mmc-wasbare-overmouwen', 'Wasbare overmouwen', 'Herbruikbare overmouwen voor onder- en bovenarm.', 'Beschermende overmouwen voor onder- en bovenarm, met verstelbaar elastiek aan de manchet en de arm.', [['Sluiting', 'verstelbaar elastiek aan manchet en arm'], ['Classificatie', 'niet-steriel medisch hulpmiddel klasse I'], ['Maat', 'één maat']], 'mmc-wasbare-overmouwen.jpg', 'Tekening van de wasbare overmouw'],
    ['mmc-wasbare-overall', 'Wasbare overall met capuchon', 'Herbruikbare overall met vaste capuchon, in drie maten.', 'Een overall met vaste capuchon en een afgedekte ritssluiting. Elastiek rond het gezicht, verstelbaar in de taille en aan manchetten en enkels.', [['Sluiting', 'rits met afdekking'], ['Elastiek', 'gezicht, taille, manchetten en enkels'], ['Classificatie', 'persoonlijk beschermingsmiddel (PBM)'], ['Maten', 'M (170 cm), L (185 cm), XL (200 cm)']], 'mmc-wasbare-overall.jpg', 'Tekening van de wasbare overall met capuchon'],
  ].map(([slug, naam, kort, tekst, eigen, foto, alt]) => ({
    slug, code: null, naam, categorie: 'beschermingsmaterialen', staal: false,
    // Jasper 2026-12-18: enkel het mondmasker en de wasbare schort blijven
    status: slug === 'mmc-wasbare-schort' ? 'actief' : 'uit-gamma',
    toepassingen: slug === 'mmc-wasbare-schort' ? ['hygiene'] : [],
    kort,
    omschrijving: [tekst, 'Gemaakt uit een waterbestendige en ademende stof: gebreid polyester met een membraan van polyurethaan, dezelfde technologie als in onze bedbescherming. Gegarandeerd 30 wasbeurten op 95 °C. Was voor het eerste gebruik en na elk gebruik, met neutrale zeep zonder bleekmiddel.'],
    specs: [...eigen, ['Stof', 'gebreide interlock 100% polyester 65 g/m² op membraan 100% polyurethaan, 95 g/m²'], ['Waterbestendig', '> 500 cm (UNE EN ISO 20811)'], ['Ademend', '> 150 g/m² per 24 u (BS 7209)'], ['Wassen', '30 keer op 95 °C, niet strijken, geen chloor'], ['Normen', 'EN 13795-1:2020, Oeko-Tex klasse I en II'], ['Kleur', 'wit']],
    hoes: null, maatwerk: false, foto, fotoAlt: alt,
  })),

  // ───────── Normobarische kamer (oude site, niet in de catalogus) ─────────
  {
    slug: 'normocare', code: null, naam: 'Normocare', categorie: 'normocare', status: 'actief', staal: false,
    toepassingen: [],
    kort: 'Normobarische kamer onder licht verhoogde druk, geregistreerd ontwerp.',
    omschrijving: [
      'Een Normocare kamer is een comfortabele ruimte onder licht verhoogde druk, tot 1,5 bar, met een gecontroleerde mix van zuurstof, waterstof en koolstofdioxide. Voor de medische sector, sport, wellness en particulieren.',
      'Normocare begeleidt het project van ontwerp tot installatie. Meer informatie op normocare.net.',
    ],
    specs: [['Druk', 'tot 1,5 bar'], ['Ontwerp', 'geregistreerd'], ['Begeleiding', 'van ontwerp tot installatie'], ['Meer info', 'normocare.net']],
    hoes: null, maatwerk: false, foto: 'normocare.jpg', fotoAlt: 'Binnenkant van een Normocare kamer met twee relaxzetels',
    extern: { href: 'https://normocare.net/', label: 'Naar normocare.net' },
  },
];
