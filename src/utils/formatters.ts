import { COUNTRY_BY_SLUG } from '../data/countries';
import { CountrySlug, CurrencyCode } from '../types/tax';

const LOCALE_BY_CURRENCY: Record<CurrencyCode, string> = {
  USD: 'en-US',
  GBP: 'en-GB',
  CAD: 'en-CA',
  AUD: 'en-AU',
  EUR: 'en-IE',
  INR: 'en-IN',
  SGD: 'en-SG',
  AED: 'en-AE',
  CHF: 'de-CH',
  SEK: 'sv-SE',
  NOK: 'nb-NO',
  DKK: 'da-DK',
  NZD: 'en-NZ',
  JPY: 'ja-JP',
  KRW: 'ko-KR',
  HKD: 'en-HK',
  QAR: 'en-QA',
  SAR: 'en-SA',
  PLN: 'pl-PL',
  CZK: 'cs-CZ',
  HUF: 'hu-HU',
  ILS: 'he-IL',
  TWD: 'zh-TW',
  MYR: 'en-MY',
  THB: 'th-TH',
  VND: 'vi-VN',
  MXN: 'es-MX',
  BRL: 'pt-BR',
  ZAR: 'en-ZA',
  TRY: 'tr-TR',
};

const COMPACT_CURRENCIES: Partial<Record<CurrencyCode, { prefix: string }>> = {
  JPY: { prefix: '¥' },
  KRW: { prefix: '₩' },
  HKD: { prefix: 'HK$' },
  SEK: { prefix: 'SEK ' },
  NOK: { prefix: 'NOK ' },
  DKK: { prefix: 'DKK ' },
  PLN: { prefix: 'PLN ' },
  CZK: { prefix: 'CZK ' },
  HUF: { prefix: 'HUF ' },
  ILS: { prefix: '₪' },
  TWD: { prefix: 'NT$' },
  MYR: { prefix: 'RM ' },
  THB: { prefix: '฿' },
  VND: { prefix: '₫' },
  MXN: { prefix: 'MX$' },
  BRL: { prefix: 'R$' },
  ZAR: { prefix: 'R' },
  TRY: { prefix: '₺' },
};

export function formatMoney(
  amount: number,
  currency: CurrencyCode,
  options?: { decimals?: number; compact?: boolean }
): string {
  const decimals = options?.decimals ?? 0;
  const locale = LOCALE_BY_CURRENCY[currency] || 'en-US';
  const safeAmount = Number.isFinite(amount) ? amount : 0;

  if (options?.compact && currency === 'INR' && Math.abs(safeAmount) >= 100000) {
    const lakhs = safeAmount / 100000;
    return `₹${lakhs >= 100 ? (lakhs / 100).toFixed(lakhs % 100 === 0 ? 0 : 2) + ' Cr' : lakhs.toFixed(lakhs % 1 === 0 ? 0 : 1) + 'L'}`;
  }

  if (options?.compact && COMPACT_CURRENCIES[currency]) {
    const abs = Math.abs(safeAmount);
    const sign = safeAmount < 0 ? '-' : '';
    const prefix = COMPACT_CURRENCIES[currency]!.prefix;
    if (abs >= 1_000_000_000) {
      const b = abs / 1_000_000_000;
      return `${sign}${prefix}${b % 1 === 0 ? b.toFixed(0) : b.toFixed(2)}B`;
    }
    if (abs >= 1_000_000) {
      const m = abs / 1_000_000;
      return `${sign}${prefix}${m % 1 === 0 ? m.toFixed(0) : m.toFixed(1)}M`;
    }
    if (abs >= 1_000) {
      const k = abs / 1_000;
      return `${sign}${prefix}${k % 1 === 0 ? k.toFixed(0) : k.toFixed(0)}k`;
    }
  }

  if (currency === 'CAD') {
    return `CA$${safeAmount.toLocaleString('en-CA', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
  }
  if (currency === 'AUD') {
    return `A$${safeAmount.toLocaleString('en-AU', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
  }
  if (currency === 'NZD') {
    return `NZ$${safeAmount.toLocaleString('en-NZ', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
  }
  if (currency === 'SGD') {
    return `S$${safeAmount.toLocaleString('en-SG', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
  }
  if (currency === 'HKD') {
    return `HK$${safeAmount.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}`;
  }
  if (currency === 'CHF') {
    return `CHF ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'AED') {
    return `AED ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'QAR') {
    return `QAR ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'SAR') {
    return `SAR ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'SEK') {
    return `SEK ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'NOK') {
    return `NOK ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'DKK') {
    return `DKK ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'PLN') {
    return `PLN ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'JPY') {
    return `¥${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'KRW') {
    return `₩${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'CZK') {
    return `CZK ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'HUF') {
    return `HUF ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'ILS') {
    return `₪${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'TWD') {
    return `NT$${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'MYR') {
    return `RM ${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'THB') {
    return `฿${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'VND') {
    return `₫${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'MXN') {
    return `MX$${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'BRL') {
    return `R$${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'ZAR') {
    return `R${Math.round(safeAmount).toLocaleString('en-US')}`;
  }
  if (currency === 'TRY') {
    return `₺${Math.round(safeAmount).toLocaleString('en-US')}`;
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(safeAmount);
}

export function formatPercent(value: number, decimals = 1): string {
  const safe = Number.isFinite(value) ? value : 0;
  return `${safe.toFixed(decimals)}%`;
}

export function formatSalaryLabelForCountry(countrySlug: CountrySlug, amount: number): string {
  const cfg = COUNTRY_BY_SLUG[countrySlug];
  if (countrySlug === 'india' && amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs >= 100 ? (lakhs / 100).toFixed(lakhs % 100 === 0 ? 0 : 1) + ' Cr' : (lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(1)) + ' LPA'}`;
  }
  if (
    (countrySlug === 'japan' ||
      countrySlug === 'south-korea' ||
      countrySlug === 'hong-kong' ||
      countrySlug === 'vietnam' ||
      countrySlug === 'hungary' ||
      countrySlug === 'czechia' ||
      countrySlug === 'mexico' ||
      countrySlug === 'thailand' ||
      countrySlug === 'taiwan' ||
      countrySlug === 'turkey' ||
      countrySlug === 'south-africa') &&
    amount >= 1_000_000
  ) {
    return formatMoney(amount, cfg.currency, { compact: true });
  }
  return formatMoney(amount, cfg.currency, { decimals: 0 });
}
