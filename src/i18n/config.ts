export type LocaleCode =
  | 'en'
  | 'es'
  | 'de'
  | 'fr'
  | 'pt'
  | 'hi'
  | 'it'
  | 'nl'
  | 'ja'
  | 'ko'
  | 'pl'
  | 'tr';

export interface LocaleDefinition {
  code: LocaleCode;
  htmlLang: string;
  ogLocale: string;
  nativeName: string;
  englishName: string;
  shortCode: string;
  flag: string;
  /** Empty string for root English `/`, otherwise `/es`, `/de`, etc. */
  prefix: string;
  numberLocale: string;
}

export const DEFAULT_LOCALE: LocaleCode = 'en';

export const SUPPORTED_LOCALES: LocaleDefinition[] = [
  {
    code: 'en',
    htmlLang: 'en',
    ogLocale: 'en_US',
    nativeName: 'English',
    englishName: 'English',
    shortCode: 'EN',
    flag: '🇬🇧',
    prefix: '',
    numberLocale: 'en-US',
  },
  {
    code: 'es',
    htmlLang: 'es',
    ogLocale: 'es_ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    shortCode: 'ES',
    flag: '🇪🇸',
    prefix: '/es',
    numberLocale: 'es-ES',
  },
  {
    code: 'de',
    htmlLang: 'de',
    ogLocale: 'de_DE',
    nativeName: 'Deutsch',
    englishName: 'German',
    shortCode: 'DE',
    flag: '🇩🇪',
    prefix: '/de',
    numberLocale: 'de-DE',
  },
  {
    code: 'fr',
    htmlLang: 'fr',
    ogLocale: 'fr_FR',
    nativeName: 'Français',
    englishName: 'French',
    shortCode: 'FR',
    flag: '🇫🇷',
    prefix: '/fr',
    numberLocale: 'fr-FR',
  },
  {
    code: 'pt',
    htmlLang: 'pt',
    ogLocale: 'pt_BR',
    nativeName: 'Português',
    englishName: 'Portuguese',
    shortCode: 'PT',
    flag: '🇧🇷',
    prefix: '/pt',
    numberLocale: 'pt-BR',
  },
  {
    code: 'hi',
    htmlLang: 'hi',
    ogLocale: 'hi_IN',
    nativeName: 'हिन्दी',
    englishName: 'Hindi',
    shortCode: 'HI',
    flag: '🇮🇳',
    prefix: '/hi',
    numberLocale: 'hi-IN',
  },
  {
    code: 'it',
    htmlLang: 'it',
    ogLocale: 'it_IT',
    nativeName: 'Italiano',
    englishName: 'Italian',
    shortCode: 'IT',
    flag: '🇮🇹',
    prefix: '/it',
    numberLocale: 'it-IT',
  },
  {
    code: 'nl',
    htmlLang: 'nl',
    ogLocale: 'nl_NL',
    nativeName: 'Nederlands',
    englishName: 'Dutch',
    shortCode: 'NL',
    flag: '🇳🇱',
    prefix: '/nl',
    numberLocale: 'nl-NL',
  },
  {
    code: 'ja',
    htmlLang: 'ja',
    ogLocale: 'ja_JP',
    nativeName: '日本語',
    englishName: 'Japanese',
    shortCode: 'JA',
    flag: '🇯🇵',
    prefix: '/ja',
    numberLocale: 'ja-JP',
  },
  {
    code: 'ko',
    htmlLang: 'ko',
    ogLocale: 'ko_KR',
    nativeName: '한국어',
    englishName: 'Korean',
    shortCode: 'KO',
    flag: '🇰🇷',
    prefix: '/ko',
    numberLocale: 'ko-KR',
  },
  {
    code: 'pl',
    htmlLang: 'pl',
    ogLocale: 'pl_PL',
    nativeName: 'Polski',
    englishName: 'Polish',
    shortCode: 'PL',
    flag: '🇵🇱',
    prefix: '/pl',
    numberLocale: 'pl-PL',
  },
  {
    code: 'tr',
    htmlLang: 'tr',
    ogLocale: 'tr_TR',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    shortCode: 'TR',
    flag: '🇹🇷',
    prefix: '/tr',
    numberLocale: 'tr-TR',
  },
];

export const LOCALE_BY_CODE: Record<LocaleCode, LocaleDefinition> = SUPPORTED_LOCALES.reduce(
  (acc, loc) => {
    acc[loc.code] = loc;
    return acc;
  },
  {} as Record<LocaleCode, LocaleDefinition>
);

export const NON_DEFAULT_LOCALE_CODES: LocaleCode[] = SUPPORTED_LOCALES.filter(
  (l) => l.code !== DEFAULT_LOCALE
).map((l) => l.code);

const NON_DEFAULT_SET = new Set<string>(NON_DEFAULT_LOCALE_CODES);

export function isSupportedLocale(code: string | undefined | null): code is LocaleCode {
  if (!code) return false;
  return code === DEFAULT_LOCALE || NON_DEFAULT_SET.has(code);
}

/**
 * Extracts locale from a pathname like `/es/us/100000-after-tax`.
 * Root English routes return `locale: 'en'` and the unchanged normalized path.
 */
export function extractLocaleFromPath(pathname: string): {
  locale: LocaleCode;
  basePath: string;
} {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const trimmed = normalized.replace(/\/+$/, '') || '/';
  const match = trimmed.match(/^\/([a-z]{2})(?:(\/.*))?$/i);
  if (match) {
    const candidate = match[1].toLowerCase();
    if (NON_DEFAULT_SET.has(candidate)) {
      const rest = match[2] || '/';
      return {
        locale: candidate as LocaleCode,
        basePath: rest === '' ? '/' : rest,
      };
    }
  }
  return { locale: DEFAULT_LOCALE, basePath: trimmed };
}

/**
 * Strips any supported locale subdirectory prefix from a pathname.
 */
export function stripLocalePrefix(pathname: string): string {
  return extractLocaleFromPath(pathname).basePath;
}

/**
 * Builds a clean localized pathname without trailing slashes (except root `/`).
 * Example: withLocalePrefix('/us/100000-after-tax', 'es') => '/es/us/100000-after-tax'
 * Example: withLocalePrefix('/', 'es') => '/es/'
 * Example: withLocalePrefix('/es/compare', 'en') => '/compare'
 */
export function withLocalePrefix(pathname: string, locale: LocaleCode): string {
  const basePath = stripLocalePrefix(pathname);
  const loc = LOCALE_BY_CODE[locale];
  if (!loc.prefix) return basePath;
  if (basePath === '/') return `${loc.prefix}/`;
  return `${loc.prefix}${basePath}`;
}

export interface HreflangEntry {
  hreflang: string;
  href: string;
}

/**
 * Builds a complete hreflang cluster for every supported locale plus `x-default`
 * pointing to the canonical English root URL.
 */
export function buildHreflangCluster(
  origin: string,
  pathname: string
): HreflangEntry[] {
  const basePath = stripLocalePrefix(pathname);
  const entries: HreflangEntry[] = SUPPORTED_LOCALES.map((loc) => ({
    hreflang: loc.htmlLang,
    href: `${origin}${withLocalePrefix(basePath, loc.code)}`,
  }));
  entries.push({
    hreflang: 'x-default',
    href: `${origin}${withLocalePrefix(basePath, DEFAULT_LOCALE)}`,
  });
  return entries;
}
