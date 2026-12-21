import type { PageContent } from '@/lib/content/types';

export const locationsContentA: Record<string, PageContent> = {
  rotterdam: {
    sections: [
      {
        title: 'Lekdetectie in elk type woning',
        paragraphs: [
          'Rotterdam telt misschien wel de meest uiteenlopende woningvoorraad van Nederland. In de oude wijken staan negentiende-eeuwse panden met massaal metselwerk en leidingen die ooit met de hand zijn aangelegd, langs de Maas staan moderne appartementen met platte daken en gedeelde leidingschachten, en daartussenin decennia aan rijtjeswoningen en portieketages. Elk type brengt zijn eigen lekkageproblematiek mee.',
          'Wij komen daarom altijd met meetapparatuur naar locatie in plaats van met een standaardoordeel. Na een korte intake bepalen we welke methode in uw woning het meest geschikt is: infrarood voor vochtpatronen, akoestische meting en drukproef voor leidingen, traceergas voor vloeren of endoscopie voor moeilijk bereikbare plekken.',
        ],
      },
      {
        title: 'Onderzoek op locatie, rapport in de hand',
        paragraphs: [
          'Het onderzoek gebeurt volledig niet-destructief, ook in oudere panden waar de afwerking waardevol is. U ontvangt een erkend rapport met de bevindingen, de meetresultaten en een advies over de vervolgstap. Dat rapport is bruikbaar voor uw verzekeraar en voor de vakman die het herstel uitvoert.',
        ],
        bullets: [
          'Onderzoek bij u thuis of in uw bedrijfspand',
          'Infrarood, vochtmeting, drukproef, traceergas en endoscopie',
          'Ook voor badkamerlekkages en schade bij de buren',
          'Erkend rapport bruikbaar voor uw verzekeraar',
        ],
      },
    ],
    faqs: [
      {
        question: 'Werken jullie ook in de oudere wijken van Rotterdam?',
        answer: 'Ja. Juist in oudere panden is niet-destructief onderzoek waardevol, omdat de afwerking en constructies zorgvuldig moeten worden behandeld. De meetapparatuur werkt ook achter dik metselwerk en oude vloeren.',
      },
      {
        question: 'Onderzoeken jullie ook bedrijfspanden in Rotterdam?',
        answer: 'Ja, wij onderzoeken zowel woningen als bedrijfspanden zoals kantoren, winkels en horeca. Het rapport is ook zakelijk bruikbaar, bijvoorbeeld voor de verzekeraar of het beheer.',
      },
    ],
  },

  schiedam: {
    sections: [
      {
        title: 'Oude rijtjeshuizen, gedeelde wanden',
        paragraphs: [
          'Schiedam wordt gekenmerkt door oudere rijtjeshuizen en portiekwoningen, waarin leidingen en afvoeren soms al meer dan een halve eeuw meedraaien. Verweerde voegen, vocht in de spouwmuur en lekkende afvoeraansluitingen zijn hier de meest voorkomende oorzaken van vochtschade.',
          'Bij aaneengesloten woningen is er een extra vraag: komt het vocht uit mijn eigen woning of uit die van de buren? Wanden en dakconstructies lopen immers door. Met vochtmeting langs de wand en infrarood van de gevel bepalen wij aan welke kant van de scheidingswand het water binnenkomt, zodat de juiste partij het herstel regelt.',
        ],
      },
      {
        title: 'Ons onderzoek in Schiedam',
        paragraphs: [
          'Wij komen met infrarood, vochtmeting en waar nodig traceergas of endoscopie naar uw woning. Het rapport laat zien waar het water binnenkomt en welke herstelmethode daarbij past, zonder dat de wand of vloer onnodig wordt geopend.',
        ],
        bullets: [
          'Vochtmeting in spouwmuur en binnenwand',
          'Infraroodbeelden van gevel en dakaansluiting',
          'Controle van afvoeren en aansluitingen',
          'Onderzoek bij twijfel over de eigen woning of de buren',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is spouwmuurvocht in Schiedam een bekend probleem?',
        answer: 'Bij de oudere woningvoorraad komt het regelmatig voor, vooral na natte winters. Een infraroodonderzoek laat zien of het vocht uit de spouw komt, uit het voegwerk of bij een kozijnaansluiting binnenkomt.',
      },
      {
        question: 'Is een meting ook zinvol als ik nog niets wil gaan doen?',
        answer: 'Zeker. Een meting stelt vast waar het vocht vandaan komt, zodat u zelf kunt beslissen wanneer en of u het herstel aanpakt. Het rapport blijft bruikbaar als u later alsnog stappen zet.',
      },
    ],
  },

  vlaardingen: {
    sections: [
      {
        title: 'Twee woningtypes, twee lekkagepatronen',
        paragraphs: [
          'Vlaardingen combineert naoorlogse wijken met nieuwbouw dicht aan het water. In de naoorlogse woningen zijn het vooral verouderde leidingen, afvoeren en daken die na decennia lekkages geven. In nieuwbouw speelt vrijwel altijd de afbouw: aansluitingen, afdichtingen en kitnaden die tijdens de eerste jaren doorzetten.',
          'Die twee patronen vragen om verschillende aandacht tijdens het onderzoek, en daarom kijken wij in Vlaardingen altijd naar de leeftijd en de bouwwijze van de woning voordat wij meten. Zo voorkomt u dat een nieuw probleem wordt behandeld als veroudering, of andersom.',
        ],
      },
      {
        title: 'Duidelijkheid voor bewoner en verhuurder',
        paragraphs: [
          'Bij verhuurde woningen wil iedereen dezelfde informatie: wat is de oorzaak en wat moet er gebeuren. Ons rapport levert die objectieve basis, met meetresultaten en fotodocumentatie. Voor de bewoner is het houvast bij het aanpakken van de klacht, voor de verhuurder een onderbouwing van het herstel.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan het rapport gebruikt worden bij een vraag van de verhuurder?',
        answer: 'Het rapport beschrijft wat er is gemeten en wat de oorzaak waarschijnlijk is. Voor bewoners en verhuurders is dat een gedeelde, feitelijke basis om het herstel te bespreken en te plannen.',
      },
      {
        question: 'Hoe snel kunnen jullie in Vlaardingen ter plaatse zijn?',
        answer: 'Wij streven ernaar snel te komen, meestal binnen 24 uur na uw melding. Bij een actieve lekkage adviseren wij om de watertoevoer af te sluiten tot wij er zijn.',
      },
    ],
  },

  spijkenisse: {
    sections: [
      {
        title: 'Appartementen in VvE-verband en gezinswoningen',
        paragraphs: [
          'In Spijkenisse werken wij veel voor twee doelgroepen. De eerste zijn appartementen in VvE-verband, waar leidingen, gevels en daken door meerdere eigenaren worden gedeeld. Wanneer daar een lekkage verschijnt, is het vaak onduidelijk wie verantwoordelijk is. Onafhankelijk onderzoek met een erkend rapport brengt daar helderheid in voordat de vergadering over het herstel besluit.',
          'De tweede groep zijn eengezinswoningen, waar de vragen vooral gaan over afvoeren, dakgoten en de aansluitingen van uitbouwen. Ook daar is een meting de snelste route naar de bron, zonder dat er eerst breed wordt opengebroken.',
        ],
      },
      {
        title: 'Eén rapport voor iedereen aan tafel',
        paragraphs: [
          'Wij leggen de bevindingen objectief vast, met meetresultaten en fotodocumentatie die voor VvE-leden, eigenaren en verzekeraars begrijpelijk en bruikbaar zijn. Bij een gezamenlijke besluitvorming helpt dat om snel tot de juiste aanpak te komen.',
        ],
        bullets: [
          'Onderzoek van gedeelde leidingen en gevels',
          'Meting van eengezinswoningen en uitbouwen',
          'Heldere bevindingen bruikbaar in de VvE-vergadering',
          'Advies over de vervolgstap',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan onze VvE zelf een onderzoek aanvragen?',
        answer: 'Ja. Een VvE kan een onderzoek laten uitvoeren naar een lekkage in een gemeenschappelijk deel, zoals de gevel, het dak of de leidingschacht. Wij leveren een rapport dat in de vergadering is te gebruiken.',
      },
      {
        question: 'Werken jullie ook in nieuwbouwwijken in Spijkenisse?',
        answer: 'Ja. Ook in nieuwbouw meten wij waar het water binnenkomt. Daar zit de oorzaak vaker bij aansluitingen en afdichtingen dan bij veroudering.',
      },
    ],
  },

  'capelle-aan-den-ijssel': {
    sections: [
      {
        title: 'Woningen uit de jaren zestig en zeventig',
        paragraphs: [
          'Capelle aan den IJssel heeft een grote voorraad woningen uit de jaren zestig en zeventig. In die periode werden waterleidingen, afvoeren en platte daken aangelegd die inmiddels alle aan vervanging toe zijn of geweest zijn. Verborgen lekkages horen daarom bij het normale beeld van deze woningtypen.',
          'Herkenbaar is het patroon: vocht langs de kozijnen, een badkamer die aan de onderkant nat wordt of een zoldering die bij regen verkleurt. De oorzaak verschilt per woning, ook al lijkt het signaal hetzelfde. Meting maakt duidelijk of het aan de leidingen, het dak of de aansluitingen ligt.',
        ],
      },
      {
        title: 'Gericht onderzoek in uw woning',
        paragraphs: [
          'Wij onderzoeken de situatie met infrarood, vochtmeting en drukmeting en benoemen in het rapport welke leidingen, dakdelen of aansluitingen aandacht nodig hebben. Daarmee kan het herstel gericht worden uitgevoerd op de plek die de meting aanwijst.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is de lekkage in zo\u2019n woning altijd het dak?',
        answer: 'Nee, hoewel het platte dak in deze woningen vaak een verdachte is. Vaak ligt de oorzaak bij leidingen, afvoeren of de aansluitingen. De meting bepaalt welk onderdeel van de woning het water doorlaat.',
      },
      {
        question: 'Helpt een meting ook bij een plat dak?',
        answer: 'Ja. Met infrarood en vochtmeting zien wij waar het vocht in de dakconstructie zit en of de naden of het membraan de oorzaak zijn. Dat maakt de opdracht voor de dakdekker gericht.',
      },
    ],
  },

  ridderkerk: {
    sections: [
      {
        title: 'Ruime woningen met kruipruimte en kelder',
        paragraphs: [
          'Ridderkerk telt naast dorpse woonwijken veel ruime, vrijstaande woningen. Die bieden wooncomfort, maar ook meer ruimte waar vocht onopgemerkt kan blijven: een grote kruipruimte, een kelderruimte en veel meters dakrand en aansluiting. Vooral onder de vloer kan een lekkage maandenlang doorgaan voordat het signaal boven bereikt.',
          'Daarom kijken wij in Ridderkerk niet alleen naar het zichtbare vlak waar de vochtplek zit, maar ook naar wat eronder en erachter ligt. Kruipruimte, afwatering en aansluitingen worden meegenomen in de beoordeling, zodat het herstel de oorzaak aanpakt in plaats van het symptoom.',
        ],
      },
      {
        title: 'Zorgvuldig onderzoek van constructie en afwatering',
        paragraphs: [
          'Wij onderzoeken de kruipruimte, kelder en aansluitingen met vochtmeting en infrarood. Het rapport beschrijft waar het vocht vandaan komt en welke maatregelen het meeste effect hebben, van het verbeteren van de afwatering tot gericht herstel van een leidingdeel.',
        ],
        bullets: [
          'Vochtmeting in kruipruimte en kelder',
          'Controle van dakranden en goten',
          'Infraroodbeelden van de gevel',
          'Advies over afwatering en herstel',
        ],
      },
    ],
    faqs: [
      {
        question: 'Hoe merk ik vocht in de kruipruimte?',
        answer: 'Meestal indirect: een muffe geur in de woning, een vloer die koud of vochtig aanvoelt, schimmel langs plinten of houtwerk dat aangetast is. Een meting in de kruipruimte maakt duidelijk wat de oorzaak is.',
      },
      {
        question: 'Komen jullie ook buiten de kern van Ridderkerk?',
        answer: 'Ja, wij komen in de omliggende wijken en het buitengebied. Neem contact op, dan bespreken we de mogelijkheden voor uw locatie.',
      },
    ],
  },

  barendrecht: {
    sections: [
      {
        title: 'Uitbouwen, dakgoten en de overgangen daartussen',
        paragraphs: [
          'In Barendrecht onderzoeken wij vooral gezinswoningen met tuin en aanbouw. Bij die woningen is de overgang van het hoofdgebouw naar de uitbouw klassiek het zwakke punt: daar komen twee bouwdelen met eigen materiaal en eigen zakking samen. Regenwater vindt daar al snel een weg naar binnen, vaak jaren na de bouw of verbouwing.',
          'Ook dakgoten en hemelwaterafvoeren spelen een rol, vooral in de natte maanden. Een goot die overloopt laat het water langs de gevel zakken, waar het via de aansluiting met de uitbouw de woning in trekt. De vochtplek binnenin zit daardoor soms ver van de goot die de oorzaak is.',
        ],
      },
      {
        title: 'Gericht meten aan aansluiting en dakrand',
        paragraphs: [
          'Wij controleren de aansluitingen, goten en afvoeren met infrarood en vochtmeting en benoemen in het rapport welke plek het water doorlaat. Daardoor kan de uitvoerder gericht werken aan de aansluiting of de goot in plaats van aan de hele gevel.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Lekt mijn uitbouw of is het de gevel?',
        answer: 'Dat is van buitenaf lastig te zien, want de overgang tussen beide zit verborgen achter kit en aansluitprofielen. Een meting van de aansluiting en de dakrand geeft een helder antwoord.',
      },
      {
        question: 'Kan een verstopte dakgoot schade aan de woning geven?',
        answer: 'Ja. Een overlopende goot voert water langs de gevel en kan het via voegen en aansluitingen naar binnen brengen. Een meting laat zien of de goot de oorzaak is of dat er meer speelt.',
      },
    ],
  },
};
