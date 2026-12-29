import fs from 'fs';
import path from 'path';

const RATES_FILE = path.resolve(process.cwd(), 'src', 'data', 'exchangeRates.ts');
const FRANKFURTER_URL = 'https://api.frankfurter.app/latest?from=USD';

function formatRate(value) {
  if (value === 1) return '1.0';
  if (value >= 1000) return String(Math.round(value));
  if (value >= 100) return String(Number(value.toFixed(1)));
  if (value >= 10) return String(Number(value.toFixed(2)));
  return String(Number(value.toFixed(4)));
}

function parseExistingRatesBlock(source) {
  const blockMatch = source.match(
    /(export const DEFAULT_EXCHANGE_RATES_USD: Record<CurrencyCode, number> = \{)([\s\S]*?)(\n\};)/
  );
  if (!blockMatch) {
    throw new Error('Could not locate DEFAULT_EXCHANGE_RATES_USD block in src/data/exchangeRates.ts');
  }

  const entries = [];
  const lineRegex = /^\s*([A-Z]{3}):\s*([0-9]+(?:\.[0-9]+)?),\s*$/;
  for (const line of blockMatch[2].split('\n')) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const match = line.match(lineRegex);
    if (!match) {
      throw new Error(`Unexpected rate line format: ${line}`);
    }
    entries.push({ code: match[1], value: Number(match[2]), raw: match[2] });
  }

  return { blockMatch, entries };
}

async function fetchLatestUsdRates() {
  const response = await fetch(FRANKFURTER_URL, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(10000),
  });
  if (!response.ok) {
    throw new Error(`Frankfurter API returned HTTP ${response.status}`);
  }
  const data = await response.json();
  if (!data || typeof data.rates !== 'object') {
    throw new Error('Unexpected Frankfurter API response shape');
  }
  return {
    date: typeof data.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(data.date)
      ? data.date
      : new Date().toISOString().split('T')[0],
    rates: data.rates,
  };
}

async function main() {
  const source = fs.readFileSync(RATES_FILE, 'utf-8');
  const { blockMatch, entries } = parseExistingRatesBlock(source);

  const dateMatch = source.match(/export const LAST_FX_UPDATED = '(\d{4}-\d{2}-\d{2})';/);
  const previousDate = dateMatch ? dateMatch[1] : 'unknown';

  let apiResult;
  try {
    apiResult = await fetchLatestUsdRates();
  } catch (err) {
    console.warn(
      `[update-rates] Skipping FX update (keeping static rates from ${previousDate}): ${
        err instanceof Error ? err.message : String(err)
      }`
    );
    return;
  }

  let updatedCount = 0;
  const fallbackCodes = [];
  const nextLines = [];

  for (const entry of entries) {
    if (entry.code === 'USD') {
      nextLines.push('  USD: 1.0,');
      continue;
    }

    const liveRate = apiResult.rates[entry.code];
    if (typeof liveRate === 'number' && Number.isFinite(liveRate) && liveRate > 0) {
      const formattedNext = formatRate(liveRate);
      const numericNext = Number(formattedNext);
      const relDiff = Math.abs(numericNext - entry.value) / Math.max(entry.value, 0.0001);
      if (formattedNext !== entry.raw && relDiff > 0.0001) {
        nextLines.push(`  ${entry.code}: ${formattedNext},`);
        updatedCount += 1;
      } else {
        nextLines.push(`  ${entry.code}: ${entry.raw},`);
      }
    } else {
      fallbackCodes.push(entry.code);
      nextLines.push(`  ${entry.code}: ${entry.raw},`);
    }
  }

  if (updatedCount === 0) {
    console.log(
      `[update-rates] No material FX changes detected (API date: ${apiResult.date}, kept ${previousDate}). Static fallback currencies: ${fallbackCodes.join(', ') || 'none'}.`
    );
    return;
  }

  const newBlock = `${blockMatch[1]}\n${nextLines.join('\n')}${blockMatch[3]}`;
  let nextSource = source.replace(blockMatch[0], newBlock);

  if (dateMatch) {
    nextSource = nextSource.replace(
      dateMatch[0],
      `export const LAST_FX_UPDATED = '${apiResult.date}';`
    );
  }

  fs.writeFileSync(RATES_FILE, nextSource, 'utf-8');
  console.log(
    `[update-rates] Updated ${updatedCount} currency rate(s) to ${apiResult.date}. Preserved static baselines for: ${fallbackCodes.join(', ') || 'none'}.`
  );
}

main().catch((err) => {
  console.error(`[update-rates] Fatal error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
