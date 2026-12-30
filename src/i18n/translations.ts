import { WorldRegion } from '../types/tax';
import { LocaleCode } from './config';

export interface TranslationDictionary {
  nav: {
    calculator: string;
    countries: string;
    compare: string;
    netToGross: string;
    shareLink: string;
    linkCopied: string;
    language: string;
  };
  actions: {
    taxYear: string;
    copySummary: string;
    copied: string;
    printPdf: string;
    view: string;
    resetDefaults: string;
    apply: string;
    selected: string;
    swap: string;
    resetBaseline: string;
    loadInBreakdown: string;
    showAllCountries: string;
    compareInAnotherCountry: string;
  };
  tabs: {
    breakdown: string;
    ppp: string;
    reverse: string;
    compare: string;
    bonus: string;
  };
  controls: {
    yourParameters: string;
    country: string;
    grossAnnualSalary: string;
    grossSalarySliderLabel: string;
    taxRegime: string;
    searchPlaceholder: string;
    filterCountriesAria: string;
  };
  regions: Record<'All' | WorldRegion, string>;
  periods: {
    annual: string;
    monthly: string;
    biWeekly: string;
    weekly: string;
    daily: string;
    hourly: string;
  };
  metrics: {
    grossSalary: string;
    grossPay: string;
    netTakeHome: string;
    netAnnualTakeHome: string;
    netPay: string;
    totalTaxSocial: string;
    effectiveTaxRate: string;
    marginalTaxRate: string;
    incomeTax: string;
    federalAndStateTax: string;
    socialContributions: string;
    surtaxCessLoan: string;
    preTaxSavings: string;
    preTax: string;
    keepRate: string;
    ofGrossPay: string;
    avgShareOfGross: string;
    taxOnNextUnit: string;
    perMonth: string;
    realMonthlySavings: string;
    pppAdjusted: string;
    taxableIncome: string;
  };
  breakdown: {
    paycheckAllocation: string;
    takeHomeByPeriod: string;
    periodCol: string;
    hrsYrSuffix: string;
    itemizedDeductions: string;
    totalTaxesContributions: string;
    incomeTaxBrackets: string;
    cantonalBrackets: string;
    bracketRange: string;
    rateCol: string;
    taxCol: string;
    noPositiveBracket: string;
  };
  ppp: {
    projectedAnnualSavings: string;
    afterLivingCostPrefix: string;
    afterLivingCostSuffix: string;
    nycPowerEq: string;
    yrNet: string;
    costIndexPrefix: string;
    cityCostHeading: string;
    selectCity: string;
    monthlyNetLabel: string;
    expensesLabel: string;
    rent: string;
    utilities: string;
    groceries: string;
    transport: string;
    rentShort: string;
    utilitiesShort: string;
    groceriesShort: string;
    transportShort: string;
    savingsShort: string;
    pppFootnote: (monthlyNet: string, city: string, idx: number) => string;
  };
  reverse: {
    heading: string;
    subtitle: (country: string, year: number) => string;
    targetLabel: (currency: string) => string;
    quickTargets: string;
    requiredGrossAnnual: string;
    grossPerMonth: string;
    annualTaxCost: string;
    effectiveWord: string;
    marginalWord: string;
    targetNetVerified: string;
    netPerMonth: string;
    howGrossSplits: string;
    multiplierLabel: string;
    netPayLabel: string;
    taxesSocialLabel: string;
  };
  compare: {
    popularMatchups: string;
    compareInPrefix: string;
    offerA: string;
    offerB: string;
    cityCostOfLiving: string;
    grossAnnualOffer: (currency: string) => string;
    tieBanner: (currency: string) => string;
    winnerBanner: (winner: 'A' | 'B', city: string, diff: string) => string;
    fxEditableNote: string;
    metricCol: string;
    grossAnnualLocal: string;
    netAnnualLocal: string;
    netMonthlyDisp: (currency: string) => string;
    estLivingCostDisp: (currency: string) => string;
    realMonthlySavingsDisp: (currency: string) => string;
    nycPppNetAnnual: string;
  };
  bonus: {
    heading: string;
    subtitle: string;
    actualNetGain: string;
    monthAvg: string;
    taxFromExtra: string;
    effectiveMarginalHit: string;
    shareYouKeep: string;
    ofExtraGross: (amount: string) => string;
    annualHikeLabel: string;
    oneTimeBonusLabel: string;
    whereExtraGoes: (amount: string) => string;
    newGross: string;
    keptLabel: string;
    metricCol: string;
    currentCol: string;
    withHikeCol: string;
    diffCol: string;
    grossAnnualRow: string;
  };
  fx: {
    heading: string;
    customActive: string;
    staticBaseline: string;
    localOnlyNote: string;
  };
  indiaRegime: {
    heading: (year: number, amount: string) => string;
    subtitle: string;
    identicalTax: string;
    regimeSaves: (better: 'new' | 'old', amount: string) => string;
    regimeCol: string;
    taxableIncomeCol: string;
    totalTaxCessCol: string;
    netMonthlyCol: string;
    effRateCol: string;
    actionCol: string;
    newRegimeDefault: string;
    oldRegime: string;
  };
  salaryLadder: {
    heading: (place: string) => string;
    subtitle: (year: number) => string;
    sameSalaryByRegion: string;
  };
  hubs: {
    heading: (year: number) => string;
    subtitle: (countries: number, routes: number) => string;
    noMatches: (query: string) => string;
    samplePrefix: string;
    moNetSuffix: string;
    effTaxPrefix: string;
  };
  trending: {
    heading: (year: number) => string;
    subtitle: string;
  };
  faq: {
    heading: (country: string) => string;
    taxYearBadge: (year: number) => string;
  };
  summary: {
    title: (year: number) => string;
    country: string;
    grossAnnual: string;
    netAnnual: string;
    netMonthly: string;
    totalTaxSocial: string;
    effectiveWord: string;
    marginalWord: string;
    estMonthlySavings: (city: string) => string;
    link: string;
  };
  footer: {
    disclaimer: (year: number) => string;
    offerComparator: string;
    netToGross: string;
    about: string;
    methodology: string;
    privacyPolicy: string;
    terms: string;
    contact: string;
    copyright: (year: number) => string;
  };
  seo: {
    homeBreadcrumb: string;
    compareBreadcrumb: string;
    reverseBreadcrumb: string;
    afterTaxSuffix: string;
    inWord: string;
    homeTitle: (year: number) => string;
    homeDesc: (year: number) => string;
    homeH1: (year: number) => string;
    homeQuickAnswer: (v: {
      gross: string;
      place: string;
      year: number;
      netAnnual: string;
      netMonthly: string;
      totalTax: string;
      eff: string;
    }) => string;
    countryTitle: (shortName: string, year: number) => string;
    countryDesc: (name: string, year: number) => string;
    countryH1: (name: string, year: number) => string;
    countryQuickAnswer: (v: {
      gross: string;
      place: string;
      year: number;
      netAnnual: string;
      netMonthly: string;
      totalTax: string;
      eff: string;
      marg: string;
    }) => string;
    salaryTitle: (gross: string, place: string, year: number) => string;
    salaryTitleShort: (gross: string, place: string, year: number) => string;
    salaryDesc: (v: {
      gross: string;
      place: string;
      netAnnual: string;
      netMonthly: string;
      year: number;
      eff: string;
      savingsPhrase: string;
    }) => string;
    savingsPhrase: (amount: string) => string;
    salaryH1WithSub: (gross: string, sub: string, year: number) => string;
    salaryH1Country: (gross: string, country: string, year: number) => string;
    salaryQuickAnswer: (v: {
      gross: string;
      place: string;
      year: number;
      netAnnual: string;
      netMonthly: string;
      totalTax: string;
      eff: string;
      marg: string;
    }) => string;
    compareTitle: (year: number) => string;
    compareDesc: (year: number) => string;
    compareH1: (year: number) => string;
    compareQuickAnswer: (v: {
      gross: string;
      place: string;
      netMonthly: string;
      eff: string;
    }) => string;
    reverseTitle: (year: number) => string;
    reverseDesc: (year: number) => string;
    reverseH1: (year: number) => string;
    reverseQuickAnswer: (v: {
      place: string;
      year: number;
      netMonthly: string;
      gross: string;
    }) => string;
    faqs: (v: {
      gross: string;
      place: string;
      faqPlace: string;
      cityLabel: string;
      year: number;
      netAnnual: string;
      netMonthly: string;
      totalTax: string;
      eff: string;
      marg: string;
      savingsFormatted?: string;
    }) => { question: string; answer: string }[];
  };
}

export const TRANSLATIONS: Partial<Record<LocaleCode, TranslationDictionary>> = {
  en: {
    nav: {
      calculator: 'Calculator',
      countries: 'Countries',
      compare: 'Compare',
      netToGross: 'Net to Gross',
      shareLink: 'Share Link',
      linkCopied: 'Link Copied',
      language: 'Language',
    },
    actions: {
      taxYear: 'Tax Year',
      copySummary: 'Copy Summary',
      copied: 'Copied',
      printPdf: 'Print / Save PDF',
      view: 'View',
      resetDefaults: 'Reset Defaults',
      apply: 'Apply',
      selected: 'Selected',
      swap: 'Swap',
      resetBaseline: 'Reset baseline',
      loadInBreakdown: 'Load in Breakdown Tab',
      showAllCountries: 'Show all countries',
      compareInAnotherCountry: 'Compare this salary in another country',
    },
    tabs: {
      breakdown: 'Tax Breakdown',
      ppp: 'PPP & Savings',
      reverse: 'Net → Gross',
      compare: 'Compare Offers',
      bonus: 'Bonus / Hike',
    },
    controls: {
      yourParameters: 'Your Parameters',
      country: 'Country',
      grossAnnualSalary: 'Gross Annual Salary',
      grossSalarySliderLabel: 'Gross annual salary slider',
      taxRegime: 'Tax Regime',
      searchPlaceholder: 'Search country or currency...',
      filterCountriesAria: 'Filter countries',
    },
    regions: {
      All: 'All',
      Americas: 'Americas',
      Europe: 'Europe',
      'Asia-Pacific': 'Asia-Pacific',
      'Middle East': 'Middle East',
      Africa: 'Africa',
    },
    periods: {
      annual: 'Annual',
      monthly: 'Monthly',
      biWeekly: 'Bi-Weekly',
      weekly: 'Weekly',
      daily: 'Daily',
      hourly: 'Hourly',
    },
    metrics: {
      grossSalary: 'Gross Salary',
      grossPay: 'Gross Pay',
      netTakeHome: 'Net Take-Home Pay',
      netAnnualTakeHome: 'Net Annual Take-Home',
      netPay: 'Net Pay',
      totalTaxSocial: 'Total Tax & Social',
      effectiveTaxRate: 'Effective Tax Rate',
      marginalTaxRate: 'Marginal Tax Rate',
      incomeTax: 'Income Tax',
      federalAndStateTax: 'Federal & State Tax',
      socialContributions: 'Social Contributions',
      surtaxCessLoan: 'Surtax / Cess / Loan',
      preTaxSavings: 'Pre-Tax Savings',
      preTax: 'Pre-Tax',
      keepRate: 'Keep Rate',
      ofGrossPay: 'of gross pay',
      avgShareOfGross: 'Average share of gross',
      taxOnNextUnit: 'Tax on next extra unit',
      perMonth: 'month',
      realMonthlySavings: 'Real Monthly Savings',
      pppAdjusted: 'PPP Adjusted',
      taxableIncome: 'Taxable Income',
    },
    breakdown: {
      paycheckAllocation: 'Paycheck Allocation',
      takeHomeByPeriod: 'Take-Home Pay by Period',
      periodCol: 'Period',
      hrsYrSuffix: 'hrs/yr · 260 workdays',
      itemizedDeductions: 'Itemized Deductions',
      totalTaxesContributions: 'Total Taxes & Contributions',
      incomeTaxBrackets: 'Income Tax Brackets',
      cantonalBrackets: 'Cantonal Bracket Breakdown',
      bracketRange: 'Bracket Range',
      rateCol: 'Rate',
      taxCol: 'Tax',
      noPositiveBracket: 'No taxable income falls into a positive bracket for this salary.',
    },
    ppp: {
      projectedAnnualSavings: 'Projected Annual Savings',
      afterLivingCostPrefix: 'After',
      afterLivingCostSuffix: '/mo living cost',
      nycPowerEq: 'NYC Purchasing Power Eq.',
      yrNet: '/yr net',
      costIndexPrefix: 'Cost index',
      cityCostHeading: 'City Living Cost Deduction',
      selectCity: 'Select City',
      monthlyNetLabel: 'Monthly Net',
      expensesLabel: 'Expenses',
      rent: '1BR Apartment Rent',
      utilities: 'Utilities & Internet',
      groceries: 'Groceries & Essentials',
      transport: 'Public Transit / Commute',
      rentShort: 'Rent',
      utilitiesShort: 'Utilities',
      groceriesShort: 'Groceries',
      transportShort: 'Transit',
      savingsShort: 'Savings',
      pppFootnote: (monthlyNet, city, idx) =>
        `PPP equivalent shows how much after-tax income you would need in New York City (baseline index 100) to maintain the same standard of living as ${monthlyNet}/month net in ${city} (index ${idx}).`,
    },
    reverse: {
      heading: 'Reverse Salary Calculator (Net → Gross)',
      subtitle: (country, year) =>
        `Enter your desired monthly take-home pay in ${country}. Binary search computes the exact gross annual offer required under current ${year} tax brackets and deductions.`,
      targetLabel: (currency) => `Target Monthly Take-Home Pay (${currency})`,
      quickTargets: 'Quick targets:',
      requiredGrossAnnual: 'Required Gross Annual Offer',
      grossPerMonth: 'gross / month',
      annualTaxCost: 'Annual Tax & Social Cost',
      effectiveWord: 'Effective',
      marginalWord: 'Marginal',
      targetNetVerified: 'Target Annual Net Verified',
      netPerMonth: 'net / month',
      howGrossSplits: 'How the Gross Offer Splits',
      multiplierLabel: 'Gross-to-Net Multiplier',
      netPayLabel: 'Net Pay:',
      taxesSocialLabel: 'Taxes & Social:',
    },
    compare: {
      popularMatchups: 'Popular matchups:',
      compareInPrefix: 'Compare in',
      offerA: 'Offer A',
      offerB: 'Offer B',
      cityCostOfLiving: 'City (Cost of Living)',
      grossAnnualOffer: (c) => `Gross Annual Offer (${c})`,
      tieBanner: (c) => `Both offers deliver nearly identical real monthly savings in ${c}.`,
      winnerBanner: (winner, city, diff) =>
        `Offer ${winner} (${city}) leaves +${diff}/year more in real savings after taxes and city living costs.`,
      fxEditableNote: 'FX rates editable below',
      metricCol: 'Comparison Metric',
      grossAnnualLocal: 'Gross Annual (Local)',
      netAnnualLocal: 'Net Annual (Local)',
      netMonthlyDisp: (c) => `Net Monthly (${c})`,
      estLivingCostDisp: (c) => `Est. Living Cost / mo (${c})`,
      realMonthlySavingsDisp: (c) => `Real Monthly Savings (${c})`,
      nycPppNetAnnual: 'NYC PPP-Adjusted Net / yr (USD)',
    },
    bonus: {
      heading: 'Bonus & Appraisal Hike Impact Analyzer',
      subtitle:
        'Bonuses and salary hikes stack on top of your existing income, so they are taxed at your marginal bracket rate rather than your average effective rate.',
      actualNetGain: 'Actual Net Gain',
      monthAvg: '/ month avg',
      taxFromExtra: 'Tax Taken From Extra Pay',
      effectiveMarginalHit: 'effective marginal hit',
      shareYouKeep: 'Share You Keep',
      ofExtraGross: (amt) => `of ${amt} gross raise/bonus`,
      annualHikeLabel: 'Annual Salary Hike (%)',
      oneTimeBonusLabel: 'One-Time Joining / Annual Bonus',
      whereExtraGoes: (amt) => `Where your extra ${amt} goes`,
      newGross: 'New Gross',
      keptLabel: 'Kept',
      metricCol: 'Metric',
      currentCol: 'Current',
      withHikeCol: 'With Hike/Bonus',
      diffCol: 'Difference',
      grossAnnualRow: 'Gross Annual',
    },
    fx: {
      heading: 'Exchange Rates (USD = 1.00)',
      customActive: 'Custom overrides active',
      staticBaseline: 'Static 2027 baseline · 30 currencies',
      localOnlyNote: 'All FX overrides stay strictly in your browser with zero external API requests.',
    },
    indiaRegime: {
      heading: (year, amount) => `India: New Regime vs Old Regime (${year}) · ${amount}`,
      subtitle: 'Old Regime compares with standard ₹50k + typical ₹2L 80C/NPS deduction assumed.',
      identicalTax: 'Both regimes yield identical tax',
      regimeSaves: (better, amount) => `${better === 'new' ? 'New' : 'Old'} Regime saves ${amount}/yr`,
      regimeCol: 'Regime',
      taxableIncomeCol: 'Taxable Income',
      totalTaxCessCol: 'Total Tax + Cess',
      netMonthlyCol: 'Net Monthly',
      effRateCol: 'Eff. Rate',
      actionCol: 'Action',
      newRegimeDefault: 'New Regime (Default)',
      oldRegime: 'Old Regime (80C/NPS)',
    },
    salaryLadder: {
      heading: (place) => `Nearby Salaries · ${place}`,
      subtitle: (year) => `Compare adjacent ${year} take-home pay brackets or benchmark internationally.`,
      sameSalaryByRegion: 'Same salary by region:',
    },
    hubs: {
      heading: (year) => `${year} Country Tax Hubs`,
      subtitle: (countries, routes) => `${countries} countries · ${routes} pre-rendered routes`,
      noMatches: (q) => `No countries match “${q}”.`,
      samplePrefix: 'Sample:',
      moNetSuffix: '/mo net',
      effTaxPrefix: 'Eff. tax',
    },
    trending: {
      heading: (year) => `Trending in ${year}`,
      subtitle: 'Jump straight to pre-calculated breakdowns',
    },
    faq: {
      heading: (country) => `Frequently Asked Questions · ${country}`,
      taxYearBadge: (year) => `${year} Tax Year`,
    },
    summary: {
      title: (year) => `SalaryAfterTaxGlobal.com (${year} Estimate)`,
      country: 'Country',
      grossAnnual: 'Gross Annual',
      netAnnual: 'Net Annual Take-Home',
      netMonthly: 'Net Monthly',
      totalTaxSocial: 'Total Tax & Social',
      effectiveWord: 'effective',
      marginalWord: 'marginal',
      estMonthlySavings: (city) => `Est. Monthly Savings (${city})`,
      link: 'Link',
    },
    footer: {
      disclaimer: (year) =>
        `Independent ${year} tax & living-cost estimator. Calculations run 100% locally in your browser—verify final filings with a qualified tax advisor.`,
      offerComparator: 'Offer Comparator',
      netToGross: 'Net to Gross',
      about: 'About',
      methodology: 'Methodology',
      privacyPolicy: 'Privacy Policy',
      terms: 'Terms',
      contact: 'Contact',
      copyright: (year) => `© ${year} SalaryAfterTaxGlobal.com`,
    },
    seo: {
      homeBreadcrumb: 'Home',
      compareBreadcrumb: 'Compare Offers',
      reverseBreadcrumb: 'Reverse Calculator',
      afterTaxSuffix: 'After Tax',
      inWord: 'in',
      homeTitle: (y) => `Salary After Tax Calculator ${y} | 40 Countries`,
      homeDesc: (y) =>
        `Calculate exact ${y} take-home pay across 40 countries. Compare job offers, real PPP savings, reverse net-to-gross pay, and bonus taxes free.`,
      homeH1: (y) => `Global Salary After Tax Calculator (${y})`,
      homeQuickAnswer: (v) =>
        `On a ${v.gross} salary in ${v.place} for ${v.year}, your estimated net take-home pay is ${v.netAnnual} per year (${v.netMonthly}/month) after ${v.totalTax} in taxes and social deductions—an effective rate of ${v.eff}. Switch countries, compare offers, or deduct city living costs instantly.`,
      countryTitle: (s, y) => `${s} Salary After Tax Calculator ${y}`,
      countryDesc: (n, y) =>
        `Free ${y} ${n} take-home pay calculator. Check income tax brackets, social contributions, net monthly pay, and city living costs live.`,
      countryH1: (n, y) => `${n} Salary After Tax Calculator (${y})`,
      countryQuickAnswer: (v) =>
        `Using ${v.year} ${v.place} tax rules, a typical ${v.gross} salary yields ${v.netAnnual} per year (${v.netMonthly} per month) after ${v.totalTax} in income tax and mandatory contributions. That equals an effective tax rate of ${v.eff} with a ${v.marg} marginal rate.`,
      salaryTitle: (g, p, y) => `${g} After Tax in ${p} (${y}) | Net Pay & Savings`,
      salaryTitleShort: (g, p, y) => `${g} After Tax in ${p} (${y}) | Net Pay`,
      salaryDesc: (v) =>
        `${v.gross} in ${v.place} leaves ${v.netAnnual}/yr (${v.netMonthly}/mo) in ${v.year} at ${v.eff} effective tax.${v.savingsPhrase} See brackets & PPP.`,
      savingsPhrase: (amt) => ` Est. savings: ${amt}/mo.`,
      salaryH1WithSub: (g, sub, y) => `${g} After Tax in ${sub} (${y})`,
      salaryH1Country: (g, c, y) => `${g} Salary After Tax in ${c} (${y})`,
      salaryQuickAnswer: (v) =>
        `A ${v.gross} salary in ${v.place} produces an estimated net take-home pay of ${v.netAnnual} per year (${v.netMonthly} per month) in ${v.year}. You pay ${v.totalTax} in combined taxes and social contributions—an effective rate of ${v.eff} and a marginal rate of ${v.marg}.`,
      compareTitle: (y) => `Compare Salary After Tax ${y} | Offer Comparator`,
      compareDesc: (y) =>
        `Compare two global job offers side by side for ${y}. Evaluate net take-home pay, effective tax rates, living costs, and real monthly PPP savings.`,
      compareH1: (y) => `Global Job Offer Comparator (${y})`,
      compareQuickAnswer: (v) =>
        `Compare two offers across different currencies and tax regimes side by side. Currently, ${v.gross} in ${v.place} yields ${v.netMonthly}/month net (${v.eff} effective tax), allowing you to benchmark real savings against any second city in our 40-country dataset.`,
      reverseTitle: (y) => `Net to Gross Salary Calculator ${y} | Reverse Tax`,
      reverseDesc: (y) =>
        `Work backward from your desired monthly take-home pay to find the exact ${y} gross annual salary required across 40 countries with zero sign-up.`,
      reverseH1: (y) => `Reverse Salary Calculator: Net to Gross (${y})`,
      reverseQuickAnswer: (v) =>
        `Enter your target monthly take-home pay to solve for the required gross annual package using exact ${v.year} progressive tax brackets. In ${v.place}, earning ${v.netMonthly}/month net requires approximately ${v.gross} gross per year before optional pension contributions.`,
      faqs: (v) => [
        {
          question: `How much is ${v.gross} after tax in ${v.faqPlace} in ${v.year}?`,
          answer: `On a gross annual salary of ${v.gross} in ${v.place}, your estimated ${v.year} take-home pay is ${v.netAnnual} per year, or ${v.netMonthly} per month. Total income tax and mandatory social contributions come to ${v.totalTax}, giving an effective tax rate of ${v.eff}.`,
        },
        {
          question: `What is the effective vs. marginal tax rate on ${v.gross} in ${v.faqPlace}?`,
          answer: `Your effective tax rate is ${v.eff}, which is the share of total gross pay going to taxes and social deductions. Your marginal tax rate is ${v.marg}, meaning each extra unit of bonus or salary hike above ${v.gross} is taxed at roughly ${v.marg}.`,
        },
        {
          question: `How much can I save monthly in ${v.cityLabel} on ${v.netMonthly} net?`,
          answer: v.savingsFormatted
            ? `After typical single-professional monthly expenses (1-bedroom rent, utilities, groceries, and transit) in ${v.cityLabel}, your estimated real monthly savings on ${v.netMonthly} net pay is ${v.savingsFormatted}. Adjust living costs or pension deductions above to personalize.`
            : `You can deduct your city’s rent, utilities, groceries, and transport costs inside the Real Disposable Income & PPP tab to estimate your actual monthly savings on ${v.netMonthly} take-home pay.`,
        },
      ],
    },
  },

  es: {
    nav: {
      calculator: 'Calculadora',
      countries: 'Países',
      compare: 'Comparar',
      netToGross: 'Neto a Bruto',
      shareLink: 'Compartir',
      linkCopied: 'Enlace copiado',
      language: 'Idioma',
    },
    actions: {
      taxYear: 'Año fiscal',
      copySummary: 'Copiar resumen',
      copied: 'Copiado',
      printPdf: 'Imprimir / Guardar PDF',
      view: 'Ver',
      resetDefaults: 'Restablecer',
      apply: 'Aplicar',
      selected: 'Seleccionado',
      swap: 'Intercambiar',
      resetBaseline: 'Restablecer base',
      loadInBreakdown: 'Cargar en Desglose',
      showAllCountries: 'Mostrar todos los países',
      compareInAnotherCountry: 'Comparar este salario en otro país',
    },
    tabs: {
      breakdown: 'Desglose fiscal',
      ppp: 'PPA y ahorro',
      reverse: 'Neto → Bruto',
      compare: 'Comparar ofertas',
      bonus: 'Bono / Aumento',
    },
    controls: {
      yourParameters: 'Tus parámetros',
      country: 'País',
      grossAnnualSalary: 'Salario bruto anual',
      grossSalarySliderLabel: 'Control deslizante de salario bruto anual',
      taxRegime: 'Régimen fiscal',
      searchPlaceholder: 'Buscar país o divisa...',
      filterCountriesAria: 'Filtrar países',
    },
    regions: {
      All: 'Todos',
      Americas: 'América',
      Europe: 'Europa',
      'Asia-Pacific': 'Asia-Pacífico',
      'Middle East': 'Oriente Medio',
      Africa: 'África',
    },
    periods: {
      annual: 'Anual',
      monthly: 'Mensual',
      biWeekly: 'Quincenal',
      weekly: 'Semanal',
      daily: 'Diario',
      hourly: 'Por hora',
    },
    metrics: {
      grossSalary: 'Salario bruto',
      grossPay: 'Pago bruto',
      netTakeHome: 'Salario neto',
      netAnnualTakeHome: 'Neto anual',
      netPay: 'Pago neto',
      totalTaxSocial: 'Impuestos y seguridad social',
      effectiveTaxRate: 'Tasa efectiva',
      marginalTaxRate: 'Tasa marginal',
      incomeTax: 'Impuesto sobre la renta',
      federalAndStateTax: 'Impuesto federal y estatal',
      socialContributions: 'Cotizaciones sociales',
      surtaxCessLoan: 'Recargo / Tasa / Préstamo',
      preTaxSavings: 'Ahorro antes de impuestos',
      preTax: 'Pre-imp.',
      keepRate: 'Tasa retenida',
      ofGrossPay: 'del bruto',
      avgShareOfGross: 'Porcentaje medio del bruto',
      taxOnNextUnit: 'Impuesto sobre el próximo euro/dólar',
      perMonth: 'mes',
      realMonthlySavings: 'Ahorro mensual real',
      pppAdjusted: 'Ajustado por PPA',
      taxableIncome: 'Base imponible',
    },
    breakdown: {
      paycheckAllocation: 'Distribución del salario',
      takeHomeByPeriod: 'Salario neto por período',
      periodCol: 'Período',
      hrsYrSuffix: 'h/año · 260 días laborables',
      itemizedDeductions: 'Deducciones detalladas',
      totalTaxesContributions: 'Total de impuestos y cotizaciones',
      incomeTaxBrackets: 'Tramos del impuesto sobre la renta',
      cantonalBrackets: 'Tramos cantonales',
      bracketRange: 'Rango del tramo',
      rateCol: 'Tipo',
      taxCol: 'Impuesto',
      noPositiveBracket: 'Ningún ingreso gravable cae en un tramo positivo para este salario.',
    },
    ppp: {
      projectedAnnualSavings: 'Ahorro anual proyectado',
      afterLivingCostPrefix: 'Tras',
      afterLivingCostSuffix: '/mes de vida',
      nycPowerEq: 'Equivalente PPA en NYC',
      yrNet: '/año neto',
      costIndexPrefix: 'Índice de costo',
      cityCostHeading: 'Costo de vida mensual',
      selectCity: 'Seleccionar ciudad',
      monthlyNetLabel: 'Neto mensual',
      expensesLabel: 'Gastos',
      rent: 'Alquiler apartamento 1 hab.',
      utilities: 'Servicios e Internet',
      groceries: 'Supermercado y básicos',
      transport: 'Transporte público',
      rentShort: 'Alquiler',
      utilitiesShort: 'Servicios',
      groceriesShort: 'Comida',
      transportShort: 'Transporte',
      savingsShort: 'Ahorro',
      pppFootnote: (monthlyNet, city, idx) =>
        `El equivalente PPA muestra cuánto ingreso neto necesitarías en Nueva York (índice base 100) para mantener el mismo nivel de vida que ${monthlyNet}/mes netos en ${city} (índice ${idx}).`,
    },
    reverse: {
      heading: 'Calculadora inversa (Neto → Bruto)',
      subtitle: (country, year) =>
        `Introduce tu salario neto mensual deseado en ${country}. El algoritmo calcula el salario bruto anual exacto según los tramos fiscales de ${year}.`,
      targetLabel: (currency) => `Salario neto mensual objetivo (${currency})`,
      quickTargets: 'Objetivos rápidos:',
      requiredGrossAnnual: 'Oferta bruta anual requerida',
      grossPerMonth: 'bruto / mes',
      annualTaxCost: 'Impuestos y cotizaciones anuales',
      effectiveWord: 'Efectiva',
      marginalWord: 'Marginal',
      targetNetVerified: 'Neto anual verificado',
      netPerMonth: 'neto / mes',
      howGrossSplits: 'Cómo se divide la oferta bruta',
      multiplierLabel: 'Multiplicador bruto-neto',
      netPayLabel: 'Neto:',
      taxesSocialLabel: 'Impuestos y social:',
    },
    compare: {
      popularMatchups: 'Comparaciones populares:',
      compareInPrefix: 'Comparar en',
      offerA: 'Oferta A',
      offerB: 'Oferta B',
      cityCostOfLiving: 'Ciudad (costo de vida)',
      grossAnnualOffer: (c) => `Oferta bruta anual (${c})`,
      tieBanner: (c) => `Ambas ofertas generan un ahorro mensual real casi idéntico en ${c}.`,
      winnerBanner: (winner, city, diff) =>
        `La Oferta ${winner} (${city}) deja +${diff}/año más en ahorro real tras impuestos y costo de vida.`,
      fxEditableNote: 'Tipos de cambio editables abajo',
      metricCol: 'Métrica de comparación',
      grossAnnualLocal: 'Bruto anual (local)',
      netAnnualLocal: 'Neto anual (local)',
      netMonthlyDisp: (c) => `Neto mensual (${c})`,
      estLivingCostDisp: (c) => `Costo de vida est. / mes (${c})`,
      realMonthlySavingsDisp: (c) => `Ahorro mensual real (${c})`,
      nycPppNetAnnual: 'Neto ajustado PPA NYC / año (USD)',
    },
    bonus: {
      heading: 'Analizador de bono y aumento salarial',
      subtitle:
        'Los bonos y aumentos se suman a tus ingresos actuales, por lo que tributan a tu tasa marginal en lugar de tu tasa efectiva media.',
      actualNetGain: 'Ganancia neta real',
      monthAvg: '/ mes prom.',
      taxFromExtra: 'Impuestos sobre el extra',
      effectiveMarginalHit: 'impacto marginal efectivo',
      shareYouKeep: 'Porcentaje que conservas',
      ofExtraGross: (amt) => `de ${amt} bruto adicional`,
      annualHikeLabel: 'Aumento salarial anual (%)',
      oneTimeBonusLabel: 'Bono único / anual',
      whereExtraGoes: (amt) => `A dónde va tu extra de ${amt}`,
      newGross: 'Nuevo bruto',
      keptLabel: 'Neto',
      metricCol: 'Métrica',
      currentCol: 'Actual',
      withHikeCol: 'Con aumento/bono',
      diffCol: 'Diferencia',
      grossAnnualRow: 'Bruto anual',
    },
    fx: {
      heading: 'Tipos de cambio (USD = 1.00)',
      customActive: 'Ajustes personalizados activos',
      staticBaseline: 'Base estática 2027 · 30 divisas',
      localOnlyNote: 'Todos los tipos personalizados se guardan solo en tu navegador sin APIs externas.',
    },
    indiaRegime: {
      heading: (year, amount) => `India: Nuevo Régimen vs Antiguo (${year}) · ${amount}`,
      subtitle: 'El régimen antiguo asume deducción estándar de ₹50k + ₹2L típicos en 80C/NPS.',
      identicalTax: 'Ambos regímenes aplican el mismo impuesto',
      regimeSaves: (better, amount) =>
        `El régimen ${better === 'new' ? 'nuevo' : 'antiguo'} ahorra ${amount}/año`,
      regimeCol: 'Régimen',
      taxableIncomeCol: 'Base imponible',
      totalTaxCessCol: 'Impuesto + tasa',
      netMonthlyCol: 'Neto mensual',
      effRateCol: 'Tasa ef.',
      actionCol: 'Acción',
      newRegimeDefault: 'Nuevo Régimen (Predet.)',
      oldRegime: 'Régimen Antiguo (80C/NPS)',
    },
    salaryLadder: {
      heading: (place) => `Salarios cercanos · ${place}`,
      subtitle: (year) => `Compara tramos de salario neto cercanos de ${year} o evalúa otros países.`,
      sameSalaryByRegion: 'Mismo salario por región:',
    },
    hubs: {
      heading: (year) => `Centros fiscales por país ${year}`,
      subtitle: (countries, routes) => `${countries} países · ${routes} rutas precalculadas`,
      noMatches: (q) => `No hay países que coincidan con “${q}”.`,
      samplePrefix: 'Ejemplo:',
      moNetSuffix: '/mes neto',
      effTaxPrefix: 'Tasa ef.',
    },
    trending: {
      heading: (year) => `Tendencias en ${year}`,
      subtitle: 'Accede directamente a cálculos preconfigurados',
    },
    faq: {
      heading: (country) => `Preguntas frecuentes · ${country}`,
      taxYearBadge: (year) => `Año fiscal ${year}`,
    },
    summary: {
      title: (year) => `SalaryAfterTaxGlobal.com (Estimación ${year})`,
      country: 'País',
      grossAnnual: 'Bruto anual',
      netAnnual: 'Neto anual',
      netMonthly: 'Neto mensual',
      totalTaxSocial: 'Impuestos y cotizaciones',
      effectiveWord: 'efectiva',
      marginalWord: 'marginal',
      estMonthlySavings: (city) => `Ahorro mensual est. (${city})`,
      link: 'Enlace',
    },
    footer: {
      disclaimer: (year) =>
        `Estimador independiente de impuestos y costo de vida ${year}. Los cálculos se ejecutan 100% en tu navegador; verifica tu declaración con un asesor fiscal.`,
      offerComparator: 'Comparador de ofertas',
      netToGross: 'Neto a Bruto',
      about: 'Acerca de',
      methodology: 'Metodología',
      privacyPolicy: 'Privacidad',
      terms: 'Términos',
      contact: 'Contacto',
      copyright: (year) => `© ${year} SalaryAfterTaxGlobal.com`,
    },
    seo: {
      homeBreadcrumb: 'Inicio',
      compareBreadcrumb: 'Comparar ofertas',
      reverseBreadcrumb: 'Neto a Bruto',
      afterTaxSuffix: 'tras impuestos',
      inWord: 'en',
      homeTitle: (y) => `Calculadora de Salario Neto ${y} | 40 Países`,
      homeDesc: (y) =>
        `Calcula tu salario neto exacto en ${y} en 40 países. Compara ofertas, ahorro real PPA, neto a bruto e impuestos sobre bonos gratis y sin registro.`,
      homeH1: (y) => `Calculadora Global de Salario Neto (${y})`,
      homeQuickAnswer: (v) =>
        `Con un salario bruto de ${v.gross} en ${v.place} para ${v.year}, tu pago neto estimado es de ${v.netAnnual} al año (${v.netMonthly}/mes) tras ${v.totalTax} en impuestos y cotizaciones, una tasa efectiva del ${v.eff}. Cambia de país, compara ofertas o descuenta el costo de vida al instante.`,
      countryTitle: (s, y) => `Calculadora de Salario Neto en ${s} ${y}`,
      countryDesc: (n, y) =>
        `Calculadora gratuita de salario neto en ${n} para ${y}. Revisa tramos de renta, cotizaciones sociales, pago mensual y costo de vida por ciudad.`,
      countryH1: (n, y) => `Calculadora de Salario Neto en ${n} (${y})`,
      countryQuickAnswer: (v) =>
        `Según las reglas fiscales de ${v.place} en ${v.year}, un salario bruto típico de ${v.gross} genera ${v.netAnnual} al año (${v.netMonthly}/mes) tras ${v.totalTax} en impuestos y aportaciones. Esto equivale a una tasa efectiva del ${v.eff} y marginal del ${v.marg}.`,
      salaryTitle: (g, p, y) => `${g} Netos en ${p} (${y}) | Impuestos y Ahorro`,
      salaryTitleShort: (g, p, y) => `${g} Netos en ${p} (${y})`,
      salaryDesc: (v) =>
        `${v.gross} en ${v.place} dejan ${v.netAnnual}/año (${v.netMonthly}/mes) en ${v.year} con tasa efectiva del ${v.eff}.${v.savingsPhrase} Mira tramos y PPA.`,
      savingsPhrase: (amt) => ` Ahorro est.: ${amt}/mes.`,
      salaryH1WithSub: (g, sub, y) => `${g} tras impuestos en ${sub} (${y})`,
      salaryH1Country: (g, c, y) => `${g} tras impuestos en ${c} (${y})`,
      salaryQuickAnswer: (v) =>
        `Un salario bruto de ${v.gross} en ${v.place} produce un ingreso neto estimado de ${v.netAnnual} al año (${v.netMonthly} al mes) en ${v.year}. Pagas ${v.totalTax} en impuestos y cotizaciones sociales: una tasa efectiva del ${v.eff} y una marginal del ${v.marg}.`,
      compareTitle: (y) => `Comparar Salario Neto ${y} | Ofertas Globales`,
      compareDesc: (y) =>
        `Compara dos ofertas laborales globales lado a lado en ${y}. Evalúa salario neto, tasa efectiva, costo de vida y ahorro mensual real ajustado por PPA.`,
      compareH1: (y) => `Comparador Global de Ofertas de Empleo (${y})`,
      compareQuickAnswer: (v) =>
        `Compara dos ofertas en distintas divisas y regímenes fiscales. Actualmente, ${v.gross} en ${v.place} dejan ${v.netMonthly}/mes netos (tasa efectiva del ${v.eff}), permitiéndote medir el ahorro real frente a cualquier otra ciudad de nuestros 40 países.`,
      reverseTitle: (y) => `Calculadora Neto a Bruto ${y} | Salario Requerido`,
      reverseDesc: (y) =>
        `Calcula desde tu ingreso neto mensual deseado el salario bruto anual exacto necesario en ${y} para 40 países, al instante y sin registro.`,
      reverseH1: (y) => `Calculadora Inversa: de Neto a Bruto (${y})`,
      reverseQuickAnswer: (v) =>
        `Introduce tu ingreso neto mensual objetivo para calcular el paquete bruto anual necesario según los tramos progresivos de ${v.year}. En ${v.place}, recibir ${v.netMonthly}/mes netos requiere unos ${v.gross} brutos al año antes de aportes opcionales.`,
      faqs: (v) => [
        {
          question: `¿Cuánto son ${v.gross} netos en ${v.faqPlace} en ${v.year}?`,
          answer: `Con un salario bruto anual de ${v.gross} en ${v.place}, tu ingreso neto estimado en ${v.year} es de ${v.netAnnual} al año, o ${v.netMonthly} al mes. Los impuestos y cotizaciones suman ${v.totalTax}, con una tasa efectiva del ${v.eff}.`,
        },
        {
          question: `¿Cuál es la tasa efectiva frente a la marginal para ${v.gross} en ${v.faqPlace}?`,
          answer: `Tu tasa efectiva es del ${v.eff}, el porcentaje total de tu bruto destinado a impuestos y deducciones. Tu tasa marginal es del ${v.marg}: cada unidad adicional de bono o aumento tributa aproximadamente al ${v.marg}.`,
        },
        {
          question: `¿Cuánto puedo ahorrar al mes en ${v.cityLabel} con ${v.netMonthly} netos?`,
          answer: v.savingsFormatted
            ? `Tras los gastos mensuales típicos de un profesional (alquiler de 1 habitación, servicios, comida y transporte) en ${v.cityLabel}, tu ahorro mensual real estimado es de ${v.savingsFormatted}. Ajusta los costos arriba para personalizarlo.`
            : `Puedes descontar alquiler, servicios, comida y transporte en la pestaña PPA y ahorro para estimar tu ahorro mensual real con ${v.netMonthly} netos.`,
        },
      ],
    },
  },

  de: {
    nav: {
      calculator: 'Rechner',
      countries: 'Länder',
      compare: 'Vergleich',
      netToGross: 'Netto zu Brutto',
      shareLink: 'Teilen',
      linkCopied: 'Link kopiert',
      language: 'Sprache',
    },
    actions: {
      taxYear: 'Steuerjahr',
      copySummary: 'Zusammenfassung kopieren',
      copied: 'Kopiert',
      printPdf: 'Drucken / PDF speichern',
      view: 'Ansehen',
      resetDefaults: 'Zurücksetzen',
      apply: 'Übernehmen',
      selected: 'Ausgewählt',
      swap: 'Tauschen',
      resetBaseline: 'Standardwerte',
      loadInBreakdown: 'In Aufschlüsselung laden',
      showAllCountries: 'Alle Länder anzeigen',
      compareInAnotherCountry: 'Dieses Gehalt in einem anderen Land vergleichen',
    },
    tabs: {
      breakdown: 'Steueraufschlüsselung',
      ppp: 'KKP & Ersparnis',
      reverse: 'Netto → Brutto',
      compare: 'Angebote vergleichen',
      bonus: 'Bonus / Erhöhung',
    },
    controls: {
      yourParameters: 'Ihre Angaben',
      country: 'Land',
      grossAnnualSalary: 'Bruttojahresgehalt',
      grossSalarySliderLabel: 'Schieberegler für Bruttojahresgehalt',
      taxRegime: 'Steuerregime',
      searchPlaceholder: 'Land oder Währung suchen...',
      filterCountriesAria: 'Länder filtern',
    },
    regions: {
      All: 'Alle',
      Americas: 'Amerika',
      Europe: 'Europa',
      'Asia-Pacific': 'Asien-Pazifik',
      'Middle East': 'Naher Osten',
      Africa: 'Afrika',
    },
    periods: {
      annual: 'Jährlich',
      monthly: 'Monatlich',
      biWeekly: 'Zweiwöchentlich',
      weekly: 'Wöchentlich',
      daily: 'Täglich',
      hourly: 'Stündlich',
    },
    metrics: {
      grossSalary: 'Bruttogehalt',
      grossPay: 'Brutto',
      netTakeHome: 'Nettogehalt',
      netAnnualTakeHome: 'Nettojahresgehalt',
      netPay: 'Netto',
      totalTaxSocial: 'Steuern & Sozialabgaben',
      effectiveTaxRate: 'Effektiver Steuersatz',
      marginalTaxRate: 'Grenzsteuersatz',
      incomeTax: 'Einkommensteuer',
      federalAndStateTax: 'Bundes- & Landessteuer',
      socialContributions: 'Sozialabgaben',
      surtaxCessLoan: 'Soli / Zuschlag / Darlehen',
      preTaxSavings: 'Vorsorge vor Steuern',
      preTax: 'Vorsteuer',
      keepRate: 'Nettoquote',
      ofGrossPay: 'vom Brutto',
      avgShareOfGross: 'Durchschnittlicher Anteil am Brutto',
      taxOnNextUnit: 'Steuer auf nächste Einheit',
      perMonth: 'Monat',
      realMonthlySavings: 'Reale Monatsersparnis',
      pppAdjusted: 'KKP-bereinigt',
      taxableIncome: 'Zu versteuerndes Einkommen',
    },
    breakdown: {
      paycheckAllocation: 'Gehaltsaufteilung',
      takeHomeByPeriod: 'Netto nach Zeitraum',
      periodCol: 'Zeitraum',
      hrsYrSuffix: 'Std./Jahr · 260 Arbeitstage',
      itemizedDeductions: 'Einzelne Abzüge',
      totalTaxesContributions: 'Steuern & Sozialabgaben gesamt',
      incomeTaxBrackets: 'Steuerstufen',
      cantonalBrackets: 'Kantonale Steuerstufen',
      bracketRange: 'Einkommensbereich',
      rateCol: 'Satz',
      taxCol: 'Steuer',
      noPositiveBracket: 'Für dieses Gehalt fällt kein Einkommen in eine positive Steuerstufe.',
    },
    ppp: {
      projectedAnnualSavings: 'Prognostizierte Jahresersparnis',
      afterLivingCostPrefix: 'Nach',
      afterLivingCostSuffix: '/Mon. Lebenshaltung',
      nycPowerEq: 'NYC-Kaufkraftäquivalent',
      yrNet: '/Jahr netto',
      costIndexPrefix: 'Kostenindex',
      cityCostHeading: 'Lebenshaltungskosten pro Monat',
      selectCity: 'Stadt wählen',
      monthlyNetLabel: 'Monatsnetto',
      expensesLabel: 'Ausgaben',
      rent: '1-Zimmer-Wohnung Miete',
      utilities: 'Nebenkosten & Internet',
      groceries: 'Lebensmittel & Alltag',
      transport: 'ÖPNV / Pendeln',
      rentShort: 'Miete',
      utilitiesShort: 'Nebenkosten',
      groceriesShort: 'Einkauf',
      transportShort: 'Verkehr',
      savingsShort: 'Ersparnis',
      pppFootnote: (monthlyNet, city, idx) =>
        `Das KKP-Äquivalent zeigt, wie viel Nettoeinkommen Sie in New York City (Index 100) bräuchten, um den gleichen Lebensstandard wie mit ${monthlyNet}/Monat netto in ${city} (Index ${idx}) zu halten.`,
    },
    reverse: {
      heading: 'Rückwärtsrechner (Netto → Brutto)',
      subtitle: (country, year) =>
        `Geben Sie Ihr gewünschtes Monatsnetto in ${country} ein. Die Berechnung ermittelt das exakte Bruttojahresgehalt nach den Steuertarifen ${year}.`,
      targetLabel: (currency) => `Gewünschtes Monatsnetto (${currency})`,
      quickTargets: 'Schnellwahl:',
      requiredGrossAnnual: 'Erforderliches Bruttojahresgehalt',
      grossPerMonth: 'brutto / Monat',
      annualTaxCost: 'Steuern & Sozialabgaben / Jahr',
      effectiveWord: 'Effektiv',
      marginalWord: 'Grenzsteuersatz',
      targetNetVerified: 'Verifiziertes Jahresnetto',
      netPerMonth: 'netto / Monat',
      howGrossSplits: 'Aufteilung des Bruttoangebots',
      multiplierLabel: 'Brutto-Netto-Faktor',
      netPayLabel: 'Netto:',
      taxesSocialLabel: 'Steuern & Sozial:',
    },
    compare: {
      popularMatchups: 'Beliebte Vergleiche:',
      compareInPrefix: 'Vergleichen in',
      offerA: 'Angebot A',
      offerB: 'Angebot B',
      cityCostOfLiving: 'Stadt (Lebenshaltung)',
      grossAnnualOffer: (c) => `Bruttojahresangebot (${c})`,
      tieBanner: (c) => `Beide Angebote liefern nahezu identische reale Monatsersparnisse in ${c}.`,
      winnerBanner: (winner, city, diff) =>
        `Angebot ${winner} (${city}) lässt +${diff}/Jahr mehr reale Ersparnis nach Steuern und Lebenshaltung.`,
      fxEditableNote: 'Wechselkurse unten anpassbar',
      metricCol: 'Vergleichskennzahl',
      grossAnnualLocal: 'Brutto jährlich (lokal)',
      netAnnualLocal: 'Netto jährlich (lokal)',
      netMonthlyDisp: (c) => `Monatsnetto (${c})`,
      estLivingCostDisp: (c) => `Lebenshaltung / Mon. (${c})`,
      realMonthlySavingsDisp: (c) => `Reale Monatsersparnis (${c})`,
      nycPppNetAnnual: 'NYC KKP-Netto / Jahr (USD)',
    },
    bonus: {
      heading: 'Bonus- & Gehaltserhöhungs-Rechner',
      subtitle:
        'Boni und Gehaltserhöhungen werden auf Ihr bestehendes Einkommen aufgeschlagen und mit Ihrem Grenzsteuersatz statt dem Durchschnittssatz besteuert.',
      actualNetGain: 'Realer Nettogewinn',
      monthAvg: '/ Monat Ø',
      taxFromExtra: 'Steuer auf Zusatzzahlung',
      effectiveMarginalHit: 'effektive Grenzbelastung',
      shareYouKeep: 'Anteil, der bleibt',
      ofExtraGross: (amt) => `von ${amt} Zusatz-Brutto`,
      annualHikeLabel: 'Jährliche Gehaltserhöhung (%)',
      oneTimeBonusLabel: 'Einmalbonus / Jahresbonus',
      whereExtraGoes: (amt) => `Wohin Ihre zusätzlichen ${amt} fließen`,
      newGross: 'Neues Brutto',
      keptLabel: 'Behalten',
      metricCol: 'Kennzahl',
      currentCol: 'Aktuell',
      withHikeCol: 'Mit Erhöhung/Bonus',
      diffCol: 'Differenz',
      grossAnnualRow: 'Brutto jährlich',
    },
    fx: {
      heading: 'Wechselkurse (USD = 1,00)',
      customActive: 'Eigene Kurse aktiv',
      staticBaseline: 'Statische Basis 2027 · 30 Währungen',
      localOnlyNote: 'Alle Kursanpassungen bleiben ausschließlich lokal in Ihrem Browser.',
    },
    indiaRegime: {
      heading: (year, amount) => `Indien: Neues vs. Altes Regime (${year}) · ${amount}`,
      subtitle: 'Altes Regime berücksichtigt ₹50k Standard + typische ₹2L 80C/NPS-Abzüge.',
      identicalTax: 'Beide Regime ergeben identische Steuern',
      regimeSaves: (better, amount) =>
        `${better === 'new' ? 'Neues' : 'Altes'} Regime spart ${amount}/Jahr`,
      regimeCol: 'Regime',
      taxableIncomeCol: 'Steuerpfl. Einkommen',
      totalTaxCessCol: 'Steuer + Zuschlag',
      netMonthlyCol: 'Monatsnetto',
      effRateCol: 'Eff. Satz',
      actionCol: 'Aktion',
      newRegimeDefault: 'Neues Regime (Standard)',
      oldRegime: 'Altes Regime (80C/NPS)',
    },
    salaryLadder: {
      heading: (place) => `Ähnliche Gehälter · ${place}`,
      subtitle: (year) => `Benachbarte Netto-Gehaltsstufen ${year} vergleichen oder international prüfen.`,
      sameSalaryByRegion: 'Gleiches Gehalt nach Region:',
    },
    hubs: {
      heading: (year) => `Länder-Steuerzentren ${year}`,
      subtitle: (countries, routes) => `${countries} Länder · ${routes} vorberechnete Seiten`,
      noMatches: (q) => `Keine Länder gefunden für „${q}“.`,
      samplePrefix: 'Beispiel:',
      moNetSuffix: '/Mon. netto',
      effTaxPrefix: 'Eff. Steuer',
    },
    trending: {
      heading: (year) => `Beliebt in ${year}`,
      subtitle: 'Direkt zu vorberechneten Aufschlüsselungen springen',
    },
    faq: {
      heading: (country) => `Häufige Fragen · ${country}`,
      taxYearBadge: (year) => `Steuerjahr ${year}`,
    },
    summary: {
      title: (year) => `SalaryAfterTaxGlobal.com (Schätzung ${year})`,
      country: 'Land',
      grossAnnual: 'Brutto jährlich',
      netAnnual: 'Netto jährlich',
      netMonthly: 'Monatsnetto',
      totalTaxSocial: 'Steuern & Sozialabgaben',
      effectiveWord: 'effektiv',
      marginalWord: 'Grenzsteuersatz',
      estMonthlySavings: (city) => `Monatl. Ersparnis geschätzt (${city})`,
      link: 'Link',
    },
    footer: {
      disclaimer: (year) =>
        `Unabhängiger ${year} Steuer- & Lebenshaltungskostenrechner. Alle Berechnungen laufen 100 % lokal im Browser – bitte Steuerberatung konsultieren.`,
      offerComparator: 'Angebotsvergleich',
      netToGross: 'Netto zu Brutto',
      about: 'Über uns',
      methodology: 'Methodik',
      privacyPolicy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      contact: 'Kontakt',
      copyright: (year) => `© ${year} SalaryAfterTaxGlobal.com`,
    },
    seo: {
      homeBreadcrumb: 'Start',
      compareBreadcrumb: 'Vergleichen',
      reverseBreadcrumb: 'Netto zu Brutto',
      afterTaxSuffix: 'netto',
      inWord: 'in',
      homeTitle: (y) => `Brutto Netto Rechner ${y} | 40 Länder weltweit`,
      homeDesc: (y) =>
        `Berechnen Sie Ihr exaktes Nettogehalt ${y} in 40 Ländern. Vergleichen Sie Jobangebote, reale KKP-Ersparnis, Netto-zu-Brutto und Boni kostenlos.`,
      homeH1: (y) => `Globaler Brutto-Netto-Rechner (${y})`,
      homeQuickAnswer: (v) =>
        `Bei ${v.gross} Bruttojahresgehalt in ${v.place} (${v.year}) bleiben Ihnen geschätzt ${v.netAnnual} netto pro Jahr (${v.netMonthly}/Monat) nach ${v.totalTax} Steuern und Sozialabgaben – ein effektiver Satz von ${v.eff}. Vergleichen Sie Länder oder ziehen Sie lokale Lebenshaltungskosten direkt ab.`,
      countryTitle: (s, y) => `Brutto Netto Rechner ${s} ${y} | Gehalt`,
      countryDesc: (n, y) =>
        `Kostenloser ${y} Nettolohnrechner für ${n}. Prüfen Sie Einkommensteuerstufen, Sozialabgaben, Monatsnetto und lokale Lebenshaltungskosten live.`,
      countryH1: (n, y) => `Brutto-Netto-Rechner für ${n} (${y})`,
      countryQuickAnswer: (v) =>
        `Nach den Steuerregeln ${v.year} in ${v.place} ergibt ein Bruttogehalt von ${v.gross} etwa ${v.netAnnual} netto pro Jahr (${v.netMonthly}/Monat) nach ${v.totalTax} Steuern und Abgaben. Das entspricht einem effektiven Satz von ${v.eff} bei ${v.marg} Grenzsteuersatz.`,
      salaryTitle: (g, p, y) => `${g} Brutto Netto in ${p} (${y}) | Gehaltsrechner`,
      salaryTitleShort: (g, p, y) => `${g} Netto in ${p} (${y})`,
      salaryDesc: (v) =>
        `${v.gross} in ${v.place} ergeben ${v.netAnnual}/Jahr (${v.netMonthly}/Mon.) netto in ${v.year} bei ${v.eff} eff. Steuer.${v.savingsPhrase} Stufen & KKP.`,
      savingsPhrase: (amt) => ` Ersparnis: ${amt}/Mon.`,
      salaryH1WithSub: (g, sub, y) => `${g} nach Steuern in ${sub} (${y})`,
      salaryH1Country: (g, c, y) => `${g} Gehalt nach Steuern in ${c} (${y})`,
      salaryQuickAnswer: (v) =>
        `Ein Bruttogehalt von ${v.gross} in ${v.place} ergibt ${v.year} ein geschätztes Nettogehalt von ${v.netAnnual} pro Jahr (${v.netMonthly} pro Monat). Die Abgaben belaufen sich auf ${v.totalTax} – ein effektiver Steuersatz von ${v.eff} und ein Grenzsteuersatz von ${v.marg}.`,
      compareTitle: (y) => `Gehaltsvergleich Netto ${y} | Jobangebote global`,
      compareDesc: (y) =>
        `Vergleichen Sie zwei internationale Jobangebote ${y} direkt. Bewerten Sie Nettogehalt, Steuersatz, Lebenshaltungskosten und reale KKP-Ersparnis.`,
      compareH1: (y) => `Globaler Jobangebote-Vergleich (${y})`,
      compareQuickAnswer: (v) =>
        `Vergleichen Sie zwei Angebote in verschiedenen Währungen und Steuersystemen. Aktuell ergeben ${v.gross} in ${v.place} ${v.netMonthly}/Monat netto (${v.eff} effektive Steuer), sodass Sie die reale Ersparnis mit jeder Stadt aus 40 Ländern vergleichen können.`,
      reverseTitle: (y) => `Netto zu Brutto Rechner ${y} | Wunschnetto`,
      reverseDesc: (y) =>
        `Berechnen Sie rückwärts vom gewünschten Monatsnetto das exakte Bruttojahresgehalt ${y} in 40 Ländern – sofort, lokal und ohne Anmeldung.`,
      reverseH1: (y) => `Rückwärtsrechner: Netto zu Brutto (${y})`,
      reverseQuickAnswer: (v) =>
        `Geben Sie Ihr gewünschtes Monatsnetto ein, um das notwendige Bruttojahresgehalt mit den Steuertarifen ${v.year} zu berechnen. In ${v.place} erfordert ein Netto von ${v.netMonthly}/Monat rund ${v.gross} Brutto pro Jahr vor freiwilligen Vorsorgebeiträgen.`,
      faqs: (v) => [
        {
          question: `Wie viel sind ${v.gross} brutto netto in ${v.faqPlace} (${v.year})?`,
          answer: `Bei einem Bruttojahresgehalt von ${v.gross} in ${v.place} liegt Ihr geschätztes Nettogehalt ${v.year} bei ${v.netAnnual} pro Jahr bzw. ${v.netMonthly} pro Monat. Steuern und Sozialabgaben betragen ${v.totalTax} (${v.eff} effektiv).`,
        },
        {
          question: `Was ist der effektive vs. Grenzsteuersatz bei ${v.gross} in ${v.faqPlace}?`,
          answer: `Ihr effektiver Steuersatz liegt bei ${v.eff} (Anteil am Gesamtbrutto). Der Grenzsteuersatz beträgt ${v.marg}: Jeder zusätzliche Euro oder Bonus über ${v.gross} wird rund mit ${v.marg} belastet.`,
        },
        {
          question: `Wie viel kann ich in ${v.cityLabel} mit ${v.netMonthly} netto monatlich sparen?`,
          answer: v.savingsFormatted
            ? `Nach typischen Monatskosten (1-Zimmer-Wohnung, Nebenkosten, Lebensmittel, ÖPNV) in ${v.cityLabel} bleiben geschätzt ${v.savingsFormatted} reale Ersparnis pro Monat. Passen Sie die Werte oben nach Bedarf an.`
            : `Ziehen Sie Miete, Nebenkosten, Lebensmittel und Verkehr im Tab „KKP & Ersparnis“ ab, um Ihre reale Monatsersparnis bei ${v.netMonthly} netto zu sehen.`,
        },
      ],
    },
  },

  fr: {
    nav: {
      calculator: 'Calculateur',
      countries: 'Pays',
      compare: 'Comparer',
      netToGross: 'Net en Brut',
      shareLink: 'Partager',
      linkCopied: 'Lien copié',
      language: 'Langue',
    },
    actions: {
      taxYear: 'Année fiscale',
      copySummary: 'Copier le résumé',
      copied: 'Copié',
      printPdf: 'Imprimer / Enregistrer PDF',
      view: 'Voir',
      resetDefaults: 'Réinitialiser',
      apply: 'Appliquer',
      selected: 'Sélectionné',
      swap: 'Inverser',
      resetBaseline: 'Valeurs par défaut',
      loadInBreakdown: 'Charger dans Détail',
      showAllCountries: 'Afficher tous les pays',
      compareInAnotherCountry: 'Comparer ce salaire dans un autre pays',
    },
    tabs: {
      breakdown: 'Détail fiscal',
      ppp: 'PPA & épargne',
      reverse: 'Net → Brut',
      compare: 'Comparer offres',
      bonus: 'Prime / Hausse',
    },
    controls: {
      yourParameters: 'Vos paramètres',
      country: 'Pays',
      grossAnnualSalary: 'Salaire brut annuel',
      grossSalarySliderLabel: 'Curseur du salaire brut annuel',
      taxRegime: 'Régime fiscal',
      searchPlaceholder: 'Rechercher un pays ou une devise...',
      filterCountriesAria: 'Filtrer les pays',
    },
    regions: {
      All: 'Tous',
      Americas: 'Amériques',
      Europe: 'Europe',
      'Asia-Pacific': 'Asie-Pacifique',
      'Middle East': 'Moyen-Orient',
      Africa: 'Afrique',
    },
    periods: {
      annual: 'Annuel',
      monthly: 'Mensuel',
      biWeekly: 'Bi-hebdomadaire',
      weekly: 'Hebdomadaire',
      daily: 'Quotidien',
      hourly: 'Horaire',
    },
    metrics: {
      grossSalary: 'Salaire brut',
      grossPay: 'Brut',
      netTakeHome: 'Salaire net',
      netAnnualTakeHome: 'Net annuel',
      netPay: 'Net',
      totalTaxSocial: 'Impôts & cotisations',
      effectiveTaxRate: 'Taux effectif',
      marginalTaxRate: 'Taux marginal',
      incomeTax: 'Impôt sur le revenu',
      federalAndStateTax: 'Impôt fédéral & régional',
      socialContributions: 'Cotisations sociales',
      surtaxCessLoan: 'Surtaxe / Prêt',
      preTaxSavings: 'Épargne avant impôt',
      preTax: 'Avant imp.',
      keepRate: 'Taux conservé',
      ofGrossPay: 'du brut',
      avgShareOfGross: 'Part moyenne du brut',
      taxOnNextUnit: 'Impôt sur l’unité suivante',
      perMonth: 'mois',
      realMonthlySavings: 'Épargne mensuelle réelle',
      pppAdjusted: 'Ajusté PPA',
      taxableIncome: 'Revenu imposable',
    },
    breakdown: {
      paycheckAllocation: 'Répartition du salaire',
      takeHomeByPeriod: 'Salaire net par période',
      periodCol: 'Période',
      hrsYrSuffix: 'h/an · 260 jours ouvrés',
      itemizedDeductions: 'Déductions détaillées',
      totalTaxesContributions: 'Total impôts & cotisations',
      incomeTaxBrackets: 'Tranches d’imposition',
      cantonalBrackets: 'Tranches cantonales',
      bracketRange: 'Tranche de revenu',
      rateCol: 'Taux',
      taxCol: 'Impôt',
      noPositiveBracket: 'Aucun revenu imposable n’entre dans une tranche positive pour ce salaire.',
    },
    ppp: {
      projectedAnnualSavings: 'Épargne annuelle estimée',
      afterLivingCostPrefix: 'Après',
      afterLivingCostSuffix: '/mois de charges',
      nycPowerEq: 'Équivalent PPA à NYC',
      yrNet: '/an net',
      costIndexPrefix: 'Indice du coût',
      cityCostHeading: 'Coût de la vie mensuel',
      selectCity: 'Choisir une ville',
      monthlyNetLabel: 'Net mensuel',
      expensesLabel: 'Dépenses',
      rent: 'Loyer T1 / studio 1 ch.',
      utilities: 'Charges & Internet',
      groceries: 'Courses & essentiels',
      transport: 'Transports en commun',
      rentShort: 'Loyer',
      utilitiesShort: 'Charges',
      groceriesShort: 'Courses',
      transportShort: 'Transport',
      savingsShort: 'Épargne',
      pppFootnote: (monthlyNet, city, idx) =>
        `L’équivalent PPA indique le revenu net nécessaire à New York (indice 100) pour conserver le même niveau de vie qu’avec ${monthlyNet}/mois nets à ${city} (indice ${idx}).`,
    },
    reverse: {
      heading: 'Calculateur inversé (Net → Brut)',
      subtitle: (country, year) =>
        `Saisissez votre net mensuel souhaité (${country}). Le calcul détermine le brut annuel exact selon les barèmes ${year}.`,
      targetLabel: (currency) => `Net mensuel cible (${currency})`,
      quickTargets: 'Exemples rapides :',
      requiredGrossAnnual: 'Salaire brut annuel requis',
      grossPerMonth: 'brut / mois',
      annualTaxCost: 'Impôts & cotisations annuels',
      effectiveWord: 'Effectif',
      marginalWord: 'Marginal',
      targetNetVerified: 'Net annuel vérifié',
      netPerMonth: 'net / mois',
      howGrossSplits: 'Répartition de l’offre brute',
      multiplierLabel: 'Multiplicateur brut-net',
      netPayLabel: 'Net :',
      taxesSocialLabel: 'Impôts & social :',
    },
    compare: {
      popularMatchups: 'Comparaisons populaires :',
      compareInPrefix: 'Comparer en',
      offerA: 'Offre A',
      offerB: 'Offre B',
      cityCostOfLiving: 'Ville (coût de la vie)',
      grossAnnualOffer: (c) => `Offre brute annuelle (${c})`,
      tieBanner: (c) => `Les deux offres offrent une épargne mensuelle réelle presque identique en ${c}.`,
      winnerBanner: (winner, city, diff) =>
        `L’Offre ${winner} (${city}) laisse +${diff}/an d’épargne réelle supplémentaire après impôts et coût de la vie.`,
      fxEditableNote: 'Taux de change modifiables ci-dessous',
      metricCol: 'Indicateur',
      grossAnnualLocal: 'Brut annuel (local)',
      netAnnualLocal: 'Net annuel (local)',
      netMonthlyDisp: (c) => `Net mensuel (${c})`,
      estLivingCostDisp: (c) => `Coût de la vie est. / mois (${c})`,
      realMonthlySavingsDisp: (c) => `Épargne mensuelle réelle (${c})`,
      nycPppNetAnnual: 'Net ajusté PPA NYC / an (USD)',
    },
    bonus: {
      heading: 'Analyseur de prime et d’augmentation',
      subtitle:
        'Les primes et augmentations s’ajoutent à vos revenus existants : elles sont imposées à votre taux marginal plutôt qu’à votre taux effectif moyen.',
      actualNetGain: 'Gain net réel',
      monthAvg: '/ mois moy.',
      taxFromExtra: 'Impôt sur le supplément',
      effectiveMarginalHit: 'taux marginal effectif',
      shareYouKeep: 'Part conservée',
      ofExtraGross: (amt) => `sur ${amt} brut supplémentaire`,
      annualHikeLabel: 'Augmentation annuelle (%)',
      oneTimeBonusLabel: 'Prime unique / annuelle',
      whereExtraGoes: (amt) => `Répartition de votre supplément de ${amt}`,
      newGross: 'Nouveau brut',
      keptLabel: 'Conservé',
      metricCol: 'Indicateur',
      currentCol: 'Actuel',
      withHikeCol: 'Avec prime/hausse',
      diffCol: 'Écart',
      grossAnnualRow: 'Brut annuel',
    },
    fx: {
      heading: 'Taux de change (USD = 1,00)',
      customActive: 'Taux personnalisés actifs',
      staticBaseline: 'Base statique 2027 · 30 devises',
      localOnlyNote: 'Toutes les modifications restent locales dans votre navigateur, sans API externe.',
    },
    indiaRegime: {
      heading: (year, amount) => `Inde : Nouveau vs Ancien Régime (${year}) · ${amount}`,
      subtitle: 'L’ancien régime inclut ₹50k standard + ₹2L de déductions 80C/NPS estimées.',
      identicalTax: 'Les deux régimes donnent un impôt identique',
      regimeSaves: (better, amount) =>
        `Le ${better === 'new' ? 'nouveau' : 'ancien'} régime économise ${amount}/an`,
      regimeCol: 'Régime',
      taxableIncomeCol: 'Revenu imposable',
      totalTaxCessCol: 'Impôt + taxe',
      netMonthlyCol: 'Net mensuel',
      effRateCol: 'Taux eff.',
      actionCol: 'Action',
      newRegimeDefault: 'Nouveau régime (Défaut)',
      oldRegime: 'Ancien régime (80C/NPS)',
    },
    salaryLadder: {
      heading: (place) => `Salaires voisins · ${place}`,
      subtitle: (year) => `Comparez les tranches nettes ${year} voisines ou évaluez d’autres pays.`,
      sameSalaryByRegion: 'Même salaire par région :',
    },
    hubs: {
      heading: (year) => `Guides fiscaux par pays ${year}`,
      subtitle: (countries, routes) => `${countries} pays · ${routes} pages précalculées`,
      noMatches: (q) => `Aucun pays ne correspond à « ${q} ».`,
      samplePrefix: 'Exemple :',
      moNetSuffix: '/mois net',
      effTaxPrefix: 'Taux eff.',
    },
    trending: {
      heading: (year) => `Tendances en ${year}`,
      subtitle: 'Accédez directement aux simulations populaires',
    },
    faq: {
      heading: (country) => `Questions fréquentes · ${country}`,
      taxYearBadge: (year) => `Année fiscale ${year}`,
    },
    summary: {
      title: (year) => `SalaryAfterTaxGlobal.com (Estimation ${year})`,
      country: 'Pays',
      grossAnnual: 'Brut annuel',
      netAnnual: 'Net annuel',
      netMonthly: 'Net mensuel',
      totalTaxSocial: 'Impôts & cotisations',
      effectiveWord: 'effectif',
      marginalWord: 'marginal',
      estMonthlySavings: (city) => `Épargne mensuelle est. (${city})`,
      link: 'Lien',
    },
    footer: {
      disclaimer: (year) =>
        `Estimateur indépendant d’impôts et coût de la vie ${year}. Calculs 100 % locaux dans votre navigateur : validez votre déclaration avec un conseiller fiscal.`,
      offerComparator: 'Comparateur d’offres',
      netToGross: 'Net en Brut',
      about: 'À propos',
      methodology: 'Méthodologie',
      privacyPolicy: 'Confidentialité',
      terms: 'Conditions',
      contact: 'Contact',
      copyright: (year) => `© ${year} SalaryAfterTaxGlobal.com`,
    },
    seo: {
      homeBreadcrumb: 'Accueil',
      compareBreadcrumb: 'Comparer',
      reverseBreadcrumb: 'Net en Brut',
      afterTaxSuffix: 'net',
      inWord: 'en',
      homeTitle: (y) => `Calculateur Salaire Net ${y} | 40 Pays`,
      homeDesc: (y) =>
        `Calculez votre salaire net exact en ${y} dans 40 pays. Comparez offres, épargne réelle PPA, conversion net-brut et impôts sur primes gratuitement.`,
      homeH1: (y) => `Calculateur Global de Salaire Net (${y})`,
      homeQuickAnswer: (v) =>
        `Avec un salaire brut de ${v.gross} (${v.place}) en ${v.year}, votre net estimé atteint ${v.netAnnual}/an (${v.netMonthly}/mois) après ${v.totalTax} d’impôts et cotisations, soit un taux effectif de ${v.eff}. Comparez des offres ou déduisez votre coût de la vie instantanément.`,
      countryTitle: (s, y) => `Calculateur Salaire Net ${s} ${y}`,
      countryDesc: (n, y) =>
        `Calculateur gratuit de salaire net ${y} pour ${n}. Vérifiez tranches d’imposition, cotisations sociales, net mensuel et coût de la vie par ville.`,
      countryH1: (n, y) => `Calculateur de salaire net : ${n} (${y})`,
      countryQuickAnswer: (v) =>
        `Selon les règles fiscales ${v.year} (${v.place}), un salaire brut de ${v.gross} donne ${v.netAnnual}/an (${v.netMonthly}/mois) après ${v.totalTax} d’impôts et cotisations sociales, soit un taux effectif de ${v.eff} et marginal de ${v.marg}.`,
      salaryTitle: (g, p, y) => `${g} Brut en Net à ${p} (${y}) | Épargne`,
      salaryTitleShort: (g, p, y) => `${g} Net à ${p} (${y})`,
      salaryDesc: (v) =>
        `${v.gross} à ${v.place} donnent ${v.netAnnual}/an (${v.netMonthly}/mois) en ${v.year} (taux eff. ${v.eff}).${v.savingsPhrase} Tranches et PPA.`,
      savingsPhrase: (amt) => ` Épargne est. : ${amt}/mois.`,
      salaryH1WithSub: (g, sub, y) => `${g} après impôts à ${sub} (${y})`,
      salaryH1Country: (g, c, y) => `${g} brut en net : ${c} (${y})`,
      salaryQuickAnswer: (v) =>
        `Un salaire brut de ${v.gross} (${v.place}) génère un revenu net estimé de ${v.netAnnual} par an (${v.netMonthly} par mois) en ${v.year}. Les impôts et cotisations s’élèvent à ${v.totalTax} : un taux effectif de ${v.eff} et un taux marginal de ${v.marg}.`,
      compareTitle: (y) => `Comparer Salaire Net ${y} | Offres Globales`,
      compareDesc: (y) =>
        `Comparez deux offres d’emploi internationales côte à côte en ${y} : salaire net, taux effectif, coût de la vie et épargne mensuelle réelle PPA.`,
      compareH1: (y) => `Comparateur Global d’Offres d’Emploi (${y})`,
      compareQuickAnswer: (v) =>
        `Comparez deux offres dans des devises et régimes fiscaux différents. Actuellement, ${v.gross} (${v.place}) offrent ${v.netMonthly}/mois nets (taux effectif ${v.eff}) pour mesurer votre épargne réelle face à 40 pays.`,
      reverseTitle: (y) => `Convertisseur Net en Brut ${y} | Salaire Requis`,
      reverseDesc: (y) =>
        `Partez de votre net mensuel souhaité pour trouver le salaire brut annuel exact requis en ${y} dans 40 pays, instantanément et sans inscription.`,
      reverseH1: (y) => `Calculateur inversé : Net en Brut (${y})`,
      reverseQuickAnswer: (v) =>
        `Saisissez votre net mensuel cible pour calculer le package brut annuel requis selon les tranches ${v.year}. Pour ${v.place}, percevoir ${v.netMonthly}/mois nets demande environ ${v.gross} bruts par an avant épargne optionnelle.`,
      faqs: (v) => [
        {
          question: `Combien font ${v.gross} brut en net (${v.faqPlace}) en ${v.year} ?`,
          answer: `Pour un brut annuel de ${v.gross} (${v.place}), votre net estimé en ${v.year} est de ${v.netAnnual} par an, soit ${v.netMonthly} par mois. Les impôts et cotisations totalisent ${v.totalTax}, soit un taux effectif de ${v.eff}.`,
        },
        {
          question: `Quel est le taux effectif vs marginal pour ${v.gross} (${v.faqPlace}) ?`,
          answer: `Votre taux effectif est de ${v.eff} (part totale prélevée sur le brut). Votre taux marginal est de ${v.marg} : chaque euro de prime ou d’augmentation supplémentaire est imposé à environ ${v.marg}.`,
        },
        {
          question: `Combien puis-je épargner par mois à ${v.cityLabel} avec ${v.netMonthly} nets ?`,
          answer: v.savingsFormatted
            ? `Après les dépenses mensuelles moyennes (logement 1 chambre, charges, courses et transport) à ${v.cityLabel}, votre épargne mensuelle réelle estimée est de ${v.savingsFormatted}. Ajustez les montants ci-dessus.`
            : `Déduisez loyer, charges, courses et transport dans l’onglet PPA & épargne pour estimer votre épargne réelle avec ${v.netMonthly} nets.`,
        },
      ],
    },
  },

  pt: {
    nav: {
      calculator: 'Calculadora',
      countries: 'Países',
      compare: 'Comparar',
      netToGross: 'Líquido para Bruto',
      shareLink: 'Partilhar',
      linkCopied: 'Link copiado',
      language: 'Idioma',
    },
    actions: {
      taxYear: 'Ano fiscal',
      copySummary: 'Copiar resumo',
      copied: 'Copiado',
      printPdf: 'Imprimir / Salvar PDF',
      view: 'Ver',
      resetDefaults: 'Redefinir',
      apply: 'Aplicar',
      selected: 'Selecionado',
      swap: 'Trocar',
      resetBaseline: 'Restaurar base',
      loadInBreakdown: 'Abrir no Detalhamento',
      showAllCountries: 'Mostrar todos os países',
      compareInAnotherCountry: 'Comparar este salário em outro país',
    },
    tabs: {
      breakdown: 'Detalhamento fiscal',
      ppp: 'PPC e poupança',
      reverse: 'Líquido → Bruto',
      compare: 'Comparar ofertas',
      bonus: 'Bônus / Aumento',
    },
    controls: {
      yourParameters: 'Seus parâmetros',
      country: 'País',
      grossAnnualSalary: 'Salário bruto anual',
      grossSalarySliderLabel: 'Controle deslizante do salário bruto anual',
      taxRegime: 'Regime fiscal',
      searchPlaceholder: 'Buscar país ou moeda...',
      filterCountriesAria: 'Filtrar países',
    },
    regions: {
      All: 'Todos',
      Americas: 'Américas',
      Europe: 'Europa',
      'Asia-Pacific': 'Ásia-Pacífico',
      'Middle East': 'Oriente Médio',
      Africa: 'África',
    },
    periods: {
      annual: 'Anual',
      monthly: 'Mensal',
      biWeekly: 'Quinzenal',
      weekly: 'Semanal',
      daily: 'Diário',
      hourly: 'Por hora',
    },
    metrics: {
      grossSalary: 'Salário bruto',
      grossPay: 'Bruto',
      netTakeHome: 'Salário líquido',
      netAnnualTakeHome: 'Líquido anual',
      netPay: 'Líquido',
      totalTaxSocial: 'Impostos e contribuições',
      effectiveTaxRate: 'Alíquota efetiva',
      marginalTaxRate: 'Alíquota marginal',
      incomeTax: 'Imposto de renda',
      federalAndStateTax: 'Imposto federal e estadual',
      socialContributions: 'Contribuições sociais',
      surtaxCessLoan: 'Sobretaxa / Empréstimo',
      preTaxSavings: 'Poupança pré-imposto',
      preTax: 'Pré-imp.',
      keepRate: 'Taxa líquida',
      ofGrossPay: 'do bruto',
      avgShareOfGross: 'Parcela média do bruto',
      taxOnNextUnit: 'Imposto sobre próxima unidade',
      perMonth: 'mês',
      realMonthlySavings: 'Poupança mensal real',
      pppAdjusted: 'Ajustado por PPC',
      taxableIncome: 'Renda tributável',
    },
    breakdown: {
      paycheckAllocation: 'Distribuição do salário',
      takeHomeByPeriod: 'Salário líquido por período',
      periodCol: 'Período',
      hrsYrSuffix: 'h/ano · 260 dias úteis',
      itemizedDeductions: 'Deduções detalhadas',
      totalTaxesContributions: 'Total de impostos e contribuições',
      incomeTaxBrackets: 'Faixas de imposto de renda',
      cantonalBrackets: 'Faixas cantonais',
      bracketRange: 'Faixa salarial',
      rateCol: 'Alíquota',
      taxCol: 'Imposto',
      noPositiveBracket: 'Nenhuma renda tributável cai em faixa positiva para este salário.',
    },
    ppp: {
      projectedAnnualSavings: 'Poupança anual projetada',
      afterLivingCostPrefix: 'Após',
      afterLivingCostSuffix: '/mês de custo',
      nycPowerEq: 'Equivalente PPC em NYC',
      yrNet: '/ano líq.',
      costIndexPrefix: 'Índice de custo',
      cityCostHeading: 'Custo de vida mensal',
      selectCity: 'Selecionar cidade',
      monthlyNetLabel: 'Líquido mensal',
      expensesLabel: 'Despesas',
      rent: 'Aluguel apto 1 quarto',
      utilities: 'Contas e Internet',
      groceries: 'Mercado e básicos',
      transport: 'Transporte público',
      rentShort: 'Aluguel',
      utilitiesShort: 'Contas',
      groceriesShort: 'Mercado',
      transportShort: 'Transporte',
      savingsShort: 'Poupança',
      pppFootnote: (monthlyNet, city, idx) =>
        `O equivalente PPC mostra quanto de renda líquida você precisaria em Nova York (índice 100) para manter o mesmo padrão de vida que ${monthlyNet}/mês líquidos em ${city} (índice ${idx}).`,
    },
    reverse: {
      heading: 'Calculadora inversa (Líquido → Bruto)',
      subtitle: (country, year) =>
        `Informe seu líquido mensal desejado em ${country}. O cálculo encontra o salário bruto anual exato segundo as faixas de ${year}.`,
      targetLabel: (currency) => `Salário líquido mensal desejado (${currency})`,
      quickTargets: 'Alvos rápidos:',
      requiredGrossAnnual: 'Oferta bruta anual necessária',
      grossPerMonth: 'bruto / mês',
      annualTaxCost: 'Impostos e contribuições anuais',
      effectiveWord: 'Efetiva',
      marginalWord: 'Marginal',
      targetNetVerified: 'Líquido anual verificado',
      netPerMonth: 'líquido / mês',
      howGrossSplits: 'Como o salário bruto se divide',
      multiplierLabel: 'Multiplicador bruto-líquido',
      netPayLabel: 'Líquido:',
      taxesSocialLabel: 'Impostos e social:',
    },
    compare: {
      popularMatchups: 'Comparações populares:',
      compareInPrefix: 'Comparar em',
      offerA: 'Oferta A',
      offerB: 'Oferta B',
      cityCostOfLiving: 'Cidade (custo de vida)',
      grossAnnualOffer: (c) => `Oferta bruta anual (${c})`,
      tieBanner: (c) => `As duas ofertas entregam poupança mensal real quase idêntica em ${c}.`,
      winnerBanner: (winner, city, diff) =>
        `A Oferta ${winner} (${city}) deixa +${diff}/ano a mais em poupança real após impostos e custo de vida.`,
      fxEditableNote: 'Câmbios editáveis abaixo',
      metricCol: 'Métrica de comparação',
      grossAnnualLocal: 'Bruto anual (local)',
      netAnnualLocal: 'Líquido anual (local)',
      netMonthlyDisp: (c) => `Líquido mensal (${c})`,
      estLivingCostDisp: (c) => `Custo de vida est. / mês (${c})`,
      realMonthlySavingsDisp: (c) => `Poupança mensal real (${c})`,
      nycPppNetAnnual: 'Líquido ajustado PPC NYC / ano (USD)',
    },
    bonus: {
      heading: 'Analisador de bônus e aumento salarial',
      subtitle:
        'Bônus e aumentos se somam à sua renda atual, sendo tributados pela alíquota marginal em vez da efetiva média.',
      actualNetGain: 'Ganho líquido real',
      monthAvg: '/ mês méd.',
      taxFromExtra: 'Imposto sobre o extra',
      effectiveMarginalHit: 'impacto marginal efetivo',
      shareYouKeep: 'Parte que fica com você',
      ofExtraGross: (amt) => `de ${amt} bruto extra`,
      annualHikeLabel: 'Aumento salarial anual (%)',
      oneTimeBonusLabel: 'Bônus único / anual',
      whereExtraGoes: (amt) => `Para onde vai seu extra de ${amt}`,
      newGross: 'Novo bruto',
      keptLabel: 'Líquido',
      metricCol: 'Métrica',
      currentCol: 'Atual',
      withHikeCol: 'Com aumento/bônus',
      diffCol: 'Diferença',
      grossAnnualRow: 'Bruto anual',
    },
    fx: {
      heading: 'Taxas de câmbio (USD = 1,00)',
      customActive: 'Taxas personalizadas ativas',
      staticBaseline: 'Base estática 2027 · 30 moedas',
      localOnlyNote: 'Todas as alterações ficam apenas no seu navegador, sem APIs externas.',
    },
    indiaRegime: {
      heading: (year, amount) => `Índia: Novo Regime vs Antigo (${year}) · ${amount}`,
      subtitle: 'O regime antigo considera ₹50k padrão + ₹2L típicos de deduções 80C/NPS.',
      identicalTax: 'Ambos os regimes geram o mesmo imposto',
      regimeSaves: (better, amount) =>
        `O regime ${better === 'new' ? 'novo' : 'antigo'} economiza ${amount}/ano`,
      regimeCol: 'Regime',
      taxableIncomeCol: 'Renda tributável',
      totalTaxCessCol: 'Imposto + taxa',
      netMonthlyCol: 'Líquido mensal',
      effRateCol: 'Alíq. ef.',
      actionCol: 'Ação',
      newRegimeDefault: 'Novo Regime (Padrão)',
      oldRegime: 'Regime Antigo (80C/NPS)',
    },
    salaryLadder: {
      heading: (place) => `Salários próximos · ${place}`,
      subtitle: (year) => `Compare faixas líquidas vizinhas de ${year} ou avalie outros países.`,
      sameSalaryByRegion: 'Mesmo salário por região:',
    },
    hubs: {
      heading: (year) => `Centros fiscais por país ${year}`,
      subtitle: (countries, routes) => `${countries} países · ${routes} rotas pré-calculadas`,
      noMatches: (q) => `Nenhum país encontrado para “${q}”.`,
      samplePrefix: 'Exemplo:',
      moNetSuffix: '/mês líq.',
      effTaxPrefix: 'Alíq. ef.',
    },
    trending: {
      heading: (year) => `Em alta em ${year}`,
      subtitle: 'Acesse diretamente simulações prontas',
    },
    faq: {
      heading: (country) => `Perguntas frequentes · ${country}`,
      taxYearBadge: (year) => `Ano fiscal ${year}`,
    },
    summary: {
      title: (year) => `SalaryAfterTaxGlobal.com (Estimativa ${year})`,
      country: 'País',
      grossAnnual: 'Bruto anual',
      netAnnual: 'Líquido anual',
      netMonthly: 'Líquido mensal',
      totalTaxSocial: 'Impostos e contribuições',
      effectiveWord: 'efetiva',
      marginalWord: 'marginal',
      estMonthlySavings: (city) => `Poupança mensal est. (${city})`,
      link: 'Link',
    },
    footer: {
      disclaimer: (year) =>
        `Estimador independente de impostos e custo de vida ${year}. Cálculos 100% locais no navegador — confirme com um contador ou consultor fiscal.`,
      offerComparator: 'Comparador de ofertas',
      netToGross: 'Líquido para Bruto',
      about: 'Sobre',
      methodology: 'Metodologia',
      privacyPolicy: 'Privacidade',
      terms: 'Termos',
      contact: 'Contato',
      copyright: (year) => `© ${year} SalaryAfterTaxGlobal.com`,
    },
    seo: {
      homeBreadcrumb: 'Início',
      compareBreadcrumb: 'Comparar',
      reverseBreadcrumb: 'Líquido para Bruto',
      afterTaxSuffix: 'líquido',
      inWord: 'em',
      homeTitle: (y) => `Calculadora Salário Líquido ${y} | 40 Países`,
      homeDesc: (y) =>
        `Calcule seu salário líquido exato em ${y} em 40 países. Compare ofertas, poupança real PPC, líquido para bruto e bônus grátis e sem cadastro.`,
      homeH1: (y) => `Calculadora Global de Salário Líquido (${y})`,
      homeQuickAnswer: (v) =>
        `Com um salário bruto de ${v.gross} (${v.place}) em ${v.year}, seu ganho líquido estimado é ${v.netAnnual}/ano (${v.netMonthly}/mês) após ${v.totalTax} em impostos e contribuições, uma alíquota efetiva de ${v.eff}. Compare ofertas ou desconte o custo de vida agora.`,
      countryTitle: (s, y) => `Calculadora Salário Líquido ${s} ${y}`,
      countryDesc: (n, y) =>
        `Calculadora gratuita de salário líquido em ${n} para ${y}. Confira faixas de imposto, contribuições sociais, líquido mensal e custo de vida.`,
      countryH1: (n, y) => `Calculadora de Salário Líquido: ${n} (${y})`,
      countryQuickAnswer: (v) =>
        `Pelas regras fiscais de ${v.year} (${v.place}), um salário bruto de ${v.gross} gera ${v.netAnnual}/ano (${v.netMonthly}/mês) após ${v.totalTax} em impostos e contribuições — alíquota efetiva de ${v.eff} e marginal de ${v.marg}.`,
      salaryTitle: (g, p, y) => `${g} Líquido em ${p} (${y}) | Impostos e Poupança`,
      salaryTitleShort: (g, p, y) => `${g} Líquido em ${p} (${y})`,
      salaryDesc: (v) =>
        `${v.gross} em ${v.place} rendem ${v.netAnnual}/ano (${v.netMonthly}/mês) em ${v.year} (${v.eff} efetiva).${v.savingsPhrase} Veja faixas e PPC.`,
      savingsPhrase: (amt) => ` Poupança est.: ${amt}/mês.`,
      salaryH1WithSub: (g, sub, y) => `${g} após impostos em ${sub} (${y})`,
      salaryH1Country: (g, c, y) => `${g} após impostos em ${c} (${y})`,
      salaryQuickAnswer: (v) =>
        `Um salário bruto de ${v.gross} (${v.place}) gera uma renda líquida estimada de ${v.netAnnual} por ano (${v.netMonthly} por mês) em ${v.year}. Você paga ${v.totalTax} em impostos e contribuições sociais: alíquota efetiva de ${v.eff} e marginal de ${v.marg}.`,
      compareTitle: (y) => `Comparar Salário Líquido ${y} | Ofertas Globais`,
      compareDesc: (y) =>
        `Compare duas ofertas de emprego internacionais lado a lado em ${y}. Avalie líquido, alíquota efetiva, custo de vida e poupança real PPC.`,
      compareH1: (y) => `Comparador Global de Ofertas de Emprego (${y})`,
      compareQuickAnswer: (v) =>
        `Compare duas ofertas em diferentes moedas e regimes fiscais. Hoje, ${v.gross} (${v.place}) rendem ${v.netMonthly}/mês líquidos (${v.eff} efetiva), permitindo comparar a poupança real entre 40 países.`,
      reverseTitle: (y) => `Líquido para Bruto ${y} | Salário Necessário`,
      reverseDesc: (y) =>
        `Parta do salário líquido mensal desejado para descobrir o bruto anual exato necessário em ${y} em 40 países, grátis e sem cadastro.`,
      reverseH1: (y) => `Calculadora Inversa: Líquido para Bruto (${y})`,
      reverseQuickAnswer: (v) =>
        `Informe seu líquido mensal desejado para descobrir o bruto anual necessário usando as faixas de ${v.year}. Para ${v.place}, receber ${v.netMonthly}/mês líquidos exige cerca de ${v.gross} brutos por ano.`,
      faqs: (v) => [
        {
          question: `Quanto é ${v.gross} líquido em ${v.faqPlace} em ${v.year}?`,
          answer: `Com um salário bruto anual de ${v.gross} (${v.place}), seu ganho líquido estimado em ${v.year} é ${v.netAnnual} por ano, ou ${v.netMonthly} por mês. Impostos e contribuições somam ${v.totalTax}, com alíquota efetiva de ${v.eff}.`,
        },
        {
          question: `Qual é a alíquota efetiva vs. marginal para ${v.gross} em ${v.faqPlace}?`,
          answer: `A alíquota efetiva é ${v.eff}, a fatia total do bruto destinada a impostos e deduções. A alíquota marginal é ${v.marg}: cada bônus ou aumento extra é tributado em cerca de ${v.marg}.`,
        },
        {
          question: `Quanto consigo poupar por mês em ${v.cityLabel} com ${v.netMonthly} líquidos?`,
          answer: v.savingsFormatted
            ? `Após despesas mensais típicas (aluguel 1 quarto, contas, mercado e transporte) em ${v.cityLabel}, sua poupança real estimada é de ${v.savingsFormatted} por mês. Ajuste os valores acima para personalizar.`
            : `Desconte aluguel, contas, mercado e transporte na aba PPC e poupança para estimar sua poupança real com ${v.netMonthly} líquidos.`,
        },
      ],
    },
  },

  hi: {
    nav: {
      calculator: 'कैलकुलेटर',
      countries: 'देश',
      compare: 'तुलना करें',
      netToGross: 'नेट से ग्रॉस',
      shareLink: 'लिंक शेयर करें',
      linkCopied: 'लिंक कॉपी हो गया',
      language: 'भाषा',
    },
    actions: {
      taxYear: 'कर वर्ष',
      copySummary: 'सारांश कॉपी करें',
      copied: 'कॉपी हो गया',
      printPdf: 'प्रिंट / PDF सेव करें',
      view: 'देखें',
      resetDefaults: 'रीसेट करें',
      apply: 'लागू करें',
      selected: 'चयनित',
      swap: 'बदलें',
      resetBaseline: 'डिफ़ॉल्ट मान',
      loadInBreakdown: 'ब्रेकडाउन में खोलें',
      showAllCountries: 'सभी देश दिखाएँ',
      compareInAnotherCountry: 'इस सैलरी की अन्य देश से तुलना करें',
    },
    tabs: {
      breakdown: 'टैक्स ब्रेकडाउन',
      ppp: 'PPP और बचत',
      reverse: 'नेट → ग्रॉस',
      compare: 'ऑफ़र तुलना',
      bonus: 'बोनस / बढ़ोतरी',
    },
    controls: {
      yourParameters: 'आपके विवरण',
      country: 'देश',
      grossAnnualSalary: 'वार्षिक ग्रॉस सैलरी',
      grossSalarySliderLabel: 'वार्षिक ग्रॉस सैलरी स्लाइडर',
      taxRegime: 'टैक्स व्यवस्था (Regime)',
      searchPlaceholder: 'देश या मुद्रा खोजें...',
      filterCountriesAria: 'देश फ़िल्टर करें',
    },
    regions: {
      All: 'सभी',
      Americas: 'अमेरिका',
      Europe: 'यूरोप',
      'Asia-Pacific': 'एशिया-प्रशांत',
      'Middle East': 'मध्य पूर्व',
      Africa: 'अफ़्रीका',
    },
    periods: {
      annual: 'वार्षिक',
      monthly: 'मासिक',
      biWeekly: 'पाक्षिक (Bi-Weekly)',
      weekly: 'साप्ताहिक',
      daily: 'दैनिक',
      hourly: 'प्रति घंटा',
    },
    metrics: {
      grossSalary: 'ग्रॉस सैलरी',
      grossPay: 'ग्रॉस वेतन',
      netTakeHome: 'नेट टेक-होम वेतन',
      netAnnualTakeHome: 'वार्षिक नेट वेतन',
      netPay: 'नेट वेतन',
      totalTaxSocial: 'कुल टैक्स व सामाजिक योगदान',
      effectiveTaxRate: 'प्रभावी टैक्स दर',
      marginalTaxRate: 'सीमांत (Marginal) दर',
      incomeTax: 'आयकर (Income Tax)',
      federalAndStateTax: 'संघीय व राज्य कर',
      socialContributions: 'सामाजिक योगदान',
      surtaxCessLoan: 'सरचार्ज / सेस / लोन',
      preTaxSavings: 'प्री-टैक्स बचत',
      preTax: 'प्री-टैक्स',
      keepRate: 'बचा हिस्सा',
      ofGrossPay: 'ग्रॉस का',
      avgShareOfGross: 'ग्रॉस का औसत हिस्सा',
      taxOnNextUnit: 'अगले अतिरिक्त रुपये/डॉलर पर टैक्स',
      perMonth: 'माह',
      realMonthlySavings: 'वास्तविक मासिक बचत',
      pppAdjusted: 'PPP समायोजित',
      taxableIncome: 'कर योग्य आय',
    },
    breakdown: {
      paycheckAllocation: 'वेतन का विभाजन',
      takeHomeByPeriod: 'अवधि के अनुसार नेट वेतन',
      periodCol: 'अवधि',
      hrsYrSuffix: 'घंटे/वर्ष · 260 कार्यदिवस',
      itemizedDeductions: 'विस्तृत कटौतियाँ',
      totalTaxesContributions: 'कुल कर और योगदान',
      incomeTaxBrackets: 'आयकर स्लैब',
      cantonalBrackets: 'कैंटन टैक्स स्लैब',
      bracketRange: 'आय सीमा',
      rateCol: 'दर',
      taxCol: 'टैक्स',
      noPositiveBracket: 'इस वेतन पर कोई आय सकारात्मक टैक्स स्लैब में नहीं आती।',
    },
    ppp: {
      projectedAnnualSavings: 'अनुमानित वार्षिक बचत',
      afterLivingCostPrefix: 'बाद में',
      afterLivingCostSuffix: '/माह खर्च के बाद',
      nycPowerEq: 'NYC क्रय शक्ति समतुल्य',
      yrNet: '/वर्ष नेट',
      costIndexPrefix: 'खर्च सूचकांक',
      cityCostHeading: 'शहर का मासिक जीवन-यापन खर्च',
      selectCity: 'शहर चुनें',
      monthlyNetLabel: 'मासिक नेट',
      expensesLabel: 'खर्च',
      rent: '1BHK फ्लैट किराया',
      utilities: 'बिजली-पानी और इंटरनेट',
      groceries: 'राशन व आवश्यक वस्तुएँ',
      transport: 'सार्वजनिक परिवहन / यात्रा',
      rentShort: 'किराया',
      utilitiesShort: 'यूटिलिटीज',
      groceriesShort: 'राशन',
      transportShort: 'परिवहन',
      savingsShort: 'बचत',
      pppFootnote: (monthlyNet, city, idx) =>
        `PPP समतुल्य दिखाता है कि ${city} (सूचकांक ${idx}) में ${monthlyNet}/माह नेट के बराबर जीवन-स्तर पाने के लिए न्यूयॉर्क सिटी (आधार 100) में कितनी टैक्स-बाद आय चाहिए।`,
    },
    reverse: {
      heading: 'रिवर्स सैलरी कैलकुलेटर (नेट → ग्रॉस)',
      subtitle: (country, year) =>
        `${country} में अपना वांछित मासिक नेट वेतन दर्ज करें। यह टूल ${year} के टैक्स स्लैब के आधार पर आवश्यक सटीक वार्षिक ग्रॉस पैकेज निकालता है।`,
      targetLabel: (currency) => `लक्षित मासिक नेट वेतन (${currency})`,
      quickTargets: 'त्वरित लक्ष्य:',
      requiredGrossAnnual: 'आवश्यक वार्षिक ग्रॉस ऑफ़र',
      grossPerMonth: 'ग्रॉस / माह',
      annualTaxCost: 'वार्षिक टैक्स व योगदान',
      effectiveWord: 'प्रभावी',
      marginalWord: 'सीमांत',
      targetNetVerified: 'सत्यापित वार्षिक नेट',
      netPerMonth: 'नेट / माह',
      howGrossSplits: 'ग्रॉस ऑफ़र का विभाजन',
      multiplierLabel: 'ग्रॉस-टू-नेट गुणक',
      netPayLabel: 'नेट वेतन:',
      taxesSocialLabel: 'टैक्स व योगदान:',
    },
    compare: {
      popularMatchups: 'लोकप्रिय तुलनाएँ:',
      compareInPrefix: 'तुलना मुद्रा:',
      offerA: 'ऑफ़र A',
      offerB: 'ऑफ़र B',
      cityCostOfLiving: 'शहर (रहने का खर्च)',
      grossAnnualOffer: (c) => `वार्षिक ग्रॉस ऑफ़र (${c})`,
      tieBanner: (c) => `दोनों ऑफ़र ${c} में लगभग समान वास्तविक मासिक बचत देते हैं।`,
      winnerBanner: (winner, city, diff) =>
        `ऑफ़र ${winner} (${city}) टैक्स और रहने के खर्च के बाद हर वर्ष +${diff} अधिक वास्तविक बचत देता है।`,
      fxEditableNote: 'एक्सचेंज रेट नीचे बदले जा सकते हैं',
      metricCol: 'तुलना मापदंड',
      grossAnnualLocal: 'वार्षिक ग्रॉस (स्थानीय)',
      netAnnualLocal: 'वार्षिक नेट (स्थानीय)',
      netMonthlyDisp: (c) => `मासिक नेट (${c})`,
      estLivingCostDisp: (c) => `अनुमानित खर्च / माह (${c})`,
      realMonthlySavingsDisp: (c) => `वास्तविक मासिक बचत (${c})`,
      nycPppNetAnnual: 'NYC PPP-समायोजित नेट / वर्ष (USD)',
    },
    bonus: {
      heading: 'बोनस और सैलरी हाइक प्रभाव विश्लेषक',
      subtitle:
        'बोनस और वेतन वृद्धि आपकी मौजूदा आय के ऊपर जुड़ते हैं, इसलिए इन पर औसत दर के बजाय आपकी सीमांत टैक्स दर लगती है।',
      actualNetGain: 'वास्तविक नेट लाभ',
      monthAvg: '/ माह औसत',
      taxFromExtra: 'अतिरिक्त आय पर टैक्स',
      effectiveMarginalHit: 'प्रभावी सीमांत कटौती',
      shareYouKeep: 'आपके पास बचा हिस्सा',
      ofExtraGross: (amt) => `${amt} अतिरिक्त ग्रॉस में से`,
      annualHikeLabel: 'वार्षिक सैलरी हाइक (%)',
      oneTimeBonusLabel: 'एकमुश्त / वार्षिक बोनस',
      whereExtraGoes: (amt) => `आपके अतिरिक्त ${amt} का हिसाब`,
      newGross: 'नया ग्रॉस',
      keptLabel: 'बचत',
      metricCol: 'मापदंड',
      currentCol: 'वर्तमान',
      withHikeCol: 'हाइक/बोनस के साथ',
      diffCol: 'अंतर',
      grossAnnualRow: 'वार्षिक ग्रॉस',
    },
    fx: {
      heading: 'मुद्रा विनिमय दरें (USD = 1.00)',
      customActive: 'कस्टम दरें सक्रिय',
      staticBaseline: 'स्थिर 2027 आधार · 30 मुद्राएँ',
      localOnlyNote: 'सभी बदलाव केवल आपके ब्राउज़र में रहते हैं, कोई बाहरी API कॉल नहीं होती।',
    },
    indiaRegime: {
      heading: (year, amount) => `भारत: नई बनाम पुरानी कर व्यवस्था (${year}) · ${amount}`,
      subtitle: 'पुरानी व्यवस्था में ₹50k स्टैंडर्ड + ₹2L 80C/NPS कटौती अनुमानित है।',
      identicalTax: 'दोनों व्यवस्थाओं में समान टैक्स',
      regimeSaves: (better, amount) =>
        `${better === 'new' ? 'नई' : 'पुरानी'} व्यवस्था में ${amount}/वर्ष की बचत`,
      regimeCol: 'व्यवस्था',
      taxableIncomeCol: 'कर योग्य आय',
      totalTaxCessCol: 'टैक्स + सेस',
      netMonthlyCol: 'मासिक नेट',
      effRateCol: 'प्रभावी दर',
      actionCol: 'चुनें',
      newRegimeDefault: 'नई व्यवस्था (डिफ़ॉल्ट)',
      oldRegime: 'पुरानी व्यवस्था (80C/NPS)',
    },
    salaryLadder: {
      heading: (place) => `आसपास की सैलरी · ${place}`,
      subtitle: (year) => `${year} के नजदीकी नेट सैलरी स्लैब या अंतरराष्ट्रीय तुलना देखें।`,
      sameSalaryByRegion: 'क्षेत्र के अनुसार यही सैलरी:',
    },
    hubs: {
      heading: (year) => `${year} देश कर केंद्र`,
      subtitle: (countries, routes) => `${countries} देश · ${routes} पूर्व-गणित पृष्ठ`,
      noMatches: (q) => `“${q}” से कोई देश नहीं मिला।`,
      samplePrefix: 'उदाहरण:',
      moNetSuffix: '/माह नेट',
      effTaxPrefix: 'प्रभावी कर',
    },
    trending: {
      heading: (year) => `${year} में ट्रेंडिंग`,
      subtitle: 'सीधे तैयार टैक्स ब्रेकडाउन पर जाएँ',
    },
    faq: {
      heading: (country) => `अक्सर पूछे जाने वाले प्रश्न · ${country}`,
      taxYearBadge: (year) => `कर वर्ष ${year}`,
    },
    summary: {
      title: (year) => `SalaryAfterTaxGlobal.com (${year} अनुमान)`,
      country: 'देश',
      grossAnnual: 'वार्षिक ग्रॉस',
      netAnnual: 'वार्षिक नेट',
      netMonthly: 'मासिक नेट',
      totalTaxSocial: 'कुल टैक्स व योगदान',
      effectiveWord: 'प्रभावी',
      marginalWord: 'सीमांत',
      estMonthlySavings: (city) => `अनुमानित मासिक बचत (${city})`,
      link: 'लिंक',
    },
    footer: {
      disclaimer: (year) =>
        `स्वतंत्र ${year} टैक्स व जीवन-यापन खर्च कैलकुलेटर। सभी गणनाएँ 100% आपके ब्राउज़र में होती हैं — अंतिम रिटर्न हेतु टैक्स सलाहकार से पुष्टि करें।`,
      offerComparator: 'ऑफ़र तुलना',
      netToGross: 'नेट से ग्रॉस',
      about: 'हमारे बारे में',
      methodology: 'कार्यप्रणाली',
      privacyPolicy: 'गोपनीयता नीति',
      terms: 'नियम व शर्तें',
      contact: 'संपर्क',
      copyright: (year) => `© ${year} SalaryAfterTaxGlobal.com`,
    },
    seo: {
      homeBreadcrumb: 'होम',
      compareBreadcrumb: 'ऑफ़र तुलना',
      reverseBreadcrumb: 'नेट से ग्रॉस',
      afterTaxSuffix: 'टैक्स के बाद',
      inWord: 'में',
      homeTitle: (y) => `ग्लोबल सैलरी टैक्स कैलकुलेटर ${y} | 40 देश`,
      homeDesc: (y) =>
        `${y} के लिए 40 देशों में सटीक नेट टेक-होम सैलरी कैलकुलेट करें। जॉब ऑफ़र, वास्तविक PPP बचत, नेट-टू-ग्रॉस और बोनस टैक्स मुफ़्त में तुलना करें।`,
      homeH1: (y) => `ग्लोबल सैलरी आफ्टर टैक्स कैलकुलेटर (${y})`,
      homeQuickAnswer: (v) =>
        `${v.year} में ${v.place} के लिए ${v.gross} सैलरी पर आपकी अनुमानित नेट टेक-होम आय ${v.netAnnual}/वर्ष (${v.netMonthly}/माह) है। कुल टैक्स और योगदान ${v.totalTax} हैं (प्रभावी दर ${v.eff})। तुरंत देश बदलें, ऑफ़र तुलना करें या रहने का खर्च घटाएँ।`,
      countryTitle: (s, y) => `${s} सैलरी टैक्स कैलकुलेटर ${y}`,
      countryDesc: (n, y) =>
        `${n} के लिए ${y} का मुफ़्त टेक-होम सैलरी कैलकुलेटर। आयकर स्लैब, सामाजिक योगदान, मासिक नेट वेतन और शहरों का खर्च तुरंत देखें।`,
      countryH1: (n, y) => `${n} सैलरी आफ्टर टैक्स कैलकुलेटर (${y})`,
      countryQuickAnswer: (v) =>
        `${v.year} के ${v.place} कर नियमों के अनुसार, ${v.gross} की ग्रॉस सैलरी पर ${v.totalTax} टैक्स और योगदान के बाद ${v.netAnnual}/वर्ष (${v.netMonthly}/माह) नेट बचते हैं। प्रभावी दर ${v.eff} और सीमांत दर ${v.marg} है।`,
      salaryTitle: (g, p, y) => `${p} में ${g} टैक्स के बाद (${y}) | नेट वेतन`,
      salaryTitleShort: (g, p, y) => `${p} में ${g} नेट (${y})`,
      salaryDesc: (v) =>
        `${v.year} में ${v.place} के लिए ${v.gross} पर ${v.netAnnual}/वर्ष (${v.netMonthly}/माह) नेट बचते हैं (${v.eff} प्रभावी दर)।${v.savingsPhrase} स्लैब व PPP देखें।`,
      savingsPhrase: (amt) => ` अनु. बचत: ${amt}/माह।`,
      salaryH1WithSub: (g, sub, y) => `${sub} में ${g} टैक्स के बाद (${y})`,
      salaryH1Country: (g, c, y) => `${c} में ${g} सैलरी टैक्स के बाद (${y})`,
      salaryQuickAnswer: (v) =>
        `${v.place} में ${v.gross} ग्रॉस सैलरी पर ${v.year} में आपकी अनुमानित नेट आय ${v.netAnnual}/वर्ष (${v.netMonthly}/माह) है। कुल टैक्स और सामाजिक योगदान ${v.totalTax} हैं — प्रभावी दर ${v.eff} और सीमांत दर ${v.marg}।`,
      compareTitle: (y) => `सैलरी तुलना ${y} | ग्लोबल जॉब ऑफ़र`,
      compareDesc: (y) =>
        `${y} में दो अंतरराष्ट्रीय जॉब ऑफ़र की सीधी तुलना करें। नेट सैलरी, प्रभावी कर दर, रहने का खर्च और वास्तविक PPP बचत तुरंत जांचें।`,
      compareH1: (y) => `ग्लोबल जॉब ऑफ़र तुलना (${y})`,
      compareQuickAnswer: (v) =>
        `अलग-अलग मुद्राओं और टैक्स नियमों वाले दो ऑफ़रों की तुलना करें। फिलहाल ${v.place} में ${v.gross} से ${v.netMonthly}/माह नेट (${v.eff} प्रभावी दर) मिलते हैं, जिन्हें आप हमारे 40 देशों की किसी भी सिटी से परख सकते हैं।`,
      reverseTitle: (y) => `नेट से ग्रॉस कैलकुलेटर ${y} | रिवर्स टैक्स`,
      reverseDesc: (y) =>
        `अपने वांछित मासिक नेट वेतन से ${y} के लिए आवश्यक वार्षिक ग्रॉस सैलरी तुरंत निकालें — 40 देशों में मुफ़्त और बिना लॉगिन।`,
      reverseH1: (y) => `रिवर्स सैलरी कैलकुलेटर: नेट से ग्रॉस (${y})`,
      reverseQuickAnswer: (v) =>
        `अपना लक्षित मासिक नेट वेतन डालकर ${v.year} के टैक्स स्लैब के आधार पर आवश्यक ग्रॉस पैकेज जानें। ${v.place} में ${v.netMonthly}/माह नेट के लिए लगभग ${v.gross} वार्षिक ग्रॉस आवश्यक होता है।`,
      faqs: (v) => [
        {
          question: `${v.year} में ${v.faqPlace} के लिए ${v.gross} टैक्स के बाद कितने बचते हैं?`,
          answer: `${v.place} में ${v.gross} वार्षिक ग्रॉस पर ${v.year} में अनुमानित नेट वेतन ${v.netAnnual}/वर्ष (${v.netMonthly}/माह) है। कुल टैक्स व योगदान ${v.totalTax} (प्रभावी दर ${v.eff}) हैं।`,
        },
        {
          question: `${v.faqPlace} में ${v.gross} पर प्रभावी बनाम सीमांत कर दर क्या है?`,
          answer: `आपकी प्रभावी दर ${v.eff} है, जो कुल ग्रॉस में से टैक्स व योगदान का हिस्सा है। सीमांत दर ${v.marg} है, यानी ${v.gross} से ऊपर प्रत्येक बोनस या बढ़ोतरी पर लगभग ${v.marg} कर लगता है।`,
        },
        {
          question: `${v.cityLabel} में ${v.netMonthly} नेट पर हर माह कितनी बचत हो सकती है?`,
          answer: v.savingsFormatted
            ? `${v.cityLabel} के सामान्य मासिक खर्च (1BHK किराया, बिजली-इंटरनेट, राशन व परिवहन) के बाद अनुमानित वास्तविक बचत ${v.savingsFormatted}/माह है। ऊपर मान बदलकर निजी गणना करें।`
            : `PPP और बचत टैब में किराया, बिजली, राशन और परिवहन घटाकर ${v.netMonthly} नेट पर अपनी वास्तविक मासिक बचत जानें।`,
        },
      ],
    },
  },
};

const TRANSLATION_CACHE: Partial<Record<LocaleCode, TranslationDictionary>> = {
  ...TRANSLATIONS,
};

const WAVE_LOADERS: Partial<Record<LocaleCode, () => Promise<Partial<Record<LocaleCode, TranslationDictionary>>>>> = {
  it: async () => (await import('./wave2Europe')).WAVE2_EUROPE_TRANSLATIONS,
  nl: async () => (await import('./wave2Europe')).WAVE2_EUROPE_TRANSLATIONS,
  pl: async () => (await import('./wave2Europe')).WAVE2_EUROPE_TRANSLATIONS,
  tr: async () => (await import('./wave2Europe')).WAVE2_EUROPE_TRANSLATIONS,
  ja: async () => (await import('./wave2Asia')).WAVE2_ASIA_TRANSLATIONS,
  ko: async () => (await import('./wave2Asia')).WAVE2_ASIA_TRANSLATIONS,
  ar: async () => (await import('./wave3RtlNordic')).WAVE3_RTL_NORDIC_TRANSLATIONS,
  sv: async () => (await import('./wave3RtlNordic')).WAVE3_RTL_NORDIC_TRANSLATIONS,
  nb: async () => (await import('./wave3RtlNordic')).WAVE3_RTL_NORDIC_TRANSLATIONS,
  da: async () => (await import('./wave3NordicCzech')).WAVE3_NORDIC_CZECH_TRANSLATIONS,
  fi: async () => (await import('./wave3NordicCzech')).WAVE3_NORDIC_CZECH_TRANSLATIONS,
  cs: async () => (await import('./wave3NordicCzech')).WAVE3_NORDIC_CZECH_TRANSLATIONS,
  id: async () => (await import('./wave4Sea')).WAVE4_SEA_TRANSLATIONS,
  ms: async () => (await import('./wave4Sea')).WAVE4_SEA_TRANSLATIONS,
  th: async () => (await import('./wave4Sea')).WAVE4_SEA_TRANSLATIONS,
  vi: async () => (await import('./wave4Sea')).WAVE4_SEA_TRANSLATIONS,
  ro: async () => (await import('./wave4EastEu')).WAVE4_EAST_EU_TRANSLATIONS,
  hu: async () => (await import('./wave4EastEu')).WAVE4_EAST_EU_TRANSLATIONS,
  zh: async () => (await import('./wave5Asia')).WAVE5_ASIA_TRANSLATIONS,
  bn: async () => (await import('./wave5Asia')).WAVE5_ASIA_TRANSLATIONS,
  ur: async () => (await import('./wave5Asia')).WAVE5_ASIA_TRANSLATIONS,
  tl: async () => (await import('./wave5Global')).WAVE5_GLOBAL_TRANSLATIONS,
  el: async () => (await import('./wave5Global')).WAVE5_GLOBAL_TRANSLATIONS,
  uk: async () => (await import('./wave5Global')).WAVE5_GLOBAL_TRANSLATIONS,
  fa: async () => (await import('./wave6RtlAfrica')).WAVE6_RTL_AFRICA_TRANSLATIONS,
  he: async () => (await import('./wave6RtlAfrica')).WAVE6_RTL_AFRICA_TRANSLATIONS,
  sw: async () => (await import('./wave6RtlAfrica')).WAVE6_RTL_AFRICA_TRANSLATIONS,
  ta: async () => (await import('./wave6Indic')).WAVE6_INDIC_TRANSLATIONS,
  te: async () => (await import('./wave6Indic')).WAVE6_INDIC_TRANSLATIONS,
  mr: async () => (await import('./wave6Indic')).WAVE6_INDIC_TRANSLATIONS,
  gu: async () => (await import('./wave6Indic')).WAVE6_INDIC_TRANSLATIONS,
  bg: async () => (await import('./wave6Europe')).WAVE6_EUROPE_TRANSLATIONS,
  sk: async () => (await import('./wave6Europe')).WAVE6_EUROPE_TRANSLATIONS,
  hr: async () => (await import('./wave6Europe')).WAVE6_EUROPE_TRANSLATIONS,
};

export function isLocaleLoaded(locale: LocaleCode): boolean {
  return Boolean(TRANSLATION_CACHE[locale]);
}

export async function loadLocaleTranslations(locale: LocaleCode): Promise<TranslationDictionary> {
  if (TRANSLATION_CACHE[locale]) {
    return TRANSLATION_CACHE[locale]!;
  }
  const loader = WAVE_LOADERS[locale];
  if (!loader) {
    return TRANSLATION_CACHE.en!;
  }
  const loaded = await loader();
  Object.assign(TRANSLATION_CACHE, loaded);
  return TRANSLATION_CACHE[locale] || TRANSLATION_CACHE.en!;
}

export function getTranslations(locale: LocaleCode): TranslationDictionary {
  return TRANSLATION_CACHE[locale] || TRANSLATION_CACHE.en!;
}
