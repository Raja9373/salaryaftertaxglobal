import { ANALYTICS_CONFIG, SITE_CONFIG, TrustPageSlug } from '../config/site';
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
  dir: 'ltr' | 'rtl';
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
  isTrustPage?: boolean;
}

function clampMetaDescription(text: string): string {
  if (text.length <= 158) return text;
  const trimmed = text.slice(0, 155);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${lastSpace > 120 ? trimmed.slice(0, lastSpace) : trimmed}...`;
}

function clampTitle(text: string): string {
  if (text.length <= 62) return text;
  const trimmed = text.slice(0, 62);
  const lastSpace = trimmed.lastIndexOf(' ');
  return (lastSpace > 42 ? trimmed.slice(0, lastSpace) : trimmed).trimEnd();
}

function getLocalTaxHook(countrySlug: CountrySlug, regionSlug?: string): string | undefined {
  if (countrySlug === 'us') {
    if (regionSlug === 'texas' || regionSlug === 'florida' || regionSlug === 'washington') {
      return '0% State Tax';
    }
    if (regionSlug === 'california') return 'CA + SDI';
    if (regionSlug === 'new-york') return 'NY State Tax';
  }
  if (countrySlug === 'canada') {
    if (regionSlug === 'ontario') return 'ON + CPP/EI';
    if (regionSlug === 'british-columbia') return 'BC + CPP/EI';
  }
  if (countrySlug === 'switzerland') {
    if (regionSlug === 'zurich') return 'ZH Canton Tax';
    if (regionSlug === 'zug') return 'Low Canton Tax';
    if (regionSlug === 'geneva') return 'GE Canton Tax';
  }
  if (countrySlug === 'uae' || countrySlug === 'qatar' || countrySlug === 'saudi-arabia') {
    return '0% Income Tax';
  }
  return undefined;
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

  const localTaxHook = getLocalTaxHook(countrySlug, regionSlug);
  const isEn = locale === DEFAULT_LOCALE;
  const savingsFormatted =
    monthlySavingsLocal !== undefined
      ? formatMoney(monthlySavingsLocal, country.currency)
      : undefined;

  const faqs: PageFaqItem[] = isEn
    ? [
        {
          question: `How much is ${grossStr} a year after tax in ${faqPlace}?`,
          answer: `In ${TAX_YEAR}, a ${grossStr} gross salary in ${faqPlace}${localTaxHook ? ` (${localTaxHook})` : ''} leaves about ${netAnnualStr} per year after ${totalTaxStr} in income taxes and mandatory social contributions — an effective tax rate of ${effStr} and a marginal rate of ${margStr}.`,
        },
        {
          question: `What is the monthly take-home pay on a ${grossStr} salary in ${faqPlace} in ${TAX_YEAR}?`,
          answer: `On ${grossStr} gross in ${faqPlace} in ${TAX_YEAR}, your estimated monthly paycheck after tax and social deductions is ${netMonthlyStr}/mo (${netAnnualStr}/yr). Adjust pension deductions or regional toggles above to fine-tune your exact net pay.`,
        },
        {
          question: `Is ${grossStr} a good salary to live comfortably in ${cityLabel}?`,
          answer:
            monthlySavingsLocal !== undefined && savingsFormatted
              ? monthlySavingsLocal >= 0
                ? `Yes — after typical single-adult monthly living costs in ${cityLabel} (1BR rent, utilities, groceries, and transport), a ${netMonthlyStr}/mo take-home pay leaves an estimated ${savingsFormatted}/mo in real savings. Customize the PPP tab with your actual rent.`
                : `It is tight in ${cityLabel}: baseline monthly costs exceed your ${netMonthlyStr}/mo net pay by ${formatMoney(Math.abs(monthlySavingsLocal), country.currency)}/mo. Sharing housing or choosing a lower-cost district can help keep your budget positive.`
              : `Open the PPP & Living Costs tab to compare your ${netMonthlyStr}/mo net take-home pay against typical 1BR rent, utilities, groceries, and transport costs in ${cityLabel}.`,
        },
      ]
    : t.seo.faqs({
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
    dir: locDef.dir,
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
      isEn ? `Compare Salary After Tax Between Countries ${TAX_YEAR} (PPP Tool)` : t.seo.compareTitle(TAX_YEAR),
      isEn
        ? `Compare ${TAX_YEAR} net take-home pay, income tax, social contributions, and city living costs across 40 countries side by side with our free PPP tool.`
        : t.seo.compareDesc(TAX_YEAR),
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
      isEn ? `Gross to Net & Reverse Salary Calculator ${TAX_YEAR} – Target Pay` : t.seo.reverseTitle(TAX_YEAR),
      isEn
        ? `Calculate the exact ${TAX_YEAR} gross annual salary required to hit your target monthly net take-home pay after taxes and social deductions in 40 countries.`
        : t.seo.reverseDesc(TAX_YEAR),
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
    const hookTitleCandidate =
      isEn && localTaxHook
        ? `${grossStr} After Tax in ${placeForTitle} (${localTaxHook}, ${TAX_YEAR})`
        : undefined;
    const baseSalaryTitle = isEn
      ? `${grossStr} After Tax in ${placeForTitle} (${TAX_YEAR}) – Net Pay`
      : t.seo.salaryTitle(grossStr, placeForTitle, TAX_YEAR);
    const chosenTitle =
      isEn && hookTitleCandidate && hookTitleCandidate.length <= 62
        ? hookTitleCandidate
        : baseSalaryTitle.length <= 62
        ? baseSalaryTitle
        : isEn
        ? `${grossStr} After Tax in ${placeForTitle} (${TAX_YEAR})`
        : t.seo.salaryTitleShort(grossStr, placeForTitle, TAX_YEAR);

    const savingsPhrase = savingsFormatted ? t.seo.savingsPhrase(savingsFormatted) : '';
    const desc = isEn
      ? `${grossStr} gross in ${placeForTitle}${localTaxHook ? ` (${localTaxHook})` : ''} is ${netAnnualStr} net/year (${netMonthlyStr}/mo) after ${effStr} tax in ${TAX_YEAR}. See full tax & living cost breakdown.`
      : t.seo.salaryDesc({
          gross: grossStr,
          place: placeForTitle,
          netAnnual: netAnnualStr,
          netMonthly: netMonthlyStr,
          year: TAX_YEAR,
          eff: effStr,
          savingsPhrase,
        });

    const quickAnswerSavings =
      monthlySavingsLocal !== undefined && savingsFormatted
        ? monthlySavingsLocal >= 0
          ? `After baseline living costs in ${cityLabel}, estimated real savings are ${savingsFormatted}/mo.`
          : `Baseline living costs in ${cityLabel} exceed net pay by ${formatMoney(Math.abs(monthlySavingsLocal), country.currency)}/mo.`
        : `Compare your net pay against ${cityLabel} living costs below.`;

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
      isEn
        ? `On ${grossStr} gross in ${placeFull} (${TAX_YEAR}), your estimated net take-home pay is ${netAnnualStr}/year (${netMonthlyStr}/month) after ${totalTaxStr} in taxes and social deductions. Effective tax rate: ${effStr}; marginal rate: ${margStr}. ${quickAnswerSavings}`
        : t.seo.salaryQuickAnswer({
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
    const fullCountryTitle = `${country.shortName} Salary After Tax Calculator ${TAX_YEAR} – Take-Home Pay`;
    const countryTitle = isEn
      ? fullCountryTitle.length <= 62
        ? fullCountryTitle
        : `${country.shortName} Salary After Tax ${TAX_YEAR} – Take-Home Pay`
      : t.seo.countryTitle(country.shortName, TAX_YEAR);

    const countrySavingsNote =
      savingsFormatted && monthlySavingsLocal !== undefined
        ? monthlySavingsLocal >= 0
          ? `After typical ${cityLabel} living costs, real savings are about ${savingsFormatted}/mo.`
          : `Compare with ${cityLabel} monthly rent and living expenses below.`
        : `Compare take-home pay against ${cityLabel} living costs below.`;

    return finalize(
      basePath,
      countryTitle,
      isEn
        ? `Calculate your ${TAX_YEAR} ${country.name} net take-home pay, income tax, social contributions & monthly salary after tax. Includes PPP city costs.`
        : t.seo.countryDesc(country.name, TAX_YEAR),
      t.seo.countryH1(country.name, TAX_YEAR),
      isEn
        ? `A typical ${grossStr} salary in ${placeFull} (${TAX_YEAR}) yields ${netAnnualStr}/year (${netMonthlyStr}/month) net after ${totalTaxStr} in taxes and social deductions. Effective rate: ${effStr}; marginal rate: ${margStr}. ${countrySavingsNote}`
        : t.seo.countryQuickAnswer({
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
  const homeSavingsNote =
    savingsFormatted && monthlySavingsLocal !== undefined && monthlySavingsLocal >= 0
      ? `After typical ${cityLabel} living costs, that leaves about ${savingsFormatted}/mo.`
      : `Adjust country, city, or deductions to estimate real monthly savings.`;

  return finalize(
    '/',
    isEn ? `Salary After Tax Calculator ${TAX_YEAR} – 40 Countries | Global` : t.seo.homeTitle(TAX_YEAR),
    isEn
      ? `Calculate exact ${TAX_YEAR} take-home pay, income tax, social contributions & monthly net salary across 40 countries. Includes PPP city living costs.`
      : t.seo.homeDesc(TAX_YEAR),
    t.seo.homeH1(TAX_YEAR),
    isEn
      ? `Estimate ${TAX_YEAR} take-home pay across 40 countries instantly. For example, ${grossStr} gross in ${placeFull} nets ${netAnnualStr}/year (${netMonthlyStr}/month) after ${totalTaxStr} in tax — ${effStr} effective and ${margStr} marginal. ${homeSavingsNote}`
      : t.seo.homeQuickAnswer({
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

export function buildTrustPageSeoPayload(page: TrustPageSlug): PageSeoPayload {
  const canonicalUrl = `${CANONICAL_ORIGIN}${page}`;
  const homeUrl = `${CANONICAL_ORIGIN}/`;

  const metaBySlug: Record<
    TrustPageSlug,
    { title: string; description: string; h1: string; quickAnswer: string; breadcrumb: string }
  > = {
    '/about': {
      title: `About ${SITE_CONFIG.name} – Mission & Privacy`,
      description: `Learn how ${SITE_CONFIG.domain} helps job seekers, expats, and remote workers calculate 2027 after-tax pay privately across 40 countries.`,
      h1: `About ${SITE_CONFIG.domain}`,
      quickAnswer: `${SITE_CONFIG.domain} is a free, browser-based global take-home pay calculator covering 40 countries, 30 currencies, and 80+ cities with zero login or server-side salary tracking.`,
      breadcrumb: 'About',
    },
    '/methodology': {
      title: `Tax & PPP Methodology (${TAX_YEAR}) | ${SITE_CONFIG.name}`,
      description: `See how we model ${TAX_YEAR} progressive tax brackets, social contributions, static USD exchange rates, and city PPP costs across 40 countries.`,
      h1: `Calculation Methodology (${TAX_YEAR})`,
      quickAnswer: `All estimates run deterministically in your browser using ${TAX_YEAR} single-filer tax slabs, statutory employee social caps, editable USD FX baselines, and illustrative city living-cost tables.`,
      breadcrumb: 'Methodology',
    },
    '/editorial-policy': {
      title: `Editorial Policy & Official Tax Sources | ${SITE_CONFIG.name}`,
      description: `How ${SITE_CONFIG.domain} sources, verifies, and updates ${TAX_YEAR} tax brackets across 40 official government revenue authorities and weekly FX baselines.`,
      h1: 'Editorial Policy & Official Sources',
      quickAnswer: `We prioritize primary government tax authorities across all 40 supported countries, refresh USD FX rates weekly, and keep advertising completely separate from calculation logic.`,
      breadcrumb: 'Editorial Policy',
    },
    '/guides': {
      title: `Global Tax & Take-Home Pay Guides (${TAX_YEAR}) | ${SITE_CONFIG.name}`,
      description: `Practical ${TAX_YEAR} guides on effective vs. marginal tax rates, PPP salary comparisons, zero-tax expat hubs, reverse net-to-gross math, and India tax regimes.`,
      h1: `Global Tax & Take-Home Pay Guides (${TAX_YEAR})`,
      quickAnswer: `Clear, formula-backed guides explaining progressive tax rates, PPP living-cost math, expat taxation trade-offs, and offer negotiation strategies across 40 countries.`,
      breadcrumb: 'Guides',
    },
    '/privacy-policy': {
      title: `Privacy Policy & Ad Disclosure | ${SITE_CONFIG.name}`,
      description: `Read our privacy policy covering client-side local salary calculations, cookies, analytics, and Google AdSense third-party ad preferences.`,
      h1: 'Privacy Policy',
      quickAnswer: `Entered salary inputs never leave your browser. This policy explains local processing, optional analytics, and how to opt out of personalized Google AdSense advertising.`,
      breadcrumb: 'Privacy Policy',
    },
    '/terms': {
      title: `Terms of Use & Tax Disclaimer | ${SITE_CONFIG.name}`,
      description: `Terms of use and ${TAX_YEAR} financial disclaimer for ${SITE_CONFIG.domain}. All figures are estimates—verify filings with a tax advisor.`,
      h1: 'Terms of Use & Disclaimer',
      quickAnswer: `Figures shown on ${SITE_CONFIG.domain} are informational ${TAX_YEAR} estimates only and do not constitute tax, legal, or financial advice. Verify official filings locally.`,
      breadcrumb: 'Terms & Disclaimer',
    },
    '/contact': {
      title: `Contact & Tax Data Updates | ${SITE_CONFIG.name}`,
      description: `Contact ${SITE_CONFIG.domain} at ${SITE_CONFIG.contactEmail} to report ${TAX_YEAR} tax bracket updates, city cost corrections, or feedback.`,
      h1: 'Contact Us',
      quickAnswer: `Reach our team at ${SITE_CONFIG.contactEmail} to flag ${TAX_YEAR} bracket updates, social contribution caps, or city living-cost revisions with an official source link.`,
      breadcrumb: 'Contact',
    },
  };

  const meta = metaBySlug[page];
  return {
    locale: DEFAULT_LOCALE,
    htmlLang: 'en',
    dir: 'ltr',
    ogLocale: 'en_US',
    title: clampTitle(meta.title),
    description: clampMetaDescription(meta.description),
    canonicalUrl,
    basePath: page,
    hreflangs: [],
    h1: meta.h1,
    quickAnswer: meta.quickAnswer,
    faqs: [],
    breadcrumbs: [
      { name: 'Home', url: homeUrl },
      { name: meta.breadcrumb, url: canonicalUrl },
    ],
    isTrustPage: true,
  };
}

export function applySeoHead(payload: PageSeoPayload): void {
  if (typeof document === 'undefined') return;

  // Dynamic <html lang="..." dir="...">
  document.documentElement.lang = payload.htmlLang;
  document.documentElement.dir = payload.dir;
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

  const ogImageUrl = `${CANONICAL_ORIGIN}/og-preview-2027.jpg`;
  const ogImageAlt = `${SITE_CONFIG.name} — ${TAX_YEAR} Global After-Tax Salary & PPP Calculator`;

  setMeta('meta[name="description"]', 'name', 'description', payload.description);
  setMeta(
    'meta[name="robots"]',
    'name',
    'robots',
    'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
  );
  if (ANALYTICS_CONFIG.gscVerificationToken) {
    setMeta(
      'meta[name="google-site-verification"]',
      'name',
      'google-site-verification',
      ANALYTICS_CONFIG.gscVerificationToken
    );
  }
  setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_CONFIG.domain);
  setMeta('meta[property="og:title"]', 'property', 'og:title', payload.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', payload.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', payload.canonicalUrl);
  setMeta('meta[property="og:locale"]', 'property', 'og:locale', payload.ogLocale);
  setMeta('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  setMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', ogImageUrl);
  setMeta('meta[property="og:image:type"]', 'property', 'og:image:type', 'image/jpeg');
  setMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
  setMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
  setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', ogImageAlt);
  setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', payload.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', payload.description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  setMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', ogImageAlt);

  // Self-referencing canonical tag
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', payload.canonicalUrl);

  // Complete 40-locale hreflang cluster + x-default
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

  const orgId = `${CANONICAL_ORIGIN}/#organization`;
  const siteId = `${CANONICAL_ORIGIN}/#website`;

  const commonNodes = [
    {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_CONFIG.domain,
      url: `${CANONICAL_ORIGIN}/`,
      email: SITE_CONFIG.contactEmail,
      logo: {
        '@type': 'ImageObject',
        url: `${CANONICAL_ORIGIN}/icon-512.png`,
        width: 512,
        height: 512,
      },
    },
    {
      '@type': 'WebSite',
      '@id': siteId,
      name: SITE_CONFIG.domain,
      url: `${CANONICAL_ORIGIN}/`,
      publisher: { '@id': orgId },
      inLanguage: payload.htmlLang,
    },
  ];

  const breadcrumbNode = {
    '@type': 'BreadcrumbList',
    itemListElement: payload.breadcrumbs.map((b, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: b.name,
      item: b.url,
    })),
  };

  const isGuidesPage = payload.basePath === '/guides';

  const schemaGraph = payload.isTrustPage
    ? {
        '@context': 'https://schema.org',
        '@graph': [
          ...commonNodes,
          {
            '@type': isGuidesPage ? 'CollectionPage' : 'WebPage',
            name: payload.title,
            url: payload.canonicalUrl,
            inLanguage: payload.htmlLang,
            description: payload.description,
            isPartOf: { '@id': siteId },
            publisher: { '@id': orgId },
          },
          breadcrumbNode,
        ],
      }
    : {
        '@context': 'https://schema.org',
        '@graph': [
          ...commonNodes,
          {
            '@type': 'SoftwareApplication',
            name: `SalaryAfterTaxGlobal (${TAX_YEAR})`,
            applicationCategory: 'FinanceApplication',
            operatingSystem: 'All',
            inLanguage: payload.htmlLang,
            url: payload.canonicalUrl,
            description: payload.description,
            publisher: { '@id': orgId },
            isPartOf: { '@id': siteId },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'USD',
            },
          },
          breadcrumbNode,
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
