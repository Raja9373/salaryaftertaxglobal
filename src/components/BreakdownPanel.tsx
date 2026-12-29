import { TranslationDictionary } from '../i18n/translations';
import { CountryConfig, TaxCalculationResult } from '../types/tax';
import { formatMoney, formatPercent } from '../utils/formatters';
import { BreakdownChart } from './BreakdownChart';

interface BreakdownPanelProps {
  country: CountryConfig;
  result: TaxCalculationResult;
  t: TranslationDictionary;
}

export function BreakdownPanel({ country, result, t }: BreakdownPanelProps) {
  const periodRows = [
    { key: 'annual', label: t.periods.annual, gross: result.grossAnnual, tax: result.totalTax, ded: result.preTaxDeduction, net: result.periods.annual },
    { key: 'monthly', label: t.periods.monthly, gross: result.grossAnnual / 12, tax: result.totalTax / 12, ded: result.preTaxDeduction / 12, net: result.periods.monthly },
    { key: 'biWeekly', label: t.periods.biWeekly, gross: result.grossAnnual / 26, tax: result.totalTax / 26, ded: result.preTaxDeduction / 26, net: result.periods.biWeekly },
    { key: 'weekly', label: t.periods.weekly, gross: result.grossAnnual / 52, tax: result.totalTax / 52, ded: result.preTaxDeduction / 52, net: result.periods.weekly },
    { key: 'daily', label: t.periods.daily, gross: result.grossAnnual / 260, tax: result.totalTax / 260, ded: result.preTaxDeduction / 260, net: result.periods.daily },
    { key: 'hourly', label: t.periods.hourly, gross: result.grossAnnual / country.workingHoursPerYear, tax: result.totalTax / country.workingHoursPerYear, ded: result.preTaxDeduction / country.workingHoursPerYear, net: result.periods.hourly },
  ];

  return (
    <div className="space-y-6">
      {/* Primary KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden print-card">
        <div className="bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">{t.metrics.netAnnualTakeHome}</p>
          <p className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-emerald-700 truncate">
            {formatMoney(result.netAnnual, result.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatMoney(result.periods.monthly, result.currency)} / {t.metrics.perMonth}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">{t.metrics.totalTaxSocial}</p>
          <p className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 truncate">
            {formatMoney(result.totalTax, result.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatMoney(result.totalTax / 12, result.currency)} / {t.metrics.perMonth}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">{t.metrics.effectiveTaxRate}</p>
          <p className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-amber-700">
            {formatPercent(result.effectiveTaxRate)}
          </p>
          <p className="mt-1 text-xs text-slate-500">{t.metrics.avgShareOfGross}</p>
        </div>

        <div className="bg-white p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500">{t.metrics.marginalTaxRate}</p>
          <p className="mt-1.5 text-xl sm:text-2xl font-bold font-mono tabular-nums text-rose-700">
            {formatPercent(result.marginalTaxRate)}
          </p>
          <p className="mt-1 text-xs text-slate-500">{t.metrics.taxOnNextUnit}</p>
        </div>
      </div>

      {/* Allocation Chart */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 print-card">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <h2 className="text-base font-semibold text-slate-900">
            {t.breakdown.paycheckAllocation}
          </h2>
          <p className="text-xs text-slate-500">
            {country.name} · {t.metrics.taxableIncome} {formatMoney(result.taxableIncome, result.currency)}
          </p>
        </div>
        <BreakdownChart result={result} t={t} />
      </div>

      {/* Pay Period Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden print-card">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-100 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-base font-semibold text-slate-900">
            {t.breakdown.takeHomeByPeriod}
          </h2>
          <span className="text-xs text-slate-500 tabular-nums">
            {country.workingHoursPerYear.toLocaleString('en-US')} {t.breakdown.hrsYrSuffix}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-medium text-slate-500">
              <tr>
                <th className="text-left px-5 sm:px-6 py-3">{t.breakdown.periodCol}</th>
                <th className="text-right px-4 py-3">{t.metrics.grossPay}</th>
                <th className="text-right px-4 py-3">{t.metrics.totalTaxSocial}</th>
                {result.preTaxDeduction > 0 && (
                  <th className="text-right px-4 py-3">{t.metrics.preTax}</th>
                )}
                <th className="text-right px-5 sm:px-6 py-3 text-emerald-700">{t.metrics.netPay}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {periodRows.map((row) => (
                <tr key={row.key} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 sm:px-6 py-2.5 font-sans font-medium text-slate-800 whitespace-nowrap">
                    {row.label}
                  </td>
                  <td className="px-4 py-2.5 text-right text-slate-600 whitespace-nowrap">
                    {formatMoney(row.gross, result.currency, { decimals: row.key === 'hourly' ? 2 : 0 })}
                  </td>
                  <td className="px-4 py-2.5 text-right text-rose-700 whitespace-nowrap">
                    -{formatMoney(row.tax, result.currency, { decimals: row.key === 'hourly' ? 2 : 0 })}
                  </td>
                  {result.preTaxDeduction > 0 && (
                    <td className="px-4 py-2.5 text-right text-sky-700 whitespace-nowrap">
                      -{formatMoney(row.ded, result.currency, { decimals: row.key === 'hourly' ? 2 : 0 })}
                    </td>
                  )}
                  <td className="px-5 sm:px-6 py-2.5 text-right font-semibold text-emerald-700 whitespace-nowrap">
                    {formatMoney(row.net, result.currency, { decimals: row.key === 'hourly' ? 2 : 0 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Itemized Tax Lines + Progressive Bracket Table */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden print-card">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-base font-semibold text-slate-900">{t.breakdown.itemizedDeductions}</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {result.lineItems.map((item) => (
              <div key={item.label} className="px-5 py-3 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-800">{item.label}</p>
                  {item.note && <p className="text-xs text-slate-500 mt-0.5">{item.note}</p>}
                </div>
                <span
                  className={`font-mono tabular-nums text-sm font-medium whitespace-nowrap ${
                    item.amount < 0 ? 'text-emerald-700' : item.category === 'deduction' ? 'text-sky-700' : 'text-slate-900'
                  }`}
                >
                  {item.amount < 0
                    ? `-${formatMoney(Math.abs(item.amount), result.currency)}`
                    : formatMoney(item.amount, result.currency)}
                </span>
              </div>
            ))}
            <div className="px-5 py-3.5 bg-slate-50 flex items-center justify-between gap-4">
              <span className="text-sm font-semibold text-slate-900">{t.breakdown.totalTaxesContributions}</span>
              <span className="font-mono tabular-nums text-sm font-bold text-slate-900">
                {formatMoney(result.totalTax, result.currency)}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden print-card">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-base font-semibold text-slate-900">
              {country.slug === 'switzerland' ? t.breakdown.cantonalBrackets : t.breakdown.incomeTaxBrackets}
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs font-medium text-slate-500">
                <tr>
                  <th className="text-left px-5 py-2.5">{t.breakdown.bracketRange}</th>
                  <th className="text-right px-3 py-2.5">{t.breakdown.rateCol}</th>
                  <th className="text-right px-5 py-2.5">{t.breakdown.taxCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                {result.brackets
                  .filter((b) => b.taxableAmount > 0 || result.brackets.length <= 4)
                  .map((b, idx) => (
                    <tr key={`${b.label}-${idx}`} className="hover:bg-slate-50/70">
                      <td className="px-5 py-2.5 font-sans text-xs text-slate-700 whitespace-nowrap">
                        {b.label}
                      </td>
                      <td className="px-3 py-2.5 text-right text-xs text-slate-600">
                        {formatPercent(b.rate * 100, b.rate * 100 % 1 === 0 ? 0 : 1)}
                      </td>
                      <td className="px-5 py-2.5 text-right text-xs font-medium text-slate-900 whitespace-nowrap">
                        {formatMoney(b.taxAmount, result.currency)}
                      </td>
                    </tr>
                  ))}
                {result.brackets.every((b) => b.taxableAmount === 0) && (
                  <tr>
                    <td colSpan={3} className="px-5 py-6 text-center text-xs text-slate-500 font-sans">
                      {t.breakdown.noPositiveBracket}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
