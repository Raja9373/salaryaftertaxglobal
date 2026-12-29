import { useEffect, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { COUNTRIES, COUNTRY_BY_SLUG, TAX_YEAR } from '../data/countries';
import { getCitiesByCountry, getCityById, getMonthlyLivingTotal } from '../data/pppCities';
import { ALL_CURRENCIES, convertCurrency } from '../data/exchangeRates';
import { TranslationDictionary } from '../i18n/translations';
import { CountrySlug, CurrencyCode } from '../types/tax';
import { calculateTax } from '../utils/taxEngine';
import { formatMoney, formatPercent } from '../utils/formatters';

interface OfferState {
  countrySlug: CountrySlug;
  regionId?: string;
  cityId: string;
  grossAnnual: number;
  regimeId?: string;
}

interface ComparePanelProps {
  exchangeRates: Record<CurrencyCode, number>;
  initialCountryA?: CountrySlug;
  initialSalaryA?: number;
  initialCountryB?: CountrySlug;
  taxYear?: number;
  t: TranslationDictionary;
}

export function ComparePanel({
  exchangeRates,
  initialCountryA = 'india',
  initialSalaryA = 2500000,
  initialCountryB,
  taxYear = TAX_YEAR,
  t,
}: ComparePanelProps) {
  const [displayCurrency, setDisplayCurrency] = useState<CurrencyCode>('USD');

  const [offerA, setOfferA] = useState<OfferState>(() => {
    const cfg = COUNTRY_BY_SLUG[initialCountryA];
    return {
      countrySlug: initialCountryA,
      regionId: cfg.defaultRegionId,
      cityId: cfg.defaultCityId,
      grossAnnual: initialSalaryA,
      regimeId: cfg.hasRegimeToggle ? 'new' : undefined,
    };
  });

  const [offerB, setOfferB] = useState<OfferState>(() => {
    const fallback: CountrySlug =
      initialCountryB && initialCountryB !== initialCountryA
        ? initialCountryB
        : initialCountryA === 'us'
        ? 'uk'
        : 'us';
    const cfg = COUNTRY_BY_SLUG[fallback];
    return {
      countrySlug: fallback,
      regionId: cfg.defaultRegionId,
      cityId: fallback === 'us' ? 'austin' : cfg.defaultCityId,
      grossAnnual: cfg.defaultSalary,
      regimeId: cfg.hasRegimeToggle ? 'new' : undefined,
    };
  });

  useEffect(() => {
    const cfg = COUNTRY_BY_SLUG[initialCountryA];
    setOfferA({
      countrySlug: initialCountryA,
      regionId: cfg.defaultRegionId,
      cityId: cfg.defaultCityId,
      grossAnnual: initialSalaryA,
      regimeId: cfg.hasRegimeToggle ? 'new' : undefined,
    });
  }, [initialCountryA, initialSalaryA]);

  useEffect(() => {
    if (!initialCountryB || !COUNTRY_BY_SLUG[initialCountryB]) return;
    const cfg = COUNTRY_BY_SLUG[initialCountryB];
    setOfferB({
      countrySlug: initialCountryB,
      regionId: cfg.defaultRegionId,
      cityId: initialCountryB === 'us' ? 'austin' : cfg.defaultCityId,
      grossAnnual: cfg.defaultSalary,
      regimeId: cfg.hasRegimeToggle ? 'new' : undefined,
    });
  }, [initialCountryB]);

  const computeOffer = (o: OfferState) => {
    const cfg = COUNTRY_BY_SLUG[o.countrySlug];
    const city = getCityById(o.cityId, o.countrySlug);
    const tax = calculateTax({
      countrySlug: o.countrySlug,
      grossAnnual: o.grossAnnual,
      regionId: o.regionId,
      regimeId: o.regimeId,
      taxYear,
    });
    const livingLocal = getMonthlyLivingTotal(city);
    const savingsLocal = tax.periods.monthly - livingLocal;

    return {
      cfg,
      city,
      tax,
      livingLocal,
      savingsLocal,
      netMonthlyDisp: convertCurrency(tax.periods.monthly, cfg.currency, displayCurrency, exchangeRates),
      livingMonthlyDisp: convertCurrency(livingLocal, cfg.currency, displayCurrency, exchangeRates),
      savingsMonthlyDisp: convertCurrency(savingsLocal, cfg.currency, displayCurrency, exchangeRates),
      netAnnualDisp: convertCurrency(tax.netAnnual, cfg.currency, displayCurrency, exchangeRates),
      pppNetAnnualUsd:
        convertCurrency(tax.netAnnual, cfg.currency, 'USD', exchangeRates) * (100 / city.pppIndexVsNYC),
    };
  };

  const resA = computeOffer(offerA);
  const resB = computeOffer(offerB);

  const savingsWinner =
    Math.abs(resA.savingsMonthlyDisp - resB.savingsMonthlyDisp) < 10
      ? 'tie'
      : resA.savingsMonthlyDisp > resB.savingsMonthlyDisp
      ? 'A'
      : 'B';

  const savingsDiffAnnualDisp = Math.abs(resA.savingsMonthlyDisp - resB.savingsMonthlyDisp) * 12;

  const updateOfferCountry = (
    setter: React.Dispatch<React.SetStateAction<OfferState>>,
    newSlug: CountrySlug
  ) => {
    const cfg = COUNTRY_BY_SLUG[newSlug];
    setter({
      countrySlug: newSlug,
      regionId: cfg.defaultRegionId,
      cityId: cfg.defaultCityId,
      grossAnnual: cfg.defaultSalary,
      regimeId: cfg.hasRegimeToggle ? 'new' : undefined,
    });
  };

  const handleSwap = () => {
    const prevA = offerA;
    setOfferA(offerB);
    setOfferB(prevA);
  };

  const applyPreset = (
    a: OfferState,
    b: OfferState
  ) => {
    setOfferA(a);
    setOfferB(b);
  };

  const renderOfferEditor = (
    keyPrefix: 'a' | 'b',
    label: string,
    offer: OfferState,
    setter: React.Dispatch<React.SetStateAction<OfferState>>
  ) => {
    const cfg = COUNTRY_BY_SLUG[offer.countrySlug];
    const cities = getCitiesByCountry(offer.countrySlug);

    return (
      <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900">{label}</h3>
          <span className="text-xs font-mono text-slate-500">{cfg.currency}</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1">
            <label htmlFor={`compare-${keyPrefix}-country`} className="text-xs font-medium text-slate-600">{t.controls.country}</label>
            <select
              id={`compare-${keyPrefix}-country`}
              value={offer.countrySlug}
              onChange={(e) => updateOfferCountry(setter, e.target.value as CountrySlug)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              {COUNTRIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name} ({c.currency})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor={`compare-${keyPrefix}-city`} className="text-xs font-medium text-slate-600">{t.compare.cityCostOfLiving}</label>
            <select
              id={`compare-${keyPrefix}-city`}
              value={offer.cityId}
              onChange={(e) => setter({ ...offer, cityId: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {cfg.regions && (
          <div className="space-y-1">
            <label htmlFor={`compare-${keyPrefix}-region`} className="text-xs font-medium text-slate-600">{cfg.regionLabel}</label>
            <select
              id={`compare-${keyPrefix}-region`}
              value={offer.regionId || cfg.defaultRegionId}
              onChange={(e) => setter({ ...offer, regionId: e.target.value })}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
            >
              {cfg.regions.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="space-y-1">
          <label htmlFor={`compare-${keyPrefix}-gross`} className="text-xs font-medium text-slate-600">
            {t.compare.grossAnnualOffer(cfg.currency)}
          </label>
          <input
            id={`compare-${keyPrefix}-gross`}
            type="number"
            dir="ltr"
            min={0}
            step={
              cfg.currency === 'VND'
                ? 10000000
                : cfg.currency === 'KRW'
                ? 1000000
                : cfg.currency === 'HUF' || cfg.currency === 'JPY'
                ? 100000
                : cfg.currency === 'INR'
                ? 50000
                : cfg.currency === 'CZK' || cfg.currency === 'TWD' || cfg.currency === 'THB' || cfg.currency === 'MXN' || cfg.currency === 'ZAR' || cfg.currency === 'TRY'
                ? 20000
                : cfg.currency === 'SEK' || cfg.currency === 'NOK' || cfg.currency === 'DKK' || cfg.currency === 'HKD'
                ? 10000
                : cfg.currency === 'ILS' || cfg.currency === 'AED' || cfg.currency === 'QAR' || cfg.currency === 'SAR'
                ? 5000
                : cfg.currency === 'BRL' || cfg.currency === 'MYR' || cfg.currency === 'PLN'
                ? 2000
                : 1000
            }
            value={offer.grossAnnual}
            onChange={(e) =>
              setter({ ...offer, grossAnnual: Math.max(0, Number(e.target.value) || 0) })
            }
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base font-mono font-semibold tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header Controls & Quick Scenarios */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500">{t.compare.popularMatchups}</span>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                { countrySlug: 'india', cityId: 'bengaluru', grossAnnual: 2500000, regimeId: 'new' },
                { countrySlug: 'uk', cityId: 'london', grossAnnual: 55000 }
              )
            }
            className="px-2.5 py-1 text-xs rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            ₹25L Bengaluru vs £55k London
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                { countrySlug: 'us', regionId: 'tx', cityId: 'austin', grossAnnual: 95000 },
                { countrySlug: 'us', regionId: 'ca', cityId: 'sf', grossAnnual: 130000 }
              )
            }
            className="px-2.5 py-1 text-xs rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            $95k Austin vs $130k SF
          </button>
          <button
            type="button"
            onClick={() =>
              applyPreset(
                { countrySlug: 'germany', cityId: 'berlin', grossAnnual: 80000 },
                { countrySlug: 'uae', cityId: 'dubai', grossAnnual: 360000 }
              )
            }
            className="px-2.5 py-1 text-xs rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            €80k Berlin vs AED 360k Dubai
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t.actions.swap}
            onClick={handleSwap}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 cursor-pointer"
          >
            <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
            {t.actions.swap}
          </button>
          <select
            aria-label={t.compare.compareInPrefix}
            value={displayCurrency}
            onChange={(e) => setDisplayCurrency(e.target.value as CurrencyCode)}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-emerald-600 focus:outline-none"
          >
            {ALL_CURRENCIES.map((curr) => (
              <option key={curr} value={curr}>
                {t.compare.compareInPrefix} {curr}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dual Offer Editors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {renderOfferEditor('a', t.compare.offerA, offerA, setOfferA)}
        {renderOfferEditor('b', t.compare.offerB, offerB, setOfferB)}
      </div>

      {/* Winner Banner */}
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-xl px-5 py-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-emerald-950 font-medium">
          {savingsWinner === 'tie'
            ? t.compare.tieBanner(displayCurrency)
            : t.compare.winnerBanner(
                savingsWinner,
                savingsWinner === 'A' ? resA.city.name : resB.city.name,
                formatMoney(savingsDiffAnnualDisp, displayCurrency)
              )}
        </p>
        <span className="text-xs text-emerald-800/80">
          {t.compare.fxEditableNote}
        </span>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-medium text-slate-600 border-b border-slate-200">
              <tr>
                <th className="text-start px-5 py-3">{t.compare.metricCol}</th>
                <th className="text-end px-5 py-3">
                  {t.compare.offerA} · {resA.city.name}
                </th>
                <th className="text-end px-5 py-3">
                  {t.compare.offerB} · {resB.city.name}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              <tr>
                <td className="px-5 py-3 font-sans text-slate-700">{t.compare.grossAnnualLocal}</td>
                <td className="px-5 py-3 text-end">{formatMoney(resA.tax.grossAnnual, resA.cfg.currency)}</td>
                <td className="px-5 py-3 text-end">{formatMoney(resB.tax.grossAnnual, resB.cfg.currency)}</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-sans text-slate-700">{t.compare.netAnnualLocal}</td>
                <td className="px-5 py-3 text-end font-medium text-slate-900">{formatMoney(resA.tax.netAnnual, resA.cfg.currency)}</td>
                <td className="px-5 py-3 text-end font-medium text-slate-900">{formatMoney(resB.tax.netAnnual, resB.cfg.currency)}</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-sans text-slate-700">{t.metrics.effectiveTaxRate}</td>
                <td className="px-5 py-3 text-end text-amber-700">{formatPercent(resA.tax.effectiveTaxRate)}</td>
                <td className="px-5 py-3 text-end text-amber-700">{formatPercent(resB.tax.effectiveTaxRate)}</td>
              </tr>
              <tr className="bg-slate-50/40">
                <td className="px-5 py-3 font-sans text-slate-700">{t.compare.netMonthlyDisp(displayCurrency)}</td>
                <td className="px-5 py-3 text-end text-slate-900">{formatMoney(resA.netMonthlyDisp, displayCurrency)}</td>
                <td className="px-5 py-3 text-end text-slate-900">{formatMoney(resB.netMonthlyDisp, displayCurrency)}</td>
              </tr>
              <tr className="bg-slate-50/40">
                <td className="px-5 py-3 font-sans text-slate-700">{t.compare.estLivingCostDisp(displayCurrency)}</td>
                <td className="px-5 py-3 text-end text-rose-700">-{formatMoney(resA.livingMonthlyDisp, displayCurrency)}</td>
                <td className="px-5 py-3 text-end text-rose-700">-{formatMoney(resB.livingMonthlyDisp, displayCurrency)}</td>
              </tr>
              <tr>
                <td className="px-5 py-3.5 font-sans font-semibold text-slate-900">
                  {t.compare.realMonthlySavingsDisp(displayCurrency)}
                </td>
                <td
                  className={`px-5 py-3.5 text-end font-bold ${
                    savingsWinner === 'A' ? 'text-emerald-700' : resA.savingsMonthlyDisp < 0 ? 'text-rose-700' : 'text-slate-900'
                  }`}
                >
                  {formatMoney(resA.savingsMonthlyDisp, displayCurrency)}
                </td>
                <td
                  className={`px-5 py-3.5 text-end font-bold ${
                    savingsWinner === 'B' ? 'text-emerald-700' : resB.savingsMonthlyDisp < 0 ? 'text-rose-700' : 'text-slate-900'
                  }`}
                >
                  {formatMoney(resB.savingsMonthlyDisp, displayCurrency)}
                </td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-sans text-slate-700">{t.compare.nycPppNetAnnual}</td>
                <td className="px-5 py-3 text-end text-slate-600">{formatMoney(resA.pppNetAnnualUsd, 'USD')}</td>
                <td className="px-5 py-3 text-end text-slate-600">{formatMoney(resB.pppNetAnnualUsd, 'USD')}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
