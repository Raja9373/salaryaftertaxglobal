import { ArrowRight } from 'lucide-react';
import { getNearbySalaries, REGIONAL_ROUTE_GROUPS } from '../data/programmaticSalaries';
import { LocaleCode, withLocalePrefix } from '../i18n/config';
import { TranslationDictionary } from '../i18n/translations';
import { CountrySlug } from '../types/tax';
import { formatSalaryLabelForCountry } from '../utils/formatters';

interface SalaryLadderProps {
  countrySlug: CountrySlug;
  countryName: string;
  currentAmount: number;
  regionSlug?: string;
  citySlug?: string;
  locale: LocaleCode;
  taxYear: number;
  t: TranslationDictionary;
  onNavigate: (path: string) => void;
}

const GLOBAL_COMPARE_HUBS: { slug: CountrySlug; label: string }[] = [
  { slug: 'us', label: 'US' },
  { slug: 'uk', label: 'UK' },
  { slug: 'germany', label: 'Germany' },
  { slug: 'uae', label: 'UAE' },
  { slug: 'singapore', label: 'Singapore' },
  { slug: 'canada', label: 'Canada' },
  { slug: 'australia', label: 'Australia' },
];

export function SalaryLadder({
  countrySlug,
  countryName,
  currentAmount,
  regionSlug,
  citySlug,
  locale,
  taxYear,
  t,
  onNavigate,
}: SalaryLadderProps) {
  const subSlug = regionSlug || citySlug;
  const { lower, higher } = getNearbySalaries(countrySlug, currentAmount, subSlug);
  const nearby = [...lower, ...higher];

  const regionalGroup = REGIONAL_ROUTE_GROUPS.find((g) => g.country === countrySlug);
  const compareHubs = GLOBAL_COMPARE_HUBS.filter((h) => h.slug !== countrySlug);

  const buildPath = (amt: number, overrideSubSlug?: string) => {
    const s = overrideSubSlug ?? subSlug;
    const base = s
      ? `/${countrySlug}/${s}/${amt}-after-tax`
      : `/${countrySlug}/${amt}-after-tax`;
    return withLocalePrefix(base, locale);
  };

  const comparePath = `${withLocalePrefix('/compare', locale)}?country=${countrySlug}&salary=${Math.round(currentAmount)}`;
  const placeName = subSlug ? subSlug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase()) : countryName;
  const currentLabel = formatSalaryLabelForCountry(countrySlug, currentAmount);

  return (
    <section
      aria-labelledby="salary-ladder-heading"
      className="no-print bg-white border border-slate-200 rounded-xl p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="salary-ladder-heading" className="text-sm font-semibold text-slate-900">
            {t.salaryLadder.heading(placeName)}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.salaryLadder.subtitle(taxYear)}
          </p>
        </div>

        <a
          href={comparePath}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(comparePath);
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 whitespace-nowrap"
        >
          {t.actions.compareInAnotherCountry}
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {nearby.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {nearby.map((amt) => {
            const href = buildPath(amt);
            const isLower = amt < currentAmount;
            return (
              <a
                key={amt}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className="px-3.5 py-2 rounded-lg border border-slate-200 bg-slate-50/70 hover:bg-emerald-50 hover:border-emerald-300 text-xs font-mono tabular-nums font-medium text-slate-800 transition-colors"
              >
                {isLower ? '↓' : '↑'} {formatSalaryLabelForCountry(countrySlug, amt)}
              </a>
            );
          })}
        </div>
      )}

      {/* Same Salary Globally loop links to /compare */}
      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-slate-500 font-medium me-1">Same salary globally:</span>
        {compareHubs.map((hub) => {
          const href = `${comparePath}&compare=${hub.slug}`;
          return (
            <a
              key={hub.slug}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(href);
              }}
              className="px-2.5 py-1 rounded border border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-900 transition-colors whitespace-nowrap"
            >
              {currentLabel} vs {hub.label}
            </a>
          );
        })}
      </div>

      {/* State / Province / Canton cross-links for high-RPM regions */}
      {regionalGroup && (
        <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-slate-500 me-1">{t.salaryLadder.sameSalaryByRegion}</span>
          {regionalGroup.regions.map((r) => {
            const isActive = regionSlug === r.slug;
            const href = buildPath(currentAmount, r.slug);
            return (
              <a
                key={r.slug}
                href={href}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(href);
                }}
                className={`px-2.5 py-1 rounded border transition-colors ${
                  isActive
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-medium'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {r.name}
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}
