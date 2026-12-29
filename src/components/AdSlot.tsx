import { useEffect } from 'react';
import { ADSENSE_CONFIG } from '../config/site';

interface AdSlotProps {
  slot: 'top' | 'mid' | 'bottom';
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * AdSense-ready responsive ad container.
 * - When active (ADSENSE_CONFIG.enabled + slot ID configured), reserves fixed minimum
 *   heights (min-h-[90px] for top/bottom, min-h-[250px] for mid) to guarantee CLS = 0
 *   and initializes the responsive <ins class="adsbygoogle"> unit.
 * - When inactive in development / pre-approval, renders collapsed and visually empty
 *   so there are no unfinished wireframe placeholders on screen.
 */
export function AdSlot({ slot, className = '' }: AdSlotProps) {
  const slotId = ADSENSE_CONFIG.slots[slot];
  const isLive =
    ADSENSE_CONFIG.enabled &&
    (ADSENSE_CONFIG.publisherId as string) !== 'ca-pub-0000000000000000' &&
    Boolean(slotId);

  const reservedHeightClass =
    slot === 'mid' ? 'min-h-[250px]' : 'min-h-[90px]';
  const reservedAttr = slot === 'mid' ? '250px' : '90px';

  useEffect(() => {
    if (!isLive || typeof window === 'undefined') return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad script blocked or not yet loaded; safe no-op
    }
  }, [isLive, slotId]);

  if (!isLive) {
    return (
      <div
        aria-hidden="true"
        data-ad-slot={slot}
        data-ad-state="collapsed"
        data-ad-reserved-min-height={reservedAttr}
        className="no-print h-0 min-h-0 overflow-hidden"
      />
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      data-ad-slot={slot}
      data-ad-state="active"
      data-ad-reserved-min-height={reservedAttr}
      className={`no-print w-full ${reservedHeightClass} rounded-lg border border-slate-200/80 bg-white flex flex-col items-center justify-center overflow-hidden ${className}`}
    >
      <span className="text-[10px] font-medium uppercase tracking-wider text-slate-400 pt-1.5 pb-1">
        Advertisement
      </span>
      <ins
        className="adsbygoogle block w-full"
        style={{ display: 'block' }}
        data-ad-client={ADSENSE_CONFIG.publisherId}
        data-ad-slot={slotId}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
