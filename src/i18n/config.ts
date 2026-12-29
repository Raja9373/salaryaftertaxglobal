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
  | 'tr'
  | 'ar'
  | 'sv'
  | 'nb'
  | 'da'
  | 'fi'
  | 'cs'
  | 'id'
  | 'ms'
  | 'th'
  | 'vi'
  | 'ro'
  | 'hu'
  | 'zh'
  | 'bn'
  | 'ur'
  | 'tl'
  | 'el'
  | 'uk'
  | 'fa'
  | 'he'
  | 'sw'
  | 'ta'
  | 'te'
  | 'mr'
  | 'gu'
  | 'bg'
  | 'sk'
  | 'hr';

export interface LocaleDefinition {
  code: LocaleCode;
  htmlLang: string;
  dir: 'ltr' | 'rtl';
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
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
    dir: 'ltr',
    ogLocale: 'tr_TR',
    nativeName: 'Türkçe',
    englishName: 'Turkish',
    shortCode: 'TR',
    flag: '🇹🇷',
    prefix: '/tr',
    numberLocale: 'tr-TR',
  },
  {
    code: 'ar',
    htmlLang: 'ar',
    dir: 'rtl',
    ogLocale: 'ar_AE',
    nativeName: 'العربية',
    englishName: 'Arabic',
    shortCode: 'AR',
    flag: '🇸🇦',
    prefix: '/ar',
    numberLocale: 'ar-u-nu-latn',
  },
  {
    code: 'sv',
    htmlLang: 'sv',
    dir: 'ltr',
    ogLocale: 'sv_SE',
    nativeName: 'Svenska',
    englishName: 'Swedish',
    shortCode: 'SV',
    flag: '🇸🇪',
    prefix: '/sv',
    numberLocale: 'sv-SE',
  },
  {
    code: 'nb',
    htmlLang: 'nb',
    dir: 'ltr',
    ogLocale: 'nb_NO',
    nativeName: 'Norsk',
    englishName: 'Norwegian Bokmål',
    shortCode: 'NB',
    flag: '🇳🇴',
    prefix: '/nb',
    numberLocale: 'nb-NO',
  },
  {
    code: 'da',
    htmlLang: 'da',
    dir: 'ltr',
    ogLocale: 'da_DK',
    nativeName: 'Dansk',
    englishName: 'Danish',
    shortCode: 'DA',
    flag: '🇩🇰',
    prefix: '/da',
    numberLocale: 'da-DK',
  },
  {
    code: 'fi',
    htmlLang: 'fi',
    dir: 'ltr',
    ogLocale: 'fi_FI',
    nativeName: 'Suomi',
    englishName: 'Finnish',
    shortCode: 'FI',
    flag: '🇫🇮',
    prefix: '/fi',
    numberLocale: 'fi-FI',
  },
  {
    code: 'cs',
    htmlLang: 'cs',
    dir: 'ltr',
    ogLocale: 'cs_CZ',
    nativeName: 'Čeština',
    englishName: 'Czech',
    shortCode: 'CS',
    flag: '🇨🇿',
    prefix: '/cs',
    numberLocale: 'cs-CZ',
  },
  {
    code: 'id',
    htmlLang: 'id',
    dir: 'ltr',
    ogLocale: 'id_ID',
    nativeName: 'Bahasa Indonesia',
    englishName: 'Indonesian',
    shortCode: 'ID',
    flag: '🇮🇩',
    prefix: '/id',
    numberLocale: 'id-ID',
  },
  {
    code: 'ms',
    htmlLang: 'ms',
    dir: 'ltr',
    ogLocale: 'ms_MY',
    nativeName: 'Bahasa Melayu',
    englishName: 'Malay',
    shortCode: 'MS',
    flag: '🇲🇾',
    prefix: '/ms',
    numberLocale: 'ms-MY',
  },
  {
    code: 'th',
    htmlLang: 'th',
    dir: 'ltr',
    ogLocale: 'th_TH',
    nativeName: 'ไทย',
    englishName: 'Thai',
    shortCode: 'TH',
    flag: '🇹🇭',
    prefix: '/th',
    numberLocale: 'th-TH-u-nu-latn',
  },
  {
    code: 'vi',
    htmlLang: 'vi',
    dir: 'ltr',
    ogLocale: 'vi_VN',
    nativeName: 'Tiếng Việt',
    englishName: 'Vietnamese',
    shortCode: 'VI',
    flag: '🇻🇳',
    prefix: '/vi',
    numberLocale: 'vi-VN',
  },
  {
    code: 'ro',
    htmlLang: 'ro',
    dir: 'ltr',
    ogLocale: 'ro_RO',
    nativeName: 'Română',
    englishName: 'Romanian',
    shortCode: 'RO',
    flag: '🇷🇴',
    prefix: '/ro',
    numberLocale: 'ro-RO',
  },
  {
    code: 'hu',
    htmlLang: 'hu',
    dir: 'ltr',
    ogLocale: 'hu_HU',
    nativeName: 'Magyar',
    englishName: 'Hungarian',
    shortCode: 'HU',
    flag: '🇭🇺',
    prefix: '/hu',
    numberLocale: 'hu-HU',
  },
  {
    code: 'zh',
    htmlLang: 'zh-Hans',
    dir: 'ltr',
    ogLocale: 'zh_CN',
    nativeName: '简体中文',
    englishName: 'Simplified Chinese',
    shortCode: 'ZH',
    flag: '🇨🇳',
    prefix: '/zh',
    numberLocale: 'zh-CN',
  },
  {
    code: 'bn',
    htmlLang: 'bn',
    dir: 'ltr',
    ogLocale: 'bn_BD',
    nativeName: 'বাংলা',
    englishName: 'Bengali',
    shortCode: 'BN',
    flag: '🇧🇩',
    prefix: '/bn',
    numberLocale: 'bn-BD-u-nu-latn',
  },
  {
    code: 'ur',
    htmlLang: 'ur',
    dir: 'rtl',
    ogLocale: 'ur_PK',
    nativeName: 'اردو',
    englishName: 'Urdu',
    shortCode: 'UR',
    flag: '🇵🇰',
    prefix: '/ur',
    numberLocale: 'ur-PK-u-nu-latn',
  },
  {
    code: 'tl',
    htmlLang: 'tl',
    dir: 'ltr',
    ogLocale: 'tl_PH',
    nativeName: 'Filipino',
    englishName: 'Tagalog / Filipino',
    shortCode: 'TL',
    flag: '🇵🇭',
    prefix: '/tl',
    numberLocale: 'en-PH',
  },
  {
    code: 'el',
    htmlLang: 'el',
    dir: 'ltr',
    ogLocale: 'el_GR',
    nativeName: 'Ελληνικά',
    englishName: 'Greek',
    shortCode: 'EL',
    flag: '🇬🇷',
    prefix: '/el',
    numberLocale: 'el-GR',
  },
  {
    code: 'uk',
    htmlLang: 'uk',
    dir: 'ltr',
    ogLocale: 'uk_UA',
    nativeName: 'Українська',
    englishName: 'Ukrainian',
    shortCode: 'UK',
    flag: '🇺🇦',
    prefix: '/uk',
    numberLocale: 'uk-UA',
  },
  {
    code: 'fa',
    htmlLang: 'fa',
    dir: 'rtl',
    ogLocale: 'fa_IR',
    nativeName: 'فارسی',
    englishName: 'Persian / Farsi',
    shortCode: 'FA',
    flag: '🇮🇷',
    prefix: '/fa',
    numberLocale: 'fa-IR-u-nu-latn',
  },
  {
    code: 'he',
    htmlLang: 'he',
    dir: 'rtl',
    ogLocale: 'he_IL',
    nativeName: 'עברית',
    englishName: 'Hebrew',
    shortCode: 'HE',
    flag: '🇮🇱',
    prefix: '/he',
    numberLocale: 'he-IL',
  },
  {
    code: 'sw',
    htmlLang: 'sw',
    dir: 'ltr',
    ogLocale: 'sw_KE',
    nativeName: 'Kiswahili',
    englishName: 'Swahili',
    shortCode: 'SW',
    flag: '🇰🇪',
    prefix: '/sw',
    numberLocale: 'sw-KE',
  },
  {
    code: 'ta',
    htmlLang: 'ta',
    dir: 'ltr',
    ogLocale: 'ta_IN',
    nativeName: 'தமிழ்',
    englishName: 'Tamil',
    shortCode: 'TA',
    flag: '🇮🇳',
    prefix: '/ta',
    numberLocale: 'ta-IN-u-nu-latn',
  },
  {
    code: 'te',
    htmlLang: 'te',
    dir: 'ltr',
    ogLocale: 'te_IN',
    nativeName: 'తెలుగు',
    englishName: 'Telugu',
    shortCode: 'TE',
    flag: '🇮🇳',
    prefix: '/te',
    numberLocale: 'te-IN-u-nu-latn',
  },
  {
    code: 'mr',
    htmlLang: 'mr',
    dir: 'ltr',
    ogLocale: 'mr_IN',
    nativeName: 'मराठी',
    englishName: 'Marathi',
    shortCode: 'MR',
    flag: '🇮🇳',
    prefix: '/mr',
    numberLocale: 'mr-IN-u-nu-latn',
  },
  {
    code: 'gu',
    htmlLang: 'gu',
    dir: 'ltr',
    ogLocale: 'gu_IN',
    nativeName: 'ગુજરાતી',
    englishName: 'Gujarati',
    shortCode: 'GU',
    flag: '🇮🇳',
    prefix: '/gu',
    numberLocale: 'gu-IN-u-nu-latn',
  },
  {
    code: 'bg',
    htmlLang: 'bg',
    dir: 'ltr',
    ogLocale: 'bg_BG',
    nativeName: 'Български',
    englishName: 'Bulgarian',
    shortCode: 'BG',
    flag: '🇧🇬',
    prefix: '/bg',
    numberLocale: 'bg-BG',
  },
  {
    code: 'sk',
    htmlLang: 'sk',
    dir: 'ltr',
    ogLocale: 'sk_SK',
    nativeName: 'Slovenčina',
    englishName: 'Slovak',
    shortCode: 'SK',
    flag: '🇸🇰',
    prefix: '/sk',
    numberLocale: 'sk-SK',
  },
  {
    code: 'hr',
    htmlLang: 'hr',
    dir: 'ltr',
    ogLocale: 'hr_HR',
    nativeName: 'Hrvatski',
    englishName: 'Croatian',
    shortCode: 'HR',
    flag: '🇭🇷',
    prefix: '/hr',
    numberLocale: 'hr-HR',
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
