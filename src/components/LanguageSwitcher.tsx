import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe } from 'lucide-react';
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
  const containerRef = useRef<HTMLDivElement>(null);
  const active = LOCALE_BY_CODE[currentLocale];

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
          className="absolute right-0 mt-1.5 w-52 max-h-[75vh] overflow-y-auto rounded-xl border border-slate-200 bg-white shadow-lg py-1.5 z-50"
        >
          {SUPPORTED_LOCALES.map((loc) => {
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
                  <span className="truncate">{loc.nativeName}</span>
                </span>
                <span className={`font-mono text-[11px] ${isSelected ? 'text-emerald-700' : 'text-slate-400'}`}>
                  {loc.shortCode}
                </span>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
