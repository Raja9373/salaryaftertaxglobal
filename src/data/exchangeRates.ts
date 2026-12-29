import { CurrencyCode } from '../types/tax';

/**
 * ISO date (YYYY-MM-DD) when DEFAULT_EXCHANGE_RATES_USD was last synced.
 * Automatically maintained by scripts/update-exchange-rates.mjs.
 */
export const LAST_FX_UPDATED = '2026-12-29';

/**
 * Static 2027 baseline exchange rates (USD = 1.00).
 * Synced weekly via GitHub Actions from Frankfurter API with static fallbacks.
 * Users can override any rate directly in the UI; overrides stay client-side.
 */
export const DEFAULT_EXCHANGE_RATES_USD: Record<CurrencyCode, number> = {
  USD: 1.0,
  GBP: 0.7824,
  CAD: 1.4384,
  AUD: 1.5368,
  EUR: 0.9379,
  INR: 93.58,
  SGD: 1.3003,
  AED: 3.6725,
  CHF: 0.8668,
  SEK: 10.54,
  NOK: 9.9826,
  DKK: 7.0116,
  NZD: 1.8634,
  JPY: 162.8,
  KRW: 1331,
  HKD: 7.8377,
  QAR: 3.64,
  SAR: 3.75,
  PLN: 4.1596,
  CZK: 23.02,
  HUF: 342.7,
  ILS: 3.3195,
  TWD: 32.1,
  MYR: 4.1595,
  THB: 33.98,
  VND: 25400,
  MXN: 19.9,
  BRL: 5.6804,
  ZAR: 17.88,
  TRY: 51.68,
};

export const CURRENCY_NAMES: Record<CurrencyCode, string> = {
  USD: 'US Dollar',
  GBP: 'British Pound',
  CAD: 'Canadian Dollar',
  AUD: 'Australian Dollar',
  EUR: 'Euro',
  INR: 'Indian Rupee',
  SGD: 'Singapore Dollar',
  AED: 'UAE Dirham',
  CHF: 'Swiss Franc',
  SEK: 'Swedish Krona',
  NOK: 'Norwegian Krone',
  DKK: 'Danish Krone',
  NZD: 'New Zealand Dollar',
  JPY: 'Japanese Yen',
  KRW: 'South Korean Won',
  HKD: 'Hong Kong Dollar',
  QAR: 'Qatari Riyal',
  SAR: 'Saudi Riyal',
  PLN: 'Polish Zloty',
  CZK: 'Czech Koruna',
  HUF: 'Hungarian Forint',
  ILS: 'Israeli New Shekel',
  TWD: 'New Taiwan Dollar',
  MYR: 'Malaysian Ringgit',
  THB: 'Thai Baht',
  VND: 'Vietnamese Dong',
  MXN: 'Mexican Peso',
  BRL: 'Brazilian Real',
  ZAR: 'South African Rand',
  TRY: 'Turkish Lira',
};

export const ALL_CURRENCIES: CurrencyCode[] = [
  'USD',
  'EUR',
  'GBP',
  'INR',
  'CAD',
  'AUD',
  'SGD',
  'AED',
  'CHF',
  'SEK',
  'NOK',
  'DKK',
  'NZD',
  'JPY',
  'KRW',
  'HKD',
  'QAR',
  'SAR',
  'PLN',
  'CZK',
  'HUF',
  'ILS',
  'TWD',
  'MYR',
  'THB',
  'VND',
  'MXN',
  'BRL',
  'ZAR',
  'TRY',
];

export function convertCurrency(
  amount: number,
  from: CurrencyCode,
  to: CurrencyCode,
  rates: Record<CurrencyCode, number> = DEFAULT_EXCHANGE_RATES_USD
): number {
  if (from === to) return amount;
  const fromRate = rates[from] || 1;
  const toRate = rates[to] || 1;
  const inUsd = amount / fromRate;
  return inUsd * toRate;
}
