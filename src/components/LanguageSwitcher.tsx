import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Globe, Search, X } from 'lucide-react';
import {
  LOCALE_BY_CODE,
  LocaleCode,
  SUPPORTED_LOCALES,
  withLocalePrefix,
} from '../i18n/config';

interface LanguageSwitcherProps {
  currentLocale: LocaleCode;
  basePath: string;
  ariaLabel: string;
  onSelectLocale: (locale: LocaleCode, targetPath: string) => void;
}

export function LanguageSwitcher({
  currentLocale,
  basePath,
  ariaLabel,
  onSelectLocale,
}: LanguageSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const active = LOCALE_BY_CODE[currentLocale];

  const filteredLocales = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SUPPORTED_LOCALES;
    return SUPPORTED_LOCALES.filter(
      (loc) =>
        loc.nativeName.toLowerCase().includes(q) ||
        loc.englishName.toLowerCase().includes(q) ||
        loc.code.toLowerCase().includes(q)
    );
  }, [query]);

  useEffect(() => {
    if (open) {
      setTimeout(() => searchInputRef.current?.focus(), 0);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-label={`${ariaLabel}: ${active.nativeName}`}
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 hover:border-slate-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Globe className="w-3.5 h-3.5 text-slate-500 hidden sm:inline" aria-hidden="true" />
        <span aria-hidden="true">{active.flag}</span>
        <span className="font-mono">{active.shortCode}</span>
        <span className="hidden lg:inline">{active.nativeName}</span>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={ariaLabel}
          className="absolute end-0 mt-1.5 w-60 max-h-[75vh] flex flex-col rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden z-50"
        >
          <div className="p-2 border-b border-slate-100 bg-slate-50/60 shrink-0">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute start-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`${ariaLabel} (${SUPPORTED_LOCALES.length})...`}
                aria-label={`${ariaLabel} filter`}
                className="w-full rounded-lg border border-slate-200 bg-white ps-8 pe-7 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute end-1.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="overflow-y-auto py-1 flex-1">
            {filteredLocales.length === 0 ? (
              <div className="px-3 py-4 text-center text-xs text-slate-500">
                —
              </div>
            ) : (
              filteredLocales.map((loc) => {
                const targetHref = withLocalePrefix(basePath, loc.code);
                const isSelected = loc.code === currentLocale;
                return (
                  <a
                    key={loc.code}
                    href={targetHref}
                    hrefLang={loc.htmlLang}
                    role="menuitem"
                    aria-current={isSelected ? 'true' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      setOpen(false);
                      onSelectLocale(loc.code, targetHref);
                    }}
                    className={`flex items-center justify-between px-3 py-2 text-xs transition-colors ${
                      isSelected
                        ? 'bg-emerald-50 text-emerald-900 font-semibold'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 min-w-0">
                      <span aria-hidden="true">{loc.flag}</span>
                      <span className="truncate" dir={loc.dir}>{loc.nativeName}</span>
                    </span>
                    <span className={`font-mono text-[11px] shrink-0 ms-2 ${isSelected ? 'text-emerald-700' : 'text-slate-400'}`}>
                      {loc.shortCode}
                    </span>
                  </a>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
