import fs from 'fs';
import path from 'path';

const EXPECTED_PREFIX = 'https://www.salaryaftertaxglobal.com/';
const SITEMAP_PATH = path.resolve(process.cwd(), 'public', 'sitemap.xml');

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

if (!fs.existsSync(SITEMAP_PATH)) {
  fail([`Missing sitemap file at ${SITEMAP_PATH}. Run \`npm run sitemap\` or \`npm run build\` first.`]);
}

const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
const errors = [];

// Basic XML envelope checks
if (!xml.trimStart().startsWith('<?xml')) {
  errors.push('Sitemap is missing XML declaration (`<?xml ... ?>`).');
}
if (!xml.includes('<urlset') || !xml.includes('</urlset>')) {
  errors.push('Sitemap is missing `<urlset>` root opening or closing tag.');
}

// Extract <url> blocks
const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
const openUrlCount = (xml.match(/<url>/g) || []).length;
const closeUrlCount = (xml.match(/<\/url>/g) || []).length;

if (openUrlCount !== closeUrlCount) {
  errors.push(`Unbalanced <url> tags: ${openUrlCount} opening vs ${closeUrlCount} closing.`);
}
if (urlBlocks.length === 0) {
  errors.push('No <url> entries found in public/sitemap.xml.');
}

// Also inspect raw <loc> count to ensure none exist outside <url> blocks
const allLocs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
if (allLocs.length !== urlBlocks.length) {
  errors.push(
    `Mismatch between <url> entries (${urlBlocks.length}) and <loc> tags (${allLocs.length}).`
  );
}

const seen = new Set();
const duplicates = [];
const invalidOrigin = [];
const withQueryParams = [];
const missingLastmod = [];

for (let i = 0; i < urlBlocks.length; i++) {
  const block = urlBlocks[i];
  const locMatch = block.match(/<loc>(.*?)<\/loc>/);
  const lastmodMatch = block.match(/<lastmod>(.*?)<\/lastmod>/);

  if (!locMatch || !locMatch[1].trim()) {
    errors.push(`Entry #${i + 1} is missing a non-empty <loc> tag.`);
    continue;
  }

  const loc = locMatch[1].trim();

  if (seen.has(loc)) {
    duplicates.push(loc);
  } else {
    seen.add(loc);
  }

  if (!loc.startsWith(EXPECTED_PREFIX)) {
    invalidOrigin.push(loc);
  }

  if (loc.includes('?')) {
    withQueryParams.push(loc);
  }

  if (!lastmodMatch || !lastmodMatch[1].trim()) {
    missingLastmod.push(loc);
  }
}

if (duplicates.length > 0) {
  errors.push(
    `Found ${duplicates.length} duplicate <loc> URL(s): ${duplicates.slice(0, 5).join(', ')}${duplicates.length > 5 ? ' ...' : ''}`
  );
}
if (invalidOrigin.length > 0) {
  errors.push(
    `Found ${invalidOrigin.length} URL(s) not starting with ${EXPECTED_PREFIX}: ${invalidOrigin.slice(0, 5).join(', ')}${invalidOrigin.length > 5 ? ' ...' : ''}`
  );
}
if (withQueryParams.length > 0) {
  errors.push(
    `Found ${withQueryParams.length} URL(s) containing query parameters (e.g. ?lang=): ${withQueryParams.slice(0, 5).join(', ')}${withQueryParams.length > 5 ? ' ...' : ''}`
  );
}
if (missingLastmod.length > 0) {
  errors.push(
    `Found ${missingLastmod.length} URL(s) missing a valid <lastmod> tag: ${missingLastmod.slice(0, 5).join(', ')}${missingLastmod.length > 5 ? ' ...' : ''}`
  );
}

if (errors.length > 0) {
  fail(errors);
}

const summaryLine = `Total URLs: ${allLocs.length} | Duplicates: 0 | Status: PASS`;
console.log(summaryLine);

appendStepSummary(
  [
    '### Weekly Sitemap Audit',
    '',
    `- **Status:** PASS`,
    `- **Total URLs:** \`${allLocs.length}\``,
    `- **Duplicates:** \`0\``,
    `- **Canonical Origin Check:** All start with \`${EXPECTED_PREFIX}\``,
    `- **Query Parameters (\`?lang=\` / \`?\`):** \`0\``,
    `- **Missing \`<lastmod>\`:** \`0\``,
  ].join('\n')
);
