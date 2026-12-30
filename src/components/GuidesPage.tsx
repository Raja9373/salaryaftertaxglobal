import { ArrowRight, BookOpen, Calculator, Globe2, Scale, TrendingUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { TAX_YEAR } from '../data/countries';
import { LAST_FX_UPDATED } from '../data/exchangeRates';

interface GuidesPageProps {
  onNavigate: (path: string) => void;
}

interface GuideLink {
  label: string;
  href: string;
}

interface GuideItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  keyPoints: string[];
  formulaOrExample?: string;
  links: GuideLink[];
}

const GUIDES: GuideItem[] = [
  {
    id: 'effective-vs-marginal-tax',
    category: 'Tax Fundamentals',
    title: 'Effective vs. Marginal Tax Rate: What You Actually Pay',
    summary:
      'Many job seekers overestimate their tax bill by multiplying their entire salary by their top bracket rate. Progressive tax systems only apply higher rates to income above each threshold.',
    keyPoints: [
      'Your marginal tax rate is the percentage charged on the very next dollar, euro, or rupee you earn (plus any employee social contributions that have not hit an annual cap).',
      'Your effective tax rate is total tax and mandatory social contributions divided by gross annual salary — it is always lower than your top marginal rate in a progressive system.',
      'Pre-tax retirement contributions (such as US 401(k), UK salary-sacrifice pension, Canadian RRSP, or Swiss Pillar 3a) save tax at your marginal rate, not your effective rate.',
      'Watch out for taper cliffs: for example, UK earners between £100,000 and £125,140 lose their Personal Allowance at £1 per £2 earned, creating a steep effective marginal band.',
    ],
    formulaOrExample:
      'Effective Tax Rate = (Income Tax + Mandatory Employee Social Contributions) ÷ Gross Annual Salary × 100',
    links: [
      { label: 'US $100k After Tax', href: '/us/100000-after-tax' },
      { label: 'UK £100k After Tax', href: '/uk/100000-after-tax' },
      { label: 'Germany €80k After Tax', href: '/germany/80000-after-tax' },
    ],
  },
  {
    id: 'ppp-cross-border-salary',
    category: 'Global Relocation',
    title: 'How Purchasing Power Parity (PPP) Compares Salaries Across Countries',
    summary:
      'Converting a foreign job offer at the market exchange rate hides the biggest factor in your real financial outcome: local rent, groceries, utilities, and commuting costs.',
    keyPoints: [
      'Market FX tells you how much currency you can send home or invest internationally; PPP tells you how much lifestyle your net paycheck buys locally.',
      'High-gross cities such as Zurich, London, New York, and Singapore often deliver strong nominal savings — but housing can absorb 30%–45% of single-adult take-home pay.',
      'Lower-tax or lower-cost hubs (such as Kuala Lumpur, Bangkok, Austin, or Lisbon) can leave a higher net savings percentage even on a smaller USD headline salary.',
      'Always compare net take-home minus essential monthly living costs rather than comparing gross salaries alone.',
    ],
    formulaOrExample:
      'Estimated Monthly Real Savings = Monthly Net Pay − (1BR Rent + Utilities & Internet + Groceries + Local Transport)',
    links: [
      { label: 'Open Side-by-Side Offer Comparator', href: '/compare' },
      { label: 'Singapore Calculator', href: '/singapore-salary-after-tax' },
      { label: 'Zurich CHF 120k After Tax', href: '/switzerland/zurich/120000-after-tax' },
    ],
  },
  {
    id: 'zero-tax-vs-high-tax',
    category: 'Expat Planning',
    title: 'Zero-Tax Expat Hubs vs. High-Tax Social Democracies',
    summary:
      'Choosing between 0% personal income tax destinations (UAE, Qatar, Saudi Arabia) and higher-tax countries (Germany, Sweden, Denmark, Norway) involves more than headline tax rates.',
    keyPoints: [
      'In the UAE, Qatar, and Saudi Arabia, salaried expatriates pay 0% personal income tax, keeping almost the entire paycheck — but must self-fund retirement, long-term healthcare contingencies, and often annual rent upfront.',
      'In Nordic and Western European countries, combined employee income tax and social insurance often take 30%–48% of gross pay — but typically fund public pensions, healthcare, unemployment insurance, and education.',
      'Always price total package value: employer pension match, health insurance, housing allowances, end-of-service gratuity, and paid leave.',
      'Use editable living-cost fields in our PPP tab to model your exact housing and private insurance expectations before relocating.',
    ],
    links: [
      { label: 'UAE (Dubai) Calculator', href: '/uae-salary-after-tax' },
      { label: 'Qatar Calculator', href: '/qatar-salary-after-tax' },
      { label: 'Sweden Calculator', href: '/sweden-salary-after-tax' },
      { label: 'Netherlands Calculator', href: '/netherlands-salary-after-tax' },
    ],
  },
  {
    id: 'reverse-gross-from-net',
    category: 'Negotiation',
    title: 'How to Reverse-Engineer a Gross Salary Offer from Your Target Net Pay',
    summary:
      'When you know the exact monthly paycheck you need to cover rent, bills, and savings, dividing by a flat guess often leaves you short because of progressive brackets and capped payroll taxes.',
    keyPoints: [
      'Start from your required monthly budget (housing, essentials, debt payments, and target monthly savings).',
      'Account for country-specific payroll caps: in the US, Social Security stops above its annual wage base; in the UK, National Insurance drops from 8% to 2% above the upper threshold.',
      'Our Reverse Salary Calculator solves the exact inverse math using a 48-iteration binary search against the full progressive tax engine for your selected country and region.',
      'Factor in annual bonuses carefully — incremental bonus dollars are taxed at your marginal rate, not your average rate.',
    ],
    links: [
      { label: 'Open Reverse Net-to-Gross Tool', href: '/reverse-calculator' },
      { label: 'Texas $100k (0% State Tax)', href: '/us/texas/100000-after-tax' },
      { label: 'Ontario CA$100k After Tax', href: '/canada/ontario/100000-after-tax' },
    ],
  },
  {
    id: 'india-new-vs-old-regime-2027',
    category: 'Country Deep Dive',
    title: `India ${TAX_YEAR} New vs. Old Tax Regime: Which Saves More?`,
    summary:
      'Salaried employees in India must choose between lower slab rates with minimal exemptions (New Regime) and higher slab rates with full Chapter VI-A, HRA, and home-loan deductions (Old Regime).',
    keyPoints: [
      'The New Regime is the default option and features the ₹75,000 standard deduction, Section 87A rebate up to ₹12 lakh taxable income, and simpler compliance.',
      'The Old Regime generally wins only when your combined eligible deductions (HRA, 80C, 80D, NPS 80CCD(1B), and Section 24(b) home-loan interest) exceed the breakeven threshold for your CTC.',
      'Both regimes apply the 4% Health & Education Cess on calculated tax plus any applicable high-income surcharge.',
      'On every India salary page, our side-by-side comparison card highlights the annual take-home difference immediately.',
    ],
    links: [
      { label: 'India Tax Calculator', href: '/india-salary-after-tax' },
      { label: '₹15 LPA After Tax', href: '/india/1500000-after-tax' },
      { label: '₹25 LPA After Tax', href: '/india/2500000-after-tax' },
    ],
  },
];

export function GuidesPageContent({ onNavigate }: GuidesPageProps) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <BookOpen className="w-4 h-4" aria-hidden="true" />
          Pillar Guides &amp; Tax Concepts ({TAX_YEAR})
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Practical guides to global taxes, take-home pay &amp; purchasing power
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Clear, formula-backed explanations designed to help you negotiate compensation, compare
          cross-border offers accurately, and understand how {TAX_YEAR} income tax and social
          contributions affect your real monthly savings.
        </p>
        <div className="pt-1 flex flex-wrap gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
            <Calculator className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            Tax Year: {TAX_YEAR}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 font-mono tabular-nums">
            FX baseline: {LAST_FX_UPDATED}
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
            <Globe2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
            {SITE_CONFIG.countryCount} countries covered
          </span>
        </div>
      </div>

      {/* Quick jump list */}
      <nav
        aria-label="Guide contents"
        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-2.5"
      >
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Jump to a guide
        </p>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
          {GUIDES.map((g) => (
            <li key={g.id}>
              <a
                href={`#${g.id}`}
                className="inline-flex items-center gap-2 text-slate-800 hover:text-emerald-700 font-medium transition-colors"
              >
                <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>{g.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Guides */}
      <div className="space-y-10">
        {GUIDES.map((guide, index) => (
          <section
            key={guide.id}
            id={guide.id}
            className="scroll-mt-24 pt-6 border-t border-slate-200 first:border-t-0 first:pt-0 space-y-4 max-w-4xl"
          >
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Guide {index + 1} · {guide.category}
              </p>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                {guide.title}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{guide.summary}</p>

            {guide.formulaOrExample && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs sm:text-sm font-mono text-emerald-950">
                {guide.formulaOrExample}
              </div>
            )}

            <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc ps-5">
              {guide.keyPoints.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {guide.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.href);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-800 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-800 transition-colors"
                >
                  {link.label}
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Transparency note */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 flex items-start gap-3 text-xs text-slate-600 leading-relaxed max-w-4xl">
        <Scale className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          These guides summarize general tax concepts for informational purposes only and are not
          personalized tax, legal, or financial advice. Review our{' '}
          <a
            href="/methodology"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/methodology');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2"
          >
            Methodology
          </a>{' '}
          and{' '}
          <a
            href="/editorial-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/editorial-policy');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2"
          >
            Editorial Policy &amp; Official Sources
          </a>{' '}
          for how we verify country rules across all {SITE_CONFIG.countryCount} jurisdictions.
        </p>
      </div>
    </article>
  );
}
