import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Calculator,
  Check,
  Copy,
  ExternalLink,
  FileCheck2,
  Globe2,
  Lock,
  Mail,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG, TrustPageSlug } from '../config/site';
import { COUNTRIES, TAX_YEAR } from '../data/countries';
import { LAST_FX_UPDATED } from '../data/exchangeRates';
import { TAX_AUTHORITIES } from '../data/taxAuthorities';
import { GuidesPageContent } from './GuidesPage';

interface TrustPageProps {
  page: TrustPageSlug;
  onNavigate: (path: string) => void;
  homeHref: string;
}

const TRUST_NAV_ITEMS: { slug: TrustPageSlug; label: string }[] = [
  { slug: '/guides', label: 'Guides' },
  { slug: '/about', label: 'About' },
  { slug: '/methodology', label: 'Methodology' },
  { slug: '/editorial-policy', label: 'Editorial Policy' },
  { slug: '/privacy-policy', label: 'Privacy Policy' },
  { slug: '/terms', label: 'Terms & Disclaimer' },
  { slug: '/contact', label: 'Contact' },
];

export function TrustPage({ page, onNavigate, homeHref }: TrustPageProps) {
  return (
    <div className="space-y-6">
      {/* Sub-navigation between trust & policy pages */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
        <a
          href={homeHref}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(homeHref);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 hover:text-emerald-800"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Calculator
        </a>

        <nav
          aria-label="Site information pages"
          className="flex flex-wrap items-center gap-1 sm:gap-2"
        >
          {TRUST_NAV_ITEMS.map((item) => {
            const active = item.slug === page;
            return (
              <a
                key={item.slug}
                href={item.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.slug);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      {page === '/guides' && <GuidesPageContent onNavigate={onNavigate} />}
      {page === '/about' && <AboutContent onNavigate={onNavigate} />}
      {page === '/methodology' && <MethodologyContent onNavigate={onNavigate} />}
      {page === '/editorial-policy' && <EditorialPolicyContent onNavigate={onNavigate} />}
      {page === '/privacy-policy' && <PrivacyPolicyContent onNavigate={onNavigate} />}
      {page === '/terms' && <TermsContent onNavigate={onNavigate} />}
      {page === '/contact' && <ContactContent onNavigate={onNavigate} />}
    </div>
  );
}

function AboutContent({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <Globe2 className="w-4 h-4" />
          About {SITE_CONFIG.domain}
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Transparent global take-home pay clarity, built privately in your browser.
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          {SITE_CONFIG.domain} helps people understand what a gross salary actually means after
          income tax, social security contributions, currency conversion, and real local living
          costs. A headline offer rarely tells the whole story—our mission is to make cross-border
          compensation clear, fast, and free for everyone.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
        {[
          { value: `${SITE_CONFIG.countryCount}`, label: 'Countries modeled' },
          { value: `${SITE_CONFIG.currencyCount}`, label: 'Local currencies' },
          { value: `${SITE_CONFIG.cityCount}+`, label: 'City cost baselines' },
          { value: `${SITE_CONFIG.localeCount}`, label: 'Supported languages' },
        ].map((stat) => (
          <div key={stat.label} className="bg-slate-50/70 p-4 sm:p-5">
            <p className="text-2xl font-bold font-mono tabular-nums text-slate-900">{stat.value}</p>
            <p className="text-xs text-slate-600 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <section className="space-y-4 max-w-3xl">
        <h3 className="text-lg font-semibold text-slate-900">Who We Build For</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-600 leading-relaxed">
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5">
            <p className="font-semibold text-slate-900">Job Seekers &amp; Negotiators</p>
            <p>
              Model raises, annual bonuses, and reverse net-to-gross targets so you can negotiate
              with clear after-tax figures before signing an offer.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5">
            <p className="font-semibold text-slate-900">Remote Workers &amp; Expats</p>
            <p>
              Compare take-home pay side by side across countries and subtract estimated 1BR rent,
              utilities, groceries, and transport in major destinations.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5">
            <p className="font-semibold text-slate-900">Relocating Professionals</p>
            <p>
              Benchmark purchasing power parity (PPP) across global tech, finance, and regional
              hubs to see where your net income goes furthest.
            </p>
          </div>
          <div className="p-4 rounded-lg border border-slate-200 bg-slate-50/50 space-y-1.5">
            <p className="font-semibold text-slate-900">HR &amp; Compensation Teams</p>
            <p>
              Sanity-check international salary bands quickly in multiple currencies without
              creating accounts or uploading sensitive employee payroll data.
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <div className="flex items-center gap-2 text-slate-900">
          <Lock className="w-4 h-4 text-emerald-700" />
          <h3 className="text-lg font-semibold">Privacy-First, Zero-API Client-Side Design</h3>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          Every tax calculation, reverse net-to-gross computation, currency conversion, and cost-of-living
          comparison executes <strong>100% locally inside your web browser</strong> using structured
          {` ${TAX_YEAR}`} TypeScript rule sets. There are no accounts, no sign-in forms, and no
          backend database collecting or storing the salary figures you enter. If you click
          &ldquo;Share Link,&rdquo; your chosen parameters are encoded solely into your browser URL
          so you can bookmark or share a scenario on your own terms.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">How We Keep the Tool Free</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {SITE_CONFIG.domain} is free to use without paywalls or subscription gates. To sustain
          ongoing tax-rule updates across {SITE_CONFIG.countryCount} countries, the site may display
          non-intrusive display advertising (see our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Privacy Policy
          </a>
          ). Learn how our figures are built on our{' '}
          <a
            href="/methodology"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/methodology');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Methodology
          </a>{' '}
          page, or report a correction via{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Contact
          </a>
          .
        </p>
      </section>
    </article>
  );
}

function MethodologyContent({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <Calculator className="w-4 h-4" />
          Tax &amp; PPP Modeling ({TAX_YEAR})
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          How our {TAX_YEAR} estimates are calculated
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          All estimates on {SITE_CONFIG.domain} use deterministic, client-side tax rules built for
          single, standard full-time salaried employees in Tax Year {TAX_YEAR} (with {TAX_YEAR - 1}{' '}
          available as a secondary comparison selector). Below is an exact breakdown of what is
          modeled and what is intentionally simplified.
        </p>
        <div className="pt-2 flex flex-wrap gap-3 text-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
            <span className="font-semibold text-slate-900">Tax Year: {TAX_YEAR}</span>
            <span className="text-slate-400" aria-hidden="true">·</span>
            <span>Baseline estimates — reviewed annually</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 text-emerald-900 font-mono tabular-nums">
            <span>Rates updated: {LAST_FX_UPDATED}</span>
          </div>
        </div>
      </div>

      <section className="space-y-3 max-w-3xl">
        <h3 className="text-lg font-semibold text-slate-900">1. Progressive Income Tax Brackets</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          For each of our {SITE_CONFIG.countryCount} supported countries, taxable income is routed
          through tiered statutory brackets after applying standard personal allowances, basic
          exemptions, earned-income deductions, or optional pre-tax pension/retirement contributions
          entered in the calculator. Flat-tax jurisdictions (such as Hungary, UAE, Qatar, and Saudi
          Arabia) reflect their respective flat or zero personal income tax rules.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Where regional rules materially change net pay, sub-national taxes and special regimes are
          included directly—for example US state taxes (Texas, California, New York, Florida),
          Canadian provincial schedules (Ontario, British Columbia), Swiss cantonal baselines
          (Zurich, Zug, Geneva), India&apos;s New vs. Old tax regime comparison, the Netherlands 30%
          ruling toggle, UK student loan repayment toggle, and Malaysia&apos;s EPF/SOCSO employee
          contribution toggle.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">2. Mandatory Social &amp; Health Contributions</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Employee-side statutory payroll deductions—such as US FICA (Social Security &amp;
          Medicare), UK National Insurance, German pension/health/care/unemployment insurance,
          Canada CPP/EI, Poland ZUS &amp; NFZ, Japan Shakai Hoken, Vietnam BHXH/BHYT/BHTN, Brazil
          INSS, and similar national schemes—are calculated separately from income tax, honoring
          approximate annual wage ceilings and caps where applicable. Employer-only payroll taxes
          are excluded so the output reflects actual employee take-home pay.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">3. Automated Weekly USD Exchange Rate Baselines</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          To keep the tool fast, private, and free from runtime API failures or rate limits,
          multi-currency comparisons use a bundled static table across{' '}
          {SITE_CONFIG.currencyCount} currencies anchored to <strong>USD = 1.00</strong> (last
          synced on <span className="font-mono font-medium text-slate-900">{LAST_FX_UPDATED}</span>{' '}
          via automated weekly updates from the free Frankfurter API, with static fallbacks for
          non-listed currencies). Every currency rate can also be edited directly inside the
          &ldquo;Exchange Rates&rdquo; drawer; custom overrides stay strictly in your browser.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">4. City-Level PPP Living Cost Baselines</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          In the &ldquo;PPP &amp; Living Costs&rdquo; and &ldquo;Compare Offers&rdquo; views, each
          of our {SITE_CONFIG.cityCount}+ major cities includes an illustrative monthly living-cost
          baseline in local currency covering four core categories:
        </p>
        <ul className="list-disc ps-5 text-sm text-slate-600 space-y-1.5">
          <li><strong>1BR Apartment Rent:</strong> Typical central/commuter-fringe single-adult rent estimate.</li>
          <li><strong>Utilities &amp; Internet:</strong> Electricity, heating/cooling, water, mobile, and broadband.</li>
          <li><strong>Groceries:</strong> Standard home-cooked monthly grocery basket for one adult.</li>
          <li><strong>Local Transport:</strong> Monthly public transit pass or typical commuter allowance.</li>
        </ul>
        <p className="text-sm text-slate-600 leading-relaxed">
          Each city also carries a relative cost index normalized to <strong>New York City = 100</strong>{' '}
          to estimate equivalent purchasing power. Because housing and lifestyle choices vary widely,
          every living-cost line item is fully editable so you can substitute your own budget.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">5. Reverse Net-to-Gross &amp; Bonus Math</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Our Reverse Salary Calculator solves the inverse problem (target monthly net &rarr;
          required annual gross) by running a 48-iteration binary search against the exact progressive
          tax engine for the selected country and options. The Bonus &amp; Hike Analyzer evaluates
          your baseline tax calculation against your raised/bonus gross total so you see the true
          marginal tax bite—including bracket creep and contribution caps.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">6. Update Cadence &amp; Known Simplifications</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Tax tables and living-cost baselines are reviewed periodically ahead of each annual tax
          year and when major statutory bracket updates are announced. Figures currently represent{' '}
          <strong>approximate {TAX_YEAR} single-filer baselines</strong> and do not model complex
          situations such as joint/married filing splitting, dependent child credits, expatriate
          wealth taxes, stock option/RSU vesting schedules, or 13th/14th-month preferential payouts
          in every jurisdiction.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Review our verification standards and official revenue agency references for all{' '}
          {SITE_CONFIG.countryCount} countries on our{' '}
          <a
            href="/editorial-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/editorial-policy');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Editorial Policy &amp; Official Sources
          </a>{' '}
          page, or explore practical tax explainers in our{' '}
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/guides');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Global Tax Guides
          </a>
          . Notice an outdated bracket, threshold, or city baseline? Please share the official
          government source via our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Contact page
          </a>
          .
        </p>
      </section>
    </article>
  );
}

function EditorialPolicyContent({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <FileCheck2 className="w-4 h-4" aria-hidden="true" />
          Editorial Policy &amp; Official Sources
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          How we source, review, and update {TAX_YEAR} tax data
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Accuracy and transparency are essential for financial calculators. Every tax model,
          exchange-rate baseline, and educational guide published on {SITE_CONFIG.domain} follows
          the sourcing, review, and independence standards below.
        </p>
        <div className="pt-1 flex flex-wrap gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
            Active Tax Year: <strong className="text-slate-900">{TAX_YEAR}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-200 bg-emerald-50/70 text-emerald-900 font-mono tabular-nums">
            FX baseline synced: {LAST_FX_UPDATED}
          </span>
        </div>
      </div>

      <section className="space-y-3 max-w-3xl">
        <h3 className="text-lg font-semibold text-slate-900">1. Primary Source Hierarchy</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          When reviewing personal income tax brackets, standard deductions, personal allowances,
          and mandatory employee social insurance caps, we prioritize primary government
          publications — national revenue authorities, finance ministries, statutory gazettes, and
          official payroll circulars. Where {TAX_YEAR} legislative budgets are pending final
          enactment, baselines use the latest published rates or indexed estimates clearly labeled
          as estimates.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">2. Review &amp; Update Cadence</h3>
        <ul className="list-disc ps-5 text-sm text-slate-600 space-y-1.5 leading-relaxed">
          <li>
            <strong>Currency Exchange Rates:</strong> Automatically refreshed weekly from the
            public, no-key Frankfurter API (with static fallbacks for non-listed currencies). Last
            synced on <span className="font-mono text-slate-900">{LAST_FX_UPDATED}</span>.
          </li>
          <li>
            <strong>Tax Rules &amp; Contribution Caps:</strong> Reviewed ahead of each annual tax
            year and updated when official mid-year rate changes are confirmed or reported by users
            with official source links.
          </li>
          <li>
            <strong>City Living-Cost Baselines:</strong> Reviewed periodically as illustrative
            single-adult monthly benchmarks; every category remains editable inside the PPP tab.
          </li>
        </ul>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">3. Editorial Independence &amp; Advertising Disclosure</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {SITE_CONFIG.domain} is free to use and does not accept paid placement to alter tax
          calculations, country rankings, or guide recommendations. When advertising is enabled, it
          is served through standard third-party programmatic networks (such as Google AdSense) and
          kept visually separate from calculator outputs.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">4. Scope &amp; Corrections Policy</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Figures represent <strong>informational single-filer estimates</strong> and never
          constitute legal, accounting, or tax filing advice. If you spot a discrepancy against an
          official tax authority schedule, please send the country, tax year, affected bracket, and
          an official government link via our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Contact page
          </a>
          . You can also explore our formula overview on the{' '}
          <a
            href="/methodology"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/methodology');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Methodology page
          </a>{' '}
          and read our{' '}
          <a
            href="/guides"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/guides');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Tax Guides
          </a>
          .
        </p>
      </section>

      <section className="space-y-4 border-t border-slate-100 pt-6">
        <div className="space-y-1 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            Primary Government Portals
          </div>
          <h3 className="text-lg font-semibold text-slate-900">
            Official tax authorities for all {COUNTRIES.length} supported countries
          </h3>
          <p className="text-xs text-slate-500">
            Verify current statutory rules, filing deadlines, and personal exemptions directly with
            your national revenue agency.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-start text-xs sm:text-sm border-collapse">
            <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3 sm:px-4 font-semibold text-start">Country</th>
                <th className="py-2.5 px-3 sm:px-4 font-semibold text-start">Tax Authority</th>
                <th className="py-2.5 px-3 sm:px-4 font-semibold text-start">Official Website</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {COUNTRIES.map((c) => {
                const auth = TAX_AUTHORITIES[c.slug];
                return (
                  <tr key={c.slug} className="hover:bg-slate-50/70">
                    <td className="py-2.5 px-3 sm:px-4 font-medium text-slate-900 whitespace-nowrap">
                      <a
                        href={`/${c.routeSlug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/${c.routeSlug}`);
                        }}
                        className="hover:text-emerald-700 hover:underline underline-offset-2"
                      >
                        {c.name}
                      </a>
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 text-slate-600">
                      {auth.agency}{' '}
                      <span className="text-slate-400 font-mono text-[11px]">({auth.acronym})</span>
                    </td>
                    <td className="py-2.5 px-3 sm:px-4 whitespace-nowrap">
                      <a
                        href={auth.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-emerald-700 hover:text-emerald-800 font-medium underline underline-offset-2"
                      >
                        {new URL(auth.url).hostname.replace(/^www\./, '')}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}

function PrivacyPolicyContent({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <ShieldCheck className="w-4 h-4" />
          Privacy Policy
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Privacy Policy for {SITE_CONFIG.domain}
        </h2>
        <p className="text-xs font-medium text-slate-500">
          Effective Date: {SITE_CONFIG.effectiveDateLabel} &middot; Tax Year {TAX_YEAR} Edition
        </p>
        <p className="text-base text-slate-600 leading-relaxed">
          Your financial privacy matters. {SITE_CONFIG.domain} is engineered as a client-side web
          application so you can calculate salaries, deductions, and living costs without handing
          your personal compensation data to a remote server.
        </p>
      </div>

      <section className="space-y-3 max-w-3xl">
        <h3 className="text-lg font-semibold text-slate-900">1. Client-Side Salary Calculations (Zero Server Storage)</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          All salary amounts, tax regime selections, custom exchange rates, bonus scenarios, and
          living-cost edits you enter are processed <strong>strictly inside your browser&apos;s local
          memory</strong>. We do not require accounts, login credentials, or email addresses to use
          the calculator, and we do not transmit or store entered salary figures on any backend
          database.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          To support bookmarking and shareable scenarios, calculator selections may be mirrored in
          your browser address bar as query parameters (for example{' '}
          <code className="text-xs font-mono bg-slate-100 px-1.5 py-0.5 rounded">?country=us&amp;salary=100000</code>
          ). You control whether to copy or share those links.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">2. Cookies, Local Preferences &amp; Analytics</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Like most websites, our hosting provider or optional privacy-respecting analytics tools
          may record standard, non-personally-identifying technical metadata (such as aggregate page
          views, referring URLs, browser type, device category, and general country-level traffic)
          to maintain site reliability, prevent abuse, and prioritize updates across supported
          countries and languages.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">
          3. Google AdSense &amp; Third-Party Advertising Disclosure
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          To keep {SITE_CONFIG.domain} free to use, we partner with or plan to display advertising
          served by <strong>Google AdSense</strong> and third-party advertising vendors. Please note:
        </p>
        <ul className="list-disc ps-5 text-sm text-slate-600 space-y-2 leading-relaxed">
          <li>
            Third-party vendors, including Google, use cookies (such as the DoubleClick/advertising
            cookie) and similar identifiers to serve ads based on a user&apos;s prior visits to this
            website or other websites on the Internet.
          </li>
          <li>
            Google&apos;s use of advertising cookies enables it and its partners to serve ads to
            visitors based on their visits to {SITE_CONFIG.domain} and/or other sites across the web.
          </li>
          <li>
            <strong>How to opt out of personalized ads:</strong> Users may opt out of personalized
            advertising at any time by visiting{' '}
            <a
              href="https://adssettings.google.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
            >
              Google Ad Settings
            </a>
            . You can also opt out of third-party vendors&apos; use of cookies for personalized
            advertising by visiting{' '}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
            >
              www.aboutads.info
            </a>{' '}
            (or{' '}
            <a
              href="https://www.youronlinechoices.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
            >
              youronlinechoices.eu
            </a>{' '}
            for European users).
          </li>
          <li>
            Where required by regional privacy laws (including the EEA, UK, and Switzerland),
            visitors may adjust cookie consent preferences through the consent management notice
            presented alongside advertising tags.
          </li>
        </ul>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">4. External Links</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Our pages may link to external sites such as ad-preference controls or official tax
          reference portals. We are not responsible for the privacy practices or content of
          third-party websites.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">5. Children&apos;s Privacy</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          {SITE_CONFIG.domain} is a general-audience personal finance tool intended for working
          adults and does not knowingly collect personal information from children under 13.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">6. Updates &amp; Contact</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          We may update this Privacy Policy as advertising partners, analytics tools, or legal
          requirements evolve. Questions about privacy can be emailed to{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            {SITE_CONFIG.contactEmail}
          </a>{' '}
          or via our{' '}
          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/contact');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Contact page
          </a>
          .
        </p>
      </section>
    </article>
  );
}

function TermsContent({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <Scale className="w-4 h-4" />
          Terms &amp; Disclaimer
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Terms of Use &amp; Financial / Tax Disclaimer
        </h2>
        <p className="text-xs font-medium text-slate-500">
          Effective Date: {SITE_CONFIG.effectiveDateLabel} &middot; Tax Year {TAX_YEAR} Edition
        </p>
      </div>

      {/* Highlighted disclaimer box */}
      <div className="max-w-3xl rounded-xl border border-amber-200 bg-amber-50/70 p-5 flex gap-3.5 items-start">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="space-y-1.5 text-sm text-amber-950 leading-relaxed">
          <p className="font-semibold">Important Financial &amp; Tax Disclaimer</p>
          <p>
            All calculations, net-pay figures, effective/marginal tax rates, currency conversions,
            and cost-of-living baselines published on {SITE_CONFIG.domain} are{' '}
            <strong>informational estimates for {TAX_YEAR} only</strong>. Nothing on this site
            constitutes professional tax, legal, accounting, payroll, or financial advice. Always
            verify your official tax liability and filing obligations with a qualified tax
            professional, certified accountant, employer payroll department, or your local revenue
            authority before making financial or relocation decisions.
          </p>
        </div>
      </div>

      <section className="space-y-3 max-w-3xl">
        <h3 className="text-lg font-semibold text-slate-900">1. Acceptance of Terms</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          By accessing or using {SITE_CONFIG.domain}, you agree to these Terms of Use and our{' '}
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            Privacy Policy
          </a>
          . If you do not agree with these terms, please discontinue use of the website.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">2. Accuracy &amp; Legislative Changes</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          We make reasonable efforts to maintain accurate {TAX_YEAR} tax brackets, social security
          contribution caps, static exchange-rate baselines, and PPP city cost estimates across all{' '}
          {SITE_CONFIG.countryCount} supported countries. However, governments frequently enact
          mid-year budget revisions, indexation updates, surcharges, and local levies. The service
          is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any
          kind, express or implied, regarding completeness, timeliness, or fitness for a particular
          purpose.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">3. Limitation of Liability</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Under no circumstances shall {SITE_CONFIG.domain} or its operators be liable for any
          direct, indirect, incidental, consequential, or financial damages arising from your use of
          the calculators, reliance on estimated tax or PPP outputs, job offer decisions, relocation
          choices, or tax underpayment penalties.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">4. Acceptable Use &amp; Intellectual Property</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          You may use {SITE_CONFIG.domain} freely for personal, educational, and internal business
          estimation purposes, including printing or exporting PDF summaries of your own scenarios.
          You may not attempt to disrupt site availability, scrape pages at abusive request rates,
          or republish the complete site interface as a competing commercial product without written
          permission.
        </p>
      </section>

      <section className="space-y-3 max-w-3xl border-t border-slate-100 pt-6">
        <h3 className="text-lg font-semibold text-slate-900">5. Changes to These Terms &amp; Contact</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          We may revise these Terms of Use periodically; continued use after updates take effect
          constitutes acceptance of the revised terms. If you have questions about these terms or
          wish to flag an error, contact us at{' '}
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-emerald-700 font-medium underline underline-offset-2 hover:text-emerald-800"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          .
        </p>
      </section>
    </article>
  );
}

function ContactContent({ onNavigate }: { onNavigate: (path: string) => void }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [topic, setTopic] = useState('Tax Bracket Update (2027)');
  const [countryOrCity, setCountryOrCity] = useState('');
  const [details, setDetails] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contactEmail);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable in restricted context
    }
  };

  const mailtoSubject = encodeURIComponent(
    `[SalaryAfterTaxGlobal] ${topic}${countryOrCity ? ` – ${countryOrCity}` : ''}`
  );
  const mailtoBody = encodeURIComponent(
    [
      `Topic: ${topic}`,
      countryOrCity ? `Country / City: ${countryOrCity}` : null,
      '',
      details || 'Please describe the tax rule, exchange rate, or living-cost update and link an official source if available.',
    ]
      .filter((line) => line !== null)
      .join('\n')
  );
  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-8">
      <div className="space-y-3 max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
          <Mail className="w-4 h-4" />
          Contact &amp; Corrections
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          Get in touch with {SITE_CONFIG.domain}
        </h2>
        <p className="text-base text-slate-600 leading-relaxed">
          Spotted a {TAX_YEAR} tax bracket change, a social contribution cap update, or an
          outdated city rent estimate? We welcome data corrections, country requests, and general
          feedback from users worldwide.
        </p>
      </div>

      {/* Direct email card */}
      <div className="max-w-3xl rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Direct Email
          </p>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="text-lg font-mono font-semibold text-slate-900 hover:text-emerald-800 break-all"
          >
            {SITE_CONFIG.contactEmail}
          </a>
          <p className="text-xs text-slate-600">
            For tax data corrections, city PPP updates, accessibility feedback, or general inquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {copiedEmail ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy Email
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl">
        {/* Helpful guidance */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold text-slate-900">Reporting Data Updates</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            To help us review and verify updates quickly across our {SITE_CONFIG.countryCount}{' '}
            countries, please include:
          </p>
          <ul className="list-disc ps-5 text-sm text-slate-600 space-y-2 leading-relaxed">
            <li>
              <strong>Tax bracket or cap updates:</strong> Country, tax year ({TAX_YEAR} or{' '}
              {TAX_YEAR - 1}), affected salary band or contribution rate, and a link to the
              official government revenue agency or gazette publication.
            </li>
            <li>
              <strong>City living-cost corrections:</strong> City name, category (1BR rent,
              utilities, groceries, or transport), and approximate monthly range in local currency.
            </li>
            <li>
              <strong>New country or translation requests:</strong> Tell us which country, state,
              or language would help you most next.
            </li>
          </ul>
          <p className="text-xs text-slate-500 pt-2">
            Note: We cannot provide individualized tax filing advice or review personal employment
            contracts. For how calculations are structured, visit our{' '}
            <a
              href="/methodology"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/methodology');
              }}
              className="text-emerald-700 font-medium underline underline-offset-2"
            >
              Methodology page
            </a>
            .
          </p>
        </section>

        {/* Client-side email draft builder (zero backend) */}
        <section className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-900">Draft a Message in Your Email App</h3>
            <p className="text-xs text-slate-500">
              No data is stored on this site—clicking below opens a pre-filled draft in your
              default email client.
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-1">
              <label htmlFor="contact-topic" className="text-xs font-medium text-slate-700">
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
              >
                <option>Tax Bracket Update ({TAX_YEAR})</option>
                <option>City Living Cost Correction</option>
                <option>New Country Request</option>
                <option>Bug or Translation Feedback</option>
                <option>General / Partnership Inquiry</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-location" className="text-xs font-medium text-slate-700">
                Country or City (optional)
              </label>
              <input
                id="contact-location"
                type="text"
                value={countryOrCity}
                onChange={(e) => setCountryOrCity(e.target.value)}
                placeholder="e.g., Germany / Berlin"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="contact-details" className="text-xs font-medium text-slate-700">
                Details &amp; Official Source Link
              </label>
              <textarea
                id="contact-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Include the rate/threshold update or city cost note..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none"
              />
            </div>

            <a
              href={mailtoHref}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-700 text-white text-sm font-medium hover:bg-emerald-800 transition-colors"
            >
              <Mail className="w-4 h-4" />
              Open Email Draft
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
