import type { PageContent } from '@/lib/content/types';

export const leidingenContent: Record<string, PageContent> = {
  'gaslek-detectie': {
    sections: [
      {
        title: 'Vermoedt u gaslucht? Handel eerst veilig',
        paragraphs: [
          'Ruikt u gas, hoort u een sissend geluid bij een leiding of voelt u zich onwel zonder duidelijke reden? Verlaat dan direct de woning, gebruik geen schakelaars, open vlam of elektronische apparatuur en bel 112 vanaf een veilige plek buiten. De storingsdienst van uw netbeheerder maakt de situatie eerst veilig.',
          'Pas wanneer de situatie officieel veilig is verklaard, start het technische onderzoek. Wij meten dan met gevoelige gasdetectieapparatuur waar het gas precies ontsnapt, zodat het herstel door een erkende installateur gericht kan plaatsvinden.',
        ],
      },
      {
        title: 'Onderzoek langs leidingen en aansluitpunten',
        paragraphs: [
          'Wij meten langs het gasleidingtracé in het pand, bij alle verbindingen en aansluitpunten en rond de aangesloten apparaten. Kleine lekkages op verbindingen zijn met het blote oog niet te zien, maar met detectieapparatuur wel aan te wijzen. De bevindingen leggen wij vast in een rapport.',
        ],
        bullets: [
          'Meting met gevoelige gasdetectie langs het leidingtracé',
          'Controle van verbindingen en aansluitpunten',
          'Onderzoek rond aangesloten apparaten zoals de cv-ketel en het fornuis',
          'Schriftelijk rapport met de bevindingen',
        ],
      },
      {
        title: 'Herstel uitsluitend door een erkende installateur',
        paragraphs: [
          'Gasleidingen mogen uitsluitend door een erkend installateur worden hersteld. Met ons rapport weet die specialist precies waar het gas ontsnapt en wat er moet gebeuren. Daarna adviseren wij een herhaling van de meting om te bevestigen dat het tracé dicht is.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Wat moet ik doen bij een vermoeden van gaslucht?',
        answer: 'Verlaat direct de woning, gebruik geen schakelaars, open vlam of apparatuur en bel 112 vanaf een veilige plek. De netbeheerder maakt de situatie veilig. Daarna kan een gericht onderzoek starten naar de exacte plek van het lek.',
      },
      {
        question: 'Repareren jullie het gaslek ook?',
        answer: 'Nee. Wij sporen het lek op en leggen de bevindingen vast in een rapport. Het herstel van gasleidingen is voorbehouden aan een erkende installateur, die met dat rapport gericht kan werken.',
      },
      {
        question: 'Is een gaslek altijd te ruiken of te horen?',
        answer: 'Nee. Gas heeft niet altijd een doordringbare geur, en bij kleine lekkages op verbindingen is er geen hoorbaar sissend geluid. Meetapparatuur vindt die lekkages wél betrouwbaar.',
      },
    ],
  },

  waterleidingen: {
    sections: [
      {
        title: 'Drukverlies en verborgen leidingtracés',
        paragraphs: [
          'Waterleidingen lopen achter wanden, in schachten en onder vloeren, en dat is precies wat een lekkage lastig maakt. U merkt het pas indirect: de waterdruk daalt zonder verklaring, de waterrekening stijgt of er verschijnt vocht bij een inbouwkraan of onder een plint. Oorzaken zijn onder meer corrosie, verouderde verbindingen en beschadiging door werkzaamheden in het pand.',
          'Verhoogd waterverbruik is daarbij een signaal dat makkelijk over het hoofd wordt gezien. Wie alleen naar de vochtige plek kijkt, mist mogelijk dat de leiding al wekenlang water verliest. Een meting brengt zowel de lekplek als het tracé in kaart.',
        ],
      },
      {
        title: 'Akoestische meting en drukproef op het leidingnet',
        paragraphs: [
          'Met akoestische apparatuur vangen wij het geluid op dat water maakt wanneer het door een kleine opening uit de leiding ontsnapt. Die meting werkt ook door tegelwerk en stucwerk heen. Met een drukproef controleren we vervolgens het leidingnet op drukverlies en bevestigen we in welke leiding het verlies zit. Samen geven die methoden een nauwkeurige aanwijzing van de lekplek.',
        ],
        bullets: [
          'Akoestische meting langs het leidingtracé',
          'Drukproef op koud- en warmwaterleidingen',
          'Vochtmeting rond de vermoedelijke route',
          'Aanwijzing van de lekplek voor gericht herstel',
        ],
      },
      {
        title: 'Eén opening op de juiste plek',
        paragraphs: [
          'Met de aangewezen plek in het rapport kan een loodgieter met één opening werken in plaats van met een wand breed breekwerk. Dat beperkt de herstelkosten, de overlast en de tijd die de reparatie in beslag neemt aanzienlijk.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Aan welke signalen herken ik een lekkende waterleiding?',
        answer: 'Een hogere waterrekening zonder verklaring, dalende waterdruk, vocht bij een inbouwkraan of onder een plint, en een muffe geur in een afgesloten ruimte. Bij twijfel maakt een meting snel duidelijk of er sprake is van een lek.',
      },
      {
        question: 'Moet de wand open om het lek te vinden?',
        answer: 'Nee, juist dat willen we voorkomen. Met akoestische meting en een drukproef bepalen wij de lekplek vrijwel altijd zonder breekwerk, zodat er alleen op de juiste plek wordt geopend voor het herstel.',
      },
      {
        question: 'Kan een oude waterleiding zonder waarschuwing gaan lekken?',
        answer: 'Ja. Corrosie en verouderde verbindingen kunnen na jaren plotseling lekken, vooral bij drukwissels of een temperatuurschok. Een meting laat zien of de leidingen in uw woning daar gevoelig voor zijn.',
      },
    ],
  },

  'verwarming-vloerverwarming': {
    sections: [
      {
        title: 'Koude plekken en een cv-druk die blijft zakken',
        paragraphs: [
          'Het verwarmingssysteem verradt een lekkage meestal via twee signalen: de cv-druk die steeds zakt waardoor de ketel vaker bijvult, en koude plekken in de vloer waar een leidingonderdeel warm zou moeten zijn. Bij vloerverwarming ligt het hele systeem onder de vloerafwerking, waardoor het lek verborgen blijft totdat de afwerking vochtig wordt of er schimmel ontstaat.',
          'De oorzaak kan in een beschadigde leiding liggen, op een verbinding of bij de verdeler. Omdat het water onder druk staat en vaak warm is, tast het de vloerconstructie relatief snel aan. Vroeg lokaliseren voorkomt dat de hele vloerafwerking vervangen moet worden.',
        ],
      },
      {
        title: 'Het lek vinden zonder de vloer te breken',
        paragraphs: [
          'Wij controleren het verwarmingssysteem met een drukmeting om het verlies aan te tonen. Daarna lokaliseren we de plek met infrarood en vochtmeting: een lekkende vloerverwarming geeft een herkenbaar warmtebeeld en een verhoogde vochtwaarde op de betreffende plek. Ook de verdeler en de aansluitingen nemen wij mee in de beoordeling.',
        ],
        bullets: [
          'Drukmeting op het verwarmingssysteem',
          'Infraroodbeeld van de vloer op warmteafwijkingen',
          'Vochtmeting van de vloerconstructie',
          'Controle van de verdeler en de aansluitingen',
        ],
      },
      {
        title: 'Gericht herstel met meetgegevens',
        paragraphs: [
          'Met het rapport weet de installateur waar het lek zit en wat er nodig is om het te verhelpen. Het herstel van de installatie voert een erkende vakman uit; onze meetgegevens maken dat het werk gericht kan plaatsvinden op één plek in plaats van in de hele vloer.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Waarom zakt de cv-druk steeds opnieuw?',
        answer: 'Een terugkerende lage cv-druk wijst vrijwel altijd op waterverlies ergens in het gesloten verwarmingssysteem. Een drukmeting en inspectie van de leidingen maken zichtbaar waar dat verlies zit.',
      },
      {
        question: 'Is een lekkende vloerverwarming schadelijk voor de woning?',
        answer: 'Ja. Het lekkende water tast de vloerconstructie, de isolatie en de afwerking aan en kan schimmel vormen. Hoe langer het doorgaat, hoe groter het herstel wordt. Vroeg onderzoek beperkt de schade.',
      },
      {
        question: 'Moet de hele vloer open om het lek te vinden?',
        answer: 'Nee. Met infrarood en vochtmeting wijzen wij de plek aan zonder de afwerking te breken. Alleen als het herstel plaatsvindt, wordt er op de aangewezen plek geopend.',
      },
    ],
  },

  'sifons-afvoerleidingen': {
    sections: [
      {
        title: 'Waterverlies tijdens het afvoeren',
        paragraphs: [
          'Afvoerwater is anders dan leidingwater: het staat geen moment onder druk, maar loopt alleen weg onder zwaartekracht. Dat betekent dat een lekkage zich meestal openbaart tijdens of vlak na het afvoeren, en niet de hele dag door. Een nat plafond onder de badkamer dat vooral na het douchen vochtig is, wijst daarom vaak op de afvoer.',
          'De gebruikelijke plekken zijn de douchegoot, de sifonaansluiting onder bad of wastafel, en de verborgen afvoerleidingen die door muur of vloer lopen. Omdat het water langs de buitenkant van de leiding kan afzakken, verschijnt de schade soms ver onder de eigenlijke lekkage.',
        ],
      },
      {
        title: 'Onderzoek van sifon, aansluitingen en afvoerroute',
        paragraphs: [
          'Wij controleren de sifon en de aansluitingen en volgen de afvoerroute door de woning met vochtmeting en infrarood. Zo bepalen we of het water bij de sifon ontsnapt, op een verbinding in de muur lekt of pas onder de vloer wegloopt. Dat onderscheid bepaalt welk vakman het herstel uitvoert en waar die moet zoeken.',
        ],
        bullets: [
          'Controle van douchegoot, sifon en aansluitingen',
          'Onderzoek van bad- en wastafelafvoeren',
          'Vochtmeting van kasten, vloer en muur langs de route',
          'Infraroodbeeld van de verborgen afvoerroute',
        ],
      },
      {
        title: 'Snel duidelijkheid over de juiste oplossing',
        paragraphs: [
          'Het rapport laat zien of een nieuwe sifon of vernieuwde aansluiting volstaat, of dat de verborgen afvoerleiding aan vervanging toe is. Dat voorkomt dat er meerdere keren een vakman over de vloer komt terwijl het probleem ergens anders in de route zit.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kan een lekkende sifon grote schade veroorzaken?',
        answer: 'Ja, vooral omdat het water elke dag opnieuw wegloopt. Kastjes onder de wastafel, de vloer eronder en het plafond bij de buren raken geleidelijk aan aangetast. Vroeg vaststellen waar het water ontsnapt beperkt de schade.',
      },
      {
        question: 'Is een verstopping hetzelfde als een lekkage?',
        answer: 'Nee. Een verstopping houdt het water tegen, een lekkage laat het weg waar dat niet hoort. Ze komen wel samen voor: een verstopping zet druk op de verbindingen en kan zo een lekkage veroorzaken. Wij controleren beide.',
      },
      {
        question: 'Moet de afvoerleiding in de muur worden onderzocht?',
        answer: 'Als het vocht niet uit de sifon of de aansluiting lijkt te komen, is dat verstandig. Met vochtmeting en infrarood langs de route laten we zien of de verborgen leiding de oorzaak is.',
      },
    ],
  },

  'vloerleidingwerk-inspectie': {
    sections: [
      {
        title: 'Leidingen onder de vloer: verborgen maar niet onvindbaar',
        paragraphs: [
          'Water-, verwarmings- en afvoerleidingen lopen vaak door de vloerconstructie. Een lekkage daar merkt u pas wanneer de afwerking vochtig wordt, een plint donker aanloopt of de cv-druk daalt. Omdat het hele traject onzichtbaar is, is het zonder meting onmogelijk te zeggen waar het probleem zit, en dat maakt elke inschatting van het herstel onbetrouwbaar.',
          'Vooral bij oudere woningen zijn de verbindingen onder de vloer kwetsbaar. Die zijn ooit met de hand aangedraaid en hebben decennia van temperatuurwissels en belasting meegemaakt. Een inspectie geeft inzicht in wat er onder de vloer gebeurt, zonder die vloer eerst te verwijderen.',
        ],
      },
      {
        title: 'Camera en traceergas langs het leidingtraject',
        paragraphs: [
          'Wij bekijken het leidingtraject waar mogelijk met een inspectiecamera en zetten traceergas in om het lek aan te wijzen. Het gas ontsnapt door de scheur of verbinding en is boven de vloer op de juiste plek meetbaar. Daarnaast meten we het vocht in de vloer en de ondergrond om de omvang van de schade in beeld te brengen.',
        ],
        bullets: [
          'Inspectie van het leidingtraject met camera',
          'Traceergas om het lek in de leiding aan te wijzen',
          'Vochtmeting van vloer en ondergrond',
          'Aanwijzing van de lekplek voor gericht herstel',
        ],
      },
      {
        title: 'Lokaliseren voor gericht herstel',
        paragraphs: [
          'Het rapport wijst de lekplek aan, zodat de vakman op één plek opent in plaats van de hele vloerafwerking te verwijderen. Dat beperkt de herstelkosten en de overlast aanzienlijk, en maakt het verschil tussen een dag werk en een week verbouwing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Moet de hele vloer eruit om het lek te vinden?',
        answer: 'Nee. Met camera en traceergas wijzen wij de lekplek aan zonder de vloerafwerking te verwijderen. Er wordt alleen geopend waar het herstel plaatsvindt, op de plek die de meting aanwijst.',
      },
      {
        question: 'Hoe merkt ik dat er onder de vloer lekt?',
        answer: 'Typische signalen zijn een vochtige of warme plek in de vloer, loslatende tegels of laminaat, een donkere plint en een cv-druk of waterrekening die onverklaard verandert.',
      },
      {
        question: 'Is traceergas veilig in een bewoonde woning?',
        answer: 'Ja. Het traceergas is onschadelijk, wordt in beperkte hoeveelheden toegediend en verlaat de woning via de lekkage zelf. U kunt tijdens de meting gewoon in de woning blijven.',
      },
    ],
  },

  'ontstopping-service': {
    sections: [
      {
        title: 'Verstopping als aanleiding voor wateroverlast',
        paragraphs: [
          'Een verstopte afvoer leidt al snel tot wateroverlast: een douche die volloopt, een gootsteen die niet wegloopt of water op de keldervloer. Daarnaast zet een verstopping druk op de leidingen en de verbindingen. Juist op dat moment kan een oude verbinding gaan lekken, waardoor er naast de verstopping ook een lekkage ontstaat.',
          'Daarom controleren wij na het ontstoppen altijd of de leiding nog water verliest. Ontstoppen en lekdetectie gaan in de praktijk vaak hand in hand, en het scheelt u een tweede afspraak.',
        ],
      },
      {
        title: 'Ontstoppen, doorstromen en meten',
        paragraphs: [
          'Wij ontstoppen de leiding met geschikte apparatuur en controleren daarna of het water weer vlot doorloopt. Vervolgens meten wij langs de afvoerroute of er vocht is waar dat niet hoort, bijvoorbeeld bij een verbinding die door de druk van de verstopping is gaan lekken.',
        ],
        bullets: [
          'Ontstopping van keuken-, bad- en vloerafvoeren',
          'Controle van de doorstroming na het ontstoppen',
          'Vochtmeting langs de afvoerroute',
          'Advies bij een eventueel vastgestelde lekkage',
        ],
      },
      {
        title: 'Eén bezoek, volledige duidelijkheid',
        paragraphs: [
          'Door ontstoppen en controle op lekkage te combineren, weet u na één bezoek of de verstopping het enige probleem was of dat er een lekkage bij komt kijken. Dat scheelt tijd en voorkomt dat de schade ongemerkt verder groeit.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Kunnen jullie de verstopping volledig oplossen?',
        answer: 'Ja. Wij ontstoppen de afvoer met geschikte apparatuur en controleren daarna of het water weer vlot wegloopt.',
      },
      {
        question: 'Waarom loopt mijn afvoer steeds opnieuw vol?',
        answer: 'Een terugkerende verstopping kan wijzen op een beschadigde, verzakte of verkeerd aangelegde leiding. Dan helpt een inspectie van de afvoerroute om de onderliggende oorzaak te vinden.',
      },
      {
        question: 'Kan ik alleen laten ontstoppen zonder lekdetectie?',
        answer: 'Ja, dat is mogelijk. Als er daarna toch aanleiding blijft om een lekkage te vermoeden, kan het onderzoek van de leiding altijd nog worden uitgevoerd.',
      },
    ],
  },
};
