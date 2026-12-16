import schedaTecnica from '../assets/scheda-tecnica.jpg';
import lamelle from '../assets/lavorazioni-lamelle.jpg';
import solidita from '../assets/bianco-traffico.jpg';
import finiture from '../assets/verde-muschio.jpg';
import profilo71795 from '../assets/profili/71795_1516.svg';
import profilo71349 from '../assets/profili/71349_1516.svg';
import profilo71349_71430 from '../assets/profili/71349_71430.svg';
import profilo71795_71794 from '../assets/profili/71795_71794.svg';
import facciataMed from '../assets/facciata-mediterranea.png';
import casaAutunno from '../assets/casa-mediterranea-autunno.png';
import casaPioggia from '../assets/casa-mediterranea-pioggia.png';
import facciataNotte from '../assets/facciata-mediterranea-notte.png';
import facciataVerde from '../assets/facciata-mediterranea-verde.png';
import facciataLanterna from '../assets/facciata-mediterranea-lanterna.png';
import facciataBalcone from '../assets/facciata-italiana-balcone.png';
import finestraFiori from '../assets/finestra-fiori-campagna.png';
import finestraBlu from '../assets/finestra-blu-bouganville.png';

export const CONFIGURATIONS = [
  {
    label: '71795 · Ala larga',
    title: 'Telaio ala larga e anta arrotondata 71795',
    image: profilo71795,
    imageAlt: 'Disegno in sezione: Telaio ala larga e anta arrotondata 71795',
    description: 'Sezione del nodo tra telaio ala larga e anta arrotondata 71795.',
    specs: [
      { label: 'Telaio', value: 'Ala larga' },
      { label: 'Anta', value: 'Arrotondata 71795' },
      { label: 'Vista', value: 'Sezione — nodo telaio e anta' },
    ],
  },
  {
    label: '71349 · Ala larga',
    title: 'Telaio ala larga e anta scorniciata 71349',
    image: profilo71349,
    imageAlt: 'Disegno in sezione: Telaio ala larga e anta scorniciata 71349',
    description: 'Sezione del nodo tra telaio ala larga e anta scorniciata 71349.',
    specs: [
      { label: 'Telaio', value: 'Ala larga' },
      { label: 'Anta', value: 'Scorniciata 71349' },
      { label: 'Vista', value: 'Sezione — nodo telaio e anta' },
    ],
  },
  {
    label: '71349 · 71430',
    title: 'Telaio scorniciato 71430 e anta scorniciata 71349',
    image: profilo71349_71430,
    imageAlt: 'Disegno in sezione: Telaio scorniciato 71430 e anta scorniciata 71349',
    description: 'Sezione del nodo tra telaio scorniciato 71430 e anta scorniciata 71349.',
    specs: [
      { label: 'Telaio', value: 'Scorniciato 71430' },
      { label: 'Anta', value: 'Scorniciata 71349' },
      { label: 'Vista', value: 'Sezione — nodo telaio e anta' },
    ],
  },
  {
    label: '71795 · 71794',
    title: 'Telaio arrotondato 71794 e anta arrotondata 71795',
    image: profilo71795_71794,
    imageAlt: 'Disegno in sezione: Telaio arrotondato 71794 e anta arrotondata 71795',
    description: 'Sezione del nodo tra telaio arrotondato 71794 e anta arrotondata 71795.',
    specs: [
      { label: 'Telaio', value: 'Arrotondato 71794' },
      { label: 'Anta', value: 'Arrotondata 71795' },
      { label: 'Vista', value: 'Sezione — nodo telaio e anta' },
    ],
  },
];

export const TECHNICAL_SHOWCASE = [
  {
    title: 'Scheda tecnica',
    shortTitle: 'Il sistema',
    image: schedaTecnica,
    imageAlt: 'Persiana Medisol con finitura tinto legno',
    description: 'Un sistema completo di profili estrusi in alluminio, progettato per adattarsi a telai, stili architettonici ed esigenze di posa differenti.',
    tags: [],
    specs: [
      { label: 'Telai', value: 'Ad Elle, Ala Stretta, Larga, Liscio, Scorniciato, Arrotondato' },
      { label: 'Anta', value: 'Dritta o arrotondata con scorniciature' },
      { label: 'Lamelle', value: 'Stessa cava 25mm: Fisse o orientabili' },
      { label: 'Accessori', value: 'Compatibili dei marchi commerciali più diffusi del settore' },
      { label: 'Verniciatura', value: 'Trattamento marino, RAL lucidi/opachi, tinto legno e gotici' },
      { label: 'Resistenza vento', value: 'Classe 6 (certificabile dal costruttore del prodotto finito)' },
    ],
  },
  {
    title: 'Distanziamento lamelle',
    shortTitle: 'Cava 25 mm',
    image: lamelle,
    imageAlt: 'Persiana Medisol con dettaglio lamelle inclinate su cava 25 mm',
    description: 'Le lamelle fisse Medisol, inserite su cava 25 mm, offrono un’inclinazione maggiore rispetto ai prodotti comuni con cava 36 mm: migliorano oscuramento e privacy e riducono gli schizzi di pioggia sui vetri interni.',
    tags: ['Cava 25 mm vs 36 mm', 'Maggiore oscuramento e privacy', 'Meno schizzi di pioggia sulle finestre'],
  },
  {
    title: 'Solidità e durata',
    shortTitle: 'Classe 6 · CE',
    image: solidita,
    wideImage: true,
    imageAlt: 'Persiana Medisol bianco traffico sotto pioggia battente',
    description: 'Maggiore resistenza alle intemperie invernali, massima protezione solare d’estate, bassa manutenzione rispetto al legno.',
    tags: ['Resistenza al vento', 'Conformità normativa CE', 'Bassa manutenzione nel tempo'],
  },
  {
    title: 'Finiture e colori',
    shortTitle: 'QUALICOAT',
    image: finiture,
    imageAlt: 'Persiana Medisol in finitura verde muschio certificata QUALICOAT',
    description: 'Verniciature certificate secondo lo standard europeo QUALICOAT, disponibili con trattamento marino per zone costiere, tinte RAL lucide o opache, finiture gotiche ed effetto legno ad alta definizione.',
    tags: ['Certificazione QUALICOAT', 'Trattamento marino per clima costiero', 'RAL, tinto legno e gotici'],
  },
  {
    title: 'Configurazioni',
    shortTitle: 'Sezione nodi',
    drawingImage: true,
    profiles: CONFIGURATIONS,
  },
];

export const SHOWCASE_SLIDES = [
  {
    id: 'villa-estate',
    group: 'Villa di campagna',
    variant: 'Estate',
    orientation: 'landscape',
    image: facciataMed,
    alt: 'Persiana Medisol orientabile effetto legno al sole estivo',
    title: 'Calore dell’effetto legno, anima in alluminio',
    caption: 'Sotto il sole pieno dell’estate, la finitura tinto legno valorizza i colori della villa di campagna proteggendo gli ambienti da eccessivo irraggiamento.',
    specSummary: 'Tinto legno · Aspetto naturale',
    position: 'center center',
  },
  {
    id: 'villa-autunno',
    group: 'Villa di campagna',
    variant: 'Autunno',
    orientation: 'landscape',
    image: casaAutunno,
    alt: 'Persiana Medisol effetto legno tra foglie d’autunno',
    title: 'Stessa persiana, al variare della luce d’autunno',
    caption: 'Quando cambiano i colori del giardino e l’aria si rinfresca, il profilo Medisol resta impeccabile stagione dopo stagione.',
    specSummary: 'Tinto legno · Ideale per ogni stagione',
    position: 'center center',
  },
  {
    id: 'villa-pioggia',
    group: 'Villa di campagna',
    variant: 'Pioggia',
    orientation: 'landscape',
    image: casaPioggia,
    alt: 'Persiana Medisol sotto la pioggia battente',
    title: 'Scudo silenzioso sotto il temporale',
    caption: 'Lamelle orientabili con guarnizione: la pioggia scivola via lasciando la finestra sottostante più protetta dagli agenti atmosferici.',
    specSummary: 'Lamelle orientabili con guarnizione',
    position: 'center center',
  },
  {
    id: 'villa-notte',
    group: 'Villa di campagna',
    variant: 'Notte',
    orientation: 'landscape',
    image: facciataNotte,
    alt: 'Persiana Medisol illuminata di notte da faretti architettonici e lanterna',
    title: 'Eleganza architettonica anche di notte',
    caption: 'Alla luce calda dei faretti serali, il profilo Medisol rifinisce la facciata e custodisce il vostro riposo.',
    specSummary: 'Versione con lamelle orientabili · Massimo oscuramento e privacy',
    position: 'center center',
  },
  {
    id: 'borgo-giorno',
    group: 'Borgo storico',
    variant: 'Giorno',
    orientation: 'portrait',
    image: facciataVerde,
    alt: 'Persiane Medisol verde scuro su facciata in un borgo storico',
    title: 'Persiana versione profili piani finitura verde',
    caption: 'Su intonaci caldi e cornici in pietra, le persiane verde scuro si integrano perfettamente nei centri storici rispettando la tradizione.',
    specSummary: 'Centro storico · Lamelle fisse',
    specs: [
      { label: 'Contesto', value: 'Centro storico' },
      { label: 'Finitura', value: 'RAL verde' },
      { label: 'Lamella', value: 'Fissa' },
    ],
    position: 'center center',
  },
  {
    id: 'borgo-sera',
    group: 'Borgo storico',
    variant: 'Sera',
    orientation: 'portrait',
    image: facciataLanterna,
    alt: 'Persiane Medisol verde scuro illuminate di sera da una lanterna in ferro battuto',
    title: 'La stessa facciata di sera, illuminata dalla lanterna',
    caption: 'Al tramonto la luce del lampione esalta la profondità delle lamelle, trasformando la persiana in un dettaglio vivo della sera.',
    specSummary: 'Centro storico · Alta privacy · Classe 6',
    specs: [
      { label: 'Contesto', value: 'Centro storico' },
      { label: 'Luce', value: 'Serale' },
      { label: 'Oscuramento', value: 'Privacy elevata' },
    ],
    position: 'center center',
  },
  {
    id: 'palazzo',
    group: 'Palazzo d’epoca',
    variant: 'Palazzo',
    orientation: 'landscape',
    image: facciataBalcone,
    alt: 'Facciata di palazzo d’epoca: persiane verde scuro Medisol',
    title: 'Simmetria e rigore per residenze di pregio storiche',
    caption: 'Balconi in ferro battuto e cornici classiche trovano nell’alluminio verniciato con verniciature QUALICOAT un alleato durevole e raffinato.',
    specSummary: 'Residenze d’epoca · Verniciature QUALICOAT',
    position: 'center 42%',
  },
  {
    id: 'campagna',
    group: 'Casale di campagna',
    variant: 'Campagna',
    orientation: 'landscape',
    image: finestraFiori,
    alt: 'Persiana Medisol effetto legno aperta su casale in pietra tra fiori e ulivi',
    title: 'Aperta sul verde della campagna, per accogliere il massimo della luce',
    caption: 'Tra pietra naturale, ulivi e ortensie, la finitura tinto legno unisce il fascino rurale alla resistenza dell’alluminio.',
    specSummary: 'Casale in pietra · Effetto legno',
    position: 'center center',
  },
  {
    id: 'mare',
    group: 'Casa al mare',
    variant: 'Mare',
    orientation: 'portrait',
    image: finestraBlu,
    alt: 'Persiana Medisol blu mediterraneo su intonaco bianco con bouganville',
    title: 'Blu mediterraneo, pronta per il mare',
    caption: 'Tra intonaco bianco e bouganville, la verniciatura con trattamento Qualimarine protegge la persiana dall’aria di mare.',
    specSummary: 'Clima costiero · Trattamento marino QUALICOAT',
    specs: [
      { label: 'Contesto', value: 'Casa al mare' },
      { label: 'Clima', value: 'Costiero' },
      { label: 'Finitura', value: 'Trattamento marino' },
      { label: 'Standard', value: 'QUALICOAT' },
    ],
    position: 'center center',
  },
];

export const LOCATION_GROUPS = [
  { label: 'Villa', indices: [0, 1, 2, 3] },
  { label: 'Borgo', indices: [4, 5] },
  { label: 'Contesti', indices: [6, 7, 8] },
];
