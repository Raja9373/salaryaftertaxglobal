import { COUNTRY_BY_SLUG, TAX_YEAR } from '../data/countries';
import { DEFAULT_EXCHANGE_RATES_USD } from '../data/exchangeRates';
import { findCityRoute, findRegionRoute } from '../data/programmaticSalaries';
import { extractLocaleFromPath, LocaleCode } from '../i18n/config';
import { CalculatorUrlState, CountrySlug, CurrencyCode } from '../types/tax';

const VALID_COUNTRIES = new Set<string>(Object.keys(COUNTRY_BY_SLUG));
const VALID_TABS = new Set(['breakdown', 'ppp', 'reverse', 'compare', 'bonus']);

export type TrustRouteKind =
  | 'about'
  | 'methodology'
  | 'editorial-policy'
  | 'guides'
  | 'privacy-policy'
  | 'terms'
  | 'contact';

export interface ParsedRoute {
  locale: LocaleCode;
  basePath: string;
  kind: 'home' | 'country' | 'salary' | 'compare' | 'reverse' | TrustRouteKind;
  countrySlug?: CountrySlug;
  regionSlug?: string; // URL slug e.g. 'texas', 'ontario', 'zurich', 'london'
  regionId?: string; // internal regionId e.g. 'tx', 'on', 'zh'
  regionName?: string; // display name e.g. 'Texas', 'Ontario', 'Zurich'
  cityId?: string; // internal cityId e.g. 'austin', 'london', 'dubai'
  citySlug?: string; // URL city slug e.g. 'london', 'bengaluru', 'dubai'
  cityName?: string; // display name e.g. 'London', 'Bengaluru', 'Dubai'
  amount?: number;
}

export function parseRoutePath(pathname: string): ParsedRoute {
  const { locale, basePath } = extractLocaleFromPath(pathname);
  const clean = basePath.replace(/\/+$/, '') || '/';
  if (clean === '/') return { locale, basePath: '/', kind: 'home' };
  if (clean === '/compare') return { locale, basePath: '/compare', kind: 'compare' };
  if (clean === '/reverse-calculator') return { locale, basePath: '/reverse-calculator', kind: 'reverse' };
  if (clean === '/about') return { locale, basePath: '/about', kind: 'about' };
  if (clean === '/methodology') return { locale, basePath: '/methodology', kind: 'methodology' };
  if (clean === '/editorial-policy') return { locale, basePath: '/editorial-policy', kind: 'editorial-policy' };
  if (clean === '/guides') return { locale, basePath: '/guides', kind: 'guides' };
  if (clean === '/privacy-policy') return { locale, basePath: '/privacy-policy', kind: 'privacy-policy' };
  if (clean === '/terms') return { locale, basePath: '/terms', kind: 'terms' };
  if (clean === '/contact') return { locale, basePath: '/contact', kind: 'contact' };

  // /[country]-salary-after-tax
  const countryHubMatch = clean.match(/^\/([a-z-]+)-salary-after-tax$/i);
  if (countryHubMatch) {
    const slug = countryHubMatch[1].toLowerCase();
    if (VALID_COUNTRIES.has(slug)) {
      return { locale, basePath: clean, kind: 'country', countrySlug: slug as CountrySlug };
    }
  }

  // /[country]/[region-or-city]/[amount]-after-tax
  const regionalMatch = clean.match(/^\/([a-z-]+)\/([a-z-]+)\/(\d+)-after-tax$/i);
  if (regionalMatch) {
    const slug = regionalMatch[1].toLowerCase();
    const subSlug = regionalMatch[2].toLowerCase();
    const amount = Number(regionalMatch[3]);
    if (VALID_COUNTRIES.has(slug) && Number.isFinite(amount) && amount > 0) {
      const countrySlug = slug as CountrySlug;
      const regionMatch = findRegionRoute(countrySlug, subSlug);
      if (regionMatch) {
        return {
          locale,
          basePath: clean,
          kind: 'salary',
          countrySlug,
          regionSlug: regionMatch.slug,
          regionId: regionMatch.regionId,
          regionName: regionMatch.name,
          cityId: regionMatch.cityId,
          amount,
        };
      }
      const cityMatch = findCityRoute(countrySlug, subSlug);
      if (cityMatch) {
        return {
          locale,
          basePath: clean,
          kind: 'salary',
          countrySlug,
          citySlug: cityMatch.slug,
          cityId: cityMatch.cityId,
          cityName: cityMatch.name,
          amount,
        };
      }
    }
  }

  // /[country]/[amount]-after-tax
  const salaryMatch = clean.match(/^\/([a-z-]+)\/(\d+)-after-tax$/i);
  if (salaryMatch) {
    const slug = salaryMatch[1].toLowerCase();
    const amount = Number(salaryMatch[2]);
    if (VALID_COUNTRIES.has(slug) && Number.isFinite(amount) && amount > 0) {
      return { locale, basePath: clean, kind: 'salary', countrySlug: slug as CountrySlug, amount };
    }
  }

  return { locale, basePath: '/', kind: 'home' };
}

export function readUrlQueryParams(): Partial<CalculatorUrlState> {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const out: Partial<CalculatorUrlState> = {};

  const c = params.get('country');
  if (c && VALID_COUNTRIES.has(c)) out.country = c as CountrySlug;

  const s = Number(params.get('salary'));
  if (params.has('salary') && Number.isFinite(s) && s >= 0) out.salary = s;

  const reg = params.get('region');
  if (reg) out.region = reg;

  const rg = params.get('regime');
  if (rg === 'new' || rg === 'old') out.regime = rg;

  const city = params.get('city');
  if (city) out.city = city;

  const ded = Number(params.get('ded'));
  if (params.has('ded') && Number.isFinite(ded) && ded >= 0 && ded <= 50) out.dedPct = ded;

  if (params.get('loan') === '1') out.loan = true;
  if (params.get('soc') === '1') out.soc = true;
  if (params.get('soc') === '0') out.soc = false;
  if (params.get('ruling') === '1') out.ruling = true;

  const tab = params.get('tab');
  if (tab && VALID_TABS.has(tab)) out.tab = tab as CalculatorUrlState['tab'];

  const year = Number(params.get('year'));
  if (year === 2026 || year === 2027) out.year = year;

  const fxRaw = params.get('fx');
  if (fxRaw) {
    const parsedFx: Partial<Record<CurrencyCode, number>> = {};
    for (const pair of fxRaw.split(',')) {
      const [codeRaw, valRaw] = pair.split(':');
      const code = (codeRaw || '').trim().toUpperCase() as CurrencyCode;
      const val = Number(valRaw);
      if (
        code &&
        code !== 'USD' &&
        code in DEFAULT_EXCHANGE_RATES_USD &&
        Number.isFinite(val) &&
        val > 0 &&
        val < 1_000_000
      ) {
        parsedFx[code] = val;
      }
    }
    if (Object.keys(parsedFx).length > 0) out.fx = parsedFx;
  }

  return out;
}

export function extractFxOverrides(
  rates: Record<CurrencyCode, number>
): Partial<Record<CurrencyCode, number>> | undefined {
  const overrides: Partial<Record<CurrencyCode, number>> = {};
  for (const key of Object.keys(DEFAULT_EXCHANGE_RATES_USD) as CurrencyCode[]) {
    if (key === 'USD') continue;
    const current = rates[key];
    const baseline = DEFAULT_EXCHANGE_RATES_USD[key];
    if (Number.isFinite(current) && current > 0 && Math.abs(current - baseline) > 0.0001) {
      overrides[key] = Number(current.toFixed(4));
    }
  }
  return Object.keys(overrides).length > 0 ? overrides : undefined;
}

export function buildShareUrl(state: CalculatorUrlState, basePath?: string): string {
  const path = basePath ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const params = new URLSearchParams();
  params.set('country', state.country);
  params.set('salary', String(Math.round(state.salary)));
  if (state.region) params.set('region', state.region);
  if (state.regime) params.set('regime', state.regime);
  if (state.city) params.set('city', state.city);
  if (state.dedPct && state.dedPct > 0) params.set('ded', String(state.dedPct));
  if (state.loan) params.set('loan', '1');
  if (state.soc !== undefined) params.set('soc', state.soc ? '1' : '0');
  if (state.ruling) params.set('ruling', '1');
  if (state.tab && state.tab !== 'breakdown') params.set('tab', state.tab);
  if (state.year && state.year !== TAX_YEAR) params.set('year', String(state.year));
  if (state.fx) {
    const entries = (Object.entries(state.fx) as [CurrencyCode, number | undefined][])
      .filter((entry): entry is [CurrencyCode, number] => entry[0] !== 'USD' && typeof entry[1] === 'number' && Number.isFinite(entry[1]) && entry[1] > 0)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([code, val]) => `${code}:${Number(val.toFixed(4))}`);
    if (entries.length > 0) params.set('fx', entries.join(','));
  }

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.salaryaftertaxglobal.com';
  return `${origin}${path}?${params.toString()}`;
}
