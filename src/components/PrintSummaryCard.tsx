import { getMonthlyLivingTotal } from '../data/pppCities';
import { convertCurrency } from '../data/exchangeRates';
import { TranslationDictionary } from '../i18n/translations';
import {
  CityLivingCost,
  CountryConfig,
  CurrencyCode,
  RegionOption,
  TaxCalculationResult,
} from '../types/tax';
import { formatMoney, formatPercent } from '../utils/formatters';

interface PrintSummaryCardProps {
  country: CountryConfig;
  region?: RegionOption;
  city: CityLivingCost;
  result: TaxCalculationResult;
  taxYear: number;
  dir: 'ltr' | 'rtl';
  canonicalUrl: string;
  exchangeRates: Record<CurrencyCode, number>;
  t: TranslationDictionary;
}

export function PrintSummaryCard({
  country,
  region,
  city,
  result,
  taxYear,
  dir,
  canonicalUrl,
  exchangeRates,
  t,
}: PrintSummaryCardProps) {
  const livingTotal = getMonthlyLivingTotal(city);
  const monthlyNet = result.periods.monthly;
  const monthlySavings = monthlyNet - livingTotal;
  const annualSavings = monthlySavings * 12;
  const savingsRate = monthlyNet > 0 ? (monthlySavings / monthlyNet) * 100 : 0;
  const monthlyNetUsd = convertCurrency(monthlyNet, country.currency, 'USD', exchangeRates);
  const nycEqAnnualUsd = monthlyNetUsd * (100 / city.pppIndexVsNYC) * 12;

  const livingRows = [
    { label: t.ppp.rent, value: city.rent1BR },
    { label: t.ppp.utilities, value: city.utilitiesInternet },
    { label: t.ppp.groceries, value: city.groceries },
    { label: t.ppp.transport, value: city.transport },
  ];

  const periodRows = [
    { label: t.periods.annual, gross: result.grossAnnual, net: result.periods.annual },
    { label: t.periods.monthly, gross: result.grossAnnual / 12, net: result.periods.monthly },
    { label: t.periods.biWeekly, gross: result.grossAnnual / 26, net: result.periods.biWeekly },
    { label: t.periods.weekly, gross: result.grossAnnual / 52, net: result.periods.weekly },
  ];

  return (
    <section
      dir={dir}
      aria-hidden="true"
      className="print-only-summary hidden print:block text-slate-900 bg-white"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 border-b-2 border-slate-900 pb-3 mb-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
            SalaryAfterTaxGlobal.com
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5 leading-tight">
            {t.summary.title(taxYear)}
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            {country.name}
            {region ? ` · ${region.name}` : ''}
            {` · ${city.name}`}
            {` · ${country.currency}`}
          </p>
        </div>
        <div className="text-end shrink-0">
          <div className="inline-block border border-slate-300 rounded px-2.5 py-1 bg-slate-50">
            <span className="text-[10px] uppercase tracking-wider text-slate-500 block">
              {t.actions.taxYear}
            </span>
            <span className="text-base font-mono font-bold tabular-nums text-slate-900">
              {taxYear}
            </span>
          </div>
        </div>
      </div>

      {/* Key Metrics Strip */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        <div className="border border-slate-200 rounded-lg p-2.5 bg-slate-50">
          <p className="text-[10px] font-medium text-slate-500">{t.summary.grossAnnual}</p>
          <p className="text-sm font-mono font-bold tabular-nums text-slate-900 mt-1">
            {formatMoney(result.grossAnnual, country.currency)}
          </p>
          <p className="text-[10px] text-slate-500 font-mono tabular-nums mt-0.5">
            {formatMoney(result.grossAnnual / 12, country.currency)} / {t.metrics.perMonth}
          </p>
        </div>

        <div className="border border-emerald-300 rounded-lg p-2.5 bg-emerald-50/70">
          <p className="text-[10px] font-medium text-emerald-900">{t.metrics.netAnnualTakeHome}</p>
          <p className="text-sm font-mono font-bold tabular-nums text-emerald-800 mt-1">
            {formatMoney(result.netAnnual, country.currency)}
          </p>
          <p className="text-[10px] text-emerald-800 font-mono tabular-nums mt-0.5">
            {formatMoney(monthlyNet, country.currency)} / {t.metrics.perMonth}
          </p>
        </div>

        <div className="border border-slate-200 rounded-lg p-2.5 bg-white">
          <p className="text-[10px] font-medium text-slate-500">{t.metrics.effectiveTaxRate}</p>
          <p className="text-sm font-mono font-bold tabular-nums text-amber-700 mt-1">
            {formatPercent(result.effectiveTaxRate)}
          </p>
          <p className="text-[10px] text-slate-500 font-mono tabular-nums mt-0.5">
            {formatMoney(result.totalTax, country.currency)}
          </p>
        </div>

        <div className="border border-slate-200 rounded-lg p-2.5 bg-white">
          <p className="text-[10px] font-medium text-slate-500">{t.metrics.marginalTaxRate}</p>
          <p className="text-sm font-mono font-bold tabular-nums text-rose-700 mt-1">
            {formatPercent(result.marginalTaxRate)}
          </p>
          <p className="text-[10px] text-slate-500 mt-0.5 truncate">
            {t.metrics.taxOnNextUnit}
          </p>
        </div>
      </div>

      {/* Main Two-Column Body: Tax Breakdown + City PPP Living Cost */}
      <div className="grid grid-cols-12 gap-4 mb-4">
        {/* Tax Breakdown Table */}
        <div className="col-span-7 border border-slate-200 rounded-lg overflow-hidden">
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200">
            <h3 className="text-xs font-semibold text-slate-900">
              {t.breakdown.itemizedDeductions}
            </h3>
          </div>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-slate-100">
              {result.lineItems.map((item) => (
                <tr key={item.label}>
                  <td className="px-3 py-1.5 text-slate-700">
                    <span className="font-medium text-slate-800">{item.label}</span>
                  </td>
                  <td
                    className={`px-3 py-1.5 text-end font-mono tabular-nums whitespace-nowrap font-medium ${
                      item.amount < 0 ? 'text-emerald-700' : 'text-slate-900'
                    }`}
                  >
                    {item.amount < 0
                      ? `-${formatMoney(Math.abs(item.amount), result.currency)}`
                      : formatMoney(item.amount, result.currency)}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-semibold">
                <td className="px-3 py-2 text-slate-900">
                  {t.breakdown.totalTaxesContributions}
                </td>
                <td className="px-3 py-2 text-end font-mono tabular-nums text-slate-900">
                  {formatMoney(result.totalTax, result.currency)}
                </td>
              </tr>
              <tr className="bg-emerald-50/60 font-bold">
                <td className="px-3 py-2 text-emerald-900">
                  {t.metrics.netAnnualTakeHome}
                </td>
                <td className="px-3 py-2 text-end font-mono tabular-nums text-emerald-800">
                  {formatMoney(result.netAnnual, result.currency)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* City Living Cost & Real Monthly Savings */}
        <div className="col-span-5 border border-slate-200 rounded-lg overflow-hidden flex flex-col">
          <div className="bg-slate-100 px-3 py-2 border-b border-slate-200">
            <h3 className="text-xs font-semibold text-slate-900">
              {t.ppp.cityCostHeading} ({city.name})
            </h3>
          </div>
          <table className="w-full text-xs flex-1">
            <tbody className="divide-y divide-slate-100">
              {livingRows.map((row) => (
                <tr key={row.label}>
                  <td className="px-3 py-1.5 text-slate-700">{row.label}</td>
                  <td className="px-3 py-1.5 text-end font-mono tabular-nums text-slate-900 whitespace-nowrap">
                    {formatMoney(row.value, country.currency)}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50 font-semibold">
                <td className="px-3 py-1.5 text-slate-900">{t.ppp.expensesLabel}</td>
                <td className="px-3 py-1.5 text-end font-mono tabular-nums text-rose-700 whitespace-nowrap">
                  -{formatMoney(livingTotal, country.currency)}
                </td>
              </tr>
              <tr className="bg-emerald-50/70 font-bold">
                <td className="px-3 py-2 text-emerald-900">{t.metrics.realMonthlySavings}</td>
                <td
                  className={`px-3 py-2 text-end font-mono tabular-nums whitespace-nowrap ${
                    monthlySavings >= 0 ? 'text-emerald-800' : 'text-rose-700'
                  }`}
                >
                  {formatMoney(monthlySavings, country.currency)}
                </td>
              </tr>
            </tbody>
          </table>
          <div className="border-t border-slate-200 px-3 py-2 bg-slate-50/80 text-[10px] text-slate-600 space-y-0.5 tabular-nums">
            <div className="flex justify-between">
              <span>{t.ppp.projectedAnnualSavings}</span>
              <span className="font-mono font-semibold text-slate-900">
                {formatMoney(annualSavings, country.currency)} ({formatPercent(savingsRate)})
              </span>
            </div>
            <div className="flex justify-between">
              <span>{t.ppp.nycPowerEq}</span>
              <span className="font-mono font-semibold text-slate-900">
                {formatMoney(nycEqAnnualUsd, 'USD')}{t.ppp.yrNet}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Pay Period Strip */}
      <div className="border border-slate-200 rounded-lg overflow-hidden mb-4">
        <div className="bg-slate-100 px-3 py-1.5 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-xs font-semibold text-slate-900">
            {t.breakdown.takeHomeByPeriod}
          </h3>
          <span className="text-[10px] text-slate-500 font-mono tabular-nums">
            {country.workingHoursPerYear.toLocaleString('en-US')} {t.breakdown.hrsYrSuffix}
          </span>
        </div>
        <div className="grid grid-cols-4 divide-x rtl:divide-x-reverse divide-slate-200 text-xs">
          {periodRows.map((row) => (
            <div key={row.label} className="px-3 py-2">
              <p className="text-[10px] text-slate-500">{row.label}</p>
              <p className="font-mono font-bold tabular-nums text-emerald-700 mt-0.5">
                {formatMoney(row.net, country.currency)}
              </p>
              <p className="text-[10px] font-mono tabular-nums text-slate-500">
                {t.metrics.grossPay}: {formatMoney(row.gross, country.currency)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Attribution Footer */}
      <footer className="border-t border-slate-300 pt-2.5 flex items-start justify-between gap-4 text-[10px] text-slate-500">
        <div className="space-y-0.5 max-w-[72%]">
          <p className="font-semibold text-slate-800">
            salaryaftertaxglobal.com — {t.summary.title(taxYear)}
          </p>
          <p>{t.footer.disclaimer(taxYear)}</p>
        </div>
        <div className="text-end font-mono shrink-0">
          <p className="text-slate-700 break-all max-w-[200px]">{canonicalUrl}</p>
          <p className="mt-0.5">{t.ppp.costIndexPrefix} {city.pppIndexVsNYC} · NYC 100</p>
        </div>
      </footer>
    </section>
  );
}
