import fs from 'node:fs';
import path from 'node:path';

const SITE = {
  name: 'Haus & Garten Praxis',
  tagline: 'Unabhängige Ratgeber für Haus, Garten, Balkonkraftwerk & DIY (DE/AT/CH)',
  url: 'https://haus-garten-praxis.pages.dev',
  email: 'chonei.contato@gmail.com',
  ga4Id: 'G-7LH784QQ0X',
  adsenseId: 'ca-pub-9496112845527598',
  gscMeta: 'ykKJG_ia--MXlgVjE9WdEIVYh3yw3YnrN5ENlqCPX0E',
  bingMeta: '088DE7E39F115B8D192E6809D85F0D91',
  pinterestMeta: 'a6828acd65335c6022b7104037225c99',
  indexNowKey: '4f8a2c9e1b7d3a6f5e0c8d2a9b4e7f1c',
  updatedAt: new Date().toISOString().split('T')[0],
};

const PRODUCTS = [
  {
    id: '743877',
    slug: 'balkonkraftwerk-leicht-gemacht-ebook-rechner',
    name: 'Balkonkraftwerk leicht gemacht – E-Book mit Rechner',
    category: 'Energie & Solar',
    format: 'E-Book + Ertragsrechner + 4 Musterbriefe',
    audience: 'Mieter & Eigentümer (DACH)',
    highlight: '800W Regeln & Amortisationsrechner',
    promolink: 'https://www.checkout-ds24.com/redir/743877/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5657835/image/product/F82RDJQL.png',
    summary: '10-seitiges E-Book zu Regeln für Balkonkraftwerke bis 800 Watt, Anmeldung, Zähler, Rechten von Mietern und Eigentümern sowie Ertrag und Amortisation inklusive Rechner.',
    pros: ['Aktuelle 800-Watt-Regelung verständlich erklärt', 'Inklusive Ertrags- & Amortisationsrechner', '4 fertige Musterbriefe für Vermieter/WEG'],
    considerations: ['Digitaler Leitfaden ohne Hardware-Lieferung', 'Regionale Netzbetreiber-Details ggf. zusätzlich prüfen'],
  },
  {
    id: '767824',
    slug: 'pv-wirtschaftlichkeitsrechner-excel',
    name: 'PV-Wirtschaftlichkeitsrechner Excel',
    category: 'Energie & Solar',
    format: 'Excel-Kalkulationstool (25-Jahre-Cashflow)',
    audience: 'Hausbesitzer & PV-Planer',
    highlight: 'Vergleich von bis zu 3 PV-Angeboten',
    promolink: 'https://www.checkout-ds24.com/redir/767824/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_6004936/image/product/VS7ZEFRR.png',
    summary: 'Deutschsprachige Excel-Vorlage zum Vergleich von bis zu drei Photovoltaik-Angeboten inklusive Batteriespeicher, Eigenverbrauch, Einspeisung, ROI und 25-Jahres-Cashflow.',
    pros: ['Vergleicht 3 Solaranlagen-Angebote objektiv', 'Berücksichtigt Speicher, Eigenverbrauch & ROI', '25-Jahres-Cashflow-Analyse'],
    considerations: ['Setzt Excel oder kompatible Tabellenkalkulation voraus', 'Ergebnisse hängen von eingegebenen Stromtarifen ab'],
  },
  {
    id: '697092',
    slug: 'ratgeber-pv-und-waermepumpe',
    name: 'Der Ratgeber für PV und Wärmepumpe',
    category: 'Energie & Solar',
    format: 'Digitaler Kaufratgeber + Checklisten',
    audience: 'Eigenheimbesitzer in der Sanierung',
    highlight: '10 Kaufkriterien & Förder-Tabellen',
    promolink: 'https://www.checkout-ds24.com/redir/697092/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5583852/image/product/SJ47AXTB.jpg',
    summary: 'Herstellerunabhängiger Kaufratgeber zur energetischen Sanierung mit Photovoltaik und Wärmepumpe inklusive 10 Kaufkriterien, Förder-Tabellen und Checklisten.',
    pros: ['Herstellerunabhängige Orientierung vor dem Kauf', 'Kombination aus PV-Anlage und Wärmepumpe', 'Praktische Checklisten für Angebotsgespräche'],
    considerations: ['Ersetzt keine Vor-Ort-Heizlastberechnung durch Fachbetrieb', 'Förderprogramme regelmäßig auf aktuellem Stand prüfen'],
  },
  {
    id: '732572',
    slug: 'stromkosten-runter-ohne-verzicht',
    name: 'Stromkosten runter – ohne Verzicht',
    category: 'Energie & Solar',
    format: 'Digitaler Praxisratgeber (Sofort-Download)',
    audience: 'Mieter & Eigenheimbesitzer',
    highlight: 'Sofort umsetzbare Sparstrategien',
    promolink: 'https://www.checkout-ds24.com/redir/732572/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5705470/image/product/RDBPVO0G.png',
    summary: 'Praxisratgeber für deutschsprachige Eigenheimbesitzer und Mieter mit sofort umsetzbaren Strategien zur Reduzierung des monatlichen Stromverbrauchs im Alltag.',
    pros: ['Ohne teure Umbaumaßnahmen umsetzbar', 'Für Mietwohnungen und Häuser geeignet', 'Sofortiger digitaler Download'],
    considerations: ['Fokus auf Verbrauchsoptimierung statt Hardware-Bau', 'Einsparung variiert je nach Haushaltsgröße'],
  },
  {
    id: '528498',
    slug: 'biogas-im-garten-bauanleitung',
    name: 'Biogas im Garten - Bauanleitung für Selbstversorger',
    category: 'Garten & Selbstversorgung',
    format: 'E-Book-Bauanleitung',
    audience: 'Selbstversorger & Gartenbesitzer',
    highlight: 'Biogas aus Küchen- & Gartenabfällen',
    promolink: 'https://geheimnisfreieenergie.de/biogas-dig/#aff=EduardoRodrigues',
    image: 'https://www.digistore24-app.com/pb/img/merchant_645461/image/product/7WHARHK7.jpg',
    summary: 'E-Book-Bauanleitung für Selbstversorger zum Bau einer eigenen Garten-Biogasanlage zur Erzeugung von Biogas aus Küchenresten und Gartenabfällen.',
    pros: ['Nutzt vorhandene organische Garten- und Küchenreste', 'Schrittweise Selbstbau-Erklärung', 'Unabhängiger Einstieg in Kreislaufenergie'],
    considerations: ['Erfordert handwerkliches Geschick und Platz im Garten', 'Lokale Sicherheits- und Bauvorschriften beachten'],
  },
  {
    id: '380867',
    slug: 'beetplan-das-nachwachsende-beet',
    name: 'Beetplan „Das Nachwachsende Beet“',
    category: 'Garten & Selbstversorgung',
    format: '20-seitiges PDF mit 5 Beetplänen',
    audience: 'Gemüsegärtner & Hochbeet-Fans',
    highlight: '17 Gemüsesorten auf 1,2 m x 6 m',
    promolink: 'https://www.digistore24.com/redir/380867/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_490208/image/product/JMA6XXDL.jpg',
    summary: 'Digitaler Garten-Beetplan mit 5 maßstabsgetreuen Beetplänen für eine Fläche von 1,2 m x 6 m, der 17 Gemüsesorten, Blumen und eine Gründüngung kombiniert.',
    pros: ['Maßstabsgetreue Pflanzpläne für die ganze Saison', 'Optimierte Mischkultur mit 17 Gemüsesorten', 'Sofort ausdruckbares PDF'],
    considerations: ['Auf 1,2 m x 6 m Beetmaß ausgelegt (ggf. anpassbar)', 'Saatgut und Jungpflanzen separat nötig'],
  },
  {
    id: '668980',
    slug: 'praxisguide-nuetzlinge-chemiefrei',
    name: 'Praxisguide Nützlinge - chemiefrei in Garten u. Haus',
    category: 'Garten & Selbstversorgung',
    format: '74-seitiges E-Book',
    audience: 'Naturgärtner & Haushalte',
    highlight: 'Biologische Schädlingsbekämpfung',
    promolink: 'https://www.digistore24.com/redir/668980/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1427155/image/product/NUV5SBLB.jpg',
    summary: '74-seitiges E-Book einer Pflanzenbau-Expertin zur biologischen, chemiefreien Schädlingsbekämpfung mit Nützlingen im Garten, bei Zimmerpflanzen und im Haushalt.',
    pros: ['100% chemiefreie Methoden für Garten & Wohnung', 'Deckt auch Zimmerpflanzen und Motten-Stopp ab', 'Praxiswissen einer Pflanzenbau-Expertin'],
    considerations: ['Nützlinge müssen je nach Befall separat bestellt werden', 'Digitales E-Book ohne gedrucktes Buch'],
  },
  {
    id: '738285',
    slug: 'vom-beet-ins-vorratsregal-ernte-verarbeiten',
    name: 'Vom Beet ins Vorratsregal – Einfach Haltbar',
    category: 'Garten & Selbstversorgung',
    format: '10 Erklärvideos + 27-S. Kursbuch + Arbeitsheft',
    audience: 'Garten- & Hochbeetbesitzer',
    highlight: '5 Praxisprojekte zur Haltbarmachung',
    promolink: 'https://www.digistore24.com/redir/738285/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_1833505/image/product/P0HBJHOI.png',
    summary: 'Digitaler Selbstlernkurs zur Ernteverarbeitung mit 10 Erklärvideos, Kursbuch und Arbeitsheft zu Einfrieren, Blanchieren, Einlegen, Einkochen und Trocknen.',
    pros: ['Kombiniert Videos, Kursbuch und Arbeitsheft', 'Deckt alle 5 klassischen Haltbarkeitsmethoden ab', 'Ideal für reiche Sommer- und Herbsternten'],
    considerations: ['Einmachgläser/Dörrgerät je nach Methode nötig', 'Reiner Online-Selbstlernkurs'],
  },
  {
    id: '147941',
    slug: 'das-ebook-zur-oberfraese',
    name: 'Das E-Book zur Oberfräse',
    category: 'Werkstatt & DIY',
    format: 'Werkstatt-E-Book',
    audience: 'Heimwerker & Holzwerker',
    highlight: 'Sichere Bedienung & Frästechniken',
    promolink: 'https://www.digistore24.com/redir/147941/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_173221/image/product/3YAFTIZ8.jpg',
    summary: 'Werkstatt- und Heimwerker-E-Book von Konstantin Winter zur richtigen Bedienung, sicheren Anwendung und Pflege der Oberfräse für hochwertige Holzprojekte.',
    pros: ['Verständliche Einführung in ein anspruchsvolles Werkzeug', 'Starker Fokus auf Arbeitssicherheit & Pflege', 'Praxisnah für Möbel- und Holzbau'],
    considerations: ['Text- und Bild-E-Book ohne Videokurs', 'Oberfräse und Fräser nicht enthalten'],
  },
  {
    id: '325096',
    slug: 'bauanleitung-vw-caddy-kombibett',
    name: 'Bauanleitung - VW Caddy Kombibett',
    category: 'Werkstatt & DIY',
    format: 'Schritt-für-Schritt-Bauanleitung (E-Book)',
    audience: 'Camper & DIY-Handwerker',
    highlight: 'Mit Maßen & Baumarkt-Zuschnittliste',
    promolink: 'https://www.digistore24.com/redir/325096/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_522196/image/product/78ANPK0G.jpg',
    summary: 'Schritt-für-Schritt-Bauanleitung für ein ausziehbares VW-Caddy-Kombibett mit allen Maßen, Materialien und Baumarkt-Holzzuschnitten.',
    pros: ['Exakte Maße und Baumarkt-Zuschnittliste', 'Platzsparend im Kofferraum verstaubar', 'Deutlich günstiger als fertige Camping-Module'],
    considerations: ['Speziell für VW Caddy konzipiert', 'Materialkosten im Baumarkt fallen zusätzlich an'],
  },
  {
    id: '721184',
    slug: 'kuechen-planungshilfe-checkliste',
    name: 'Küchen Planungshilfe | Gutsmann Checkliste',
    category: 'Haus & Wohnen',
    format: 'Planungs-Checkliste + Erklärvideos',
    audience: 'Bauherren & Küchenkäufer',
    highlight: 'Budget-, Raum- & Angebotsprüfung',
    promolink: 'https://www.checkout-ds24.com/redir/721184/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_5829130/image/product/4J78HPBZ.png',
    summary: 'Schritt-für-Schritt-Checkliste für die Küchenplanung von Budget, Raum und Anforderungen bis zur Angebots- und Bestellprüfung inklusive direkt verlinkter Erklärvideos.',
    pros: ['Verhindert teure Planungsfehler vor Vertragsabschluss', 'Inklusive verlinkter Erklärvideos', 'Strukturierte Angebots- und Bestellkontrolle'],
    considerations: ['Ersetzt kein Aufmaß vor Ort durch das Küchenstudio', 'Digitales Planungsdokument'],
  },
  {
    id: '193615',
    slug: 'overlock-masterkurs',
    name: 'Overlock Masterkurs',
    category: 'Kreativ & Handwerk',
    format: '22 Video-Lektionen + PDF-E-Books',
    audience: 'Nähbegeisterte & Einsteiger',
    highlight: 'Fadenspannung & Nahtprobleme lösen',
    promolink: 'https://www.digistore24.com/redir/193615/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_2239/image/product/SO16KU7A.png',
    summary: 'Onlinekurs rund um die Overlock-Nähmaschine und die Behebung typischer Overlock-Probleme mit 22 Video-Lektionen sowie begleitenden PDF-E-Books.',
    pros: ['Hilft gezielt bei typischen Fadenspannungs-Problemen', '22 praxisnahe Video-Lektionen', 'Begleitende PDF-E-Books zum Nachschlagen'],
    considerations: ['Eigene Overlock-Maschine erforderlich', 'Keine physischen Schnittmuster im Paket'],
  },
  {
    id: '353359',
    slug: '1x1-floristik-querbeet-fuer-einsteiger',
    name: '1x1 Floristik - Querbeet für Einsteiger',
    category: 'Haus & Wohnen',
    format: 'Videokurs-Paket (5 Werkstücke)',
    audience: 'Deko- & Blumenfreunde',
    highlight: 'Spiraltechnik, Kranz & Gesteck',
    promolink: 'https://www.digistore24.com/redir/353359/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_698252/image/product/12F3I0L2.png',
    summary: 'Videokurs-Paket für Einsteiger mit 5 floristischen Werkstücken: Straußbinden in klassischer Spiraltechnik, dekoratives Gesteck, Kranz, Kugel und Herz.',
    pros: ['5 komplette floristische Werkstücke Schritt für Schritt', 'Leicht verständlich für absolute Anfänger', 'Zeitlich flexibel als Online-Videokurs'],
    considerations: ['Schnittblumen und Steckmasse separat besorgen', 'Kein Live-Feedback vor Ort'],
  },
  {
    id: '191879',
    slug: 'grosser-handlettering-online-kurs',
    name: 'Großer Handlettering Online Kurs',
    category: 'Kreativ & Handwerk',
    format: '55 Lektionen + PDF-Übungsblätter',
    audience: 'Kreativ-Einsteiger & Hobbykünstler',
    highlight: 'Inklusive Style-Picker & Community',
    promolink: 'https://www.digistore24.com/redir/191879/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_51807/image/product/UXSMM2TC.jpg',
    summary: 'Online-Workshop zum Erlernen von Handlettering vom ersten Strich bis zum finalen Foto in 55 Lektionen und Videos inklusive PDF-Übungsblättern und Community.',
    pros: ['Sehr umfangreich mit 55 Video-Lektionen', 'Druckbare PDF-Übungsblätter & Raster inklusive', 'Private Community zum Austausch'],
    considerations: ['Stifte und Papier müssen separat vorhanden sein', 'Erfordert regelmäßiges Üben'],
  },
  {
    id: '408366',
    slug: 'aquarell-online-kurs',
    name: 'Aquarell Online Kurs',
    category: 'Kreativ & Handwerk',
    format: '34 Lektionen in 8 Modulen + Vorlagen',
    audience: 'Aquarell-Einsteiger',
    highlight: 'Druckvorlagen & Farbangaben inklusive',
    promolink: 'https://www.digistore24.com/redir/408366/EduardoRodrigues/',
    image: 'https://www.digistore24-app.com/pb/img/merchant_51807/image/product/37M3FOCF.jpg',
    summary: 'Aquarell-Online-Grundkurs für Einsteiger mit 34 Lektionen in 8 Modulen inklusive Druckvorlagen, Farbangaben, Materialwissen und Basistechniken.',
    pros: ['Strukturierter Aufbau in 8 Modulen', 'Mit Druckvorlagen und konkreten Farbangaben', 'Ideal für entspannten Einstieg ohne Vorkenntnisse'],
    considerations: ['Aquarellfarben, Pinsel und Papier nicht enthalten', 'Reiner Onlinekurs'],
  },
];

const VS_PAIRS = [
  [0, 1],
  [0, 2],
  [1, 2],
  [5, 6],
  [5, 7],
  [8, 9],
  [11, 13],
].map(([i, j]) => ({
  a: PRODUCTS[i],
  b: PRODUCTS[j],
  slug: `vergleich-${PRODUCTS[i].slug.split('-')[0]}-vs-${PRODUCTS[j].slug.split('-')[0]}-${i}${j}`,
}));

const outDir = path.join(process.cwd(), 'dist');
fs.mkdirSync(outDir, { recursive: true });

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const css = `:root{
  --color-bg:#f8fafc;
  --color-surface:#ffffff;
  --color-text:#0f172a;
  --color-muted:#475569;
  --color-primary:#15803d;
  --color-primary-dark:#14532d;
  --color-secondary:#0f172a;
  --color-accent:#eab308;
  --color-highlight:#f0fdf4;
  --color-border:#e2e8f0;
  --ease-out-snappy:cubic-bezier(0.165,0.84,0.44,1);
}
@view-transition{navigation:auto}
html{scroll-behavior:smooth}
*{box-sizing:border-box}
body{margin:0;font-family:'Inter',system-ui,sans-serif;background:var(--color-bg);color:var(--color-text);line-height:1.65;-webkit-font-smoothing:antialiased}
#ux-read-bar{position:fixed;top:0;left:0;width:100%;height:3px;background:linear-gradient(90deg,#15803d,#eab308);transform-origin:0 50%;transform:scaleX(0);will-change:transform;z-index:9999;pointer-events:none}
.container{max-width:1120px;margin:0 auto;padding:0 20px}
.site-header{background:var(--color-secondary);color:#fff;position:sticky;top:0;z-index:50;border-bottom:3px solid var(--color-accent)}
.header-inner{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;gap:14px;flex-wrap:wrap}
.brand{font-weight:800;font-size:1.3rem;color:#fff;text-decoration:none}.brand span{color:var(--color-accent)}
.nav{display:flex;gap:16px;flex-wrap:wrap}.nav a{color:#e2e8f0;text-decoration:none;font-weight:600;font-size:.9rem}.nav a:hover{color:var(--color-accent)}
.hero-split{display:grid;grid-template-columns:1.35fr 1fr;gap:20px;margin:22px 0;align-items:stretch}
.hero-main{background:linear-gradient(135deg,#14532d,#0f172a);color:#fff;border-radius:14px;padding:28px;display:flex;flex-direction:column;justify-content:space-between}
.hero-main h1{margin:8px 0 12px;font-size:clamp(1.5rem,2.7vw,2.15rem);line-height:1.18}
.hero-picks{display:grid;gap:12px}
.pick-card{background:var(--color-surface);border:1px solid var(--color-border);border-left:4px solid var(--color-primary);border-radius:10px;padding:14px 16px}
.badge{display:inline-block;background:var(--color-accent);color:#0f172a;font-size:.74rem;font-weight:800;padding:4px 10px;border-radius:999px;text-transform:uppercase;letter-spacing:.4px}
.card{background:var(--color-surface);border:1px solid var(--color-border);border-radius:12px;padding:20px;margin:18px 0;box-shadow:0 2px 8px rgba(15,23,42,.04)}
.table-wrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:.92rem}
th,td{padding:11px 12px;border-bottom:1px solid var(--color-border);text-align:left;vertical-align:middle}
th{background:#f1f5f9;color:var(--color-secondary);font-weight:700}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(265px,1fr));gap:18px;margin:18px 0}
.prod-card{background:var(--color-surface);border:1px solid var(--color-border);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;justify-content:space-between;transition:transform .2s var(--ease-out-snappy),box-shadow .2s var(--ease-out-snappy)}
.prod-card:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(15,23,42,.08)}
.prod-img{width:100%;height:190px;object-fit:contain;background:#f8fafc;padding:12px}
.prod-body{padding:16px;display:flex;flex-direction:column;gap:8px;flex:1}
.btn{display:inline-block;background:var(--color-primary);color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none;font-weight:700;font-size:.9rem;border:0;cursor:pointer;text-align:center;transition:transform .18s var(--ease-out-snappy),opacity .18s var(--ease-out-snappy)}
.btn:hover{background:var(--color-primary-dark)}
.btn:active{transform:scale(0.98) !important}
.btn-accent{background:var(--color-accent);color:#0f172a}.btn-accent:hover{background:#ca8a04;color:#fff}
.verdict-box{background:var(--color-highlight);border:1px solid #bbf7d0;border-left:5px solid var(--color-primary);border-radius:10px;padding:16px 18px;margin:16px 0}
.pros-cons{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:16px;margin:16px 0}
.finder-box{background:linear-gradient(135deg,#f0fdf4,#fefce8);border:1px solid #bbf7d0;border-radius:12px;padding:20px;margin:20px 0}
.finder-controls{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}
.finder-controls select{padding:10px 12px;border-radius:8px;border:1px solid #cbd5e1;font-size:.95rem;background:#fff}
.sticky-cta{display:none}
.site-footer{background:var(--color-secondary);color:#cbd5e1;margin-top:42px;padding:28px 0;font-size:.9rem}
.footer-inner{display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px}
.footer-links{display:flex;gap:14px;flex-wrap:wrap}.footer-links a{color:#e2e8f0;text-decoration:none}
#ux-top-btn{position:fixed;right:16px;bottom:74px;width:40px;height:40px;border-radius:999px;border:2px solid #fff;background:#0f172a;color:#fff;font-size:1.05rem;font-weight:800;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.22);opacity:0;transform:translateY(10px);pointer-events:none;z-index:990;transition:transform .2s var(--ease-out-snappy),opacity .2s var(--ease-out-snappy)}
#ux-top-btn.is-visible{opacity:1;transform:translateY(0);pointer-events:auto}
@media(max-width:820px){.hero-split{grid-template-columns:1fr}}
@media(max-width:768px){body{padding-bottom:66px}.sticky-cta{display:flex;position:fixed;bottom:0;left:0;right:0;background:var(--color-secondary);padding:10px 16px;justify-content:space-between;align-items:center;z-index:50;border-top:2px solid var(--color-accent)}}`;

fs.writeFileSync(path.join(outDir, 'styles.css'), css);

const layout = (title, desc, canonicalPath, bodyHtml, extraHead = '') => `<!DOCTYPE html>
<html lang="de-DE">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="${canonicalPath === '/404.html' ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large'}">
  <meta name="google-site-verification" content="${esc(SITE.gscMeta)}">
  <meta name="msvalidate.01" content="${esc(SITE.bingMeta)}">
  <meta name="p:domain_verify" content="${esc(SITE.pinterestMeta)}">
  <link rel="canonical" href="${esc(SITE.url)}${canonicalPath}">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="shortcut icon" href="/favicon.svg">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(SITE.url)}${canonicalPath}">
  <meta property="og:locale" content="de_DE">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/styles.css">
  <script type="speculationrules">{"prefetch":[{"where":{"href_matches":"/*"},"eagerness":"moderate"}]}</script>
  ${extraHead}
  <script async src="https://www.googletagmanager.com/gtag/js?id=${esc(SITE.ga4Id)}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${esc(SITE.ga4Id)}');</script>
</head>
<body>
  <div id="ux-read-bar" aria-hidden="true"></div>
  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand">Haus &amp; Garten <span>Praxis</span></a>
      <nav class="nav">
        <a href="/">Übersicht</a>
        <a href="/#finder">Projekt-Finder</a>
        <a href="/#vergleiche">Vergleiche</a>
        <a href="/#ratgeber">Ratgeber</a>
        <a href="/about">Über uns</a>
      </nav>
    </div>
  </header>
  <main class="container">${bodyHtml}</main>
  <button type="button" id="ux-top-btn" aria-label="Nach oben" title="Nach oben" onclick="window.scrollTo({top:0,behavior:'smooth'})">&uarr;</button>
  <footer class="site-footer">
    <div class="container footer-inner">
      <div><strong>${esc(SITE.name)}</strong> — ${esc(SITE.tagline)}<br><small>Transparenzhinweis: Einige Links sind Affiliate-Links (Digistore24). Für Sie entstehen keine Mehrkosten.</small></div>
      <div class="footer-links">
        <a href="/about">Über uns</a>
        <a href="/privacy">Datenschutz</a>
        <a href="/terms">Nutzungsbedingungen</a>
        <a href="/affiliate-disclosure">Affiliate-Hinweis</a>
        <a href="/contact">Kontakt</a>
      </div>
    </div>
  </footer>
  <script>
    (function(){
      var rb=document.getElementById('ux-read-bar'),tb=document.getElementById('ux-top-btn'),tk=false;
      function onScroll(){
        var sy=window.scrollY||window.pageYOffset||0;
        var mx=Math.max(1,(document.documentElement.scrollHeight||1)-window.innerHeight);
        if(rb) rb.style.transform='scaleX('+Math.min(1,Math.max(0,sy/mx)).toFixed(4)+')';
        if(tb){if(sy>460)tb.classList.add('is-visible');else tb.classList.remove('is-visible');}
        tk=false;
      }
      window.addEventListener('scroll',function(){if(!tk){tk=true;window.requestAnimationFrame(onScroll);}},{passive:true});
      var pf={};
      function pre(a){
        if(!a||!a.href||a.origin!==window.location.origin||a.pathname===window.location.pathname||pf[a.href])return;
        pf[a.href]=1;var l=document.createElement('link');l.rel='prefetch';l.href=a.href;document.head.appendChild(l);
      }
      document.addEventListener('pointerenter',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},true);
      document.addEventListener('touchstart',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href^="/"]'):null;if(a)pre(a);},{passive:true});
    })();
  </script>
</body>
</html>`;

const articles = fs.existsSync('articles.json') ? JSON.parse(fs.readFileSync('articles.json', 'utf8')) : [];
const urls = ['/', '/about', '/privacy', '/terms', '/affiliate-disclosure', '/contact'];

const quickTableRows = PRODUCTS.slice(0, 8)
  .map(
    (p) => `<tr>
      <td><a href="/${p.slug}" style="font-weight:700;color:var(--color-primary);text-decoration:none;">${esc(p.name)}</a></td>
      <td>${esc(p.category)}</td>
      <td>${esc(p.format)}</td>
      <td>${esc(p.audience)}</td>
      <td><a class="btn" style="padding:6px 12px;font-size:.82rem;" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Offizielle Seite &rarr;</a></td>
    </tr>`
  )
  .join('');

const finderJson = JSON.stringify(
  PRODUCTS.map((p) => ({
    name: p.name,
    slug: p.slug,
    category: p.category,
    audience: p.audience,
    highlight: p.highlight,
  }))
);

const homeBody = `
  <section class="hero-split">
    <div class="hero-main">
      <div>
        <span class="badge">DACH Praxisportal &bull; 2026</span>
        <h1>Haus, Garten, Balkonkraftwerk &amp; DIY: Klare Praxis-Ratgeber</h1>
        <p style="color:#e2e8f0;max-width:60ch;">Vergleichen Sie geprüfte digitale Anleitungen, Excel-Rechner und Onlinekurse für Energie im Eigenheim, Selbstversorgung im Garten, Werkstatt und Kreativprojekte.</p>
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px;">
        <a class="btn btn-accent" href="#finder">Projekt-Finder starten &rarr;</a>
        <a class="btn" style="background:rgba(255,255,255,.15);" href="#katalog">Alle ${PRODUCTS.length} Ratgeber ansehen</a>
      </div>
    </div>
    <div class="hero-picks">
      <div class="pick-card"><strong>☀️ Balkonkraftwerk &amp; PV-Rechner</strong><br><small>800W-Regeln, Wirtschaftlichkeit und Wärmepumpen-Check für Eigenheim und Miete.</small></div>
      <div class="pick-card"><strong>🌱 Garten, Beetplan &amp; Nützlinge</strong><br><small>Chemiefreie Pflege, Mischkultur-Pläne und Haltbarmachung der eigenen Ernte.</small></div>
      <div class="pick-card"><strong>🛠️ Werkstatt, Küche &amp; Kreativ</strong><br><small>Oberfräse, Camper-Ausbau, Küchenplanung, Overlock, Floristik und Handlettering.</small></div>
    </div>
  </section>

  <section class="card">
    <h2 style="margin-top:0;">Schnellvergleich (Top-Empfehlungen nach Bereich)</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>Ratgeber / Kurs</th><th>Kategorie</th><th>Format</th><th>Geeignet für</th><th>Aktion</th></tr></thead>
        <tbody>${quickTableRows}</tbody>
      </table>
    </div>
  </section>

  <section class="finder-box" id="finder">
    <h2 style="margin-top:0;color:var(--color-secondary);">🔍 Interaktiver Projekt-Finder</h2>
    <p style="margin:0 0 8px;">Wählen Sie Ihren Themenbereich, um passende Anleitungen und Rechner zu filtern:</p>
    <div class="finder-controls">
      <select id="finderCat" onchange="runDeFinder()">
        <option value="all">Alle Bereiche (${PRODUCTS.length})</option>
        <option value="Energie & Solar">Energie &amp; Solar</option>
        <option value="Garten & Selbstversorgung">Garten &amp; Selbstversorgung</option>
        <option value="Werkstatt & DIY">Werkstatt &amp; DIY</option>
        <option value="Haus & Wohnen">Haus &amp; Wohnen</option>
        <option value="Kreativ & Handwerk">Kreativ &amp; Handwerk</option>
      </select>
    </div>
    <div id="finderOut" class="grid"></div>
  </section>
  <script>
    var _P=${finderJson};
    function runDeFinder(){
      var c=document.getElementById('finderCat').value;
      var list=_P.filter(function(x){return c==='all'||x.category===c;});
      document.getElementById('finderOut').innerHTML=list.slice(0,6).map(function(x){
        return '<div class="card" style="margin:0;"><strong>'+x.name+'</strong><br><small style="color:#64748b;">'+x.category+' • '+x.audience+'</small><p style="margin:8px 0;font-size:.88rem;">'+x.highlight+'</p><a class="btn" style="padding:7px 12px;font-size:.82rem;" href="/'+x.slug+'">Details ansehen &rarr;</a></div>';
      }).join('');
    }
    runDeFinder();
  </script>

  <section id="katalog">
    <h2>Alle ${PRODUCTS.length} Praxis-Ratgeber &amp; Kurse</h2>
    <div class="grid">
      ${PRODUCTS.map(
        (p) => `<article class="prod-card">
          <img class="prod-img" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">
          <div class="prod-body">
            <small style="color:var(--color-primary);font-weight:700;">${esc(p.category)}</small>
            <h3 style="margin:0;font-size:1.03rem;">${esc(p.name)}</h3>
            <p style="margin:0;font-size:.88rem;color:var(--color-muted);">${esc(p.summary)}</p>
            <div style="display:flex;gap:8px;margin-top:auto;padding-top:10px;">
              <a class="btn" style="flex:1;padding:9px 10px;font-size:.84rem;" href="/${p.slug}">Analyse</a>
              <a class="btn btn-accent" style="flex:1;padding:9px 10px;font-size:.84rem;" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Offiziell &rarr;</a>
            </div>
          </div>
        </article>`
      ).join('')}
    </div>
  </section>

  <section class="card" id="vergleiche">
    <h2 style="margin-top:0;">Direkte Produktvergleiche (A vs. B)</h2>
    <ul>
      ${VS_PAIRS.map((v) => `<li><a href="/${v.slug}">${esc(v.a.name)} vs. ${esc(v.b.name)}</a></li>`).join('')}
    </ul>
  </section>

  <section class="card" id="ratgeber">
    <h2 style="margin-top:0;">Aktuelle Praxis-Artikel</h2>
    <ul>
      ${articles.map((a) => `<li><a href="/${a.slug}">${esc(a.title)}</a> <small style="color:var(--color-muted);">(${esc(a.publishedAt)})</small></li>`).join('')}
    </ul>
  </section>
`;

fs.writeFileSync(path.join(outDir, 'index.html'), layout(`${SITE.name} — Haus, Garten, Solar & DIY Ratgeber (DE/AT/CH)`, SITE.tagline, '/', homeBody));

for (const p of PRODUCTS) {
  urls.push(`/${p.slug}`);
  const schemaProduct = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.summary,
    image: p.image,
    category: p.category,
    url: `${SITE.url}/${p.slug}`,
  };
  const schemaBc = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Startseite', item: `${SITE.url}/` },
      { '@type': 'ListItem', position: 2, name: p.name, item: `${SITE.url}/${p.slug}` },
    ],
  };
  const schemaFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Für wen eignet sich ${p.name}?`,
        acceptedAnswer: { '@type': 'Answer', text: `${p.name} richtet sich an ${p.audience} im Format ${p.format}.` },
      },
      {
        '@type': 'Question',
        name: `Wo finde ich aktuelle Konditionen für ${p.name}?`,
        acceptedAnswer: { '@type': 'Answer', text: 'Aktuelle Konditionen, Lieferumfang und Widerrufsbedingungen prüfen Sie direkt auf der verlinkten offiziellen Anbieterseite.' },
      },
    ],
  };
  const body = `
    <p style="margin-top:16px;"><a href="/">&larr; Zurück zu ${esc(SITE.name)}</a></p>
    <article class="card">
      <small style="color:var(--color-primary);font-weight:700;">${esc(p.category)} &bull; ${esc(p.format)}</small>
      <h1 style="margin:6px 0 12px;">${esc(p.name)} — Unabhängige Übersicht</h1>
      <img src="${esc(p.image)}" alt="${esc(p.name)}" style="max-width:320px;width:100%;height:auto;border-radius:10px;background:#f8fafc;padding:10px;">
      <div class="verdict-box">
        <strong>Kurzfazit:</strong> ${esc(p.summary)} Besonders passend für <strong>${esc(p.audience)}</strong>.
      </div>
      <div class="pros-cons">
        <div class="card" style="margin:0;"><h3>Stärken</h3><ul>${p.pros.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
        <div class="card" style="margin:0;"><h3>Wichtige Hinweise</h3><ul>${p.considerations.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>
      </div>
      <h2>Technische Übersicht</h2>
      <table>
        <tbody>
          <tr><th>Produkt-ID</th><td>${esc(p.id)}</td></tr>
          <tr><th>Kategorie</th><td>${esc(p.category)}</td></tr>
          <tr><th>Format</th><td>${esc(p.format)}</td></tr>
          <tr><th>Zielgruppe</th><td>${esc(p.audience)}</td></tr>
          <tr><th>Schwerpunkt</th><td>${esc(p.highlight)}</td></tr>
        </tbody>
      </table>
      <p style="margin-top:18px;"><a class="btn btn-accent" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Zur offiziellen Seite von ${esc(p.name)} &rarr;</a></p>
    </article>
    <div class="sticky-cta">
      <strong style="color:#fff;font-size:.88rem;">${esc(p.name)}</strong>
      <a class="btn btn-accent" style="padding:8px 14px;font-size:.84rem;" href="${esc(p.promolink)}" rel="nofollow sponsored noopener" target="_blank">Offizielle Seite &rarr;</a>
    </div>
  `;
  const headScripts = `<script type="application/ld+json">${JSON.stringify(schemaProduct)}</script><script type="application/ld+json">${JSON.stringify(schemaBc)}</script><script type="application/ld+json">${JSON.stringify(schemaFaq)}</script>`;
  fs.writeFileSync(path.join(outDir, `${p.slug}.html`), layout(`${p.name} | ${SITE.name}`, p.summary, `/${p.slug}`, body, headScripts));
}

for (const v of VS_PAIRS) {
  urls.push(`/${v.slug}`);
  const body = `
    <p style="margin-top:16px;"><a href="/">&larr; Zurück zu ${esc(SITE.name)}</a></p>
    <article class="card">
      <h1>${esc(v.a.name)} vs. ${esc(v.b.name)}</h1>
      <p>Direkter Vergleich beider Formate, Zielgruppen und Einsatzbereiche im DACH-Raum.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Merkmal</th><th>${esc(v.a.name)}</th><th>${esc(v.b.name)}</th></tr></thead>
          <tbody>
            <tr><th>Kategorie</th><td>${esc(v.a.category)}</td><td>${esc(v.b.category)}</td></tr>
            <tr><th>Format</th><td>${esc(v.a.format)}</td><td>${esc(v.b.format)}</td></tr>
            <tr><th>Geeignet für</th><td>${esc(v.a.audience)}</td><td>${esc(v.b.audience)}</td></tr>
            <tr><th>Schwerpunkt</th><td>${esc(v.a.highlight)}</td><td>${esc(v.b.highlight)}</td></tr>
            <tr><th>Offizieller Link</th><td><a class="btn" href="${esc(v.a.promolink)}" rel="nofollow sponsored noopener" target="_blank">${esc(v.a.name)} &rarr;</a></td><td><a class="btn btn-accent" href="${esc(v.b.promolink)}" rel="nofollow sponsored noopener" target="_blank">${esc(v.b.name)} &rarr;</a></td></tr>
          </tbody>
        </table>
      </div>
    </article>
  `;
  fs.writeFileSync(path.join(outDir, `${v.slug}.html`), layout(`${v.a.name} vs ${v.b.name} | ${SITE.name}`, `Vergleich: ${v.a.name} und ${v.b.name}.`, `/${v.slug}`, body));
}

for (const a of articles) {
  urls.push(`/${a.slug}`);
  fs.writeFileSync(path.join(outDir, `${a.slug}.html`), layout(`${a.title} | ${SITE.name}`, a.description, `/${a.slug}`, `<p style="margin-top:16px;"><a href="/">&larr; Zurück zu ${esc(SITE.name)}</a></p><article class="card"><h1>${esc(a.title)}</h1><p><small>Veröffentlicht am ${esc(a.publishedAt)}</small></p>${a.html}</article>`));
}

const staticPages = [
  { slug: 'about', title: `Über ${SITE.name}`, body: `<h1>Über ${esc(SITE.name)}</h1><p>${esc(SITE.name)} veröffentlicht unabhängige Übersichten zu Balkonkraftwerken, Photovoltaik, Gartenplanung, Werkstatt-Projekten und Kreativkursen im deutschsprachigen Raum.</p>` },
  { slug: 'privacy', title: `Datenschutz | ${SITE.name}`, body: `<h1>Datenschutzerklärung</h1><p>Wir nutzen Google Analytics 4 (${esc(SITE.ga4Id)}) zur anonymisierten Reichweitenmessung und verkaufen keine personenbezogenen Daten.</p>` },
  { slug: 'terms', title: `Nutzungsbedingungen | ${SITE.name}`, body: `<h1>Nutzungsbedingungen</h1><p>Alle Inhalte dienen ausschließlich der allgemeinen Information. Prüfen Sie Preise, lokale Vorschriften und Widerrufsbedingungen direkt beim Anbieter.</p>` },
  { slug: 'affiliate-disclosure', title: `Affiliate-Hinweis | ${SITE.name}`, body: `<h1>Affiliate-Transparenz</h1><p>${esc(SITE.name)} nimmt am Partnerprogramm von Digistore24 teil. Bei Käufen über markierte Links erhalten wir ggf. eine Provision ohne Mehrkosten für Sie.</p>` },
  { slug: 'contact', title: `Kontakt | ${SITE.name}`, body: `<h1>Kontakt</h1><p>Fragen oder Hinweise: <strong>${esc(SITE.email)}</strong></p>` },
  { slug: '404', title: `Seite nicht gefunden | ${SITE.name}`, body: `<h1>Seite nicht gefunden</h1><p><a class="btn" href="/">Zur Startseite &rarr;</a></p>` },
];
for (const sp of staticPages) {
  fs.writeFileSync(path.join(outDir, `${sp.slug}.html`), layout(sp.title, sp.title, `/${sp.slug === '404' ? '404.html' : sp.slug}`, `<article class="card">${sp.body}</article>`));
}

fs.writeFileSync(path.join(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(SITE.url)}${u}</loc><lastmod>${SITE.updatedAt}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(outDir, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(outDir, 'favicon.svg'), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFE600"/><stop offset="100%" stop-color="#39FF14"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="#09090B"/><rect x="3" y="3" width="58" height="58" rx="11" fill="none" stroke="url(#g)" stroke-width="4"/><text x="32" y="42" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="28" fill="url(#g)">HG</text></svg>\n');
fs.writeFileSync(path.join(outDir, `${SITE.indexNowKey}.txt`), `${SITE.indexNowKey}\n`);
fs.writeFileSync(path.join(outDir, 'ads.txt'), `google.com, ${SITE.adsenseId.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n`);
fs.writeFileSync(path.join(outDir, 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>${esc(SITE.name)}</title><link>${esc(SITE.url)}/</link><description>${esc(SITE.tagline)}</description><language>de-de</language></channel></rss>\n`);

console.log(`Haus & Garten Praxis (DE/EUR) generated (${urls.length} URLs, ${VS_PAIRS.length} A vs B pages)!`);
