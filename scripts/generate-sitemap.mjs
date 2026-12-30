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
const ALL_LOCALES = [
  ...WAVE_1_LOCALES,
  ...WAVE_2_LOCALES,
  ...WAVE_3_LOCALES,
  ...WAVE_4_LOCALES,
  ...WAVE_5_LOCALES,
  ...WAVE_6_LOCALES,
];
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

function addClusterTo(target, basePath, priority, changefreq, locales = WAVE_1_LOCALES) {
  const alternates = buildAlternates(basePath);
  for (const loc of locales) {
    target.push({
      loc: `${ORIGIN}${localizedPath(basePath, loc)}`,
      priority: loc === 'en' ? priority : String(Math.max(0.5, Number(priority) - 0.05).toFixed(2)),
      changefreq,
      alternates,
    });
  }
}

function dedupe(list, globalSeen) {
  return list.filter((u) => {
    if (globalSeen.has(u.loc)) return false;
    globalSeen.add(u.loc);
    return true;
  });
}

function renderUrlset(urls, includeHreflang = true) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    includeHreflang
      ? '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
      : '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => {
      const altXml =
        includeHreflang && u.alternates.length > 0
          ? u.alternates
              .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`)
              .join('\n')
          : '';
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
}

const coreEntries = [];
const countryEntries = [];
const salaryEntries = [];
const regionalEntries = [];

// 1. Core global pages across all 40 locales (Waves 1-6)
addClusterTo(coreEntries, '/', '1.0', 'weekly', ALL_LOCALES);
addClusterTo(coreEntries, '/compare', '0.9', 'weekly', ALL_LOCALES);
addClusterTo(coreEntries, '/reverse-calculator', '0.9', 'weekly', ALL_LOCALES);

// 1b. Trust, policy, methodology & pillar guides pages (E-E-A-T essentials)
const TRUST_PAGES = [
  { path: '/guides', priority: '0.8', changefreq: 'monthly' },
  { path: '/editorial-policy', priority: '0.6', changefreq: 'yearly' },
  { path: '/methodology', priority: '0.6', changefreq: 'yearly' },
  { path: '/about', priority: '0.6', changefreq: 'yearly' },
  { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
  { path: '/terms', priority: '0.4', changefreq: 'yearly' },
  { path: '/contact', priority: '0.4', changefreq: 'yearly' },
];
for (const trust of TRUST_PAGES) {
  coreEntries.push({
    loc: `${ORIGIN}${trust.path}`,
    priority: trust.priority,
    changefreq: trust.changefreq,
    alternates: [],
  });
}

// 2. All 40 country hubs across all 40 locales + salary tiers
const TOP_SALARIES_PER_COUNTRY = 6;
for (const [country, salaries] of Object.entries(data.salariesByCountry)) {
  addClusterTo(countryEntries, `/${country}-salary-after-tax`, '0.9', 'monthly', ALL_LOCALES);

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
      addClusterTo(salaryEntries, basePath, '0.8', 'monthly', WAVE_1_LOCALES);
    } else {
      salaryEntries.push({
        loc: `${ORIGIN}${basePath}`,
        priority: '0.8',
        changefreq: 'monthly',
        alternates: buildAlternates(basePath),
      });
    }
  }
}

// 3. State / Province / Canton regional routes
for (const group of data.regionalRoutes || []) {
  for (const region of group.regions) {
    for (const amount of group.salaries) {
      const basePath = `/${group.country}/${region.slug}/${amount}-after-tax`;
      regionalEntries.push({
        loc: `${ORIGIN}${basePath}`,
        priority: '0.75',
        changefreq: 'monthly',
        alternates: buildAlternates(basePath),
      });
    }
  }
}

// 4. Major city salary routes
for (const group of data.cityHubRoutes || []) {
  for (const citySlug of group.cities) {
    for (const amount of group.salaries) {
      const basePath = `/${group.country}/${citySlug}/${amount}-after-tax`;
      regionalEntries.push({
        loc: `${ORIGIN}${basePath}`,
        priority: '0.7',
        changefreq: 'monthly',
        alternates: buildAlternates(basePath),
      });
    }
  }
}

// Global deduplication across all child sitemaps
const globalSeen = new Set();
const coreUnique = dedupe(coreEntries, globalSeen);
const countriesUnique = dedupe(countryEntries, globalSeen);
const salariesUnique = dedupe(salaryEntries, globalSeen);
const regionalUnique = dedupe(regionalEntries, globalSeen);

const publicDir = path.resolve(process.cwd(), 'public');
const sitemapsDir = path.join(publicDir, 'sitemaps');
fs.mkdirSync(sitemapsDir, { recursive: true });

// Keep child sitemaps lean and crawl-friendly; full hreflang clusters live in <head> on every page
const childFiles = [
  { name: 'core.xml', urls: coreUnique, includeHreflang: true },
  { name: 'countries.xml', urls: countriesUnique, includeHreflang: false },
  { name: 'salaries.xml', urls: salariesUnique, includeHreflang: false },
  { name: 'regional.xml', urls: regionalUnique, includeHreflang: false },
];

for (const child of childFiles) {
  const xml = renderUrlset(child.urls, child.includeHreflang);
  fs.writeFileSync(path.join(sitemapsDir, child.name), xml, 'utf-8');
}

const indexXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...childFiles.map(
    (child) => `  <sitemap>
    <loc>${ORIGIN}/sitemaps/${child.name}</loc>
    <lastmod>${TODAY}</lastmod>
  </sitemap>`
  ),
  '</sitemapindex>',
  '',
].join('\n');

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), indexXml, 'utf-8');

const totalUrls = globalSeen.size;
console.log(
  `Generated public/sitemap.xml index + ${childFiles.length} child sitemaps (${totalUrls} canonical URLs across ${ALL_LOCALES.length} locales: en + ${NON_DEFAULT_LOCALES.join(', ')}).`
);
for (const child of childFiles) {
  const bytes = fs.statSync(path.join(sitemapsDir, child.name)).size;
  console.log(`  - public/sitemaps/${child.name}: ${child.urls.length} URLs (${(bytes / 1024).toFixed(1)} KB)`);
}
