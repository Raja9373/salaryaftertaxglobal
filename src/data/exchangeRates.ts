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
  CZK: 23.2,
  HUF: 375,
  ILS: 3.68,
  TWD: 32.1,
  MYR: 4.45,
  THB: 34.5,
  VND: 25400,
  MXN: 19.8,
  BRL: 5.75,
  ZAR: 18.2,
  TRY: 36.2,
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
