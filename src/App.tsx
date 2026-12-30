import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, ExternalLink, Link2, Printer, Search, X } from 'lucide-react';
import {
  COUNTRIES,
  COUNTRY_BY_SLUG,
  TAX_YEAR,
  TRENDING_ROUTES,
} from './data/countries';
import { DEFAULT_EXCHANGE_RATES_USD, LAST_FX_UPDATED } from './data/exchangeRates';
import { getCityById, getMonthlyLivingTotal } from './data/pppCities';
import { TAX_AUTHORITIES } from './data/taxAuthorities';
import { CountrySlug, CurrencyCode, WorldRegion } from './types/tax';
import { calculateTax } from './utils/taxEngine';
import { formatMoney, formatPercent, formatSalaryLabelForCountry } from './utils/formatters';
import { buildShareUrl, extractFxOverrides, ParsedRoute, parseRoutePath, readUrlQueryParams, TrustRouteKind } from './utils/urlState';
import { applySeoHead, buildSeoPayload, buildTrustPageSeoPayload } from './utils/seo';
import { TrustPageSlug } from './config/site';
import { AdSlot } from './components/AdSlot';
import { TrustPage } from './components/TrustPages';
import { BreakdownPanel } from './components/BreakdownPanel';
import { PppPanel } from './components/PppPanel';
import { ReversePanel } from './components/ReversePanel';
import { ComparePanel } from './components/ComparePanel';
import { BonusPanel } from './components/BonusPanel';
import { ExchangeRateDrawer } from './components/ExchangeRateDrawer';
import { FaqSection } from './components/FaqSection';
import { IndiaRegimeCompare } from './components/IndiaRegimeCompare';
import { PrintSummaryCard } from './components/PrintSummaryCard';
import { SeoInsightsSection } from './components/SeoInsightsSection';
import { SalaryLadder } from './components/SalaryLadder';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { getTotalProgrammaticRouteCount } from './data/programmaticSalaries';
import { LocaleCode, stripLocalePrefix, withLocalePrefix } from './i18n/config';
import { ensureLocaleFont } from './i18n/fontLoader';
import { getTranslations, isLocaleLoaded, loadLocaleTranslations } from './i18n/translations';

type ActiveTab = 'breakdown' | 'ppp' | 'reverse' | 'compare' | 'bonus';

const TRUST_KINDS = new Set<TrustRouteKind>([
  'about',
  'methodology',
  'editorial-policy',
  'guides',
  'privacy-policy',
  'terms',
  'contact',
]);

function isTrustRoute(kind: ParsedRoute['kind']): kind is TrustRouteKind {
  return TRUST_KINDS.has(kind as TrustRouteKind);
}

function getInitialAppState() {
  const path = typeof window !== 'undefined' ? window.location.pathname : '/';
  const route = parseRoutePath(path);
  const query = readUrlQueryParams();

  const countrySlug: CountrySlug =
    route.countrySlug || query.country || 'us';
  const cfg = COUNTRY_BY_SLUG[countrySlug];

  const salary =
    route.amount ?? (query.salary !== undefined ? query.salary : cfg.defaultSalary);
  const regionId = route.regionId || query.region || cfg.defaultRegionId;
  const regimeId = query.regime || (cfg.hasRegimeToggle ? 'new' : undefined);
  const cityId = route.cityId || query.city || cfg.defaultCityId;
  const dedPct = query.dedPct ?? cfg.deductionDefaultPct;
  const studentLoan = Boolean(query.loan);
  const includeSocial =
    query.soc !== undefined ? query.soc : Boolean(cfg.socialToggleDefault);
  const applyRuling = Boolean(query.ruling);

  const taxYear = query.year ?? TAX_YEAR;
  const exchangeRates: Record<CurrencyCode, number> = {
    ...DEFAULT_EXCHANGE_RATES_USD,
    ...(query.fx || {}),
  };

  let tab: ActiveTab = query.tab || 'breakdown';
  if (route.kind === 'compare') tab = 'compare';
  if (route.kind === 'reverse') tab = 'reverse';

  return {
    locale: route.locale,
    routeKind: route.kind,
    countrySlug,
    regionSlug: route.regionSlug,
    citySlug: route.citySlug,
    salary,
    regionId,
    regimeId,
    cityId,
    dedPct,
    studentLoan,
    includeSocial,
    applyRuling,
    tab,
    taxYear,
    exchangeRates,
  };
}

export default function App() {
  const initial = useMemo(() => getInitialAppState(), []);

  const [locale, setLocale] = useState<LocaleCode>(initial.locale);
  const [routeKind, setRouteKind] = useState<ParsedRoute['kind']>(initial.routeKind);
  const [countrySlug, setCountrySlug] = useState<CountrySlug>(initial.countrySlug);
  const [regionSlug, setRegionSlug] = useState<string | undefined>(initial.regionSlug);
  const [citySlug, setCitySlug] = useState<string | undefined>(initial.citySlug);
  const [grossAnnual, setGrossAnnual] = useState<number>(initial.salary);
  const [regionId, setRegionId] = useState<string | undefined>(initial.regionId);
  const [regimeId, setRegimeId] = useState<string | undefined>(initial.regimeId);
  const [cityId, setCityId] = useState<string>(initial.cityId);
  const [deductionPct, setDeductionPct] = useState<number>(initial.dedPct);
  const [studentLoan, setStudentLoan] = useState<boolean>(initial.studentLoan);
  const [includeSocial, setIncludeSocial] = useState<boolean>(initial.includeSocial);
  const [applyRuling, setApplyRuling] = useState<boolean>(initial.applyRuling);
  const [activeTab, setActiveTab] = useState<ActiveTab>(initial.tab);
  const [taxYear, setTaxYear] = useState<number>(initial.taxYear);
  const [exchangeRates, setExchangeRates] = useState<Record<CurrencyCode, number>>(
    () => initial.exchangeRates
  );
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [compareCountryB, setCompareCountryB] = useState<CountrySlug | undefined>(() => {
    if (typeof window === 'undefined') return undefined;
    const cb = new URLSearchParams(window.location.search).get('compare') as CountrySlug | null;
    return cb && COUNTRY_BY_SLUG[cb] ? cb : undefined;
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [hubRegionFilter, setHubRegionFilter] = useState<'All' | WorldRegion>('All');
  const [hubSearch, setHubSearch] = useState('');

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const [translationVersion, setTranslationVersion] = useState(0);

  useEffect(() => {
    let active = true;
    ensureLocaleFont(locale);
    if (!isLocaleLoaded(locale)) {
      loadLocaleTranslations(locale)
        .then(() => {
          if (active) setTranslationVersion((v) => v + 1);
        })
        .catch(() => {
          // Falls back cleanly to English if chunk fails to fetch
        });
    }
    return () => {
      active = false;
    };
  }, [locale]);

  const t = useMemo(() => getTranslations(locale), [locale, translationVersion]);

  const country = COUNTRY_BY_SLUG[countrySlug];
  const selectedCity = useMemo(() => getCityById(cityId, countrySlug), [cityId, countrySlug]);
  const selectedRegion = useMemo(
    () => country.regions?.find((r) => r.id === regionId) || country.regions?.[0],
    [country.regions, regionId]
  );

  const taxInput = useMemo(
    () => ({
      countrySlug,
      grossAnnual,
      regionId: selectedRegion?.id,
      regimeId,
      preTaxDeductionPct: deductionPct,
      studentLoan,
      includeSocialToggle: includeSocial,
      applyRuling,
      taxYear,
    }),
    [countrySlug, grossAnnual, selectedRegion?.id, regimeId, deductionPct, studentLoan, includeSocial, applyRuling, taxYear]
  );

  const result = useMemo(() => calculateTax(taxInput), [taxInput]);

  const monthlySavingsLocal = useMemo(() => {
    return result.periods.monthly - getMonthlyLivingTotal(selectedCity);
  }, [result.periods.monthly, selectedCity]);

  const onTrustPage = isTrustRoute(routeKind);

  const seoPayload = useMemo(() => {
    if (isTrustRoute(routeKind)) {
      return buildTrustPageSeoPayload(`/${routeKind}` as TrustPageSlug);
    }
    return buildSeoPayload({
      locale,
      routeKind,
      countrySlug,
      result,
      regionName: selectedRegion?.name,
      regionSlug,
      citySlug,
      cityName: selectedCity.name,
      monthlySavingsLocal,
    });
  }, [locale, translationVersion, routeKind, countrySlug, result, selectedRegion?.name, regionSlug, citySlug, selectedCity.name, monthlySavingsLocal]);

  // Sync dynamic <title>, <meta description>, canonical tag, and JSON-LD schema
  useEffect(() => {
    applySeoHead(seoPayload);
  }, [seoPayload]);

  // Keep query params synchronized for instant sharing without login (skip on trust/policy pages)
  const fxOverrides = useMemo(() => extractFxOverrides(exchangeRates), [exchangeRates]);

  useEffect(() => {
    if (typeof window === 'undefined' || onTrustPage) return;
    const url = buildShareUrl(
      {
        country: countrySlug,
        salary: grossAnnual,
        region: selectedRegion?.id,
        regime: regimeId,
        city: selectedCity.id,
        dedPct: deductionPct,
        loan: studentLoan,
        soc: country.hasSocialToggle ? includeSocial : undefined,
        ruling: country.hasRulingToggle ? applyRuling : undefined,
        tab: activeTab,
        year: taxYear,
        fx: fxOverrides,
      },
      window.location.pathname
    );
    const parsed = new URL(url);
    window.history.replaceState({}, '', `${parsed.pathname}${parsed.search}`);
  }, [
    countrySlug,
    grossAnnual,
    selectedRegion?.id,
    regimeId,
    selectedCity.id,
    deductionPct,
    studentLoan,
    includeSocial,
    applyRuling,
    activeTab,
    taxYear,
    fxOverrides,
    country.hasSocialToggle,
    country.hasRulingToggle,
    onTrustPage,
  ]);

  const navigate = useCallback((rawPath: string) => {
    const [pathOnly, queryPart] = rawPath.split('?');
    const parsed = parseRoutePath(pathOnly || '/');
    const searchParams = new URLSearchParams(queryPart || '');
    setLocale(parsed.locale);
    setRouteKind(parsed.kind);
    setRegionSlug(parsed.regionSlug);
    setCitySlug(parsed.citySlug);

    if (parsed.kind === 'compare') {
      setActiveTab('compare');
      const qc = searchParams.get('country') as CountrySlug | null;
      const qs = Number(searchParams.get('salary'));
      const qcb = searchParams.get('compare') as CountrySlug | null;
      setCompareCountryB(qcb && COUNTRY_BY_SLUG[qcb] ? qcb : undefined);
      if (qc && COUNTRY_BY_SLUG[qc]) {
        const qCfg = COUNTRY_BY_SLUG[qc];
        setCountrySlug(qc);
        setGrossAnnual(Number.isFinite(qs) && qs > 0 ? qs : qCfg.defaultSalary);
        setRegionId(qCfg.defaultRegionId);
        setCityId(qCfg.defaultCityId);
      }
    } else if (parsed.kind === 'reverse') {
      setActiveTab('reverse');
    } else {
      setActiveTab('breakdown');
    }

    if (parsed.countrySlug) {
      const nextCfg = COUNTRY_BY_SLUG[parsed.countrySlug];
      setCountrySlug(parsed.countrySlug);
      setGrossAnnual(parsed.amount ?? nextCfg.defaultSalary);
      setRegionId(parsed.regionId || nextCfg.defaultRegionId);
      setRegimeId(nextCfg.hasRegimeToggle ? 'new' : undefined);
      setCityId(parsed.cityId || nextCfg.defaultCityId);
      setDeductionPct(nextCfg.deductionDefaultPct);
      setStudentLoan(false);
      setIncludeSocial(Boolean(nextCfg.socialToggleDefault));
      setApplyRuling(false);
    }

    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', rawPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectLocale = useCallback((nextLocale: LocaleCode, targetPath: string) => {
    setLocale(nextLocale);
    if (typeof window !== 'undefined') {
      const search = window.location.search || '';
      window.history.pushState({}, '', `${targetPath}${search}`);
    }
  }, []);

  // Browser back / forward support
  useEffect(() => {
    const onPopState = () => {
      const next = getInitialAppState();
      setLocale(next.locale);
      setRouteKind(next.routeKind);
      setCountrySlug(next.countrySlug);
      setRegionSlug(next.regionSlug);
      setCitySlug(next.citySlug);
      setGrossAnnual(next.salary);
      setRegionId(next.regionId);
      setRegimeId(next.regimeId);
      setCityId(next.cityId);
      setDeductionPct(next.dedPct);
      setStudentLoan(next.studentLoan);
      setIncludeSocial(next.includeSocial);
      setApplyRuling(next.applyRuling);
      setActiveTab(next.tab);
      setTaxYear(next.taxYear);
      setExchangeRates(next.exchangeRates);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleCountryChange = (newSlug: CountrySlug) => {
    const nextCfg = COUNTRY_BY_SLUG[newSlug];
    setCountrySlug(newSlug);
    setRegionSlug(undefined);
    setCitySlug(undefined);
    setGrossAnnual(nextCfg.defaultSalary);
    setRegionId(nextCfg.defaultRegionId);
    setRegimeId(nextCfg.hasRegimeToggle ? 'new' : undefined);
    setCityId(nextCfg.defaultCityId);
    setDeductionPct(nextCfg.deductionDefaultPct);
    setStudentLoan(false);
    setIncludeSocial(Boolean(nextCfg.socialToggleDefault));
    setApplyRuling(false);
    if (routeKind === 'salary' || routeKind === 'country') {
      setRouteKind('country');
      window.history.pushState({}, '', withLocalePrefix(`/${nextCfg.routeSlug}`, locale));
    }
  };

  const copyTextWithFallback = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below for restricted iframe contexts
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyShareLink = async () => {
    const url = buildShareUrl({
      country: countrySlug,
      salary: grossAnnual,
      region: selectedRegion?.id,
      regime: regimeId,
      city: selectedCity.id,
      dedPct: deductionPct,
      loan: studentLoan,
      soc: country.hasSocialToggle ? includeSocial : undefined,
      ruling: country.hasRulingToggle ? applyRuling : undefined,
      tab: activeTab,
      year: taxYear,
      fx: fxOverrides,
    });
    await copyTextWithFallback(url);
    setCopiedLink(true);
    showToast(t.nav.linkCopied);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopySummary = async () => {
    const lines = [
      t.summary.title(taxYear),
      `${t.summary.country}: ${country.name}${selectedRegion ? ` (${selectedRegion.name})` : ''}`,
      `${t.summary.grossAnnual}: ${formatMoney(result.grossAnnual, country.currency)}`,
      `${t.summary.netAnnual}: ${formatMoney(result.netAnnual, country.currency)}`,
      `${t.summary.netMonthly}: ${formatMoney(result.periods.monthly, country.currency)}`,
      `${t.summary.totalTaxSocial}: ${formatMoney(result.totalTax, country.currency)} (${formatPercent(result.effectiveTaxRate)} ${t.summary.effectiveWord} / ${formatPercent(result.marginalTaxRate)} ${t.summary.marginalWord})`,
      `${t.summary.estMonthlySavings(selectedCity.name)}: ${formatMoney(monthlySavingsLocal, country.currency)}`,
      `${t.summary.link}: ${window.location.href}`,
    ];
    await copyTextWithFallback(lines.join('\n'));
    setCopiedSummary(true);
    showToast(t.actions.copied);
    window.setTimeout(() => setCopiedSummary(false), 2200);
  };

  const handlePrint = () => {
    window.print();
  };

  const maxSalarySlider =
    country.currency === 'VND'
      ? 2000000000
      : country.currency === 'KRW'
      ? 250000000
      : country.currency === 'HUF' || country.currency === 'JPY'
      ? 25000000
      : country.currency === 'INR'
      ? 10000000
      : country.currency === 'TWD' || country.currency === 'THB'
      ? 3600000
      : country.currency === 'CZK' || country.currency === 'TRY'
      ? 3000000
      : country.currency === 'HKD' || country.currency === 'MXN' || country.currency === 'ZAR'
      ? 2500000
      : country.currency === 'SEK' || country.currency === 'NOK' || country.currency === 'DKK'
      ? 1800000
      : country.currency === 'AED' || country.currency === 'QAR' || country.currency === 'SAR'
      ? 1200000
      : country.currency === 'ILS'
      ? 900000
      : country.currency === 'PLN' || country.currency === 'BRL'
      ? 500000
      : 350000;

  const salaryStep =
    country.currency === 'VND'
      ? 10000000
      : country.currency === 'KRW'
      ? 1000000
      : country.currency === 'HUF' || country.currency === 'JPY'
      ? 100000
      : country.currency === 'INR'
      ? 50000
      : country.currency === 'CZK' || country.currency === 'TWD' || country.currency === 'THB' || country.currency === 'MXN' || country.currency === 'ZAR' || country.currency === 'TRY'
      ? 20000
      : country.currency === 'SEK' || country.currency === 'NOK' || country.currency === 'DKK' || country.currency === 'HKD'
      ? 10000
      : country.currency === 'AED' || country.currency === 'QAR' || country.currency === 'SAR' || country.currency === 'ILS'
      ? 5000
      : country.currency === 'BRL' || country.currency === 'MYR' || country.currency === 'PLN'
      ? 2000
      : 1000;

  const tabs: { id: ActiveTab; label: string }[] = [
    { id: 'breakdown', label: t.tabs.breakdown },
    { id: 'ppp', label: t.tabs.ppp },
    { id: 'reverse', label: t.tabs.reverse },
    { id: 'compare', label: t.tabs.compare },
    { id: 'bonus', label: t.tabs.bonus },
  ];

  // Featured country hub preview metrics
  const countryHubSummaries = useMemo(
    () =>
      COUNTRIES.map((c) => {
        const res = calculateTax({
          countrySlug: c.slug,
          grossAnnual: c.defaultSalary,
          regionId: c.defaultRegionId,
          regimeId: c.hasRegimeToggle ? 'new' : undefined,
        });
        return { country: c, result: res };
      }),
    []
  );

  const filteredCountryHubs = useMemo(() => {
    const q = hubSearch.trim().toLowerCase();
    return countryHubSummaries.filter(({ country: c }) => {
      if (hubRegionFilter !== 'All' && c.worldRegion !== hubRegionFilter) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q) ||
        c.worldRegion.toLowerCase().includes(q)
      );
    });
  }, [countryHubSummaries, hubRegionFilter, hubSearch]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar Contract: strictly 3 zones */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href={withLocalePrefix('/', locale)}
            onClick={(e) => {
              e.preventDefault();
              navigate(withLocalePrefix('/', locale));
            }}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            SalaryAfterTaxGlobal
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600" aria-label="Primary navigation">
            <a
              href={withLocalePrefix('/', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate(withLocalePrefix('/', locale));
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                routeKind === 'home' ? 'text-slate-900 underline underline-offset-4 decoration-emerald-600' : ''
              }`}
            >
              {t.nav.calculator}
            </a>
            <a
              href={onTrustPage ? `${withLocalePrefix('/', locale)}#country-hubs` : '#country-hubs'}
              onClick={
                onTrustPage
                  ? (e) => {
                      e.preventDefault();
                      navigate(withLocalePrefix('/', locale));
                    }
                  : undefined
              }
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.countries}
            </a>
            <a
              href={withLocalePrefix('/compare', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate(withLocalePrefix('/compare', locale));
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                routeKind === 'compare' ? 'text-slate-900 underline underline-offset-4 decoration-emerald-600' : ''
              }`}
            >
              {t.nav.compare}
            </a>
            <a
              href={withLocalePrefix('/reverse-calculator', locale)}
              onClick={(e) => {
                e.preventDefault();
                navigate(withLocalePrefix('/reverse-calculator', locale));
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                routeKind === 'reverse' ? 'text-slate-900 underline underline-offset-4 decoration-emerald-600' : ''
              }`}
            >
              {t.nav.netToGross}
            </a>
            <a
              href="/guides"
              onClick={(e) => {
                e.preventDefault();
                navigate('/guides');
              }}
              className={`hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 ${
                routeKind === 'guides' ? 'text-slate-900 underline underline-offset-4 decoration-emerald-600' : ''
              }`}
            >
              Guides
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher
              currentLocale={locale}
              basePath={stripLocalePrefix(seoPayload.basePath)}
              ariaLabel={t.nav.language}
              onSelectLocale={handleSelectLocale}
            />
            <button
              type="button"
              aria-label={copiedLink ? t.nav.linkCopied : t.nav.shareLink}
              onClick={handleCopyShareLink}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 text-xs font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" /> : <Link2 className="w-3.5 h-3.5" aria-hidden="true" />}
              <span className="hidden sm:inline">{copiedLink ? t.nav.linkCopied : t.nav.shareLink}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8">
        {/* Dedicated one-page Print / Save PDF Summary Card (hidden on screen, sole content on print) */}
        {!onTrustPage && (
          <PrintSummaryCard
            country={country}
            region={selectedRegion}
            city={selectedCity}
            result={result}
            taxYear={taxYear}
            dir={seoPayload.dir}
            canonicalUrl={seoPayload.canonicalUrl}
            exchangeRates={exchangeRates}
            t={t}
          />
        )}

        <div className={onTrustPage ? 'space-y-8' : 'print-screen-only space-y-8'}>
        {/* Top Ad Slot (CLS = 0, hidden on trust/policy pages) */}
        {!onTrustPage && <AdSlot slot="top" />}

        {/* Breadcrumbs + Hero Heading + 40-60 word Quick Answer Box */}
        <section className="space-y-4">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
            {seoPayload.breadcrumbs.map((crumb, idx) => {
              const isLast = idx === seoPayload.breadcrumbs.length - 1;
              const relPath = crumb.url.replace('https://www.salaryaftertaxglobal.com', '') || '/';
              return (
                <span key={crumb.url} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {isLast ? (
                    <span className="text-slate-700 font-medium">{crumb.name}</span>
                  ) : (
                    <a
                      href={relPath}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate(relPath);
                      }}
                      className="hover:text-slate-900 underline-offset-2 hover:underline"
                    >
                      {crumb.name}
                    </a>
                  )}
                </span>
              );
            })}
            {!onTrustPage && (
              <>
                <span aria-hidden="true" className="mx-1 text-slate-300">·</span>
                <label className="inline-flex items-center gap-1 text-slate-600">
                  <span>{t.actions.taxYear}:</span>
                  <select
                    aria-label={t.actions.taxYear}
                    value={taxYear}
                    onChange={(e) => setTaxYear(Number(e.target.value))}
                    className="bg-transparent font-mono font-semibold text-slate-900 focus:outline-none cursor-pointer"
                  >
                    <option value={2027}>2027</option>
                    <option value={2026}>2026</option>
                  </select>
                </label>
              </>
            )}
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 max-w-3xl">
              {seoPayload.h1}
            </h1>

            {!onTrustPage && (
              <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label={copiedSummary ? t.actions.copied : t.actions.copySummary}
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                  {copiedSummary ? t.actions.copied : t.actions.copySummary}
                </button>
                <button
                  type="button"
                  aria-label={t.actions.printPdf}
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  {t.actions.printPdf}
                </button>
              </div>
            )}
          </div>

          {/* 40-60 word Quick Answer Box directly below H1 */}
          <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-xl px-5 py-4">
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-800 max-w-4xl">
              {seoPayload.quickAnswer}
            </p>
          </div>

          {/* Side-by-side India New vs Old Regime mini-table on every /india/... route */}
          {!onTrustPage && countrySlug === 'india' && routeKind === 'salary' && (
            <IndiaRegimeCompare
              grossAnnual={grossAnnual}
              activeRegime={regimeId || 'new'}
              taxYear={taxYear}
              t={t}
              onSelectRegime={(r) => setRegimeId(r)}
            />
          )}
        </section>

        {isTrustRoute(routeKind) ? (
          <TrustPage
            page={`/${routeKind}` as TrustPageSlug}
            onNavigate={navigate}
            homeHref={withLocalePrefix('/', locale)}
          />
        ) : (
        <>
        {/* Primary Tab Bar */}
        <div className="no-print flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Main Workspace */}
        {activeTab === 'compare' ? (
          <div className="space-y-6">
            <ComparePanel
              exchangeRates={exchangeRates}
              initialCountryA={countrySlug}
              initialSalaryA={grossAnnual}
              initialCountryB={compareCountryB}
              taxYear={taxYear}
              t={t}
            />
            <ExchangeRateDrawer rates={exchangeRates} onChange={setExchangeRates} t={t} />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Sidebar Controls */}
            <section
              aria-label={t.controls.yourParameters}
              className="no-print lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h2 className="text-sm font-semibold text-slate-900">{t.controls.yourParameters}</h2>
                <span className="text-xs font-mono text-slate-500">{country.currency}</span>
              </div>

              {/* Country Selector */}
              <div className="space-y-1.5">
                <label htmlFor="country-select" className="text-xs font-medium text-slate-700">
                  {t.controls.country}
                </label>
                <select
                  id="country-select"
                  value={countrySlug}
                  onChange={(e) => handleCountryChange(e.target.value as CountrySlug)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name} ({c.currency})
                    </option>
                  ))}
                </select>
              </div>

              {/* Region / State / Canton Selector */}
              {country.regions && (
                <div className="space-y-1.5">
                  <label htmlFor="region-select" className="text-xs font-medium text-slate-700">
                    {country.regionLabel}
                  </label>
                  <select
                    id="region-select"
                    value={selectedRegion?.id}
                    onChange={(e) => setRegionId(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                  >
                    {country.regions.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}{r.note ? ` — ${r.note}` : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Gross Salary Input + Slider (hidden in reverse mode) */}
              {activeTab !== 'reverse' && (
                <div className="space-y-2.5">
                  <label htmlFor="gross-salary-input" className="text-xs font-medium text-slate-700">
                    {t.controls.grossAnnualSalary} ({country.currency})
                  </label>
                  <div className="relative">
                    <span className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm pointer-events-none">
                      {country.currencySymbol.trim()}
                    </span>
                    <input
                      id="gross-salary-input"
                      type="number"
                      dir="ltr"
                      min={0}
                      step={salaryStep}
                      value={grossAnnual}
                      onChange={(e) => setGrossAnnual(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full rounded-lg border border-slate-300 bg-white ps-12 pe-3 py-2.5 text-lg font-mono font-semibold tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                    />
                  </div>
                  <input
                    aria-label={t.controls.grossSalarySliderLabel}
                    type="range"
                    min={0}
                    max={maxSalarySlider}
                    step={salaryStep}
                    value={Math.min(grossAnnual, maxSalarySlider)}
                    onChange={(e) => setGrossAnnual(Number(e.target.value))}
                    className="w-full fintech-slider"
                  />
                  {/* Quick salary buttons */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {country.popularSalaries.slice(0, 5).map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setGrossAnnual(amt)}
                        className={`px-2 py-1 text-[11px] font-mono tabular-nums rounded border transition-colors cursor-pointer ${
                          grossAnnual === amt
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-medium'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {formatSalaryLabelForCountry(country.slug, amt)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* India Tax Regime Toggle */}
              {country.hasRegimeToggle && country.regimeOptions && (
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-slate-700 block">{t.controls.taxRegime}</span>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
                    {country.regimeOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setRegimeId(opt.id)}
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          (regimeId || 'new') === opt.id
                            ? 'bg-white text-slate-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.label.split(' ')[0]} {opt.label.split(' ')[1]}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Pre-tax Deduction / Pension Slider */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between text-xs">
                  <label htmlFor="deduction-slider" className="font-medium text-slate-700">
                    {country.deductionLabel}
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-slate-900">
                    {deductionPct}% ({formatMoney(result.preTaxDeduction, country.currency)})
                  </span>
                </div>
                <input
                  id="deduction-slider"
                  aria-label={country.deductionLabel}
                  type="range"
                  min={0}
                  max={country.deductionMaxPct}
                  step={1}
                  value={deductionPct}
                  onChange={(e) => setDeductionPct(Number(e.target.value))}
                  className="w-full fintech-slider"
                />
                <p className="text-[11px] text-slate-500 leading-snug">
                  {country.deductionHelp}
                </p>
              </div>

              {/* Country-Specific Toggles */}
              {country.hasStudentLoanToggle && (
                <label className="flex items-start gap-2.5 pt-2 border-t border-slate-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={studentLoan}
                    onChange={(e) => setStudentLoan(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                  />
                  <span className="text-xs text-slate-700 leading-snug">
                    {country.studentLoanLabel}
                  </span>
                </label>
              )}

              {country.hasSocialToggle && (
                <label className="flex items-start gap-2.5 pt-2 border-t border-slate-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeSocial}
                    onChange={(e) => setIncludeSocial(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                  />
                  <span className="text-xs text-slate-700 leading-snug">
                    {country.socialToggleLabel}
                  </span>
                </label>
              )}

              {country.hasRulingToggle && (
                <label className="flex items-start gap-2.5 pt-2 border-t border-slate-100 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyRuling}
                    onChange={(e) => setApplyRuling(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-emerald-600 focus:ring-emerald-600"
                  />
                  <span className="text-xs text-slate-700 leading-snug">
                    {country.rulingToggleLabel}
                  </span>
                </label>
              )}

              {/* Tax Year Note */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <p className="text-[11px] font-medium text-slate-500">
                  {country.taxYearNote}
                </p>
                <ul className="space-y-1.5">
                  {country.quickFacts.map((fact, i) => (
                    <li key={i} className="text-[11px] text-slate-600 leading-relaxed flex gap-2">
                      <span className="text-emerald-600 font-bold" aria-hidden="true">·</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-slate-100 flex flex-col gap-1 text-[11px] text-slate-500">
                  <span>Official tax authority:</span>
                  <a
                    href={TAX_AUTHORITIES[countrySlug].url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-emerald-700 hover:text-emerald-800 hover:underline underline-offset-2 w-fit"
                  >
                    {TAX_AUTHORITIES[countrySlug].agency} ({TAX_AUTHORITIES[countrySlug].acronym})
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </section>

            {/* Right Content Workspace */}
            <div className="lg:col-span-8 space-y-6 min-w-0">
              {activeTab === 'breakdown' && (
                <BreakdownPanel country={country} result={result} t={t} />
              )}
              {activeTab === 'ppp' && (
                <>
                  <PppPanel
                    country={country}
                    result={result}
                    cityId={selectedCity.id}
                    onCityChange={setCityId}
                    exchangeRates={exchangeRates}
                    t={t}
                  />
                  <ExchangeRateDrawer rates={exchangeRates} onChange={setExchangeRates} t={t} />
                </>
              )}
              {activeTab === 'reverse' && (
                <ReversePanel
                  country={country}
                  baseInput={{
                    countrySlug,
                    regionId: selectedRegion?.id,
                    regimeId,
                    preTaxDeductionPct: deductionPct,
                    studentLoan,
                    includeSocialToggle: includeSocial,
                    applyRuling,
                    taxYear,
                  }}
                  currentMonthlyNet={result.periods.monthly}
                  taxYear={taxYear}
                  t={t}
                  onApplyGrossToMain={(newGross) => {
                    setGrossAnnual(newGross);
                    setActiveTab('breakdown');
                  }}
                />
              )}
              {activeTab === 'bonus' && (
                <BonusPanel
                  country={country}
                  baseInput={taxInput}
                  baseResult={result}
                  t={t}
                />
              )}
            </div>
          </div>
        )}

        {/* Semantic keyword-rich H2 breakdown, monthly/hourly net & City 1 vs City 2 savings */}
        {(routeKind === 'home' || routeKind === 'country' || routeKind === 'salary') && (
          <SeoInsightsSection
            country={country}
            result={result}
            taxYear={taxYear}
          />
        )}

        {/* Salary Ladder & Regional Switcher on programmatic salary pages */}
        {routeKind === 'salary' && (
          <SalaryLadder
            countrySlug={countrySlug}
            countryName={country.name}
            currentAmount={grossAnnual}
            regionSlug={regionSlug}
            citySlug={citySlug}
            locale={locale}
            taxYear={taxYear}
            t={t}
            onNavigate={navigate}
          />
        )}

        {/* Mid In-Content Ad Slot (CLS = 0) */}
        <AdSlot slot="mid" />

        {/* Dynamic FAQs matching 1:1 with FAQPage JSON-LD schema */}
        <FaqSection faqs={seoPayload.faqs} countryName={country.name} taxYear={taxYear} t={t} />

        {/* Featured Country Hubs (all 40 countries with region filter & search) */}
        <section id="country-hubs" aria-labelledby="hubs-heading" className="space-y-4 scroll-mt-20">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="hubs-heading" className="text-lg font-semibold text-slate-900">
              {t.hubs.heading(taxYear)}
            </h2>
            <span className="text-xs text-slate-500 tabular-nums">
              {t.hubs.subtitle(COUNTRIES.length, getTotalProgrammaticRouteCount())}
            </span>
          </div>

          <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg overflow-x-auto">
              {(['All', 'Americas', 'Europe', 'Asia-Pacific', 'Middle East', 'Africa'] as const).map((region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setHubRegionFilter(region)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    hubRegionFilter === region
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.regions[region]}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={hubSearch}
                onChange={(e) => setHubSearch(e.target.value)}
                placeholder={t.controls.searchPlaceholder}
                aria-label={t.controls.filterCountriesAria}
                className="w-full rounded-lg border border-slate-300 bg-white ps-8 pe-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
          </div>

          {filteredCountryHubs.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              {t.hubs.noMatches(hubSearch)}{' '}
              <button
                type="button"
                onClick={() => {
                  setHubSearch('');
                  setHubRegionFilter('All');
                }}
                className="text-emerald-700 font-medium underline cursor-pointer"
              >
                {t.actions.showAllCountries}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {filteredCountryHubs.map(({ country: c, result: res }) => {
                const hubHref = withLocalePrefix(`/${c.routeSlug}`, locale);
                return (
                  <a
                    key={c.slug}
                    href={hubHref}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(hubHref);
                    }}
                    className={`block p-4 rounded-xl border transition-colors ${
                      countrySlug === c.slug && routeKind === 'country'
                        ? 'bg-emerald-50/60 border-emerald-300'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/60'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {c.shortName}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">{c.currency}</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-500 tabular-nums truncate">
                      {t.hubs.samplePrefix} {formatSalaryLabelForCountry(c.slug, c.defaultSalary)}
                    </p>
                    <p className="mt-0.5 text-sm font-mono font-semibold tabular-nums text-emerald-700 truncate">
                      {formatMoney(res.periods.monthly, c.currency)}{t.hubs.moNetSuffix}
                    </p>
                    <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
                      {t.hubs.effTaxPrefix} {formatPercent(res.effectiveTaxRate)} · {t.regions[c.worldRegion]}
                    </p>
                  </a>
                );
              })}
            </div>
          )}
        </section>

        {/* Trending in 2027 Internal Link Block (18 popular salary queries) */}
        <section aria-labelledby="trending-heading" className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="trending-heading" className="text-lg font-semibold text-slate-900">
              {t.trending.heading(taxYear)}
            </h2>
            <span className="text-xs text-slate-500">{t.trending.subtitle}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {TRENDING_ROUTES.map((item) => {
              const trendingHref = withLocalePrefix(item.path, locale);
              return (
                <a
                  key={item.path}
                  href={trendingHref}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(trendingHref);
                  }}
                  className="flex items-center justify-between gap-3 px-4 py-3 rounded-lg border border-slate-200 bg-white hover:border-emerald-300 hover:bg-emerald-50/30 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">{item.label}</p>
                    <p className="text-xs text-slate-500 truncate">{item.sublabel}</p>
                  </div>
                  <span className="text-xs font-medium text-emerald-700 shrink-0">{t.actions.view}</span>
                </a>
              );
            })}
          </div>
        </section>

        {/* Bottom Ad Slot (CLS = 0) */}
        <AdSlot slot="bottom" />
        </>
        )}
        </div>
      </main>

      <footer className="no-print border-t border-slate-200 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-5 text-xs text-slate-500">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1 max-w-2xl">
              <p className="font-semibold text-slate-800">SalaryAfterTaxGlobal.com</p>
              <p>
                {t.footer.disclaimer(TAX_YEAR)}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 shrink-0">
              <a
                href={withLocalePrefix('/compare', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(withLocalePrefix('/compare', locale));
                }}
                className="hover:text-slate-900"
              >
                {t.footer.offerComparator}
              </a>
              <a
                href={withLocalePrefix('/reverse-calculator', locale)}
                onClick={(e) => {
                  e.preventDefault();
                  navigate(withLocalePrefix('/reverse-calculator', locale));
                }}
                className="hover:text-slate-900"
              >
                {t.footer.netToGross}
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <nav aria-label="Trust and policy links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="/guides"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/guides');
                }}
                className={`hover:text-slate-900 ${routeKind === 'guides' ? 'text-slate-900 font-medium underline underline-offset-4' : ''}`}
              >
                Guides
              </a>
              <a
                href="/about"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/about');
                }}
                className={`hover:text-slate-900 ${routeKind === 'about' ? 'text-slate-900 font-medium underline underline-offset-4' : ''}`}
              >
                {t.footer.about}
              </a>
              <a
                href="/methodology"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/methodology');
                }}
                className={`hover:text-slate-900 ${routeKind === 'methodology' ? 'text-slate-900 font-medium underline underline-offset-4' : ''}`}
              >
                {t.footer.methodology}
              </a>
              <a
                href="/editorial-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/editorial-policy');
                }}
                className={`hover:text-slate-900 ${routeKind === 'editorial-policy' ? 'text-slate-900 font-medium underline underline-offset-4' : ''}`}
              >
                Editorial Policy
              </a>
              <a
                href="/privacy-policy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/privacy-policy');
                }}
                className={`hover:text-slate-900 ${routeKind === 'privacy-policy' ? 'text-slate-900 font-medium underline underline-offset-4' : ''}`}
              >
                {t.footer.privacyPolicy}
              </a>
              <a
                href="/terms"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/terms');
                }}
                className={`hover:text-slate-900 ${routeKind === 'terms' ? 'text-slate-900 font-medium underline underline-offset-4' : ''}`}
              >
                {t.footer.terms}
              </a>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/contact');
                }}
                className={`hover:text-slate-900 ${routeKind === 'contact' ? 'text-slate-900 font-medium underline underline-offset-4' : ''}`}
              >
                {t.footer.contact}
              </a>
            </nav>
            <span className="shrink-0 font-mono tabular-nums">
              Rates updated: {LAST_FX_UPDATED} · {t.footer.copyright(TAX_YEAR)}
            </span>
          </div>
        </div>
      </footer>

      {/* Non-blocking localized clipboard toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 z-50 flex items-center gap-2.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg border border-slate-700"
        >
          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" aria-hidden="true" />
          <span className="whitespace-nowrap">{toastMessage}</span>
          <button
            type="button"
            aria-label="Dismiss notification"
            onClick={() => setToastMessage(null)}
            className="ms-1 p-0.5 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
