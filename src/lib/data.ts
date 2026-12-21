import { siteConfig } from '@/config/site.mjs';

const domain = siteConfig.domain;
const companyName = siteConfig.companyName;
const clientId = siteConfig.clientId;
const portalUrls = [siteConfig.portalUrl];

export const company = {
  name: companyName,
  clientId,
  domain,
  phone: '+31 6 1289 2333',
  phoneLink: 'tel:+31612892333',
  whatsapp: 'https://wa.me/31612892333',
  email: siteConfig.publicEmail,
  leadEmail: 'info@webdashagency.nl, info@lekkageexpert.nl',
  telegramChatId: '8585622183, 6452186622',
  reviewUrl: '',
  portalUrl: portalUrls[0],
  portalUrls,
  postalCode: '3036 KM',
  city: 'Rotterdam',
  region: 'Zuid-Holland',
  country: 'NL',
  kvk: '',
  webhook: 'https://webdash-lead-router.little-king-94cc.workers.dev',
  geo: { latitude: 51.9225, longitude: 4.4792 },
  tagline: 'Badkamerlekkage en alle andere lekkages opgespoord zonder breekwerk',
  price: '395,-',
  priceText: 'Vast tarief van €395,- excl. btw (inclusief 3 uur lekdetectie, vochtmeting, en erkend verzekeringsrapport)',
  openingHours: [
    { day: 'Maandag', hours: '08:00 - 18:00' },
    { day: 'Dinsdag', hours: '08:00 - 18:00' },
    { day: 'Woensdag', hours: '08:00 - 18:00' },
    { day: 'Donderdag', hours: '08:00 - 18:00' },
    { day: 'Vrijdag', hours: '08:00 - 18:00' },
    { day: 'Zaterdag', hours: '09:00 - 13:00' },
    { day: 'Zondag', hours: 'Gesloten' },
  ],
} as const;

export type ServiceCategory = { slug: string; name: string; icon: string };

export const serviceCategories: ServiceCategory[] = [
  { slug: 'water-vocht', name: 'Waterlekkages & Vochtproblemen', icon: 'droplet' },
  { slug: 'dak-gevel', name: 'Dak & Gevel Lekkages', icon: 'home' },
  { slug: 'leidingen-gas', name: 'Leidingen, Gas & Installaties', icon: 'wrench' },
  { slug: 'speciaal', name: 'Speciale Diensten & Advies', icon: 'clipboard' },
];

export type Service = {
  slug: string;
  name: string;
  icon: string;
  category: string;
  intro: string;
};

export const services: Service[] = [
  { slug: 'algemene-waterlekkage', name: 'Algemene Waterlekkage', icon: 'droplet', category: 'water-vocht', intro: 'U ziet een vochtplek, maar de bron is een raadsel. Wij meten waar het water uw woning binnenkomt, zonder ergens hak- of breekwerk.' },
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', category: 'water-vocht', intro: 'Vocht na het douchen, een nat plafond bij de buren of plekken achter de tegels: wij achterhalen of de afvoer, de leiding of de afdichting de oorzaak is.' },
  { slug: 'kelders-zwembaden', name: 'Kelders & Zwembaden', icon: 'waves', category: 'water-vocht', intro: 'Een natte kelder of een zwembad dat water verliest vragen om een precieze diagnose. Wij meten waar het water binnenkomt en welke route het volgt.' },
  { slug: 'spouwmuurlekkage', name: 'Spouwmuurlekkage', icon: 'layers', category: 'water-vocht', intro: 'Vochtplekken aan de binnenmuur die na elke regen terugkomen wijzen vaak op de spouw. Wij vinden het instroompunt zonder de gevel te openen.' },
  { slug: 'muren-plafonds', name: 'Muren & Plafonds', icon: 'layout', category: 'water-vocht', intro: 'Een verkleurd plafond of loslatend stucwerk vertelt niet waar het lek zit. Water verplaatst zich door bouwdelen; wij volgen die route tot bij de bron.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', category: 'dak-gevel', intro: 'Druppelt het plafond nadat het regent? Wij zoeken op het dak naar het instroompunt en volgen de route die het water in huis heeft genomen.' },
  { slug: 'daken-glaskoepels', name: 'Daken & Glaskoepels', icon: 'sparkles', category: 'dak-gevel', intro: 'Koepels en platte daken lekken vrijwel altijd op naden en aansluitingen. Wij inspecteren de constructie en tonen waar het water binnendringt.' },
  { slug: 'bitumen-dakinspectie', name: 'Bitumen Dakinspectie', icon: 'layers', category: 'dak-gevel', intro: 'Scheuren, blaasjes en verweerde naden maken bitumen daken kwetsbaar. Een gerichte inspectie laat zien waar het dak het begeeft.' },
  { slug: 'pvc-dakinspectie', name: 'PVC Dakinspectie', icon: 'search', category: 'dak-gevel', intro: 'Lekkages bij PVC-dakbedekking zitten meestal op lassen en doorvoeren. Wij controleren het membraan en meten of er vocht onder zit.' },
  { slug: 'balkon-dakgoten', name: 'Balkon & Dakgoten', icon: 'droplet', category: 'dak-gevel', intro: 'Overlopende goten en verweerde balkonvloeren geven vocht aan gevel en plafond. Wij achterhalen de route die het water heeft genomen.' },
  { slug: 'kozijnen-gevel', name: 'Kozijnen & Gevel', icon: 'building', category: 'dak-gevel', intro: 'Vocht rond een raam komt vaak door de aansluiting, niet door het kozijn zelf. Wij meten of de afdichting of de constructie het probleem is.' },
  { slug: 'muren-voegen', name: 'Muren & Voegen', icon: 'layout', category: 'dak-gevel', intro: 'Poreus voegwerk laat regenwater de muur binnendringen. Wij bepalen waar dat gebeurt en welke delen van de gevel aandacht nodig hebben.' },
  { slug: 'schoorsteeninspectie', name: 'Schoorsteeninspectie', icon: 'flame', category: 'dak-gevel', intro: 'Vocht langs de schoorsteen wijst vaak op de aansluiting met het dak of een beschadigde kap. Wij inspecteren zowel de afdichting als het metselwerk.' },
  { slug: 'vensters-deuren', name: 'Vensters & Deuren', icon: 'eye', category: 'dak-gevel', intro: 'Tocht en vocht rond ramen en deuren hebben vaak dezelfde oorzaak. Wij bepalen of nieuwe afdichting volstaat of dat de constructie toelaat.' },
  { slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', category: 'leidingen-gas', intro: 'Ruikt u gas? Verlaat direct de woning en bel 112. Daarna meten wij met gevoelige apparatuur waar het gas ontsnapt.' },
  { slug: 'waterleidingen', name: 'Waterleidingen', icon: 'droplet', category: 'leidingen-gas', intro: 'Drukverlies, een hogere waterrekening of vocht bij een inbouwkraan wijst op een verborgen lekkage. Wij lokaliseren het leidingtracé en de lekplek.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', category: 'leidingen-gas', intro: 'Een cv-druk die steeds zakt of een natte plek in de vloer wijst op een lek in het verwarmingssysteem. Wij vinden het zonder de vloer open te breken.' },
  { slug: 'sifons-afvoerleidingen', name: 'Sifons & Afvoerleidingen', icon: 'wrench', category: 'leidingen-gas', intro: 'Water dat onder de douche of wastafel wegloopt, kan op de sifonaansluiting of de verborgen afvoerleiding lekken. Wij vinden waar het verlies zit.' },
  { slug: 'vloerleidingwerk-inspectie', name: 'Vloerleidingwerk Inspectie', icon: 'search', category: 'leidingen-gas', intro: 'Leidingen onder de vloer zijn onzichtbaar, maar een lek niet. Wij inspecteren het traject met camera en traceergas en wijzen de plek aan voor gericht herstel.' },
  { slug: 'ontstopping-service', name: 'Ontstopping Service', icon: 'wrench', category: 'leidingen-gas', intro: 'Wij ontstoppen uw afvoer en controleren daarna meteen of de verstopping ook een lekkage heeft veroorzaakt. Eén bezoek, volledige duidelijkheid.' },
  { slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', category: 'speciaal', intro: 'Een onderbouwd rapport met bevindingen, meetresultaten en advies, bruikbaar bij uw verzekeraar en voor de vakman die het herstel uitvoert.' },
  { slug: 'second-opinion-lekkage', name: 'Second Opinion Lekkage', icon: 'eye', category: 'speciaal', intro: 'Twijfelt u aan een eerder gestelde diagnose of een offertekst? Wij beoordelen onafhankelijk met eigen metingen wat er werkelijk aan de hand is.' },
  { slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie (Thermografisch)', icon: 'wind', category: 'speciaal', intro: 'Thermografie maakt zichtbaar waar warmte ontsnapt en vocht zich ophoopt. Inzicht in koude plekken, tocht en verborgen vochtproblemen.' },
  { slug: 'technisch-hersteladvies', name: 'Technisch Hersteladvies', icon: 'file', category: 'speciaal', intro: 'Meerdere offertes of onzekerheid over de juiste aanpak? Wij adviseren op basis van metingen welke herstelmethode blijvend werkt.' },
];

export const specializations = [
  { slug: 'badkamerlekkage', name: 'Badkamerlekkage', icon: 'droplet', desc: 'Vocht na het douchen of schade bij de buren? Wij bepalen of de afvoer, de leiding of de afdichting de oorzaak is.' },
  { slug: 'daklekkages', name: 'Daklekkages', icon: 'home', desc: 'Een nat plafond na regen? Wij zoeken op het dak naar het instroompunt en volgen het water naar binnen.' },
  { slug: 'verwarming-vloerverwarming', name: 'Verwarming & Vloerverwarming', icon: 'thermometer', desc: 'Koude plekken of een dalende cv-druk? Wij lokaliseren het lek zonder de vloer te openen.' },
  { slug: 'gaslek-detectie', name: 'Gaslek Detectie', icon: 'alert', desc: 'Ruikt u gaslucht? Bel direct 112. Daarna meten wij waar het gas ontsnapt.' },
  { slug: 'erkend-lekdetectierapport', name: 'Opstellen Erkend Lekdetectierapport', icon: 'clipboard', desc: 'Technische documentatie met meetresultaten en advies, bruikbaar bij uw verzekeraar.' },
  { slug: 'warmteverlies-tocht-inspectie', name: 'Warmteverlies & Tocht Inspectie', icon: 'wind', desc: 'Thermografische inspectie die warmteverlies, tocht en verborgen vocht zichtbaar maakt.' },
];

export type Location = { slug: string; name: string; intro: string; lat: number; lng: number; arrivalTime: string };

export const serviceSeo: Record<string, { seoTitle: string; seoDescription: string }> = {
  'algemene-waterlekkage': {
    seoTitle: 'Algemene Waterlekkage Opsporen Rotterdam | Vast Tarief',
    seoDescription: 'Verborgen waterlekkage in uw woning? Wij sporen het lek op met vochtmeting, drukproef en infrarood, zonder breekwerk. Erkend rapport en vast tarief van €395,-.',
  },
  badkamerlekkage: {
    seoTitle: 'Badkamerlekkage Rotterdam Opsporen | Oorzaak Vaststellen',
    seoDescription: 'Lekkage onder de douche of vocht bij de buren? Wij stellen de oorzaak van uw badkamerlekkage in Rotterdam vast met drukproef, vochtmeting en infrarood. Vast tarief.',
  },
  'kelders-zwembaden': {
    seoTitle: 'Kelderlekkage & Zwembad Lek Opsporen | Rotterdam',
    seoDescription: 'Vochtige kelder of een zwembad dat water verliest? Wij meten waar het water binnenkomt en welke route het neemt, zonder onnodig graaf- of breekwerk.',
  },
  spouwmuurlekkage: {
    seoTitle: 'Spouwmuurlekkage Opsporen Rotterdam | Infrarood Onderzoek',
    seoDescription: 'Vochtplekken op de binnenmuur die na regen terugkeren? Wij vinden het instroompunt in de spouwmuur met infrarood, zonder de gevel te openen.',
  },
  'muren-plafonds': {
    seoTitle: 'Lekkage Plafond & Muur Opsporen Rotterdam | Oorzaak',
    seoDescription: 'Vochtplek op het plafond of waterschade vanuit de bovenliggende woning? Wij volgen de route van het water door de constructie naar de bron.',
  },
  daklekkages: {
    seoTitle: 'Daklekkage Opsporen Rotterdam | Zonder Breekwerk',
    seoDescription: 'Een nat plafond na regen? Wij traceren uw daklekkage van het instroompunt op het dak tot aan de schade in huis. Erkend rapport, vast tarief van €395,-.',
  },
  'daken-glaskoepels': {
    seoTitle: 'Glaskoepel & Platte Dak Lekkage Opsporen | Rotterdam',
    seoDescription: 'Lekkage bij een glaskoepel of plat dak zit vrijwel altijd op naden en aansluitingen. Wij tonen de exacte plek met infrarood en vochtmeting.',
  },
  'bitumen-dakinspectie': {
    seoTitle: 'Bitumen Dakinspectie Rotterdam | Lekkage Opsporen',
    seoDescription: 'Scheuren, blaasjes of loslatende naden in uw bitumen dak? Een gerichte inspectie laat zien waar het water binnenkomt en of herstel volstaat.',
  },
  'pvc-dakinspectie': {
    seoTitle: 'PVC Dakinspectie Rotterdam | Lassen & Doorvoeren Checken',
    seoDescription: 'PVC-dakbedekking lekt meestal op lassen en doorvoeren. Wij controleren het membraan en meten of er vocht onder zit, ook als de bovenkant droog oogt.',
  },
  'balkon-dakgoten': {
    seoTitle: 'Lekkende Dakgoot of Balkon Opsporen | Rotterdam',
    seoDescription: 'Vocht aan de gevel of het plafond onder uw balkon? Wij volgen de waterweg van goot en balkon naar de schade en wijzen de oorzaak aan.',
  },
  'kozijnen-gevel': {
    seoTitle: 'Lekkage Kozijn of Gevel Opsporen Rotterdam | Meten',
    seoDescription: 'Vocht rond een raam komt vaak door de aansluiting, niet door het kozijn. Wij meten of de afdichting of de gevel het probleem is.',
  },
  'muren-voegen': {
    seoTitle: 'Vocht Door Voegen & Metselwerk Opsporen | Rotterdam',
    seoDescription: 'Verweerd voegwerk laat regenwater de muur binnendringen. Wij bepalen welke gevelvlakken de instroompunten zijn en advies over het herstel.',
  },
  schoorsteeninspectie: {
    seoTitle: 'Schoorsteeninspectie Rotterdam | Lekkage & Vocht',
    seoDescription: 'Vocht langs de schoorsteen wijst vaak op de dakaansluiting of een beschadigde kap. Wij inspecteren kap, loodslab en metselwerk met metingen.',
  },
  'vensters-deuren': {
    seoTitle: 'Tocht & Lekkage bij Ramen en Deuren | Thermografie',
    seoDescription: 'Tocht en vocht rond ramen en deuren hebben vaak dezelfde oorzaak. Thermografie en vochtmeting laten zien of afdichting volstaat of meer nodig is.',
  },
  'gaslek-detectie': {
    seoTitle: 'Gaslek Opsporen Rotterdam | Meting na Veiligheid',
    seoDescription: 'Ruikt u gas? Bel direct 112 en verlaat de woning. Daarna meten wij met gevoelige apparatuur waar het gas ontsnapt, zodat herstel gericht kan gebeuren.',
  },
  waterleidingen: {
    seoTitle: 'Waterleiding Lek Opsporen Rotterdam | Drukverlies',
    seoDescription: 'Drukverlies, hogere waterrekening of vocht bij een inbouwkraan? Wij lokaliseren het leidingtracé en de lekplek met akoestische meting en drukproef.',
  },
  'verwarming-vloerverwarming': {
    seoTitle: 'Vloerverwarming Lek & CV-Drukverlies Opsporen | Rotterdam',
    seoDescription: 'Zakt de cv-druk steeds of is er een natte plek in de vloer? Wij vinden het lek in uw verwarming of vloerverwarming zonder de vloer open te breken.',
  },
  'sifons-afvoerleidingen': {
    seoTitle: 'Lekkende Sifon of Afvoerleiding Opsporen | Rotterdam',
    seoDescription: 'Vocht onder de wastafel of een nat plafond na het douchen? Wij onderzoeken douchegoot, sifon en verborgen afvoerleidingen op het punt van waterverlies.',
  },
  'vloerleidingwerk-inspectie': {
    seoTitle: 'Vloerleidingwerk Inspectie Rotterdam | Camera & Traceergas',
    seoDescription: 'Leidingen onder de vloer onzichtbaar, maar een lek niet. Wij inspecteren het traject met camera en traceergas en wijzen de plek voor gericht herstel aan.',
  },
  'ontstopping-service': {
    seoTitle: 'Ontstopping Service Rotterdam | Incl. Lekcontrole',
    seoDescription: 'Verstopte afvoer met wateroverlast? Wij ontstoppen de leiding en controleren meteen of de verstopping een lekkage heeft veroorzaakt. Eén bezoek, duidelijkheid.',
  },
  'erkend-lekdetectierapport': {
    seoTitle: 'Erkend Lekdetectierapport | Voor Verzekeraar',
    seoDescription: 'Een erkend lekdetectierapport met bevindingen, meetresultaten en fotodocumentatie. Bruikbaar bij uw verzekeraar en voor het herstel door uw vakman.',
  },
  'second-opinion-lekkage': {
    seoTitle: 'Second Opinion Lekkage | Onafhankelijk Onderzoek',
    seoDescription: 'Twijfelt u aan een gestelde diagnose of een offerte voor breekwerk? Wij beoordelen onafhankelijk met eigen metingen wat er werkelijk aan de hand is.',
  },
  'warmteverlies-tocht-inspectie': {
    seoTitle: 'Thermografisch Onderzoek Rotterdam | Warmteverlies & Tocht',
    seoDescription: 'Koude plekken, tocht of hoge energierekening? Thermografie maakt zichtbaar waar warmte ontsnapt en waar vocht zich ophoopt in uw woning.',
  },
  'technisch-hersteladvies': {
    seoTitle: 'Technisch Hersteladvies Na Lekkage | Onafhankelijk',
    seoDescription: 'Meerdere offertes of twijfel over de juiste herstelmethode? Wij adviseren op basis van metingen welke aanpak blijvend werkt voor uw lekkage.',
  },
};

export const locationSeo: Record<string, { seoTitle: string; seoDescription: string }> = {
  rotterdam: {
    seoTitle: 'Lekdetectie Rotterdam | Lekkage Opsporen in Elk Woningtype',
    seoDescription: 'Lekdetectie in Rotterdam voor elk woningtype, van oude panden tot nieuwbouw. Onderzoek op locatie zonder breekwerk met erkend rapport. Vast tarief €395,-.',
  },
  schiedam: {
    seoTitle: 'Lekdetectie Schiedam | Lekkage Opsporen Zonder Breekwerk',
    seoDescription: 'Vocht in de spouwmuur of een lekkende afvoer in uw Schiedamse woning? Wij achterhalen de oorzaak met metingen, ook bij twijfel over de buren.',
  },
  vlaardingen: {
    seoTitle: 'Lekdetectie Vlaardingen | Waterlekkage Opsporen',
    seoDescription: 'Lekdetectie in Vlaardingen voor naoorlogse woningen en nieuwbouw. Bewoners en verhuurders krijgen duidelijkheid over de oorzaak met een erkend rapport.',
  },
  spijkenisse: {
    seoTitle: 'Lekdetectie Spijkenisse | Lekonderzoek voor VvE & Eigenaar',
    seoDescription: 'Lekkage opsporen in Spijkenisse, voor eengezinswoningen en appartementen in VvE-verband. Onafhankelijk onderzoek met erkend rapport.',
  },
  'capelle-aan-den-ijssel': {
    seoTitle: 'Lekdetectie Capelle aan den IJssel | Lekkage Opsporen',
    seoDescription: 'Verborgen lekkage in een woning uit de jaren zestig of zeventig? In Capelle aan den IJssel meten wij leidingen, daken en aansluitingen zonder breekwerk.',
  },
  ridderkerk: {
    seoTitle: 'Lekdetectie Ridderkerk | Kruipruimte & Kelder Onderzoek',
    seoDescription: 'Lekdetectie in Ridderkerk voor ruime woningen met kruipruimte en kelder. Wij zoeken de oorzaak in constructie en afwatering, zonder onnodig breekwerk.',
  },
  barendrecht: {
    seoTitle: 'Lekdetectie Barendrecht | Uitbouw & Dakgoot Lekkage',
    seoDescription: 'Vocht bij de uitbouw of onder de dakgoot? In Barendrecht meten wij de aansluitingen en afvoeren van uw woning en wijzen de oorzaak aan.',
  },
  dordrecht: {
    seoTitle: 'Lekdetectie Dordrecht | Onderzoek in Historische Panden',
    seoDescription: 'Lekdetectie in Dordrecht, ook in historische panden met vochtige kelders en dik metselwerk. Niet-destructief onderzoek met erkend rapport.',
  },
  delft: {
    seoTitle: 'Lekdetectie Delft | Monumenten & Oude Panden Onderzoeken',
    seoDescription: 'Lekdetectie in Delft met respect voor monumentale panden. Niet-destructieve metingen vinden de lekkage zonder waardevolle afwerking te beschadigen.',
  },
  'den-haag': {
    seoTitle: 'Lekdetectie Den Haag | Van Herenhuizen tot Appartement',
    seoDescription: 'Lekdetectie in Den Haag voor herenhuizen en flats met gedeelde schachten. Wij meten per verdieping om de route van het water vast te stellen.',
  },
  zoetermeer: {
    seoTitle: 'Lekdetectie Zoetermeer | Badkamer & Vloerverwarming',
    seoDescription: 'Lekkage in de badkamer of de vloerverwarming? In Zoetermeer meten wij woningen uit de jaren tachtig en negentig zonder de vloer te openen.',
  },
  gouda: {
    seoTitle: 'Lekdetectie Gouda | Kelder, Dak & Badkamer Onderzoek',
    seoDescription: 'Lekdetectie in Gouda, van historische binnenstadpanden tot nieuwbouwwijken. Wij meten de volledige situatie en adviseren over gericht herstel.',
  },
  maassluis: {
    seoTitle: 'Lekdetectie Maassluis | Vocht of Lekkage Onderscheiden',
    seoDescription: 'Wonen aan het water in Maassluis vraagt om onderscheid tussen weersvocht en een echte lekkage. Onze metingen maken dat verschil duidelijk.',
  },
  hoogvliet: {
    seoTitle: 'Lekdetectie Hoogvliet | Naoorlogse Woningen Onderzoeken',
    seoDescription: 'Verborgen lekkage in een naoorlogse woning in Hoogvliet? Wij zoeken in leidingen, daken en gevels en leggen de bevindingen duidelijk uit.',
  },
  papendrecht: {
    seoTitle: 'Lekdetectie Papendrecht | Kelder & Dakgoot Lekkage',
    seoDescription: 'Lekdetectie in Papendrecht voor ruime woningen met kelder en grote daken. Wij meten waar het water binnenkomt en adviseren over gericht herstel.',
  },
};

export const locations: Location[] = [
  { slug: 'rotterdam', name: 'Rotterdam', intro: 'Van negentiende-eeuwse panden tot nieuwbouw langs de Maas: in Rotterdam onderzoeken wij lekkages in elk woningtype, op locatie en zonder breekwerk.', lat: 51.9225, lng: 4.4792, arrivalTime: '± 30 min' },
  { slug: 'schiedam', name: 'Schiedam', intro: 'In Schiedam zien we veel vocht in spouwmuren en lekkende afvoeren in oudere rijtjeshuizen en portiekwoningen. Wij achterhalen de oorzaak met gerichte metingen.', lat: 51.9199, lng: 4.3922, arrivalTime: '± 30 min' },
  { slug: 'vlaardingen', name: 'Vlaardingen', intro: 'Van naoorlogse wijken tot nieuwbouw aan het water: in Vlaardingen helpen bewoners en verhuurders snel aan duidelijkheid over de oorzaak van vocht.', lat: 51.9042, lng: 4.3392, arrivalTime: '± 30 min' },
  { slug: 'spijkenisse', name: 'Spijkenisse', intro: 'In Spijkenisse werken we veel voor eengezinswoningen en appartementen in VvE-verband. Een onafhankelijk rapport helpt bij gezamenlijke besluitvorming.', lat: 51.8459, lng: 4.3283, arrivalTime: '30 – 45 min' },
  { slug: 'capelle-aan-den-ijssel', name: 'Capelle aan den IJssel', intro: 'Woningen uit de jaren zestig en zeventig zijn in Capelle aan den IJssel talrijk. Verborgen leiding- en daklekkages komen hier daarom regelmatig voor.', lat: 51.9292, lng: 4.5778, arrivalTime: '± 30 min' },
  { slug: 'ridderkerk', name: 'Ridderkerk', intro: 'Ruime vrijstaande woningen met kruipruimtes en kelders: in Ridderkerk vragen vochtproblemen om een zorgvuldige aanpak van constructie en afwatering.', lat: 51.8725, lng: 4.5906, arrivalTime: '30 – 45 min' },
  { slug: 'barendrecht', name: 'Barendrecht', intro: 'In Barendrecht onderzoeken wij vooral lekkages bij uitbouwen, dakgoten en aansluitingen van gezinswoningen met tuinen.', lat: 51.8542, lng: 4.5347, arrivalTime: '± 30 min' },
  { slug: 'dordrecht', name: 'Dordrecht', intro: 'Historische panden en grachten maken Dordrecht bijzonder, maar ook kwetsbaar voor vocht in kelders en oud metselwerk. Wij meten zorgvuldig en zonder schade.', lat: 51.7855, lng: 4.6653, arrivalTime: '30 – 45 min' },
  { slug: 'delft', name: 'Delft', intro: 'In Delft werken wij veel in monumentale panden. Met niet-destructieve technieken vinden we de lekkage zonder waardevolle afwerking te beschadigen.', lat: 52.0116, lng: 4.3571, arrivalTime: '± 30 min' },
  { slug: 'den-haag', name: 'Den Haag', intro: 'Van herenhuizen tot flats met gedeelde leidingschachten: in Den Haag meten wij per verdieping om de route van het water vast te stellen.', lat: 52.0787, lng: 4.3130, arrivalTime: '30 – 45 min' },
  { slug: 'zoetermeer', name: 'Zoetermeer', intro: 'In Zoetermeer zien we vaak lekkages bij badkamers en vloerverwarming in wijken uit de jaren tachtig en negentig. Gericht meten voorkomt sloopwerk.', lat: 52.0607, lng: 4.4940, arrivalTime: '30 – 45 min' },
  { slug: 'gouda', name: 'Gouda', intro: 'Tussen historische binnenstad en nieuwbouwwijken: in Gouda helpen wij bij vochtige kelders, lekkende daken en alles daartussenin.', lat: 52.0122, lng: 4.7123, arrivalTime: '30 – 45 min' },
  { slug: 'maassluis', name: 'Maassluis', intro: 'Woningen dicht aan het water in Maassluis krijgen veel wind en regen te verduren. Wij onderscheiden vocht van buiten met een lekkage van binnen.', lat: 51.9206, lng: 4.2528, arrivalTime: '± 30 min' },
  { slug: 'hoogvliet', name: 'Hoogvliet', intro: 'In Hoogvliet zoeken wij in naoorlogse woningen naar lekkages in leidingen, daken en gevels, en leggen onze bevindingen helder uit.', lat: 51.8658, lng: 4.3369, arrivalTime: '± 30 min' },
  { slug: 'papendrecht', name: 'Papendrecht', intro: 'Ruime woningen met kelders en grote dakoppervlakken: in Papendrecht komen vooral kelder- en gootlekkages voor. Die meten wij gericht.', lat: 51.8312, lng: 4.6878, arrivalTime: '30 – 45 min' },
];

export const benefits = [
  'Non-destructief: geen onnodig breekwerk',
  'Erkend verzekeringsrapport',
  'Infrarood, traceergas, ultrasoon en endoscopie',
  'Duidelijk advies en een vast tarief',
  'Snelle beschikbaarheid in heel Rijnmond',
  'Specialist in badkamerlekkages',
];

export const insuranceNote =
  'In 95% van de gevallen wordt het rapport vergoed door uw opstalverzekering.';
