import { useState } from 'react';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { ALL_CURRENCIES, CURRENCY_NAMES, DEFAULT_EXCHANGE_RATES_USD, LAST_FX_UPDATED } from '../data/exchangeRates';
import { TranslationDictionary } from '../i18n/translations';
import { CurrencyCode } from '../types/tax';

interface ExchangeRateDrawerProps {
  rates: Record<CurrencyCode, number>;
  onChange: (next: Record<CurrencyCode, number>) => void;
  t: TranslationDictionary;
}

const EDITABLE_CURRENCIES: CurrencyCode[] = ALL_CURRENCIES.filter((c) => c !== 'USD');

export function ExchangeRateDrawer({ rates, onChange, t }: ExchangeRateDrawerProps) {
  const [open, setOpen] = useState(false);

  const isModified = EDITABLE_CURRENCIES.some(
    (code) => Math.abs(rates[code] - DEFAULT_EXCHANGE_RATES_USD[code]) > 0.0001
  );

  return (
    <div className="no-print bg-white border border-slate-200 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t.fx.heading}
        className="w-full px-5 py-3.5 flex items-center justify-between text-start hover:bg-slate-50/80 transition-colors cursor-pointer"
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
          <span className="font-medium text-slate-800">{t.fx.heading}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="text-xs text-slate-500">
            {isModified ? t.fx.customActive : t.fx.staticBaseline}
          </span>
        </div>
        {open ? (
          <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
        )}
      </button>

      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {EDITABLE_CURRENCIES.map((code) => (
              <div key={code} className="space-y-1">
                <label
                  htmlFor={`fx-${code}`}
                  className="flex items-center justify-between text-xs text-slate-600"
                >
                  <span className="font-medium">{code}</span>
                  <span className="text-slate-400 truncate max-w-[78px]" title={CURRENCY_NAMES[code]}>
                    {CURRENCY_NAMES[code]}
                  </span>
                </label>
                <input
                  id={`fx-${code}`}
                  type="number"
                  dir="ltr"
                  aria-label={`${code} ${CURRENCY_NAMES[code]} per 1 USD`}
                  min={0.01}
                  step={
                    code === 'VND'
                      ? 100
                      : code === 'HUF' || code === 'INR' || code === 'JPY' || code === 'KRW'
                      ? 1
                      : code === 'CZK' || code === 'THB' || code === 'TWD' || code === 'MXN' || code === 'ZAR' || code === 'TRY'
                      ? 0.1
                      : code === 'SEK' || code === 'NOK' || code === 'DKK' || code === 'HKD'
                      ? 0.05
                      : code === 'BRL' || code === 'MYR' || code === 'ILS'
                      ? 0.01
                      : 0.005
                  }
                  value={rates[code]}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (Number.isFinite(val) && val > 0) {
                      onChange({ ...rates, [code]: val });
                    }
                  }}
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs font-mono tabular-nums text-slate-900 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <p className="text-xs text-slate-500">
              {t.fx.localOnlyNote} · <span className="font-mono tabular-nums">Rates updated: {LAST_FX_UPDATED}</span>
            </p>
            <button
              type="button"
              aria-label={t.actions.resetBaseline}
              onClick={() => onChange({ ...DEFAULT_EXCHANGE_RATES_USD })}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              {t.actions.resetBaseline}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
