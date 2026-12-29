import { useState, useEffect } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { CountryConfig, TaxCalculationInput } from '../types/tax';
import { solveGrossFromNetMonthly } from '../utils/taxEngine';
import { formatMoney, formatPercent } from '../utils/formatters';

interface ReversePanelProps {
  country: CountryConfig;
  baseInput: Omit<TaxCalculationInput, 'grossAnnual'>;
  currentMonthlyNet: number;
  taxYear: number;
  t: TranslationDictionary;
  onApplyGrossToMain: (gross: number) => void;
}

export function ReversePanel({
  country,
  baseInput,
  currentMonthlyNet,
  taxYear,
  t,
  onApplyGrossToMain,
}: ReversePanelProps) {
  const [targetMonthlyNet, setTargetMonthlyNet] = useState(
    Math.max(1000, Math.round(currentMonthlyNet))
  );

  // Sync when switching countries so the default target feels realistic
  useEffect(() => {
    setTargetMonthlyNet(Math.max(1000, Math.round(currentMonthlyNet)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country.slug]);

  const { requiredGrossAnnual, breakdown } = solveGrossFromNetMonthly(
    targetMonthlyNet,
    baseInput
  );

  const presets =
    country.currency === 'VND'
      ? [15000000, 25000000, 40000000, 60000000, 80000000]
      : country.currency === 'INR'
      ? [75000, 120000, 150000, 200000, 300000]
      : country.currency === 'JPY'
      ? [300000, 450000, 600000, 800000, 1000000]
      : country.currency === 'KRW'
      ? [3000000, 4500000, 6000000, 8000000, 10000000]
      : country.currency === 'HUF'
      ? [350000, 500000, 700000, 900000, 1200000]
      : country.currency === 'TWD' || country.currency === 'THB' || country.currency === 'CZK'
      ? [40000, 60000, 80000, 100000, 150000]
      : country.currency === 'MXN' || country.currency === 'ZAR' || country.currency === 'TRY'
      ? [25000, 40000, 60000, 80000, 120000]
      : country.currency === 'SEK' || country.currency === 'NOK' || country.currency === 'DKK' || country.currency === 'HKD'
      ? [25000, 35000, 45000, 60000, 80000]
      : country.currency === 'AED' || country.currency === 'QAR' || country.currency === 'SAR' || country.currency === 'ILS'
      ? [12000, 18000, 25000, 35000, 50000]
      : country.currency === 'PLN' || country.currency === 'BRL' || country.currency === 'MYR'
      ? [5000, 8000, 12000, 16000, 22000]
      : [3500, 5000, 7500, 10000, 12500];

  const inputStep =
    country.currency === 'VND'
      ? 1000000
      : country.currency === 'KRW'
      ? 100000
      : country.currency === 'HUF' || country.currency === 'JPY'
      ? 10000
      : country.currency === 'INR'
      ? 5000
      : country.currency === 'CZK' || country.currency === 'TWD' || country.currency === 'THB' || country.currency === 'MXN' || country.currency === 'ZAR' || country.currency === 'TRY'
      ? 2000
      : country.currency === 'SEK' || country.currency === 'NOK' || country.currency === 'DKK' || country.currency === 'HKD' || country.currency === 'ILS'
      ? 1000
      : country.currency === 'BRL' || country.currency === 'MYR' || country.currency === 'PLN'
      ? 500
      : 100;

  return (
    <div className="space-y-6">
      {/* Input Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {t.reverse.heading}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {t.reverse.subtitle(country.name, taxYear)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-end">
          <div className="space-y-1.5">
            <label htmlFor="reverse-target-input" className="text-sm font-medium text-slate-700">
              {t.reverse.targetLabel(country.currency)}
            </label>
            <div className="relative">
              <span className="absolute start-3.5 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-xs pointer-events-none">
                {country.currencySymbol.trim()}
              </span>
              <input
                id="reverse-target-input"
                type="number"
                dir="ltr"
                min={0}
                step={inputStep}
                value={targetMonthlyNet}
                onChange={(e) => setTargetMonthlyNet(Math.max(0, Number(e.target.value) || 0))}
                className="w-full rounded-lg border border-slate-300 bg-white ps-12 pe-4 py-2.5 text-lg font-mono font-semibold tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onApplyGrossToMain(requiredGrossAnnual)}
            className="px-4 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.actions.loadInBreakdown}
          </button>
        </div>

        {/* Preset Quick Targets */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-slate-500 me-1">{t.reverse.quickTargets}</span>
          {presets.map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setTargetMonthlyNet(val)}
              className={`px-2.5 py-1 rounded-md text-xs font-mono tabular-nums border transition-colors cursor-pointer ${
                Math.round(targetMonthlyNet) === val
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-medium'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {formatMoney(val, country.currency, { compact: true })}/{t.metrics.perMonth}
            </button>
          ))}
        </div>
      </div>

      {/* Solved Result */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.reverse.requiredGrossAnnual}</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-emerald-700">
            {formatMoney(requiredGrossAnnual, country.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatMoney(requiredGrossAnnual / 12, country.currency)} {t.reverse.grossPerMonth}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.reverse.annualTaxCost}</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {formatMoney(breakdown.totalTax, country.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {t.reverse.effectiveWord} {formatPercent(breakdown.effectiveTaxRate)} · {t.reverse.marginalWord} {formatPercent(breakdown.marginalTaxRate)}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.reverse.targetNetVerified}</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {formatMoney(breakdown.netAnnual, country.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatMoney(breakdown.periods.monthly, country.currency)} {t.reverse.netPerMonth}
          </p>
        </div>
      </div>

      {/* Visual Breakdown of Required Offer */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-semibold text-slate-900">
            {t.reverse.howGrossSplits}
          </h3>
          <span className="text-xs text-slate-500 font-mono tabular-nums">
            {t.reverse.multiplierLabel}: {targetMonthlyNet > 0 ? (requiredGrossAnnual / (targetMonthlyNet * 12)).toFixed(2) : '1.00'}x
          </span>
        </div>

        <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden flex">
          <div
            style={{ width: `${requiredGrossAnnual > 0 ? (breakdown.netAnnual / requiredGrossAnnual) * 100 : 100}%` }}
            className="bg-emerald-600 h-full transition-all duration-200"
          />
          <div
            style={{ width: `${requiredGrossAnnual > 0 ? (breakdown.totalTax / requiredGrossAnnual) * 100 : 0}%` }}
            className="bg-slate-700 h-full transition-all duration-200"
          />
          {breakdown.preTaxDeduction > 0 && (
            <div
              style={{ width: `${(breakdown.preTaxDeduction / Math.max(1, requiredGrossAnnual)) * 100}%` }}
              className="bg-sky-600 h-full transition-all duration-200"
            />
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs tabular-nums text-slate-600">
          <span>
            <strong className="text-emerald-700">{t.reverse.netPayLabel}</strong>{' '}
            {formatMoney(breakdown.netAnnual, country.currency)}
          </span>
          <span>
            <strong className="text-slate-800">{t.reverse.taxesSocialLabel}</strong>{' '}
            {formatMoney(breakdown.totalTax, country.currency)}
          </span>
          {breakdown.preTaxDeduction > 0 && (
            <span>
              <strong className="text-sky-700">{country.deductionLabel}:</strong>{' '}
              {formatMoney(breakdown.preTaxDeduction, country.currency)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
