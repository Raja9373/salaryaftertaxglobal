import fs from 'fs';
import path from 'path';

const HOST = 'www.salaryaftertaxglobal.com';
const INDEXNOW_KEY = 'satg2026idx9f4a8c2e1b7d3058a4f6';
const KEY_LOCATION = `https://${HOST}/${INDEXNOW_KEY}.txt`;
const SITEMAP_PATH = path.resolve(process.cwd(), 'public', 'sitemap.xml');
const BATCH_SIZE = 500;
const DRY_RUN = process.argv.includes('--dry-run');

function extractLocsFromSitemap(xml) {
  const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
  return matches.map((m) => m[1].trim()).filter(Boolean);
}

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.error('public/sitemap.xml not found. Run `npm run sitemap` first.');
    process.exit(1);
  }

  const keyFilePath = path.resolve(process.cwd(), 'public', `${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(keyFilePath)) {
    console.error(`Missing verification file at public/${INDEXNOW_KEY}.txt`);
    process.exit(1);
  }

  const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  const urls = extractLocsFromSitemap(xml);

  if (urls.length === 0) {
    console.log('No URLs found in public/sitemap.xml.');
    return;
  }

  console.log(`Prepared ${urls.length} URLs for IndexNow (${HOST}).`);

  if (DRY_RUN) {
    console.log('Dry run enabled. Sample payload:');
    console.log(
      JSON.stringify(
        {
          host: HOST,
          key: INDEXNOW_KEY,
          keyLocation: KEY_LOCATION,
          urlCount: urls.length,
          sampleUrls: urls.slice(0, 5),
        },
        null,
        2
      )
    );
    return;
  }

  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const payload = {
      host: HOST,
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: batch,
    };

    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    console.log(
      `Batch ${Math.floor(i / BATCH_SIZE) + 1} (${batch.length} URLs): HTTP ${res.status} ${res.statusText}`
    );

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error('IndexNow error response:', body);
      process.exitCode = 1;
    }
  }
}

main().catch((err) => {
  console.error('IndexNow submission failed:', err);
  process.exit(1);
});
