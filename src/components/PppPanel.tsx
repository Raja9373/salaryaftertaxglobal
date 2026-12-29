import { useEffect, useState } from 'react';
import { getCitiesByCountry, getCityById } from '../data/pppCities';
import { convertCurrency } from '../data/exchangeRates';
import { TranslationDictionary } from '../i18n/translations';
import { CurrencyCode, CountryConfig, TaxCalculationResult } from '../types/tax';
import { formatMoney, formatPercent } from '../utils/formatters';

interface PppPanelProps {
  country: CountryConfig;
  result: TaxCalculationResult;
  cityId: string;
  onCityChange: (cityId: string) => void;
  exchangeRates: Record<CurrencyCode, number>;
  t: TranslationDictionary;
}

export function PppPanel({
  country,
  result,
  cityId,
  onCityChange,
  exchangeRates,
  t,
}: PppPanelProps) {
  const cities = getCitiesByCountry(country.slug);
  const selectedCity = getCityById(cityId, country.slug);

  const [rent, setRent] = useState(selectedCity.rent1BR);
  const [utilities, setUtilities] = useState(selectedCity.utilitiesInternet);
  const [groceries, setGroceries] = useState(selectedCity.groceries);
  const [transport, setTransport] = useState(selectedCity.transport);

  useEffect(() => {
    setRent(selectedCity.rent1BR);
    setUtilities(selectedCity.utilitiesInternet);
    setGroceries(selectedCity.groceries);
    setTransport(selectedCity.transport);
  }, [selectedCity.id, selectedCity.rent1BR, selectedCity.utilitiesInternet, selectedCity.groceries, selectedCity.transport]);

  const totalExpenses = rent + utilities + groceries + transport;
  const monthlyNet = result.periods.monthly;
  const monthlySavings = monthlyNet - totalExpenses;
  const annualSavings = monthlySavings * 12;
  const savingsRate = monthlyNet > 0 ? (monthlySavings / monthlyNet) * 100 : 0;

  // PPP Equivalent vs New York City (index = 100)
  const monthlyNetUsd = convertCurrency(monthlyNet, country.currency, 'USD', exchangeRates);
  const nycEquivalentUsd = monthlyNetUsd * (100 / selectedCity.pppIndexVsNYC);
  const monthlySavingsUsd = convertCurrency(monthlySavings, country.currency, 'USD', exchangeRates);

  const expenseRows = [
    { key: 'rent', label: t.ppp.rent, value: rent, setter: setRent, color: 'bg-slate-800' },
    { key: 'utilities', label: t.ppp.utilities, value: utilities, setter: setUtilities, color: 'bg-slate-500' },
    { key: 'groceries', label: t.ppp.groceries, value: groceries, setter: setGroceries, color: 'bg-amber-600' },
    { key: 'transport', label: t.ppp.transport, value: transport, setter: setTransport, color: 'bg-sky-600' },
  ];

  const handleReset = () => {
    setRent(selectedCity.rent1BR);
    setUtilities(selectedCity.utilitiesInternet);
    setGroceries(selectedCity.groceries);
    setTransport(selectedCity.transport);
  };

  return (
    <div className="space-y-6">
      {/* KPI summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.metrics.realMonthlySavings}</p>
          <p
            className={`mt-1.5 text-2xl font-bold font-mono tabular-nums ${
              monthlySavings >= 0 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {formatMoney(monthlySavings, country.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatPercent(savingsRate)} · {formatMoney(monthlySavingsUsd, 'USD')}/{t.metrics.perMonth}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.ppp.projectedAnnualSavings}</p>
          <p
            className={`mt-1.5 text-2xl font-bold font-mono tabular-nums ${
              annualSavings >= 0 ? 'text-slate-900' : 'text-rose-700'
            }`}
          >
            {formatMoney(annualSavings, country.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {t.ppp.afterLivingCostPrefix} {formatMoney(totalExpenses, country.currency)}{t.ppp.afterLivingCostSuffix}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.ppp.nycPowerEq}</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {formatMoney(nycEquivalentUsd * 12, 'USD')}
            <span className="text-xs font-sans font-normal text-slate-500">{t.ppp.yrNet}</span>
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {t.ppp.costIndexPrefix} {selectedCity.pppIndexVsNYC} · NYC 100
          </p>
        </div>
      </div>

      {/* City selector & editable cost breakdown */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              {t.ppp.cityCostHeading} ({selectedCity.name})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">{selectedCity.note}</p>
          </div>
          <div className="flex items-center gap-3">
            <label htmlFor="ppp-city-select" className="sr-only">
              {t.ppp.selectCity}
            </label>
            <select
              id="ppp-city-select"
              value={selectedCity.id}
              onChange={(e) => onCityChange(e.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
            >
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={handleReset}
              className="text-xs font-medium text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors whitespace-nowrap"
            >
              {t.actions.resetDefaults}
            </button>
          </div>
        </div>

        {/* Visual allocation bar against Monthly Net */}
        <div className="mt-5 mb-6">
          <div className="flex justify-between text-xs text-slate-600 mb-2 tabular-nums">
            <span>{t.ppp.monthlyNetLabel}: {formatMoney(monthlyNet, country.currency)}</span>
            <span>
              {t.ppp.expensesLabel}: {formatMoney(totalExpenses, country.currency)} (
              {monthlyNet > 0 ? formatPercent((totalExpenses / monthlyNet) * 100) : '0%'})
            </span>
          </div>
          <div className="h-3.5 w-full rounded-full bg-slate-100 overflow-hidden flex">
            {expenseRows.map((row) => {
              const width = monthlyNet > 0 ? Math.min(100, (row.value / monthlyNet) * 100) : 0;
              return (
                <div
                  key={row.key}
                  style={{ width: `${width}%` }}
                  className={`${row.color} h-full transition-all duration-200`}
                  title={`${row.label}: ${formatMoney(row.value, country.currency)}`}
                />
              );
            })}
            {monthlySavings > 0 && (
              <div
                style={{ width: `${Math.max(0, (monthlySavings / Math.max(1, monthlyNet)) * 100)}%` }}
                className="bg-emerald-600 h-full transition-all duration-200"
                title={`${t.ppp.savingsShort}: ${formatMoney(monthlySavings, country.currency)}`}
              />
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-slate-800" />{t.ppp.rentShort}</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-slate-500" />{t.ppp.utilitiesShort}</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-amber-600" />{t.ppp.groceriesShort}</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-sky-600" />{t.ppp.transportShort}</span>
            <span className="inline-flex items-center gap-1.5"><span className="w-2 h-2 rounded-sm bg-emerald-600" />{t.ppp.savingsShort}</span>
          </div>
        </div>

        {/* Editable numeric inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {expenseRows.map((row) => (
            <div key={row.key} className="space-y-1.5">
              <label
                htmlFor={`ppp-${row.key}`}
                className="flex items-center justify-between text-xs font-medium text-slate-700"
              >
                <span>{row.label}</span>
                <span className="text-slate-400 font-mono tabular-nums">{country.currency}/{t.metrics.perMonth}</span>
              </label>
              <input
                id={`ppp-${row.key}`}
                type="number"
                min={0}
                step={
                  country.currency === 'VND'
                    ? 500000
                    : country.currency === 'KRW'
                    ? 10000
                    : country.currency === 'HUF'
                    ? 5000
                    : country.currency === 'JPY' || country.currency === 'TWD' || country.currency === 'THB' || country.currency === 'TRY'
                    ? 1000
                    : country.currency === 'INR' || country.currency === 'CZK' || country.currency === 'MXN' || country.currency === 'ZAR'
                    ? 500
                    : country.currency === 'BRL'
                    ? 200
                    : country.currency === 'SEK' || country.currency === 'NOK' || country.currency === 'DKK' || country.currency === 'HKD' || country.currency === 'ILS' || country.currency === 'MYR' || country.currency === 'PLN'
                    ? 100
                    : 25
                }
                value={row.value}
                onChange={(e) => row.setter(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-mono tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
          ))}
        </div>

        <p className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
          {t.ppp.pppFootnote(formatMoney(monthlyNet, country.currency), selectedCity.name, selectedCity.pppIndexVsNYC)}
        </p>
      </div>
    </div>
  );
}
