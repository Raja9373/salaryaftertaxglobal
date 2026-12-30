/**
 * Centralized site & Google AdSense configuration.
 * Swap the placeholder publisher ID and slot IDs below before enabling live ads,
 * and keep public/ads.txt in sync with `adsTxtPublisherId`.
 */
export const SITE_CONFIG = {
  name: 'SalaryAfterTaxGlobal',
  domain: 'SalaryAfterTaxGlobal.com',
  canonicalOrigin: 'https://www.salaryaftertaxglobal.com',
  contactEmail: 'contact@salaryaftertaxglobal.com',
  defaultTaxYear: 2027,
  effectiveDateLabel: 'December 2026',
  countryCount: 40,
  currencyCount: 30,
  cityCount: 80,
  localeCount: 40,
} as const;

export const ADSENSE_CONFIG = {
  // Approved/live Google AdSense publisher ID
  publisherId: 'ca-pub-9048615701580913',
  // Matches public/ads.txt (without the 'ca-' prefix)
  adsTxtPublisherId: 'pub-9048615701580913',
  // Google seller certification ID (do not change)
  certificationId: 'f08c47fec0942fa0',
  // Keep false in development / pre-approval so ad containers stay cleanly collapsed
  enabled: false,
  slots: {
    top: '',
    mid: '',
    bottom: '',
  },
} as const;

/**
 * Disabled-by-default analytics & Google Search Console verification config.
 * Leave empty strings until you connect your real GA4 property / GSC token.
 */
export const ANALYTICS_CONFIG = {
  ga4MeasurementId: '',
  gscVerificationToken: '',
} as const;

export type TrustPageSlug =
  | '/about'
  | '/methodology'
  | '/editorial-policy'
  | '/guides'
  | '/privacy-policy'
  | '/terms'
  | '/contact';

export const TRUST_PAGE_SLUGS: TrustPageSlug[] = [
  '/about',
  '/methodology',
  '/editorial-policy',
  '/guides',
  '/privacy-policy',
  '/terms',
  '/contact',
];
