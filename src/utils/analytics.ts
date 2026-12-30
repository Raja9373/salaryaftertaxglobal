import { ANALYTICS_CONFIG } from '../config/site';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Lightweight, privacy-safe analytics helper (disabled by default).
 * Fires only when ANALYTICS_CONFIG.ga4MeasurementId is configured and
 * the user's site loads window.gtag. Never transmits entered salary amounts.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  if (!ANALYTICS_CONFIG.ga4MeasurementId) return;
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    window.gtag('event', eventName, params);
  } catch {
    // Non-blocking
  }
}
