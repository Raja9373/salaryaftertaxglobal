import { CANONICAL_ORIGIN, COUNTRY_BY_SLUG, TAX_YEAR } from '../data/countries';
import {
  buildHreflangCluster,
  DEFAULT_LOCALE,
  HreflangEntry,
  LOCALE_BY_CODE,
  LocaleCode,
  withLocalePrefix,
} from '../i18n/config';
import { getTranslations } from '../i18n/translations';
import { CountrySlug, TaxCalculationResult } from '../types/tax';
import { formatMoney, formatPercent, formatSalaryLabelForCountry } from './formatters';

export interface PageFaqItem {
  question: string;
  answer: string;
}

export interface PageSeoPayload {
  locale: LocaleCode;
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
  canonicalUrl: string;
  basePath: string;
  hreflangs: HreflangEntry[];
  h1: string;
  quickAnswer: string;
  faqs: PageFaqItem[];
  breadcrumbs: { name: string; url: string }[];
}

function clampMetaDescription(text: string): string {
  if (text.length <= 158) return text;
  const trimmed = text.slice(0, 155);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${lastSpace > 120 ? trimmed.slice(0, lastSpace) : trimmed}...`;
}

function clampTitle(text: string): string {
  if (text.length <= 60) return text;
  return text.slice(0, 60).trimEnd();
}

export function buildSeoPayload(params: {
  locale?: LocaleCode;
  routeKind: 'home' | 'country' | 'salary' | 'compare' | 'reverse';
  countrySlug: CountrySlug;
  result: TaxCalculationResult;
  regionName?: string;
  regionSlug?: string;
  citySlug?: string;
  cityName?: string;
  monthlySavingsLocal?: number;
}): PageSeoPayload {
  const {
    locale = DEFAULT_LOCALE,
    routeKind,
    countrySlug,
    result,
    regionName,
    regionSlug,
    citySlug,
    cityName,
    monthlySavingsLocal,
  } = params;

  const locDef = LOCALE_BY_CODE[locale];
  const t = getTranslations(locale);
  const country = COUNTRY_BY_SLUG[countrySlug];
  const grossStr = formatSalaryLabelForCountry(countrySlug, result.grossAnnual);
  const netAnnualStr = formatMoney(result.netAnnual, country.currency);
  const netMonthlyStr = formatMoney(result.periods.monthly, country.currency);
  const totalTaxStr = formatMoney(result.totalTax, country.currency);
  const effStr = formatPercent(result.effectiveTaxRate);
  const margStr = formatPercent(result.marginalTaxRate);
  const hasExplicitSubRoute = Boolean(regionSlug || citySlug);
  const subDisplayName = regionSlug ? regionName : citySlug ? cityName : undefined;
  const locSuffix = regionName ? ` (${regionName})` : '';
  const placeFull =
    hasExplicitSubRoute && subDisplayName
      ? `${subDisplayName}, ${country.shortName}`
      : `${country.name}${locSuffix}`;
  const faqPlace =
    hasExplicitSubRoute && subDisplayName
      ? subDisplayName
      : `${country.name}${locSuffix}`;
  const cityLabel = cityName || subDisplayName || country.shortName;

  const savingsFormatted =
    monthlySavingsLocal !== undefined
      ? formatMoney(monthlySavingsLocal, country.currency)
      : undefined;

  const faqs: PageFaqItem[] = t.seo.faqs({
    gross: grossStr,
    place: placeFull,
    faqPlace,
    cityLabel,
    year: TAX_YEAR,
    netAnnual: netAnnualStr,
    netMonthly: netMonthlyStr,
    totalTax: totalTaxStr,
    eff: effStr,
    marg: margStr,
    savingsFormatted,
  });

  const localizedUrl = (basePath: string) =>
    `${CANONICAL_ORIGIN}${withLocalePrefix(basePath, locale)}`;

  const finalize = (
    basePath: string,
    title: string,
    description: string,
    h1: string,
    quickAnswer: string,
    breadcrumbs: { name: string; url: string }[]
  ): PageSeoPayload => ({
    locale,
    htmlLang: locDef.htmlLang,
    ogLocale: locDef.ogLocale,
    title: clampTitle(title),
    description: clampMetaDescription(description),
    canonicalUrl: localizedUrl(basePath),
    basePath,
    hreflangs: buildHreflangCluster(CANONICAL_ORIGIN, basePath),
    h1,
    quickAnswer,
    faqs,
    breadcrumbs,
  });

  if (routeKind === 'compare') {
    const basePath = '/compare';
    return finalize(
      basePath,
      t.seo.compareTitle(TAX_YEAR),
      t.seo.compareDesc(TAX_YEAR),
      t.seo.compareH1(TAX_YEAR),
      t.seo.compareQuickAnswer({
        gross: grossStr,
        place: placeFull,
        netMonthly: netMonthlyStr,
        eff: effStr,
      }),
      [
        { name: t.seo.homeBreadcrumb, url: localizedUrl('/') },
        { name: t.seo.compareBreadcrumb, url: localizedUrl(basePath) },
      ]
    );
  }

  if (routeKind === 'reverse') {
    const basePath = '/reverse-calculator';
    return finalize(
      basePath,
      t.seo.reverseTitle(TAX_YEAR),
      t.seo.reverseDesc(TAX_YEAR),
      t.seo.reverseH1(TAX_YEAR),
      t.seo.reverseQuickAnswer({
        place: placeFull,
        year: TAX_YEAR,
        netMonthly: netMonthlyStr,
        gross: grossStr,
      }),
      [
        { name: t.seo.homeBreadcrumb, url: localizedUrl('/') },
        { name: t.seo.reverseBreadcrumb, url: localizedUrl(basePath) },
      ]
    );
  }

  if (routeKind === 'salary') {
    const amountSlug = Math.round(result.grossAnnual);
    const subSlug = regionSlug || citySlug;
    const basePath = subSlug
      ? `/${country.slug}/${subSlug}/${amountSlug}-after-tax`
      : `/${country.slug}/${amountSlug}-after-tax`;

    const placeForTitle = subDisplayName || country.shortName;
    const rawTitle = t.seo.salaryTitle(grossStr, placeForTitle, TAX_YEAR);
    const chosenTitle =
      rawTitle.length <= 60
        ? rawTitle
        : t.seo.salaryTitleShort(grossStr, placeForTitle, TAX_YEAR);

    const savingsPhrase = savingsFormatted ? t.seo.savingsPhrase(savingsFormatted) : '';
    const desc = t.seo.salaryDesc({
      gross: grossStr,
      place: placeForTitle,
      netAnnual: netAnnualStr,
      netMonthly: netMonthlyStr,
      year: TAX_YEAR,
      eff: effStr,
      savingsPhrase,
    });

    const breadcrumbs = [
      { name: t.seo.homeBreadcrumb, url: localizedUrl('/') },
      { name: country.shortName, url: localizedUrl(`/${country.routeSlug}`) },
    ];
    if (subSlug && subDisplayName) {
      breadcrumbs.push({
        name: `${grossStr} ${t.seo.inWord} ${subDisplayName}`,
        url: localizedUrl(basePath),
      });
    } else {
      breadcrumbs.push({
        name: `${grossStr} ${t.seo.afterTaxSuffix}`,
        url: localizedUrl(basePath),
      });
    }

    return finalize(
      basePath,
      chosenTitle,
      desc,
      subDisplayName
        ? t.seo.salaryH1WithSub(grossStr, subDisplayName, TAX_YEAR)
        : t.seo.salaryH1Country(grossStr, country.name, TAX_YEAR),
      t.seo.salaryQuickAnswer({
        gross: grossStr,
        place: placeFull,
        year: TAX_YEAR,
        netAnnual: netAnnualStr,
        netMonthly: netMonthlyStr,
        totalTax: totalTaxStr,
        eff: effStr,
        marg: margStr,
      }),
      breadcrumbs
    );
  }

  if (routeKind === 'country') {
    const basePath = `/${country.routeSlug}`;
    return finalize(
      basePath,
      t.seo.countryTitle(country.shortName, TAX_YEAR),
      t.seo.countryDesc(country.name, TAX_YEAR),
      t.seo.countryH1(country.name, TAX_YEAR),
      t.seo.countryQuickAnswer({
        gross: grossStr,
        place: placeFull,
        year: TAX_YEAR,
        netAnnual: netAnnualStr,
        netMonthly: netMonthlyStr,
        totalTax: totalTaxStr,
        eff: effStr,
        marg: margStr,
      }),
      [
        { name: t.seo.homeBreadcrumb, url: localizedUrl('/') },
        { name: country.name, url: localizedUrl(basePath) },
      ]
    );
  }

  // Home
  return finalize(
    '/',
    t.seo.homeTitle(TAX_YEAR),
    t.seo.homeDesc(TAX_YEAR),
    t.seo.homeH1(TAX_YEAR),
    t.seo.homeQuickAnswer({
      gross: grossStr,
      place: placeFull,
      year: TAX_YEAR,
      netAnnual: netAnnualStr,
      netMonthly: netMonthlyStr,
      totalTax: totalTaxStr,
      eff: effStr,
    }),
    [{ name: t.seo.homeBreadcrumb, url: localizedUrl('/') }]
  );
}

export function applySeoHead(payload: PageSeoPayload): void {
  if (typeof document === 'undefined') return;

  // Dynamic <html lang="...">
  document.documentElement.lang = payload.htmlLang;
  document.title = payload.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', payload.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', payload.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', payload.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', payload.canonicalUrl);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', payload.ogLocale);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', payload.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', payload.description);

  // Self-referencing canonical tag
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', payload.canonicalUrl);

  // Complete hreflang cluster (en, es, de, fr, pt, hi + x-default)
  document.querySelectorAll('link[rel="alternate"][data-satg-hreflang="1"]').forEach((el) => el.remove());
  for (const entry of payload.hreflangs) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', entry.hreflang);
    link.setAttribute('href', entry.href);
    link.setAttribute('data-satg-hreflang', '1');
    document.head.appendChild(link);
  }

  // Localized JSON-LD structured data graph
  const ldId = 'satg-json-ld';
  let script = document.getElementById(ldId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = ldId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const schemaGraph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: `SalaryAfterTaxGlobal (${TAX_YEAR})`,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'All',
        inLanguage: payload.htmlLang,
        url: payload.canonicalUrl,
        description: payload.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: payload.breadcrumbs.map((b, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: b.name,
          item: b.url,
        })),
      },
      {
        '@type': 'FAQPage',
        inLanguage: payload.htmlLang,
        mainEntity: payload.faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.answer,
          },
        })),
      },
    ],
  };

  script.textContent = JSON.stringify(schemaGraph);
}
