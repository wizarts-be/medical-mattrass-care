// Bedrijfsgegevens, categorieën en toepassingen. Interfaceteksten staan in ../i18n/nl.mjs.

export const bedrijf = {
  naam: 'Medical Mattress Care BV',
  kort: 'MMC',
  straat: 'Puyveldestraat 8',
  postcode: '9170',
  gemeente: 'Sint-Pauwels',
  land: 'België',
  btw: '0875.860.609',
  telefoon: '+32 473 59 11 71',
  telefoonHref: '+32473591171',
  // Beslist 2026-11: michel@ is het contactadres op de site (ook voor offerte-aanvragen).
  email: 'michel@medicalmattresscare.com',
  opgericht: 2005,
  zaakvoerder: 'Michel Marynissen',
  url: 'https://www.medical-mattress-care.com',
  kaart: 'https://www.openstreetmap.org/search?query=Scherpeputstraat%2016%2C%209160%20Lokeren',
  // Van de huidige site (laatst bijgewerkt 2020). Te bevestigen of dit nog klopt.
  showroom: { straat: 'Scherpeputstraat 16', postcode: '9160', gemeente: 'Lokeren', label: 'Showroom en afhalingen' },
  uren: [['Maandag tot donderdag', '8.30 tot 17.00'], ['Vrijdag', '8.30 tot 14.30']],
};

// naam: the one short name used everywhere (menu, overview, crumbs, cards, quote form).
// titel: the H1 on the category page (defaults to naam). metaTitel/metaBeschrijving: SEO (post-its Amber, 2026-11-26).
export const categorieen = [
  { slug: 'matrassen', naam: 'Zorgmatrassen', titel: 'Zorgmatrassen voor elk bed',
    metaTitel: 'Zorgmatrassen en medische matrassen', metaBeschrijving: 'Zorgmatrassen die de druk goed verdelen, met een waterdichte hoes die u op 95 °C wast. Uit stock geleverd of op maat gemaakt in Vlaanderen. Vraag uw prijs.',
    kort: 'Traagschuim, koudschuim en drukverdelend, standaard in de MMC 210 PU-hoes.',
    intro: 'Wie lang in bed ligt, heeft een matras nodig die de druk goed verdeelt en makkelijk proper blijft. Onze medische matrassen doen allebei, met een waterdichte hoes die u op 95 °C wast. Vindt u niet meteen de juiste maat? Dan maken we hem voor u op maat.', beeld: 'mmc-v10-studio.jpg' },
  { slug: 'positioneringskussens', naam: 'Positioneringskussens',
    metaTitel: 'Positioneringskussens in visco en bolletjes', metaBeschrijving: 'Positioneringskussens voor bed en stoel: wigkussen, kniekussen, hielbeschermer en meer. In visco of met bolletjes, met waterdichte hoes. Vraag uw prijs.',
    kort: 'Cilinders, wiggen en kussens in traagschuim of met bolletjes.',
    intro: 'Een positioneringskussen houdt het lichaam stabiel in een gekozen houding en neemt druk weg van kwetsbare plekken, zoals de hielen, knieën of rug. U kiest uit kussens in viscoschuim, die hun vorm houden, of kussens met bolletjes, die zich naar het lichaam vormen.', beeld: 'mmc-cg-02-studio.jpg' },
  { slug: 'zitkussens', naam: 'Zitkussens', titel: 'Rolstoelkussen en zitkussen voor stabiel en comfortabel zitten',
    metaTitel: 'Rolstoelkussen en zitkussen in traagschuim', metaBeschrijving: 'Een rolstoelkussen of zitkussen in traagschuim dat de druk verdeelt en onderuitzakken tegengaat. Met waterdichte hoes, wasbaar op 95 °C. Vraag uw prijs.',
    kort: 'Zitkussens in traagschuim, voor de rolstoel en de zetel.',
    intro: 'Wie lang zit, in de rolstoel of in de zetel, heeft een kussen nodig dat de druk verdeelt. Ons rolstoelkussen is gegoten uit één stuk traagschuim, met een kleine verhoging tussen de benen die het bekken op zijn plaats houdt. Het zitkussen is vlak, voor wie goed rechtop zit maar meer comfort wil. Beide hebben een waterdichte hoes die u makkelijk schoonmaakt.', beeld: 'mmc-r3dv-07-studio.jpg' },
  { slug: 'valbescherming', naam: 'Valbescherming', titel: 'Valbescherming voor een veilig bed',
    metaTitel: 'Valbescherming voor bed', metaBeschrijving: 'Valbescherming voor bed die voorkomt dat iemand eruit rolt en een val opvangt, zonder iemand in zijn beweging te remmen. Ook op maat. Vraag uw prijs.',
    kort: 'Valmat, driehoeken en bekleding voor het bedhek.',
    intro: 'Iemand die onrustig slaapt of uit bed dreigt te vallen, heeft bescherming nodig die veilig is zonder op te sluiten. Onze valbescherming voor bed voorkomt dat iemand eruit rolt, vangt een val op en bekleedt het bedhek.', beeld: 'mmc-fo-10-studio.jpg' },
  { slug: 'hoofdkussens', naam: 'Hoofdkussens', titel: 'Hoofdkussens in traagschuim of holle vezel',
    metaTitel: 'Hoofdkussens en nekkussens in traagschuim', metaBeschrijving: 'Traagschuim kussens die nek en schouders ontlasten, of een zacht hoofdkussen in holle vezel met waterdichte hoes. Ook als nekkussen voor onderweg. Vraag uw prijs.',
    kort: 'Holle vezel en traagschuim, individueel verpakt.',
    intro: 'Liever een kussen dat zich vormt naar hoofd en nek, of een zacht en luchtig kussen? Ons traagschuim kussen geeft gerichte steun, en het kussen met holle vezel voelt aan als een klassiek hoofdkussen. Het traagschuim kussen zit in een velours hoes tegen huismijt, het holle-vezelkussen in een afneembare PU-hoes die makkelijk schoon te maken is.', beeld: 'mmc-pup-23-studio.jpg' },
  { slug: 'wasbare-dekbedden', naam: 'Wasbare dekbedden',
    metaTitel: 'Wasbare dekbedden voor de zorg', metaBeschrijving: 'Wasbare dekbedden met Neotherm-vulling, die gewoon op 40 °C in de wasmachine kunnen. In verschillende formaten, voor de zorg en thuis. Vraag uw prijs.',
    kort: 'Tweekleurige dekbedden, wasbaar op 40 °C.',
    intro: 'Warm, licht in gewicht en bijzonder hygiënisch. Elk wasbaar dekbed uit ons assortiment is gevuld met hoogwaardige Neotherm-vulling voor een optimale temperatuurregulatie. Omdat u ze moeiteloos op 40 °C wast, garandeert u altijd een frisse slaapomgeving zonder ingewikkeld onderhoud.', beeld: 'bicolor-navy-grijs-studio2.jpg' },
  { slug: 'onderleggers-en-hoeslakens', naam: 'Bedtextiel', titel: 'Onderleggers en hoeslakens voor zorgbedden',
    metaTitel: 'Onderleggers voor bed en hoeslakens', metaBeschrijving: 'Wasbare onderleggers voor bed die tot 3 liter opvangen en gebreide hoeslakens die 350 wasbeurten meegaan. Vraag uw prijs.',
    kort: 'Gebreide hoeslakens en wasbare onderleggers.',
    intro: 'Of u nu een onderlegger of een hoeslaken zoekt, wij bieden de juiste oplossing. Onze wasbare onderlegger absorbeert tot 3 liter vocht dankzij een sterke drielaagse structuur. Ons gebreide hoeslaken garandeert een strakke pasvorm en een levensduur van ruim 350 wasbeurten.', beeld: 'mmc-hoeslaken-studio.jpg' },
  { slug: 'verzorgingskussen-en-kindermatras', naam: 'Verzorgingskussens en kindermatrassen',
    metaTitel: 'Verzorgingskussen en kindermatras', metaBeschrijving: 'Verzorgingskussens en kindermatrassen in een waterdichte PU-hoes die u op 95 °C wast. Met stevig schuim dat zijn vorm houdt. Vraag uw prijs.',
    kort: 'Verzorgingskussen en kindermatras in de MMC 210 PU-hoes.',
    intro: 'Onze verzorgingskussens en kindermatrassen worden standaard beschermd door een waterdichte MMC 210 PU-hoes die u moeiteloos op 95 °C wast. Daaronder garandeert het hoogwaardige HR-schuim een duurzame en stevige ligging, zonder vormverlies.', beeld: 'mmc-km14-studio.jpg' },
  { slug: 'hoezen', naam: 'Hoezen', titel: 'Hoezen voor matrassen en hulpstukken',
    metaTitel: 'Hoezen voor matrassen en hulpstukken', metaBeschrijving: 'Hoezen voor matrassen en hulpstukken in de zorg: de waterdichte MMC 210 PU en de ademende MMC AT cover. Ook los en op maat te bestellen.',
    kort: 'De MMC 210 PU-hoes en de MMC AT cover, ook los te bestellen.',
    intro: 'Waterdicht, makkelijk te reinigen en ook los of op maat te bestellen.', beeld: 'mmc-210-pu-hoes-studio.jpg' },
  { slug: 'beschermingsmaterialen', naam: 'Beschermingsmaterialen', kort: 'Mondmaskers en wasbare beschermingskleding.', intro: 'Mondmaskers type II en wasbare beschermingskleding: schorten, capuchons, overmouwen en overalls, gemaakt uit dezelfde waterbestendige en ademende stof als onze bedbescherming.', beeld: 'mmc-wasbare-schort-foto.jpg', levering: ['Op aanvraag', 'vraag naar de levertermijn'] },
  { slug: 'normocare', naam: 'Normobarische kamer', kort: 'Normocare: normobarische kamers voor herstel en welzijn.', intro: 'Een normobarische kamer is een comfortabele ruimte onder licht verhoogde druk. MMC biedt de kamers van Normocare aan.', beeld: 'normocare.jpg', levering: ['Op aanvraag', 'vraag naar de levertermijn'],
    extern: { href: 'https://normocare.net/', label: 'Naar normocare.net' } },
];

// Category slugs used earlier on the preview, mapped to the current one. Redirects for the
// category page and every product under it are generated from this (see lib/redirects.mjs).
export const vorigeCategorieSlugs = {
  positionering: 'positioneringskussens',
  bescherming: 'valbescherming',
  dekbedden: 'wasbare-dekbedden',
  lakens: 'onderleggers-en-hoeslakens',
  kinderen: 'verzorgingskussen-en-kindermatras',
  verzorgingskussens: 'verzorgingskussen-en-kindermatras',
  babywaskussens: 'verzorgingskussen-en-kindermatras',
  corona: 'beschermingsmaterialen',
};

// The three kinds of cushion: label on the card and sub-filter under "Kussens".
export const kussenSoorten = [
  { slug: 'zitkussens', naam: 'Zitkussens', label: 'Zitkussen' },
  { slug: 'hoofdkussens', naam: 'Hoofdkussens', label: 'Hoofdkussen' },
  { slug: 'positioneringskussens', naam: 'Positioneringskussens', label: 'Positioneringskussen' },
];

// Filter buttons on the products page (client meeting, 2026-12). Which product answers to which
// filter: filtersVan() in lib/catalogus.mjs. "Hulpstukken" follows once the client lists its products.
export const filters = [
  { slug: 'matrassen', naam: 'Matrassen' },
  { slug: 'kussens', naam: 'Kussens', sub: kussenSoorten },
  { slug: 'val', naam: 'Valbescherming' },
  { slug: 'hygiene', naam: 'Hygiëne' },
  { slug: 'bescherming', naam: 'Beschermingsmaterialen' },
  { slug: 'dekbedden', naam: 'Dekbedden' },
  { slug: 'bedtextiel', naam: 'Bedtextiel' },
  { slug: 'kinderen', naam: 'Kinderen' },
];

// Why MMC, and its proof: on the home page and beside the quote form.
export const principes = [
  { t: 'Uit stock', d: 'Bijna alle standaardproducten liggen klaar, voor een snelle levering.' },
  { t: 'Op maat', d: 'Andere maat of opbouw? Wij snijden en maken het voor u.' },
  { t: 'Scherp geprijsd', d: 'Hoge kwaliteit, dankzij een lage kostenstructuur.' },
  { t: 'Sinds 2005', d: 'Een Vlaams familiebedrijf, ontwikkeld met onderzoeksinstellingen.' },
];
export const certificaten = [
  { naam: 'ISO 14001', tekst: 'Productiehuis met eigen groene stroom' },
  { naam: 'Fairsales', tekst: 'Gecertificeerd sinds 2016', href: '/docs/fairsales-certificaat-2026.pdf' },
  { naam: 'CRIB 5', tekst: 'Brandtest Centexbel 58974/B' },
  { naam: 'Oeko-Tex 100', tekst: 'Hoes getest op schadelijke stoffen' },
  { naam: 'MDR klasse I', tekst: 'MMC V10, medisch hulpmiddel', href: '/docs/mmc-v10-eu-conformiteitsverklaring.pdf' },
];

export const hoezen = {
  '210': { naam: 'MMC 210 PU-hoes', regel: 'MRSA-bestendig, wasbaar op 95 °C, steriliseerbaar tot 115 °C.' },
  '120': { naam: 'MMC 120 PU-hoes', regel: 'Dezelfde kwaliteit als de 210 PU, lichter uitgevoerd.' },
  velours: { naam: 'Velours hoes', regel: 'Behandeld tegen huismijt, hypoallergeen, afneembaar en wasbaar.' },
  dubbeldoek: { naam: 'Dubbeldoekhoes', regel: 'Zacht, wasbaar en volledig afritsbaar, met 3D-ventilatiestrook.' },
};

// 210 PU-hoes: eigenschappen en technische fiche (catalogus p. 23 en 24)
export const hoesFiche = [
  ['Stof', '', '100% polyester, 100 g/m²'],
  ['Coating', '', '100% polyurethaan, 100 g/m²'],
  ['Totaal gewicht', '', '200 g/m² (± 10 g/m²)'],
  ['Treksterkte', 'EN ISO 1421', 'ketting > 30 daN/5 cm, inslag > 25 daN/5 cm'],
  ['Rek', 'EN ISO 1421', 'ketting > 110%, inslag > 150%'],
  ['Waterkolom', 'ISO 1420', '> 200 cm'],
  ['Hydrolyse', 'Jungle test, 3 weken', 'geen kwaliteitsverlies'],
  ['Brandwerend', 'BS 7175, Crib 5', 'Centexbel 58974/B'],
  ['Schimmelwerend', 'ASTM G 21-96', 'resistent'],
  ['Antibacterieel', 'ATCC #6538 (Staphylococcus aureus)', 'resistent'],
  ['Waterdampdoorlaatbaarheid', 'ASTM G 96-66', '600 g/m² per 24 u bij 32 °C'],
  ['Krimp bij wassen op 95 °C', 'ISO 5077', 'max. 5%'],
];

export const ontsmetting = 'gedenatureerde alcohol (90% alcohol + 2% ether), Fugaten spray (ethanol 70%), oliën 7 g/l (5 min contact), H.A.C., Reocid, Dettol, Lyorthol, Indur Des, Prespect, Hycolin, Clearsol';

export const oudeUrls = {
  '/matrassen-flex/': '/producten/matrassen/mmc-flex/',
  '/matrassen-210pu-hoes/': '/mmc-210-pu-hoes/',
  '/mmc-thuis-matras/': '/producten/matrassen/mmc-thuis-matras/',
  '/hoofdkussens-holle-vezel/': '/producten/hoofdkussens/',
  '/hoofdkussens-visco/': '/producten/hoofdkussens/',
  '/beschermingshulpstukken/': '/producten/valbescherming/',
  '/positioneringszitkussen/': '/producten/zitkussens/',
  '/positionering-visco/': '/producten/positioneringskussens/',
  '/positioneringshulpstukken-ps/': '/producten/positioneringskussens/',
  '/dekbedden/': '/producten/wasbare-dekbedden/',
  '/mmc-bicolor/': '/producten/wasbare-dekbedden/mmc-bicolor/',
  '/mmc-baby-dekbed/': '/producten/wasbare-dekbedden/',
  '/producten/wasbare-dekbedden/mmc-baby-dekbed/': '/producten/wasbare-dekbedden/',
  '/hoes-wegwerplakens/': '/producten/onderleggers-en-hoeslakens/',
  '/hoes-baby-kinder/': '/producten/verzorgingskussen-en-kindermatras/',
  '/labo-en-certificaten/': '/kwaliteit/',
  '/maatwerk/': '/matras-op-maat/',
  '/corona-producten/': '/producten/beschermingsmaterialen/',
  '/mondmasker/': '/producten/beschermingsmaterialen/mmc-mondmasker/',
  '/wasbare-beschermingsproducten/': '/producten/beschermingsmaterialen/',
  '/wasbare-schort/': '/producten/beschermingsmaterialen/mmc-wasbare-schort/',
  '/wasbare-voorbindschort/': '/producten/beschermingsmaterialen/mmc-wasbare-voorbindschort/',
  '/wasbare-capuchon/': '/producten/beschermingsmaterialen/mmc-wasbare-capuchon/',
  '/wasbare-overmouwen/': '/producten/beschermingsmaterialen/mmc-wasbare-overmouwen/',
  '/wasbare-overall-met-capuchon/': '/producten/beschermingsmaterialen/mmc-wasbare-overall/',
  '/mmc-meubelen/': '/producten/',
  '/elektrische-bedden/': '/producten/',
  '/nachtkastjes/': '/producten/',
  '/zetels-en-stoelen/': '/producten/',
  '/kleerkasten/': '/producten/',
  '/tafels/': '/producten/',
  '/producten/meubelen/': '/producten/',
  '/producten/meubelen/livorno-low/': '/producten/',
  '/producten/meubelen/practico-alu-plus/': '/producten/',
  '/producten/meubelen/practico-25-80-plus/': '/producten/',
  '/producten/meubelen/nachtkastje-lade-vak-deur/': '/producten/',
  '/producten/meubelen/nachtkastje-wieltjes-tablet/': '/producten/',
  '/producten/meubelen/nachtkastje-koelkast/': '/producten/',
  '/producten/meubelen/rustzetel-new-bridge/': '/producten/',
  '/producten/meubelen/relaxzetel-porto/': '/producten/',
  '/producten/meubelen/relaxzetel-porto-wielen/': '/producten/',
  '/producten/meubelen/stoel-wind-1/': '/producten/',
  '/producten/meubelen/stoel-wind-2/': '/producten/',
  '/producten/meubelen/stoel-confort-2/': '/producten/',
  '/producten/meubelen/kleerkast-100/': '/producten/',
  '/producten/meubelen/kleerkast-120/': '/producten/',
  '/producten/meubelen/kleerkast-set-150/': '/producten/',
  '/producten/meubelen/tafel-60x80/': '/producten/',
  '/producten/meubelen/tafel-80x80/': '/producten/',
  '/producten/meubelen/tafel-80x140/': '/producten/',
  '/normobarische-kamer/': '/producten/normocare/normocare/',
  '/contact/': '/contact/',
};
