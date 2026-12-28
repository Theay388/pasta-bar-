/**
 * Alle Inhalte der Website an einer Stelle.
 * Gianni (oder wer die Seite pflegt) ändert hier Texte, Preise, Angebote und Fotos –
 * ohne eine Komponente anfassen zu müssen.
 *
 * WICHTIG: Preise und Öffnungszeiten stammen vom bisherigen Webauftritt.
 * Sie müssen vor der Veröffentlichung bestätigt werden. Danach
 * `DRAFT_MODE` auf `false` setzen – dann verschwinden alle Entwurfs-Hinweise.
 */
export const DRAFT_MODE = true;

export const SITE = {
  name: "Gianni's Pasta-Bar",
  url: 'https://www.giannis-pastabar.de',
  claim: 'Ein Stück Italien. Mitten in Berlin.',
  description:
    'Frische, hausgemachte Pasta, italienische Klassiker und Feinkost seit 2004 an der Schönhauser Allee in Berlin-Mitte. Mittagstisch Mo–Fr, Catering und Tischreservierung.',
  since: 2004,
};

export const CONTACT = {
  street: 'Schönhauser Allee 186a',
  zip: '10119',
  city: 'Berlin',
  district: 'Berlin-Mitte',
  phoneDisplay: '030 44 32 38 30',
  phoneHref: '+493044323830',
  email: 'info@giannis-pastabar.de',
  mapsQuery: "Gianni's Pasta-Bar, Schönhauser Allee 186a, 10119 Berlin",
};

/** Öffnungszeiten (bisheriger Webauftritt – bitte bestätigen). 0 = Sonntag. */
export const HOURS = {
  days: [1, 2, 3, 4, 5, 6],
  open: '08:00',
  close: '22:00',
  kitchenClose: '21:30',
  lines: [
    { label: 'Montag – Samstag', value: '08:00 – 22:00 Uhr' },
    { label: 'Küche', value: 'bis 21:30 Uhr' },
    { label: 'Sonntag', value: 'geschlossen' },
  ],
  confirmed: false,
};

/**
 * Fotos – benannte Plätze. Lege eine Datei mit genau diesem Namen in /public/images ab
 * (z. B. public/images/01-hero-pasta.jpg) und baue neu: Das Foto erscheint automatisch.
 * Solange die Datei fehlt, zeigt die Seite einen eleganten Platzhalter mit Nummer und Dateiname.
 * `stock: true` setzen, wenn es ein Archivbild ist – dann wird es als „Beispielbild“ gekennzeichnet.
 */
export type PhotoSlot = { no: string; file: string; label: string; alt: string; hint?: string; stock?: boolean };
export const PHOTOS = {
  hero: { no: '01', file: '01-hero-pasta.jpg', label: 'Pasta-Nahaufnahme', alt: 'Frische Pasta mit Tomaten, Basilikum und Parmesan', hint: 'Querformat · mind. 2400 × 1400 px' },
  carbonara: { no: '02', file: '02-gericht-carbonara.jpg', label: 'Pasta alla Carbonara', alt: 'Pasta alla Carbonara', hint: '4:3 · mind. 1200 px' },
  pesto: { no: '03', file: '03-gericht-pesto.jpg', label: 'Pasta mit Basilikumpesto', alt: 'Pasta mit Basilikumpesto', hint: '4:3 · mind. 1200 px' },
  wildschwein: { no: '04', file: '04-gericht-wildschwein.jpg', label: 'Pasta mit Wildschweinragout', alt: 'Pasta mit Wildschweinragout', hint: '4:3 · mind. 1200 px' },
  weekly: { no: '05', file: '05-angebot-woche.jpg', label: 'Gericht der Woche', alt: 'Empfehlung der Woche', hint: '4:3 · wird wöchentlich getauscht' },
  catering: { no: '06', file: '06-angebot-catering.jpg', label: 'Gedeckte Tafel / Catering', alt: 'Gedeckte Tafel für eine Feier' },
  gianni: { no: '07', file: '07-gianni-theke.jpg', label: 'Gianni an der Theke', alt: 'Gianni an der Theke seiner Pasta-Bar', hint: 'Hochformat · mind. 1200 × 1500 px' },
  regal: { no: '08', file: '08-feinkost-regal.jpg', label: 'Feinkost-Regal', alt: 'Regal mit italienischer Feinkost' },
  table: { no: '17', file: '17-reservierung-tisch.jpg', label: 'Gedeckter Tisch / Atmosphäre', alt: 'Gedeckter Tisch in der Pasta-Bar' },
  fkWein: { no: '18', file: '18-feinkost-wein.jpg', label: 'Italienische Weine', alt: 'Auswahl italienischer Weine im Regal', hint: 'Hochformat · mind. 1200 × 1500 px' },
  fkTortellini: { no: '19', file: '19-feinkost-tortellini.jpg', label: 'Frische Tortellini', alt: 'Frische gefüllte Tortellini' },
  fkPesto: { no: '20', file: '20-feinkost-pesto.jpg', label: 'Pesto', alt: 'Gläser mit Pesto' },
  fkPasta: { no: '21', file: '21-feinkost-pasta.jpg', label: 'Frische Pasta', alt: 'Frische Pasta zum Mitnehmen' },
  fkKekse: { no: '22', file: '22-feinkost-kekse.jpg', label: 'Italienische Kekse', alt: 'Italienische Kekse und Biscotti' },
} satisfies Record<string, PhotoSlot>;

export const GALLERY: (PhotoSlot & { h: number })[] = [
  { no: '09', file: '09-galerie-pasta.jpg', label: 'Pasta-Nahaufnahme', alt: 'Pasta in Nahaufnahme', h: 380 },
  { no: '10', file: '10-galerie-zutaten.jpg', label: 'Frische Zutaten', alt: 'Frische Zutaten', h: 240 },
  { no: '11', file: '11-galerie-innenraum.jpg', label: 'Innenraum', alt: 'Innenraum der Pasta-Bar', h: 250 },
  { no: '12', file: '12-galerie-gaeste.jpg', label: 'Gäste beim Essen', alt: 'Gäste beim Essen', h: 370 },
  { no: '13', file: '13-galerie-spezialitaeten.jpg', label: 'Spezialitäten', alt: 'Italienische Spezialitäten', h: 240 },
  { no: '14', file: '14-galerie-zubereitung.jpg', label: 'Zubereitung', alt: 'Pasta wird zubereitet', h: 380 },
  { no: '15', file: '15-galerie-dessert.jpg', label: 'Tiramisu / Desserts', alt: 'Tiramisu', h: 370 },
  { no: '16', file: '16-galerie-wein.jpg', label: 'Italienische Weine', alt: 'Italienische Weine im Regal', h: 250 },
];

export type Dish = {
  name: string;
  description?: string;
  price: number | null; // in Euro
  priceNote?: string; // z. B. "ab" oder "nach Gewicht"
  photo?: keyof typeof PHOTOS;
};
export type Category = { id: string; title: string; intro: string; dishes: Dish[] };

/** Speisekarte – von den Kreidetafeln im Restaurant übernommen (Fotos vom 19.12.2026).
 *  price: null = Preis auf dem Foto nicht lesbar → vor Veröffentlichung ergänzen. */
export const MENU: Category[] = [
  {
    id: 'vorspeisen',
    title: 'Vorspeisen & Salate',
    intro: 'Zum Teilen oder als leichter Start.',
    dishes: [
      { name: 'Gemischter Salat', price: 6.5 },
      { name: 'Gemischter Salat mit Käse', price: 7.9 },
      { name: 'Gemischter Salat mit Thunfisch', price: 7.9 },
      { name: 'Gemischter Salat mit Hähnchenbrust', price: 8.9 },
      { name: 'Insalata Fantasia', description: 'Mit Antipasti', price: 8.9 },
      { name: 'Mozzarella Caprese', description: 'Mit Büffelmozzarella 11,90 €', price: 8.9 },
      { name: 'Pulpo-Salat', price: 12.9 },
      { name: 'Vitello tonnato', price: 12.9 },
      { name: 'Bresaola-Carpaccio', description: 'Mit Parmesan und schwarzem Trüffel', price: 19.9 },
      { name: 'Vorspeisen aus der Vitrine', description: 'Fragen Sie nach der Auswahl des Tages', price: null },
    ],
  },
  {
    id: 'suppen',
    title: 'Suppen',
    intro: 'Hausgemacht und wärmend.',
    dishes: [
      { name: 'Tomatensuppe', price: 6.9 },
      { name: 'Stracciatella', description: 'Hühnersuppe mit Ei', price: 6.9 },
    ],
  },
  {
    id: 'pasta',
    title: 'Pasta',
    intro: 'Frisch zubereitet – die Klassiker der italienischen Küche.',
    dishes: [
      { name: 'Pasta al Pomodoro', description: 'Tomatensauce', price: 13.5 },
      { name: 'Pasta all’Arrabbiata', description: 'Scharf', price: 13.5 },
      { name: 'Spaghetti Aglio e Oglio', description: 'Scharf', price: 13.5 },
      { name: 'Pasta al Gorgonzola', price: 14.5 },
      { name: 'Pasta mit Spinat, Champignons und Trüffelöl', price: 14.5 },
      { name: 'Pasta alla Carbonara', price: 14.5, photo: 'carbonara' },
      { name: 'Pasta alla Bolognese', price: 14.5 },
      { name: 'Tortellini mit Schinken und Sahne', price: 14.5 },
      { name: 'Fusilli mit Filetspitzen', price: 14.5 },
      { name: 'Pasta mit Wildschweinragout', price: 14.5, photo: 'wildschwein' },
      { name: 'Pasta mit Pesto Basilikum', price: 15.5, photo: 'pesto' },
    ],
  },
  {
    id: 'tagesgerichte',
    title: 'Tagesspezialitäten',
    intro: 'Besondere Gerichte von unserer Tafel.',
    dishes: [
      { name: 'Gnocchi mit Zitrone, Rucola und Parmesan', price: 15.9 },
      { name: 'Lasagna Bolognese', price: 15.5 },
      { name: 'Ravioli mit Butter und Salbei', price: 17 },
      { name: 'Spaghetti alla Bottarga', description: 'Mit getrocknetem Rogen der Meeräsche', price: 17 },
      { name: 'Taglierini mit Trüffel', price: 21.5 },
      { name: 'Taglierini mit weißem Trüffel', price: 35.9 },
    ],
  },
  {
    id: 'ciabatta',
    title: 'Ciabatta',
    intro: 'Frisch belegt – für die schnelle Pause oder zum Mitnehmen.',
    dishes: [
      { name: 'Ciabatta Bufalina', description: 'Schinken, Mozzarella, Rucola', price: 4.9 },
      { name: 'Ciabatta Pasta Bar', description: 'Rosmarinschinken und Thunfischcreme', price: 4.9 },
      { name: 'Ciabatta Caprese', description: 'Frische Tomaten, Mozzarella', price: 4.9 },
      { name: 'Ciabatta Mediterranea', description: 'Frische Tomaten und Pecorino', price: 4.9 },
      { name: 'Ciabatta Bel Paese', description: 'Salami, Käse und Chili', price: 4.9 },
      { name: 'Ciabatta Bologna', description: 'Mortadella, Mozzarella und getrocknete Tomaten', price: 4.9 },
    ],
  },
  {
    id: 'desserts',
    title: 'Desserts',
    intro: 'Der süße Abschluss.',
    dishes: [
      { name: 'Tiramisu', price: 6.5 },
      { name: 'Crema Catalana', price: 6.5 },
      { name: 'Panna cotta', description: 'Mit Waldbeerensauce', price: 6.5 },
    ],
  },
  {
    id: 'getraenke',
    title: 'Getränke',
    intro: 'Italienische Weine, Espresso und mehr – Gianni berät Sie gern.',
    dishes: [],
  },
];

/** Angebote – frei editierbar. Keine erfundenen Rabatte. */
export const OFFERS = {
  lunch: {
    kicker: 'Mittagsangebot · 12–17 Uhr',
    title: 'Deine Pasta-Pause',
    text: 'Jede Pasta von unserer Karte – mit einem Getränk nach Wahl.',
    prices: [
      { label: 'Pasta + Getränk', price: 12.5, badge: '' },
      { label: 'Pasta + 0,1 l Wein', price: 15.5, badge: 'Jubiläumsangebot' },
    ],
    choicesTitle: 'Getränke zur Wahl',
    choices: ['Cola', 'Wasser', 'Apfelschorle', 'Alkoholfreie Getränke', 'Im Jubiläumsangebot: 0,1 l Wein'],
  },
  weekly: {
    badge: 'Empfehlung der Woche',
    title: 'Taglierini mit Trüffel',
    text: 'Feine Bandnudeln mit Trüffel – eines unserer besonderen Gerichte. Gianni wählt jede Woche eine neue Empfehlung.',
    price: 21.5 as number | null,
  },
  occasions: {
    kicker: 'Besondere Anlässe',
    title: 'Gemeinsam genießen',
    text: 'Geburtstag, Firmenfeier oder Familienessen: Wir bereiten Pasta, Antipasti und Desserts für Ihre Gäste zu – im Restaurant oder als Catering.',
    cta: 'Jetzt anfragen',
  },
};

export const FEATURES = [
  { icon: 'utensils', title: 'Italienische Küche', text: 'Klassiker nach traditionellen Rezepten' },
  { icon: 'wheat', title: 'Frische Pasta', text: 'Täglich hausgemacht' },
  { icon: 'users', title: 'Für jeden Anlass', text: 'Mittagspause, Abendessen, Feier' },
  { icon: 'heart', title: 'Gastfreundschaft seit 2004', text: 'Mitten in Berlin' },
] as const;

/** Feinkost – Produkte laut bisherigem Webauftritt (keine Preise veröffentlicht). */
export const FEINKOST = {
  intro: 'In unseren Regalen finden Sie original italienische Lebensmittel – zum Mitnehmen nach Hause oder als Geschenk. Beim Wein berät Gianni Sie gern persönlich.',
  products: [
    { photo: 'fkWein' as const, title: 'Italienische Weine', text: 'Eine große Auswahl – Gianni empfiehlt Ihnen den passenden Wein.', big: true },
    { photo: 'fkTortellini', title: 'Frische Tortellini', text: 'Gefüllt und frisch – für die Pasta zu Hause.' },
    { photo: 'fkPesto', title: 'Pesto', text: 'Italienisches Pesto für Ihre eigene Küche.' },
    { photo: 'fkPasta', title: 'Frische Pasta', text: 'Hausgemachte Nudeln zum Mitnehmen.' },
    { photo: 'fkKekse', title: 'Italienische Kekse', text: 'Biscotti und Gebäck – zum Kaffee oder als Mitbringsel.' },
  ] as { photo: keyof typeof PHOTOS; title: string; text: string; big?: boolean }[],
  services: ['Alle Gerichte auch außer Haus', 'Catering für jeden Anlass', 'Persönliche Weinberatung'],
};

export const NAV = [
  { href: '#start', label: 'Startseite' },
  { href: '#speisekarte', label: 'Speisekarte' },
  { href: '#angebote', label: 'Angebote' },
  { href: '#feinkost', label: 'Feinkost' },
  { href: '#ueber-uns', label: 'Über uns' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#bewertungen', label: 'Bewertungen' },
  { href: '#kontakt', label: 'Kontakt' },
];

export const LINKS = {
  directions: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT.mapsQuery)}`,
  mapEmbed: `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapsQuery)}&output=embed`,
  reviews: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`,
  writeReview: '', // wird unten aus GOOGLE.placeId gesetzt
};

/** Google-Bewertungen.
 *  placeId: Google Place ID des Restaurants (beginnt mit "ChIJ…") – aktiviert den Button „Bewertung schreiben“.
 *  reviews: echte Google-Bewertungen, von Hand übernommen (nur echte Texte, Namen und Sterne). */
export const GOOGLE = {
  placeId: '',
  /** Google-Maps-ID (CID) des Eintrags „Pastabar Gianni Gillone“ – für den Link zu Google Maps. */
  cid: '9322110725758097067',
  /** Echte Google-Rezensionen, Text unverändert übernommen (bei Google gekürzte Texte enden mit „…“).
   *  rating: null = Sterne noch nicht übernommen → werden dann nicht angezeigt. */
  reviews: [
    {
      author: 'Sasha D.',
      rating: 5,
      text: 'Pastabar has won me as a regular customer, their carbonara is one of the most delicious I’ve had in my life, it’s a true and authentic flavor from Italy, very simple yet very tasy',
    },
    {
      author: 'Will S.',
      rating: 5,
      text: 'Experiencing the authentic taste of Italy in Berlin is tricky for most people who know the subtle differences and unique ingredients which go into creating authentic Italian food, however Gianni Gillone go the extra mile to deliver quality …',
      url: 'https://www.google.com/maps/contrib/102631514242843829744/reviews',
    },
    {
      author: 'Max V.',
      rating: 4,
      text: 'Nice little pasta place, cheerful lunch options.',
    },
    {
      author: 'Nell B.',
      rating: 4,
      text: "Oh yes. It's too hard to find good pasta in Berlin, but this place delivers the goods. Very friendly staff & cosy places to sit too. I anticipate it being a regular go to...",
      url: 'https://www.google.com/maps/contrib/110622451394311830521/reviews',
    },
    {
      author: 'Kateryna K.',
      rating: 5,
      text: 'Love this place! Simple, delicious meals and sides. Always go with olives, wine, salad, and everyone has their main dish - always a …',
      url: 'https://www.google.com/maps/contrib/104467474033662118833/reviews',
    },
    {
      author: 'Darshan G.',
      rating: 5,
      text: 'Great food, good and quick service and decent prices. The restaurant also has enough seating space and a nice ambient. …',
      url: 'https://www.google.com/maps/contrib/115497462222119505569/reviews',
    },
  ] as { author: string; rating: number | null; text: string; date?: string; url?: string }[],
};

export const euro = (n: number) =>
  new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(n);

/** Über uns – Fakten aus dem Buchporträt über Gianni Gillone (vom Kunden bereitgestellt), eigene Formulierung. */
export const STORY = {
  title: 'Von Sardinien nach Berlin.\nSeit 2004 in Mitte.',
  lead: 'Eine kleine, feine Auswahl frischer Pasta – und dazu der passende Wein, persönlich vom Chef empfohlen.',
  paragraphs: [
    'Gianni Gillone stammt aus Ulassai, einem Dorf auf Sardinien. Dort lernte er Anfang der 1980er-Jahre das Kochen und die Vielfalt der sardischen Küche kennen. Seine erste Stelle fand er in der Bar „Su Bulliciu“ in seinem Heimatort.',
    'Ab 1987 verbrachte er die Winter in Berlin und die Sommer auf Sardinien. 1991 blieb er ganz: zuerst als Koch im Restaurant „Anselmo“ in Charlottenburg, ab Ende 1994 als Küchenchef und Teilhaber im „Ana e Bruno“.',
    'Im Oktober 2004 eröffnete er seine eigene Pasta-Bar in Berlin-Mitte, nur ein paar Schritte von der Volksbühne entfernt: schlichtes Holzmobiliar, eine Fensterfront in Orange und Grün, Regale voller italienischer Lebensmittel und Weine vom einfachen Chianti bis zum Amarone.',
  ],
  timeline: [
    { year: '1980er', text: 'Ausbildung zum Koch auf Sardinien' },
    { year: '1987', text: 'Erste Winter in Berlin' },
    { year: '1991', text: 'Koch im „Anselmo“, Charlottenburg' },
    { year: '1994', text: 'Küchenchef & Teilhaber im „Ana e Bruno“' },
    { year: '2004', text: 'Eröffnung der eigenen Pasta-Bar' },
  ],
};

if (GOOGLE.placeId) {
  LINKS.reviews = `https://www.google.com/maps/place/?q=place_id:${GOOGLE.placeId}`;
  LINKS.writeReview = `https://search.google.com/local/writereview?placeid=${GOOGLE.placeId}`;
} else {
  // Ohne Place ID: Eintrag in Google Maps öffnen – dort gibt es den Button „Rezension schreiben“.
  LINKS.reviews = `https://maps.google.com/?cid=${GOOGLE.cid}`;
  LINKS.writeReview = LINKS.reviews;
}
