import fs from 'fs';
import path from 'path';

const ORIGIN = 'https://www.salaryaftertaxglobal.com';
const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');

const errors = [];
const warnings = [];
const checks = [];

function checkFile(relPath, required = true) {
  const full = path.join(ROOT, relPath);
  if (fs.existsSync(full)) {
    const size = fs.statSync(full).size;
    checks.push(`OK: ${relPath} (${(size / 1024).toFixed(1)} KB)`);
    return fs.readFileSync(full, 'utf-8');
  }
  if (required) errors.push(`Missing required file: ${relPath}`);
  else warnings.push(`Missing optional file: ${relPath}`);
  return null;
}

// 1. Static SEO, Crawl & Trust Files
const robots = checkFile('public/robots.txt');
if (robots && !robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) {
  errors.push('public/robots.txt is missing canonical Sitemap directive.');
}
const ads = checkFile('public/ads.txt');
if (ads && !ads.includes('pub-9048615701580913')) {
  errors.push('public/ads.txt does not contain expected publisher ID pub-9048615701580913.');
}
checkFile('public/satg2026idx9f4a8c2e1b7d3058a4f6.txt');
checkFile('public/favicon.ico');
checkFile('public/favicon.svg');
checkFile('public/favicon-16x16.png');
checkFile('public/favicon-32x32.png');
checkFile('public/favicon-48x48.png');
checkFile('public/apple-touch-icon.png');
checkFile('public/icon-192.png');
checkFile('public/icon-512.png');
checkFile('public/site.webmanifest');
checkFile('public/og-image.jpg');
const ogPreviewPath = path.join(ROOT, 'public/og-preview-2027.jpg');
if (!fs.existsSync(ogPreviewPath)) {
  errors.push('Missing required file: public/og-preview-2027.jpg');
} else {
  const ogBytes = fs.statSync(ogPreviewPath).size;
  if (ogBytes > 300 * 1024) {
    warnings.push(`public/og-preview-2027.jpg is ${(ogBytes / 1024).toFixed(1)} KB (>300 KB WhatsApp preview limit).`);
  } else {
    checks.push(`OK: public/og-preview-2027.jpg (${(ogBytes / 1024).toFixed(1)} KB — under 300 KB WhatsApp limit)`);
  }
}

// 2. index.html critical SEO tags
const indexHtml = checkFile('index.html');
if (indexHtml) {
  const mustHave = [
    '<link rel="canonical"',
    'name="description"',
    'name="robots"',
    'property="og:image"',
    'name="twitter:image"',
    'rel="icon"',
    'rel="manifest"',
    '<noscript>',
  ];
  for (const snippet of mustHave) {
    if (!indexHtml.includes(snippet)) {
      errors.push(`index.html is missing required SEO tag: ${snippet}`);
    }
  }
  const eagerFonts = (indexHtml.match(/Noto\+|Vazirmatn/g) || []).length;
  if (eagerFonts > 0) {
    warnings.push(`index.html eagerly loads ${eagerFonts} non-Latin font reference(s); prefer on-demand loading.`);
  } else {
    checks.push('OK: index.html loads only core Latin fonts eagerly.');
  }
}

// 3. vercel.json static bypass check
const vercel = checkFile('vercel.json');
if (vercel) {
  for (const token of ['sitemaps/', 'og-image\\\\.jpg', 'favicon\\\\.svg', 'site\\\\.webmanifest']) {
    if (!vercel.includes(token)) {
      warnings.push(`vercel.json rewrite negative lookahead may be missing: ${token}`);
    }
  }
}

// 4. Sitemap index & TRENDING_ROUTES coverage check
const sitemapXml = checkFile('public/sitemap.xml');
const sitemapUrls = new Set();
if (sitemapXml) {
  if (!sitemapXml.includes('<sitemapindex')) {
    warnings.push('public/sitemap.xml is not using <sitemapindex>; consider splitting for crawl efficiency.');
    for (const m of sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)) {
      sitemapUrls.add(m[1].trim());
    }
  } else {
    for (const m of sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)) {
      const childUrl = m[1].trim();
      const rel = childUrl.replace(`${ORIGIN}/`, '');
      const childPath = path.join(PUBLIC_DIR, rel);
      if (!fs.existsSync(childPath)) {
        errors.push(`Sitemap index points to missing file: public/${rel}`);
        continue;
      }
      const childSize = fs.statSync(childPath).size;
      if (childSize > 5 * 1024 * 1024) {
        warnings.push(`Child sitemap public/${rel} exceeds 5 MB (${(childSize / 1024 / 1024).toFixed(2)} MB).`);
      }
      const childXml = fs.readFileSync(childPath, 'utf-8');
      for (const um of childXml.matchAll(/<loc>(.*?)<\/loc>/g)) {
        sitemapUrls.add(um[1].trim());
      }
    }
  }
  checks.push(`OK: Indexed ${sitemapUrls.size} unique canonical URLs across sitemap(s).`);

  for (const mustPath of ['/guides', '/editorial-policy', '/methodology', '/about', '/privacy-policy', '/terms', '/contact']) {
    if (!sitemapUrls.has(`${ORIGIN}${mustPath}`)) {
      errors.push(`Required trust/guide URL missing from sitemap: ${ORIGIN}${mustPath}`);
    }
  }
}

// Verify all TRENDING_ROUTES exist in sitemaps
const countriesSrc = checkFile('src/data/countries.ts');
if (countriesSrc && sitemapUrls.size > 0) {
  const trendingSection = countriesSrc.split('export const TRENDING_ROUTES')[1] || '';
  const trendingPaths = [...trendingSection.matchAll(/path:\s*'([^']+)'/g)].map((m) => m[1]);
  let missingTrending = 0;
  for (const p of trendingPaths) {
    if (!sitemapUrls.has(`${ORIGIN}${p}`)) {
      errors.push(`TRENDING_ROUTES path missing from sitemap: ${p}`);
      missingTrending += 1;
    }
  }
  if (missingTrending === 0) {
    checks.push(`OK: All ${trendingPaths.length} TRENDING_ROUTES exist in sitemaps.`);
  }
}

// 5. Tax Authority E-E-A-T coverage (40 countries)
const authoritiesSrc = checkFile('src/data/taxAuthorities.ts');
if (authoritiesSrc && countriesSrc) {
  const countrySlugs = [...countriesSrc.matchAll(/^\s*slug:\s*'([^']+)'/gm)].map((m) => m[1]);
  let missingAuth = 0;
  for (const slug of countrySlugs) {
    const pattern = new RegExp(`(?:'${slug}'|\\b${slug}):\\s*\\{`);
    if (!pattern.test(authoritiesSrc)) {
      errors.push(`Country missing from src/data/taxAuthorities.ts: ${slug}`);
      missingAuth += 1;
    }
  }
  if (missingAuth === 0) {
    checks.push(`OK: All ${countrySlugs.length} countries mapped to official tax authorities.`);
  }
}

// 6. FX Freshness check (warns if >30 days old, does not break CI)
const fxSrc = checkFile('src/data/exchangeRates.ts');
if (fxSrc) {
  const match = fxSrc.match(/LAST_FX_UPDATED\s*=\s*'(\d{4}-\d{2}-\d{2})'/);
  if (!match) {
    warnings.push('Could not parse LAST_FX_UPDATED in src/data/exchangeRates.ts.');
  } else {
    const fxDate = new Date(`${match[1]}T00:00:00Z`);
    const ageDays = Math.floor((Date.now() - fxDate.getTime()) / (1000 * 60 * 60 * 24));
    if (ageDays > 30) {
      warnings.push(`FX baseline (${match[1]}) is ${ageDays} days old. Consider running \`npm run update-rates\`.`);
    } else {
      checks.push(`OK: FX baseline fresh (${match[1]}, ${ageDays} days old).`);
    }
  }
}

console.log('=== SalaryAfterTaxGlobal SEO Health Audit ===');
for (const c of checks) console.log(`  ${c}`);
for (const w of warnings) console.warn(`  WARN: ${w}`);
for (const e of errors) console.error(`  FAIL: ${e}`);

const status = errors.length === 0 ? 'PASS' : 'FAIL';
console.log(`Status: ${status} (${errors.length} error(s), ${warnings.length} warning(s))`);

if (errors.length > 0) process.exit(1);
