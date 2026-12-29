import { CurrencyCode } from '../types/tax';

/**
 * Static 2027 baseline exchange rates (USD = 1.00).
 * Users can override any rate directly in the UI; overrides stay client-side.
 */
export const DEFAULT_EXCHANGE_RATES_USD: Record<CurrencyCode, number> = {
  USD: 1.0,
  GBP: 0.785,
  CAD: 1.385,
  AUD: 1.525,
  EUR: 0.918,
  INR: 85.4,
  SGD: 1.332,
  AED: 3.6725,
  CHF: 0.882,
  SEK: 10.65,
  NOK: 10.85,
  DKK: 6.85,
  NZD: 1.66,
  JPY: 152.5,
  KRW: 1385,
  HKD: 7.78,
  QAR: 3.64,
  SAR: 3.75,
  PLN: 3.96,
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
