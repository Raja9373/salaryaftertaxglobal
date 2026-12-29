import { useState } from 'react';
import { TranslationDictionary } from '../i18n/translations';
import { CountryConfig, TaxCalculationInput, TaxCalculationResult } from '../types/tax';
import { calculateTax } from '../utils/taxEngine';
import { formatMoney, formatPercent } from '../utils/formatters';

interface BonusPanelProps {
  country: CountryConfig;
  baseInput: TaxCalculationInput;
  baseResult: TaxCalculationResult;
  t: TranslationDictionary;
}

export function BonusPanel({ country, baseInput, baseResult, t }: BonusPanelProps) {
  const [hikePct, setHikePct] = useState(15);
  const [bonusAmount, setBonusAmount] = useState(
    Math.round(baseInput.grossAnnual * 0.1)
  );

  const hikeGross = baseInput.grossAnnual * (hikePct / 100);
  const totalExtraGross = hikeGross + bonusAmount;
  const newGross = baseInput.grossAnnual + totalExtraGross;

  const newResult = calculateTax({
    ...baseInput,
    grossAnnual: newGross,
  });

  const netGain = newResult.netAnnual - baseResult.netAnnual;
  const extraTaxPaid = totalExtraGross - netGain - (newResult.preTaxDeduction - baseResult.preTaxDeduction);
  const marginalTaxPctOnExtra = totalExtraGross > 0 ? Math.max(0, (extraTaxPaid / totalExtraGross) * 100) : baseResult.marginalTaxRate;
  const keepPctOnExtra = 100 - marginalTaxPctOnExtra;

  const maxBonusSlider = Math.max(10000, Math.round(baseInput.grossAnnual * 0.5));
  const bonusStep =
    country.currency === 'VND'
      ? 5000000
      : country.currency === 'KRW'
      ? 1000000
      : country.currency === 'HUF' || country.currency === 'JPY'
      ? 100000
      : country.currency === 'INR'
      ? 25000
      : country.currency === 'CZK' || country.currency === 'TWD' || country.currency === 'THB' || country.currency === 'MXN' || country.currency === 'ZAR' || country.currency === 'TRY'
      ? 10000
      : country.currency === 'SEK' || country.currency === 'NOK' || country.currency === 'DKK' || country.currency === 'HKD'
      ? 5000
      : country.currency === 'ILS' || country.currency === 'AED' || country.currency === 'QAR' || country.currency === 'SAR'
      ? 2000
      : country.currency === 'BRL' || country.currency === 'MYR' || country.currency === 'PLN'
      ? 1000
      : 500;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.bonus.actualNetGain}</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-emerald-700">
            +{formatMoney(netGain, country.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            +{formatMoney(netGain / 12, country.currency)} {t.bonus.monthAvg}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.bonus.taxFromExtra}</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-rose-700">
            {formatMoney(extraTaxPaid, country.currency)}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {formatPercent(marginalTaxPctOnExtra)} {t.bonus.effectiveMarginalHit}
          </p>
        </div>

        <div className="bg-white p-5">
          <p className="text-xs font-medium text-slate-500">{t.bonus.shareYouKeep}</p>
          <p className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-slate-900">
            {formatPercent(Math.max(0, keepPctOnExtra))}
          </p>
          <p className="mt-1 text-xs text-slate-500 tabular-nums">
            {t.bonus.ofExtraGross(formatMoney(totalExtraGross, country.currency))}
          </p>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-6">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            {t.bonus.heading}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {t.bonus.subtitle}
          </p>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label htmlFor="hike-slider" className="text-sm font-medium text-slate-700">
                {t.bonus.annualHikeLabel}
              </label>
              <span className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                {hikePct}% ({formatMoney(hikeGross, country.currency)})
              </span>
            </div>
            <input
              id="hike-slider"
              aria-label={t.bonus.annualHikeLabel}
              type="range"
              min={0}
              max={60}
              step={1}
              value={hikePct}
              onChange={(e) => setHikePct(Number(e.target.value))}
              className="w-full fintech-slider"
            />
            <div className="flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>0%</span>
              <span>30%</span>
              <span>60%</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label htmlFor="bonus-slider" className="text-sm font-medium text-slate-700">
                {t.bonus.oneTimeBonusLabel}
              </label>
              <span className="font-mono tabular-nums text-sm font-semibold text-slate-900">
                {formatMoney(bonusAmount, country.currency)}
              </span>
            </div>
            <input
              id="bonus-slider"
              aria-label={t.bonus.oneTimeBonusLabel}
              type="range"
              min={0}
              max={maxBonusSlider}
              step={bonusStep}
              value={Math.min(bonusAmount, maxBonusSlider)}
              onChange={(e) => setBonusAmount(Number(e.target.value))}
              className="w-full fintech-slider"
            />
            <div className="flex justify-between text-[11px] text-slate-400 tabular-nums">
              <span>0</span>
              <span>{formatMoney(maxBonusSlider / 2, country.currency, { compact: true })}</span>
              <span>{formatMoney(maxBonusSlider, country.currency, { compact: true })}</span>
            </div>
          </div>
        </div>

        {/* Visual Split Bar */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex justify-between text-xs font-medium text-slate-600">
            <span>{t.bonus.whereExtraGoes(formatMoney(totalExtraGross, country.currency))}</span>
            <span className="font-mono tabular-nums">
              {t.bonus.newGross}: {formatMoney(newGross, country.currency)}
            </span>
          </div>
          <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden flex">
            <div
              style={{ width: `${Math.max(0, Math.min(100, keepPctOnExtra))}%` }}
              className="bg-emerald-600 h-full transition-all duration-200"
            />
            <div
              style={{ width: `${Math.max(0, Math.min(100, marginalTaxPctOnExtra))}%` }}
              className="bg-rose-600 h-full transition-all duration-200"
            />
          </div>
          <div className="flex items-center justify-between text-xs tabular-nums">
            <span className="text-emerald-700 font-medium">
              {t.bonus.keptLabel}: {formatMoney(netGain, country.currency)} ({formatPercent(Math.max(0, keepPctOnExtra))})
            </span>
            <span className="text-rose-700 font-medium">
              {t.metrics.totalTaxSocial}: {formatMoney(extraTaxPaid, country.currency)} ({formatPercent(marginalTaxPctOnExtra)})
            </span>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-xs font-medium text-slate-500">
              <tr>
                <th className="text-start px-4 py-2.5">{t.bonus.metricCol}</th>
                <th className="text-end px-4 py-2.5">{t.bonus.currentCol}</th>
                <th className="text-end px-4 py-2.5">{t.bonus.withHikeCol}</th>
                <th className="text-end px-4 py-2.5">{t.bonus.diffCol}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              <tr>
                <td className="px-4 py-2.5 font-sans text-slate-700">{t.bonus.grossAnnualRow}</td>
                <td className="px-4 py-2.5 text-end">{formatMoney(baseResult.grossAnnual, country.currency)}</td>
                <td className="px-4 py-2.5 text-end">{formatMoney(newResult.grossAnnual, country.currency)}</td>
                <td className="px-4 py-2.5 text-end text-slate-900">+{formatMoney(totalExtraGross, country.currency)}</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-sans text-slate-700">{t.metrics.totalTaxSocial}</td>
                <td className="px-4 py-2.5 text-end">{formatMoney(baseResult.totalTax, country.currency)}</td>
                <td className="px-4 py-2.5 text-end">{formatMoney(newResult.totalTax, country.currency)}</td>
                <td className="px-4 py-2.5 text-end text-rose-700">+{formatMoney(extraTaxPaid, country.currency)}</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-sans font-medium text-slate-900">{t.metrics.netAnnualTakeHome}</td>
                <td className="px-4 py-2.5 text-end">{formatMoney(baseResult.netAnnual, country.currency)}</td>
                <td className="px-4 py-2.5 text-end font-semibold text-emerald-700">{formatMoney(newResult.netAnnual, country.currency)}</td>
                <td className="px-4 py-2.5 text-end font-semibold text-emerald-700">+{formatMoney(netGain, country.currency)}</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 font-sans text-slate-700">{t.metrics.effectiveTaxRate}</td>
                <td className="px-4 py-2.5 text-end">{formatPercent(baseResult.effectiveTaxRate)}</td>
                <td className="px-4 py-2.5 text-end">{formatPercent(newResult.effectiveTaxRate)}</td>
                <td className="px-4 py-2.5 text-end text-slate-700">
                  {newResult.effectiveTaxRate >= baseResult.effectiveTaxRate ? '+' : ''}
                  {formatPercent(newResult.effectiveTaxRate - baseResult.effectiveTaxRate)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
