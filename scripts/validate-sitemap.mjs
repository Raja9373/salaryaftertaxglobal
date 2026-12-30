import fs from 'fs';
import path from 'path';

const EXPECTED_PREFIX = 'https://www.salaryaftertaxglobal.com/';
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');

function appendStepSummary(markdown) {
  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (summaryPath) {
    try {
      fs.appendFileSync(summaryPath, `${markdown}\n`, 'utf-8');
    } catch {
      // Ignore if summary file is not writable
    }
  }
}

function fail(errors) {
  for (const err of errors) {
    console.error(`ERROR: ${err}`);
  }
  appendStepSummary(
    `### Sitemap Audit: FAIL\n\n${errors.map((e) => `- ${e}`).join('\n')}`
  );
  process.exit(1);
}

function validateUrlsetXml(xml, label, globalSeen, counters, errors) {
  if (!xml.trimStart().startsWith('<?xml')) {
    errors.push(`[${label}] Missing XML declaration (\`<?xml ... ?>\`).`);
  }
  if (!xml.includes('<urlset') || !xml.includes('</urlset>')) {
    errors.push(`[${label}] Missing \`<urlset>\` root opening or closing tag.`);
  }

  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const openUrlCount = (xml.match(/<url>/g) || []).length;
  const closeUrlCount = (xml.match(/<\/url>/g) || []).length;

  if (openUrlCount !== closeUrlCount) {
    errors.push(`[${label}] Unbalanced <url> tags: ${openUrlCount} opening vs ${closeUrlCount} closing.`);
  }
  if (urlBlocks.length === 0) {
    errors.push(`[${label}] No <url> entries found.`);
  }

  const allLocs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
  if (allLocs.length !== urlBlocks.length) {
    errors.push(`[${label}] Mismatch between <url> entries (${urlBlocks.length}) and <loc> tags (${allLocs.length}).`);
  }

  for (let i = 0; i < urlBlocks.length; i++) {
    const block = urlBlocks[i];
    const locMatch = block.match(/<loc>(.*?)<\/loc>/);
    const lastmodMatch = block.match(/<lastmod>(.*?)<\/lastmod>/);

    if (!locMatch || !locMatch[1].trim()) {
      errors.push(`[${label}] Entry #${i + 1} is missing a non-empty <loc> tag.`);
      continue;
    }

    const loc = locMatch[1].trim();
    counters.total += 1;

    if (globalSeen.has(loc)) {
      counters.duplicates.push(loc);
    } else {
      globalSeen.add(loc);
    }

    if (!loc.startsWith(EXPECTED_PREFIX)) {
      counters.invalidOrigin.push(loc);
    }
    if (loc.includes('?')) {
      counters.withQueryParams.push(loc);
    }
    if (!lastmodMatch || !lastmodMatch[1].trim()) {
      counters.missingLastmod.push(loc);
    }
  }
}

if (!fs.existsSync(SITEMAP_PATH)) {
  fail([`Missing sitemap file at ${SITEMAP_PATH}. Run \`npm run sitemap\` or \`npm run build\` first.`]);
}

const rootXml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const errors = [];
const globalSeen = new Set();
const counters = {
  total: 0,
  duplicates: [],
  invalidOrigin: [],
  withQueryParams: [],
  missingLastmod: [],
};

let childCount = 0;

if (rootXml.includes('<sitemapindex')) {
  if (!rootXml.trimStart().startsWith('<?xml')) {
    errors.push('Sitemap index is missing XML declaration (`<?xml ... ?>`).');
  }
  if (!rootXml.includes('</sitemapindex>')) {
    errors.push('Sitemap index is missing closing `</sitemapindex>` tag.');
  }

  const childLocs = [...rootXml.matchAll(/<sitemap>[\s\S]*?<loc>(.*?)<\/loc>[\s\S]*?<\/sitemap>/g)].map((m) =>
    m[1].trim()
  );
  if (childLocs.length === 0) {
    errors.push('Sitemap index contains zero `<sitemap>` entries.');
  }

  for (const childLoc of childLocs) {
    if (!childLoc.startsWith(EXPECTED_PREFIX)) {
      errors.push(`Child sitemap URL does not match canonical origin: ${childLoc}`);
      continue;
    }
    const relPath = childLoc.slice(EXPECTED_PREFIX.length);
    const localPath = path.join(PUBLIC_DIR, relPath);
    if (!fs.existsSync(localPath)) {
      errors.push(`Missing child sitemap file: public/${relPath}`);
      continue;
    }
    childCount += 1;
    const childXml = fs.readFileSync(localPath, 'utf-8');
    validateUrlsetXml(childXml, relPath, globalSeen, counters, errors);
  }
} else {
  validateUrlsetXml(rootXml, 'sitemap.xml', globalSeen, counters, errors);
}

if (counters.duplicates.length > 0) {
  errors.push(
    `Found ${counters.duplicates.length} duplicate <loc> URL(s): ${counters.duplicates.slice(0, 5).join(', ')}${counters.duplicates.length > 5 ? ' ...' : ''}`
  );
}
if (counters.invalidOrigin.length > 0) {
  errors.push(
    `Found ${counters.invalidOrigin.length} URL(s) not starting with ${EXPECTED_PREFIX}: ${counters.invalidOrigin.slice(0, 5).join(', ')}${counters.invalidOrigin.length > 5 ? ' ...' : ''}`
  );
}
if (counters.withQueryParams.length > 0) {
  errors.push(
    `Found ${counters.withQueryParams.length} URL(s) containing query parameters (e.g. ?lang=): ${counters.withQueryParams.slice(0, 5).join(', ')}${counters.withQueryParams.length > 5 ? ' ...' : ''}`
  );
}
if (counters.missingLastmod.length > 0) {
  errors.push(
    `Found ${counters.missingLastmod.length} URL(s) missing a valid <lastmod> tag: ${counters.missingLastmod.slice(0, 5).join(', ')}${counters.missingLastmod.length > 5 ? ' ...' : ''}`
  );
}

if (errors.length > 0) {
  fail(errors);
}

const modeLabel = childCount > 0 ? `Sitemap Index (${childCount} child files)` : 'Single urlset';
const summaryLine = `Mode: ${modeLabel} | Total URLs: ${counters.total} | Duplicates: 0 | Status: PASS`;
console.log(summaryLine);

appendStepSummary(
  [
    '### Weekly Sitemap Audit',
    '',
    `- **Status:** PASS`,
    `- **Format:** ${modeLabel}`,
    `- **Total URLs:** \`${counters.total}\``,
    `- **Duplicates:** \`0\``,
    `- **Canonical Origin Check:** All start with \`${EXPECTED_PREFIX}\``,
    `- **Query Parameters (\`?lang=\` / \`?\`):** \`0\``,
    `- **Missing \`<lastmod>\`:** \`0\``,
  ].join('\n')
);
