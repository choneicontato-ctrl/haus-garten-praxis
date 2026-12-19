import fs from 'node:fs';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.log('GEMINI_API_KEY not set; skipping article generation.');
  process.exit(0);
}

const articlesPath = 'articles.json';
const articles = fs.existsSync(articlesPath) ? JSON.parse(fs.readFileSync(articlesPath, 'utf8')) : [];
const existingSlugs = new Set(articles.map((a) => a.slug));
const existingTitles = articles.map((a) => a.title).filter(Boolean);

const PRIORITY_TOPICS = [
  { slug: 'balkonkraftwerk-800w-regeln-deutschland-2026', title: 'Balkonkraftwerk 800W in Deutschland: Regeln, Anmeldung & Ertrag im Überblick' },
  { slug: 'hochbeet-mischkultur-gemuese-ganzes-jahr', title: 'Hochbeet richtig bepflanzen: Mischkultur-Plan für eine reiche Ernte' },
  { slug: 'nuetzlinge-im-garten-statt-chemie-einsetzen', title: 'Nützlinge im Garten: Blattläuse und Schädlinge natürlich bekämpfen' },
  { slug: 'oberfraese-fuer-einsteiger-sicherheit-und-fraeser', title: 'Oberfräse für Einsteiger: Die wichtigsten Fräser und Sicherheitsregeln' },
  { slug: 'photovoltaik-und-waermepumpe-kombinieren', title: 'Photovoltaik mit Wärmepumpe kombinieren: Worauf Hausbesitzer achten sollten' },
  { slug: 'kuechenplanung-checkliste-fehler-vermeiden', title: 'Küchenplanung ohne teure Fehler: Die wichtigsten Prüfpunkte vor dem Kauf' },
];

const SUBTOPICS = [
  'Balkonkraftwerk Ausrichtung', 'Stromspeicher Wirtschaftlichkeit', 'Regenwasser im Garten nutzen',
  'Ernte haltbar machen', 'Overlock Fadenspannung einstellen', 'Camper Ausbau Holz',
  'Aquarell Papier und Pinsel', 'Stromfresser im Haushalt finden'
];
const ANGLES = [
  'Praxis-Checkliste für Einsteiger', 'Häufige Fehler vermeiden', 'Material- und Kostenvergleich',
  'Schritt-für-Schritt-Vorbereitung', 'Pflege und Wartung über das Jahr'
];

let nextTopic = PRIORITY_TOPICS.find((t) => !existingSlugs.has(t.slug));
if (!nextTopic) {
  outer: for (const s of SUBTOPICS) {
    for (const a of ANGLES) {
      const slug = `${s}-${a}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (!existingSlugs.has(slug)) {
        nextTopic = { slug, title: `${s}: ${a}` };
        break outer;
      }
    }
  }
}

const RETRYABLE = new Set([429, 500, 502, 503, 504]);
async function fetchGeminiWithRetry(url, options, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(url, options);
      if (res.ok) return res;
      if (!RETRYABLE.has(res.status)) return null;
    } catch (_) {}
    if (attempt < maxRetries) await new Promise((r) => setTimeout(r, 5000 * (2 ** attempt)));
  }
  return null;
}

const prompt = nextTopic
  ? `Schreibe einen sachlichen, hilfreichen Praxis-Artikel auf Deutsch für "Haus & Garten Praxis" (DACH) zum Thema: "${nextTopic.title}".
Regeln: Keine erfundenen Preise, keine erfundenen Bewertungssterne.
Gib NUR valides JSON mit den Feldern: "title", "description" (max 155 Zeichen), "html" (sauberes HTML mit <h2>, <p>, <ul><li>).`
  : `Erfinde ein NEUES, nützliches Thema für Haus, Garten, Solar oder DIY auf Deutsch (nicht in dieser Liste: ${existingTitles.slice(-40).join(' | ')}).
Gib NUR valides JSON mit: "slug", "title", "description" (max 155 Zeichen), "html" (sauberes HTML mit <h2>, <p>, <ul><li>).`;

const res = await fetchGeminiWithRetry(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${apiKey}`,
  {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' },
    }),
  }
);

if (!res) process.exit(0);
try {
  const data = await res.json();
  const parsed = JSON.parse(data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}');
  const slug = nextTopic?.slug || String(parsed.slug || '').toLowerCase().replace(/[^a-z0-9-]+/g, '-');
  if (!slug || !parsed.title || !parsed.html || existingSlugs.has(slug)) process.exit(0);
  articles.unshift({
    slug,
    title: parsed.title,
    description: parsed.description || parsed.title,
    html: parsed.html,
    publishedAt: new Date().toISOString().split('T')[0],
  });
  fs.writeFileSync(articlesPath, JSON.stringify(articles, null, 2));
  console.log('Generated DE article:', slug);
} catch (_) {
  process.exit(0);
}
