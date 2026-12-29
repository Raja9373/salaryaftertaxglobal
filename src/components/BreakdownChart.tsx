import { TranslationDictionary } from '../i18n/translations';
import { TaxCalculationResult } from '../types/tax';
import { formatMoney, formatPercent } from '../utils/formatters';

interface BreakdownChartProps {
  result: TaxCalculationResult;
  t: TranslationDictionary;
}

interface ChartSegment {
  key: string;
  label: string;
  amount: number;
  pct: number;
  color: string;
  swatchClass: string;
}

export function BreakdownChart({ result, t }: BreakdownChartProps) {
  const total = Math.max(1, result.grossAnnual);

  const segments: ChartSegment[] = [
    {
      key: 'net',
      label: t.metrics.netTakeHome,
      amount: result.netAnnual,
      pct: (result.netAnnual / total) * 100,
      color: '#059669',
      swatchClass: 'bg-emerald-600',
    },
    {
      key: 'income',
      label: result.stateOrCantonTax > 0 ? t.metrics.federalAndStateTax : t.metrics.incomeTax,
      amount: result.incomeTax + result.stateOrCantonTax,
      pct: ((result.incomeTax + result.stateOrCantonTax) / total) * 100,
      color: '#334155',
      swatchClass: 'bg-slate-700',
    },
    {
      key: 'social',
      label: t.metrics.socialContributions,
      amount: result.socialContributions,
      pct: (result.socialContributions / total) * 100,
      color: '#d97706',
      swatchClass: 'bg-amber-600',
    },
    {
      key: 'other',
      label: t.metrics.surtaxCessLoan,
      amount: result.otherTaxes,
      pct: (result.otherTaxes / total) * 100,
      color: '#e11d48',
      swatchClass: 'bg-rose-600',
    },
    {
      key: 'deduction',
      label: t.metrics.preTaxSavings,
      amount: result.preTaxDeduction,
      pct: (result.preTaxDeduction / total) * 100,
      color: '#0284c7',
      swatchClass: 'bg-sky-600',
    },
  ].filter((s) => s.amount > 0.5);

  // Pure SVG Donut geometry
  const size = 188;
  const strokeWidth = 24;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativeOffset = 0;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label={`${t.metrics.netTakeHome}: ${formatPercent((result.netAnnual / total) * 100)}`}
          className="-rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth={strokeWidth}
          />
          {segments.map((seg) => {
            const dash = (seg.pct / 100) * circumference;
            const gap = circumference - dash;
            const offset = -cumulativeOffset;
            cumulativeOffset += dash;
            return (
              <circle
                key={seg.key}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${Math.max(0, dash)} ${Math.max(0, gap)}`}
                strokeDashoffset={offset}
                className="transition-all duration-300"
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-xs font-medium text-slate-500">{t.metrics.keepRate}</span>
          <span className="text-2xl font-bold font-mono tabular-nums text-emerald-700 leading-tight">
            {formatPercent((result.netAnnual / total) * 100)}
          </span>
          <span className="text-[11px] text-slate-400 mt-0.5 tabular-nums">
            {t.metrics.ofGrossPay}
          </span>
        </div>
      </div>

      <div className="flex-1 w-full space-y-3">
        {/* Stacked horizontal bar */}
        <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden flex" aria-hidden="true">
          {segments.map((seg) => (
            <div
              key={seg.key}
              style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
              className="h-full transition-all duration-300"
              title={`${seg.label}: ${formatPercent(seg.pct)}`}
            />
          ))}
        </div>

        {/* Accessible legend with text labels and tabular numbers */}
        <div className="divide-y divide-slate-100">
          {segments.map((seg) => (
            <div key={seg.key} className="flex items-center justify-between py-2 text-sm gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className={`w-2.5 h-2.5 rounded-sm shrink-0 ${seg.swatchClass}`} aria-hidden="true" />
                <span className="text-slate-700 truncate">{seg.label}</span>
              </div>
              <div dir="ltr" className="flex items-center gap-3 shrink-0 tabular-nums font-mono">
                <span className="text-slate-500 text-xs">{formatPercent(seg.pct)}</span>
                <span className="font-medium text-slate-900 min-w-[88px] text-end">
                  {formatMoney(seg.amount, result.currency)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
