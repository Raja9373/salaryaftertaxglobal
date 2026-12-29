export type CountrySlug =
  | 'us'
  | 'uk'
  | 'canada'
  | 'australia'
  | 'germany'
  | 'india'
  | 'singapore'
  | 'uae'
  | 'netherlands'
  | 'switzerland'
  | 'ireland'
  | 'sweden'
  | 'norway'
  | 'denmark'
  | 'new-zealand'
  | 'france'
  | 'spain'
  | 'japan'
  | 'south-korea'
  | 'hong-kong'
  | 'qatar'
  | 'saudi-arabia'
  | 'portugal'
  | 'italy'
  | 'poland'
  | 'austria'
  | 'belgium'
  | 'finland'
  | 'luxembourg'
  | 'czechia'
  | 'hungary'
  | 'israel'
  | 'taiwan'
  | 'malaysia'
  | 'thailand'
  | 'vietnam'
  | 'mexico'
  | 'brazil'
  | 'south-africa'
  | 'turkey';

export type WorldRegion = 'Americas' | 'Europe' | 'Asia-Pacific' | 'Middle East' | 'Africa';

export type CurrencyCode =
  | 'USD'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'EUR'
  | 'INR'
  | 'SGD'
  | 'AED'
  | 'CHF'
  | 'SEK'
  | 'NOK'
  | 'DKK'
  | 'NZD'
  | 'JPY'
  | 'KRW'
  | 'HKD'
  | 'QAR'
  | 'SAR'
  | 'PLN'
  | 'CZK'
  | 'HUF'
  | 'ILS'
  | 'TWD'
  | 'MYR'
  | 'THB'
  | 'VND'
  | 'MXN'
  | 'BRL'
  | 'ZAR'
  | 'TRY';

export interface TaxBracket {
  min: number;
  max: number | null;
  rate: number; // decimal, e.g., 0.22
  label?: string;
}

export interface RegionOption {
  id: string;
  name: string;
  shortName: string;
  note?: string;
}

export interface CountryConfig {
  slug: CountrySlug;
  routeSlug: string; // e.g., 'us-salary-after-tax'
  code: string; // ISO alpha-2
  name: string;
  shortName: string;
  worldRegion: WorldRegion;
  currency: CurrencyCode;
  currencySymbol: string;
  defaultSalary: number;
  popularSalaries: number[];
  defaultCityId: string;
  regions?: RegionOption[];
  regionLabel?: string;
  defaultRegionId?: string;
  deductionLabel: string;
  deductionHelp: string;
  deductionDefaultPct: number;
  deductionMaxPct: number;
  deductionCap?: number;
  hasRegimeToggle?: boolean;
  regimeOptions?: { id: string; label: string }[];
  hasStudentLoanToggle?: boolean;
  studentLoanLabel?: string;
  hasSocialToggle?: boolean;
  socialToggleLabel?: string;
  socialToggleDefault?: boolean;
  hasRulingToggle?: boolean;
  rulingToggleLabel?: string;
  taxYearNote: string;
  quickFacts: string[];
  workingHoursPerYear: number;
}

export interface CityLivingCost {
  id: string;
  countrySlug: CountrySlug;
  name: string;
  rent1BR: number; // monthly in local currency
  utilitiesInternet: number;
  groceries: number;
  transport: number;
  pppIndexVsNYC: number; // NYC = 100
  note: string;
}

export interface BracketRow {
  label: string;
  min: number;
  max: number | null;
  rate: number;
  taxableAmount: number;
  taxAmount: number;
}

export interface TaxLineItem {
  label: string;
  amount: number;
  category: 'income_tax' | 'social' | 'state_tax' | 'surtax' | 'deduction' | 'credit';
  note?: string;
}

export interface TaxCalculationInput {
  countrySlug: CountrySlug;
  grossAnnual: number;
  regionId?: string;
  regimeId?: string;
  preTaxDeductionPct?: number;
  studentLoan?: boolean;
  includeSocialToggle?: boolean;
  applyRuling?: boolean;
  taxYear?: number;
}

export interface TaxCalculationResult {
  countrySlug: CountrySlug;
  currency: CurrencyCode;
  currencySymbol: string;
  grossAnnual: number;
  preTaxDeduction: number;
  taxableIncome: number;
  incomeTax: number;
  stateOrCantonTax: number;
  socialContributions: number;
  otherTaxes: number; // e.g., cess, solidarity surcharge, student loan, USC
  totalTax: number;
  netAnnual: number;
  effectiveTaxRate: number;
  marginalTaxRate: number;
  periods: {
    annual: number;
    monthly: number;
    biWeekly: number;
    weekly: number;
    daily: number;
    hourly: number;
  };
  brackets: BracketRow[];
  lineItems: TaxLineItem[];
}

export interface CalculatorUrlState {
  country: CountrySlug;
  salary: number;
  region?: string;
  regime?: string;
  city?: string;
  dedPct?: number;
  loan?: boolean;
  soc?: boolean;
  ruling?: boolean;
  tab?: 'breakdown' | 'ppp' | 'reverse' | 'compare' | 'bonus';
  year?: number;
  fx?: Partial<Record<CurrencyCode, number>>;
}
