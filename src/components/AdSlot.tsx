interface AdSlotProps {
  slot: 'top' | 'mid' | 'bottom';
  className?: string;
}

/**
 * AdSense-ready responsive container with fixed minimum heights to guarantee CLS = 0.
 * Replace the inner placeholder with your <ins class="adsbygoogle"> unit when live.
 */
export function AdSlot({ slot, className = '' }: AdSlotProps) {
  const heightClass =
    slot === 'top'
      ? 'h-[90px]'
      : slot === 'mid'
      ? 'h-[110px] sm:h-[90px]'
      : 'h-[120px] sm:h-[90px]';

  const label =
    slot === 'top'
      ? 'Responsive Display Slot · Top'
      : slot === 'mid'
      ? 'Responsive Display Slot · In-Content'
      : 'Responsive Display Slot · Footer';

  return (
    <aside
      aria-label="Advertisement slot"
      data-ad-slot={slot}
      className={`no-print w-full ${heightClass} rounded-lg border border-dashed border-slate-200 bg-slate-50/70 flex items-center justify-center overflow-hidden ${className}`}
    >
      <div className="text-center px-4">
        <p className="text-[11px] font-medium tracking-wide text-slate-400">
          {label}
        </p>
        <p className="text-[11px] text-slate-400/80 mt-0.5 tabular-nums">
          Reserved space · CLS 0
        </p>
      </div>
    </aside>
  );
}
