import { TranslationDictionary } from '../i18n/translations';
import { PageFaqItem } from '../utils/seo';

interface FaqSectionProps {
  faqs: PageFaqItem[];
  countryName: string;
  taxYear: number;
  t: TranslationDictionary;
}

export function FaqSection({ faqs, countryName, taxYear, t }: FaqSectionProps) {
  return (
    <section aria-labelledby="faq-heading" className="space-y-4">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="faq-heading" className="text-lg font-semibold text-slate-900">
          {t.faq.heading(countryName)}
        </h2>
        <span className="text-xs text-slate-500">{t.faq.taxYearBadge(taxYear)}</span>
      </div>

      <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
        {faqs.map((item, idx) => (
          <div key={idx} className="p-5 sm:p-6">
            <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
              {item.question}
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
              {item.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
