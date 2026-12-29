import fs from 'fs';
import path from 'path';

const ORIGIN = 'https://www.salaryaftertaxglobal.com';
const TODAY = new Date().toISOString().split('T')[0];

const WAVE_1_LOCALES = ['en', 'es', 'de', 'fr', 'pt', 'hi'];
const WAVE_2_LOCALES = ['it', 'nl', 'ja', 'ko', 'pl', 'tr'];
const WAVE_3_LOCALES = ['ar', 'sv', 'nb', 'da', 'fi', 'cs'];
const WAVE_4_LOCALES = ['id', 'ms', 'th', 'vi', 'ro', 'hu'];
const WAVE_5_LOCALES = ['zh', 'bn', 'ur', 'tl', 'el', 'uk'];
const WAVE_6_LOCALES = ['fa', 'he', 'sw', 'ta', 'te', 'mr', 'gu', 'bg', 'sk', 'hr'];
const ALL_LOCALES = [...WAVE_1_LOCALES, ...WAVE_2_LOCALES, ...WAVE_3_LOCALES, ...WAVE_4_LOCALES, ...WAVE_5_LOCALES, ...WAVE_6_LOCALES];
const NON_DEFAULT_LOCALES = ALL_LOCALES.filter((l) => l !== 'en');
const HREFLANG_MAP = { zh: 'zh-Hans' };

const DATA_PATH = path.resolve(process.cwd(), 'src', 'data', 'programmaticSalaries.json');
const data = JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));

function localizedPath(basePath, locale) {
  if (locale === 'en') return basePath;
  if (basePath === '/') return `/${locale}/`;
  return `/${locale}${basePath}`;
}

function buildAlternates(basePath) {
  const alts = ALL_LOCALES.map((loc) => ({
    hreflang: HREFLANG_MAP[loc] || loc,
    href: `${ORIGIN}${localizedPath(basePath, loc)}`,
  }));
  alts.push({
    hreflang: 'x-default',
    href: `${ORIGIN}${localizedPath(basePath, 'en')}`,
  });
  return alts;
}

const entries = [];

// Helper to register a route across a locale subset with full 40-locale hreflang alternates
function addCluster(basePath, priority, changefreq, locales = WAVE_1_LOCALES) {
  const alternates = buildAlternates(basePath);
  for (const loc of locales) {
    entries.push({
      loc: `${ORIGIN}${localizedPath(basePath, loc)}`,
      priority: loc === 'en' ? priority : String(Math.max(0.5, Number(priority) - 0.05).toFixed(2)),
      changefreq,
      alternates,
    });
  }
}

// 1. Core global pages across all 40 locales (Waves 1-6)
addCluster('/', '1.0', 'weekly', ALL_LOCALES);
addCluster('/compare', '0.9', 'weekly', ALL_LOCALES);
addCluster('/reverse-calculator', '0.9', 'weekly', ALL_LOCALES);

// 1b. Trust, policy & methodology pages (AdSense & E-E-A-T essentials)
const TRUST_PAGES = ['/about', '/methodology', '/privacy-policy', '/terms', '/contact'];
for (const trustPath of TRUST_PAGES) {
  entries.push({
    loc: `${ORIGIN}${trustPath}`,
    priority: trustPath === '/methodology' || trustPath === '/about' ? '0.6' : '0.4',
    changefreq: 'yearly',
    alternates: [],
  });
}

// 2. All 40 country hubs across all 40 locales + full EN salary brackets + top 6 salaries per country across Wave 1 locales
const TOP_SALARIES_PER_COUNTRY = 6;
for (const [country, salaries] of Object.entries(data.salariesByCountry)) {
  addCluster(`/${country}-salary-after-tax`, '0.9', 'monthly', ALL_LOCALES);

  // Pick evenly spaced popular salary tiers for localized subdirectories (stays well under 5,000 URLs)
  const topSet = new Set();
  const midIdx = Math.floor(salaries.length / 2);
  const candidates = [
    salaries[Math.min(1, salaries.length - 1)],
    salaries[Math.max(0, midIdx - 2)],
    salaries[midIdx],
    salaries[Math.min(salaries.length - 1, midIdx + 2)],
    salaries[Math.max(0, salaries.length - 3)],
    salaries[salaries.length - 1],
  ].filter((v) => v !== undefined);
  for (const c of candidates) {
    if (topSet.size < TOP_SALARIES_PER_COUNTRY) topSet.add(c);
  }
  for (const s of salaries) {
    if (topSet.size >= TOP_SALARIES_PER_COUNTRY) break;
    topSet.add(s);
  }

  for (const amount of salaries) {
    const basePath = `/${country}/${amount}-after-tax`;
    if (topSet.has(amount)) {
      addCluster(basePath, '0.8', 'monthly');
    } else {
      entries.push({
        loc: `${ORIGIN}${basePath}`,
        priority: '0.8',
        changefreq: 'monthly',
        alternates: buildAlternates(basePath),
      });
    }
  }
}

// 3. State / Province / Canton regional routes (EN primary with full hreflang alternates)
for (const group of data.regionalRoutes || []) {
  for (const region of group.regions) {
    for (const amount of group.salaries) {
      const basePath = `/${group.country}/${region.slug}/${amount}-after-tax`;
      entries.push({
        loc: `${ORIGIN}${basePath}`,
        priority: '0.75',
        changefreq: 'monthly',
        alternates: buildAlternates(basePath),
      });
    }
  }
}

// 4. Major city salary routes across remaining countries (EN primary with hreflang alternates)
for (const group of data.cityHubRoutes || []) {
  for (const citySlug of group.cities) {
    for (const amount of group.salaries) {
      const basePath = `/${group.country}/${citySlug}/${amount}-after-tax`;
      entries.push({
        loc: `${ORIGIN}${basePath}`,
        priority: '0.7',
        changefreq: 'monthly',
        alternates: buildAlternates(basePath),
      });
    }
  }
}

// Deduplicate
const seen = new Set();
const uniqueUrls = entries.filter((u) => {
  if (seen.has(u.loc)) return false;
  seen.add(u.loc);
  return true;
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...uniqueUrls.map((u) => {
    const altXml = u.alternates
      .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
      .join('\n');
    return altXml
      ? `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
${altXml}
  </url>`
      : `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`;
  }),
  '</urlset>',
  '',
].join('\n');

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf-8');
console.log(
  `Generated public/sitemap.xml with ${uniqueUrls.length} canonical URLs across ${ALL_LOCALES.length} locales (en + ${NON_DEFAULT_LOCALES.join(', ')}).`
);
