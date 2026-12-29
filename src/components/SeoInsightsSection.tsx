import { getCitiesByCountry, getMonthlyLivingTotal } from '../data/pppCities';
import { CountryConfig, TaxCalculationResult } from '../types/tax';
import { formatMoney, formatPercent, formatSalaryLabelForCountry } from '../utils/formatters';

interface SeoInsightsSectionProps {
  country: CountryConfig;
  result: TaxCalculationResult;
  taxYear: number;
}

export function SeoInsightsSection({
  country,
  result,
  taxYear,
}: SeoInsightsSectionProps) {
  const cities = getCitiesByCountry(country.slug);
  const city1 = cities[0];
  const city2 = cities[1] || cities[0];
  const amountLabel = formatSalaryLabelForCountry(country.slug, result.grossAnnual);

  const city1Cost = city1 ? getMonthlyLivingTotal(city1) : 0;
  const city2Cost = city2 ? getMonthlyLivingTotal(city2) : 0;
  const city1Savings = result.periods.monthly - city1Cost;
  const city2Savings = result.periods.monthly - city2Cost;

  const hasTwoCities = Boolean(city1 && city2 && city1.id !== city2.id);

  return (
    <section
      aria-label={`${amountLabel} ${country.shortName} ${taxYear} summary`}
      className="no-print grid grid-cols-1 lg:grid-cols-3 gap-4"
    >
      <article className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
        <h2 className="text-sm font-semibold text-slate-900 leading-snug">
          {amountLabel} Salary Breakdown: Federal, State &amp; Social Deductions ({taxYear})
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed tabular-nums">
          Out of {formatMoney(result.grossAnnual, country.currency)} gross in {country.name},{' '}
          <strong className="text-slate-900">{formatMoney(result.incomeTax, country.currency)}</strong> goes to
          national income tax
          {result.stateOrCantonTax > 0
            ? `, ${formatMoney(result.stateOrCantonTax, country.currency)} to state/regional tax`
            : ''}
          {result.socialContributions > 0
            ? `, and ${formatMoney(result.socialContributions, country.currency)} to social contributions`
            : ''}
          . Total effective tax rate is <strong className="text-amber-700">{formatPercent(result.effectiveTaxRate)}</strong>{' '}
          ({formatPercent(result.marginalTaxRate)} marginal).
        </p>
      </article>

      <article className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
        <h2 className="text-sm font-semibold text-slate-900 leading-snug">
          Monthly &amp; Hourly Take-Home Pay for {amountLabel} in {country.shortName}
        </h2>
        <dl className="grid grid-cols-2 gap-2 text-xs tabular-nums pt-0.5">
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-100">
            <dt className="text-slate-500">Monthly net</dt>
            <dd className="font-mono font-semibold text-emerald-700 mt-0.5">
              {formatMoney(result.periods.monthly, country.currency)}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-100">
            <dt className="text-slate-500">Bi-weekly net</dt>
            <dd className="font-mono font-semibold text-slate-900 mt-0.5">
              {formatMoney(result.periods.biWeekly, country.currency)}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-100">
            <dt className="text-slate-500">Weekly net</dt>
            <dd className="font-mono font-semibold text-slate-900 mt-0.5">
              {formatMoney(result.periods.weekly, country.currency)}
            </dd>
          </div>
          <div className="rounded-lg bg-slate-50 px-3 py-2 border border-slate-100">
            <dt className="text-slate-500">Hourly net</dt>
            <dd className="font-mono font-semibold text-slate-900 mt-0.5">
              {formatMoney(result.periods.hourly, country.currency, { decimals: 2 })}
            </dd>
          </div>
        </dl>
      </article>

      <article className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
        <h2 className="text-sm font-semibold text-slate-900 leading-snug">
          {hasTwoCities
            ? `Real Savings After Living Costs in ${city1.name} vs ${city2.name}`
            : `Real Savings After Living Costs in ${city1?.name || country.shortName}`}
        </h2>
        <div className="space-y-2 text-xs tabular-nums">
          {city1 && (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 border border-slate-100">
              <span className="font-medium text-slate-700 truncate">
                {city1.name} <span className="text-slate-400">(cost {formatMoney(city1Cost, country.currency)})</span>
              </span>
              <span className={`font-mono font-semibold shrink-0 ${city1Savings >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {formatMoney(city1Savings, country.currency)}/mo
              </span>
            </div>
          )}
          {hasTwoCities && (
            <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 border border-slate-100">
              <span className="font-medium text-slate-700 truncate">
                {city2.name} <span className="text-slate-400">(cost {formatMoney(city2Cost, country.currency)})</span>
              </span>
              <span className={`font-mono font-semibold shrink-0 ${city2Savings >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                {formatMoney(city2Savings, country.currency)}/mo
              </span>
            </div>
          )}
          <p className="text-[11px] text-slate-500">
            Estimated single-adult 1BR rent, utilities, groceries, and transport baselines.
          </p>
        </div>
      </article>
    </section>
  );
}
