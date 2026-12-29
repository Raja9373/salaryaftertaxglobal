import { TranslationDictionary } from '../i18n/translations';
import { calculateTax } from '../utils/taxEngine';
import { formatMoney, formatPercent, formatSalaryLabelForCountry } from '../utils/formatters';

interface IndiaRegimeCompareProps {
  grossAnnual: number;
  activeRegime: string;
  taxYear: number;
  t: TranslationDictionary;
  onSelectRegime: (regime: 'new' | 'old') => void;
}

/**
 * Side-by-side New Regime vs Old Regime (FY 2027) comparison mini-table.
 * Old Regime assumes a common ₹1.5L 80C + ₹50k NPS deduction baseline (₹2L cap)
 * so Indian salaried users immediately see whether switching saves tax.
 */
export function IndiaRegimeCompare({
  grossAnnual,
  activeRegime,
  taxYear,
  t,
  onSelectRegime,
}: IndiaRegimeCompareProps) {
  const newRes = calculateTax({
    countrySlug: 'india',
    grossAnnual,
    regimeId: 'new',
    preTaxDeductionPct: 0,
  });

  // Model Old Regime with a typical ₹2L combined 80C/NPS deduction ceiling
  const oldDedPct = grossAnnual > 0 ? Math.min(15, (200000 / grossAnnual) * 100) : 0;
  const oldRes = calculateTax({
    countrySlug: 'india',
    grossAnnual,
    regimeId: 'old',
    preTaxDeductionPct: oldDedPct,
  });

  const taxSavingsWithNew = oldRes.totalTax - newRes.totalTax;
  const betterRegime = taxSavingsWithNew >= 0 ? 'new' : 'old';
  const savingsAbs = Math.abs(taxSavingsWithNew);

  return (
    <section
      aria-labelledby="india-regime-compare-heading"
      className="bg-white border border-slate-200 rounded-xl overflow-hidden print-card"
    >
      <div className="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="india-regime-compare-heading" className="text-sm font-semibold text-slate-900">
            {t.indiaRegime.heading(taxYear, formatSalaryLabelForCountry('india', grossAnnual))}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.indiaRegime.subtitle}
          </p>
        </div>
        <span className="text-xs font-medium text-emerald-700 tabular-nums">
          {savingsAbs < 100
            ? t.indiaRegime.identicalTax
            : t.indiaRegime.regimeSaves(betterRegime, formatMoney(savingsAbs, 'INR'))}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-xs font-medium text-slate-500">
            <tr>
              <th className="text-left px-5 py-2.5">{t.indiaRegime.regimeCol}</th>
              <th className="text-right px-4 py-2.5">{t.indiaRegime.taxableIncomeCol}</th>
              <th className="text-right px-4 py-2.5">{t.indiaRegime.totalTaxCessCol}</th>
              <th className="text-right px-4 py-2.5">{t.indiaRegime.netMonthlyCol}</th>
              <th className="text-right px-4 py-2.5">{t.indiaRegime.effRateCol}</th>
              <th className="text-right px-5 py-2.5">{t.indiaRegime.actionCol}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
            <tr className={activeRegime === 'new' ? 'bg-emerald-50/40' : ''}>
              <td className="px-5 py-2.5 font-sans font-medium text-slate-900 whitespace-nowrap">
                {t.indiaRegime.newRegimeDefault}
              </td>
              <td className="px-4 py-2.5 text-right text-slate-600">
                {formatMoney(newRes.taxableIncome, 'INR')}
              </td>
              <td className="px-4 py-2.5 text-right text-rose-700">
                {formatMoney(newRes.totalTax, 'INR')}
              </td>
              <td className="px-4 py-2.5 text-right font-semibold text-emerald-700">
                {formatMoney(newRes.periods.monthly, 'INR')}
              </td>
              <td className="px-4 py-2.5 text-right text-slate-600">
                {formatPercent(newRes.effectiveTaxRate)}
              </td>
              <td className="px-5 py-2.5 text-right font-sans">
                <button
                  type="button"
                  onClick={() => onSelectRegime('new')}
                  className={`text-xs font-medium cursor-pointer ${
                    activeRegime === 'new'
                      ? 'text-emerald-700'
                      : 'text-slate-600 hover:text-slate-900 underline'
                  }`}
                >
                  {activeRegime === 'new' ? t.actions.selected : t.actions.apply}
                </button>
              </td>
            </tr>
            <tr className={activeRegime === 'old' ? 'bg-emerald-50/40' : ''}>
              <td className="px-5 py-2.5 font-sans font-medium text-slate-900 whitespace-nowrap">
                {t.indiaRegime.oldRegime}
              </td>
              <td className="px-4 py-2.5 text-right text-slate-600">
                {formatMoney(oldRes.taxableIncome, 'INR')}
              </td>
              <td className="px-4 py-2.5 text-right text-rose-700">
                {formatMoney(oldRes.totalTax, 'INR')}
              </td>
              <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                {formatMoney(oldRes.periods.monthly, 'INR')}
              </td>
              <td className="px-4 py-2.5 text-right text-slate-600">
                {formatPercent(oldRes.effectiveTaxRate)}
              </td>
              <td className="px-5 py-2.5 text-right font-sans">
                <button
                  type="button"
                  onClick={() => onSelectRegime('old')}
                  className={`text-xs font-medium cursor-pointer ${
                    activeRegime === 'old'
                      ? 'text-emerald-700'
                      : 'text-slate-600 hover:text-slate-900 underline'
                  }`}
                >
                  {activeRegime === 'old' ? t.actions.selected : t.actions.apply}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}
