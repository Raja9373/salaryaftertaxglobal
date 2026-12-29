import { COUNTRY_BY_SLUG } from '../data/countries';
import {
  BracketRow,
  CountrySlug,
  TaxBracket,
  TaxCalculationInput,
  TaxCalculationResult,
  TaxLineItem,
} from '../types/tax';

function applyBrackets(
  taxableIncome: number,
  brackets: TaxBracket[]
): { total: number; rows: BracketRow[]; marginalRate: number } {
  const income = Math.max(0, taxableIncome);
  let total = 0;
  let marginalRate = brackets[0]?.rate ?? 0;
  const rows: BracketRow[] = [];

  for (const b of brackets) {
    const upper = b.max === null ? Infinity : b.max;
    const span = Math.max(0, Math.min(income, upper) - b.min);
    const taxAmount = span * b.rate;
    if (income > b.min || b.min === 0) {
      marginalRate = b.rate;
    }
    total += taxAmount;
    rows.push({
      label:
        b.label ??
        (b.max === null
          ? `Over ${b.min.toLocaleString('en-US')}`
          : `${b.min.toLocaleString('en-US')} – ${b.max.toLocaleString('en-US')}`),
      min: b.min,
      max: b.max,
      rate: b.rate,
      taxableAmount: span,
      taxAmount,
    });
  }

  return { total, rows, marginalRate };
}

function clampDeduction(gross: number, pct: number | undefined, cap?: number): number {
  const raw = gross * (Math.max(0, pct ?? 0) / 100);
  return cap !== undefined ? Math.min(raw, cap) : raw;
}

function buildResult(
  countrySlug: CountrySlug,
  grossAnnual: number,
  preTaxDeduction: number,
  taxableIncome: number,
  incomeTax: number,
  stateOrCantonTax: number,
  socialContributions: number,
  otherTaxes: number,
  marginalRateDecimal: number,
  brackets: BracketRow[],
  lineItems: TaxLineItem[]
): TaxCalculationResult {
  const cfg = COUNTRY_BY_SLUG[countrySlug];
  const safeGross = Math.max(0, grossAnnual);
  const totalTax = Math.max(0, incomeTax + stateOrCantonTax + socialContributions + otherTaxes);
  const netAnnual = Math.max(0, safeGross - preTaxDeduction - totalTax);
  const effectiveTaxRate = safeGross > 0 ? (totalTax / safeGross) * 100 : 0;

  return {
    countrySlug,
    currency: cfg.currency,
    currencySymbol: cfg.currencySymbol,
    grossAnnual: safeGross,
    preTaxDeduction,
    taxableIncome: Math.max(0, taxableIncome),
    incomeTax: Math.max(0, incomeTax),
    stateOrCantonTax: Math.max(0, stateOrCantonTax),
    socialContributions: Math.max(0, socialContributions),
    otherTaxes: Math.max(0, otherTaxes),
    totalTax,
    netAnnual,
    effectiveTaxRate,
    marginalTaxRate: Math.min(100, marginalRateDecimal * 100),
    periods: {
      annual: netAnnual,
      monthly: netAnnual / 12,
      biWeekly: netAnnual / 26,
      weekly: netAnnual / 52,
      daily: netAnnual / 260,
      hourly: netAnnual / cfg.workingHoursPerYear,
    },
    brackets,
    lineItems,
  };
}

// 1. United States (2026 Federal Single + sample States + FICA)
function calcUS(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.us;
  const preTax = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const stdDeduction = 16100;
  const taxable = Math.max(0, gross - preTax - stdDeduction);

  const fedBrackets: TaxBracket[] = [
    { min: 0, max: 12400, rate: 0.1 },
    { min: 12400, max: 50400, rate: 0.12 },
    { min: 50400, max: 105700, rate: 0.22 },
    { min: 105700, max: 201775, rate: 0.24 },
    { min: 201775, max: 256225, rate: 0.32 },
    { min: 256225, max: 640600, rate: 0.35 },
    { min: 640600, max: null, rate: 0.37 },
  ];
  const fed = applyBrackets(taxable, fedBrackets);

  const stateId = input.regionId || 'tx';
  let stateTax = 0;
  let stateMarginal = 0;
  let stateNote = '0% state income tax';

  if (stateId === 'ca') {
    const caTaxable = Math.max(0, gross - preTax - 5706);
    const caRes = applyBrackets(caTaxable, [
      { min: 0, max: 10756, rate: 0.01 },
      { min: 10756, max: 25499, rate: 0.02 },
      { min: 25499, max: 40245, rate: 0.04 },
      { min: 40245, max: 55866, rate: 0.06 },
      { min: 55866, max: 70606, rate: 0.08 },
      { min: 70606, max: 360659, rate: 0.093 },
      { min: 360659, max: 432787, rate: 0.103 },
      { min: 432787, max: 721314, rate: 0.113 },
      { min: 721314, max: null, rate: 0.123 },
    ]);
    const caSdi = gross * 0.012;
    stateTax = caRes.total + caSdi;
    stateMarginal = caRes.marginalRate + 0.012;
    stateNote = 'California progressive + 1.2% CA SDI';
  } else if (stateId === 'ny') {
    const nyTaxable = Math.max(0, gross - preTax - 8000);
    const nyRes = applyBrackets(nyTaxable, [
      { min: 0, max: 8500, rate: 0.04 },
      { min: 8500, max: 11700, rate: 0.045 },
      { min: 11700, max: 13900, rate: 0.0525 },
      { min: 13900, max: 80650, rate: 0.055 },
      { min: 80650, max: 215400, rate: 0.06 },
      { min: 215400, max: 1077550, rate: 0.0685 },
      { min: 1077550, max: null, rate: 0.0965 },
    ]);
    stateTax = nyRes.total;
    stateMarginal = nyRes.marginalRate;
    stateNote = 'New York State progressive estimate';
  }

  // FICA applies to gross wages (traditional 401k is still subject to FICA)
  const ssBase = Math.min(gross, 184500);
  const socialSecurity = ssBase * 0.062;
  const medicare = gross * 0.0145;
  const addlMedicare = gross > 200000 ? (gross - 200000) * 0.009 : 0;
  const fica = socialSecurity + medicare + addlMedicare;

  const ficaMarginal =
    (gross < 184500 ? 0.062 : 0) + 0.0145 + (gross > 200000 ? 0.009 : 0);

  const items: TaxLineItem[] = [
    { label: 'Federal Income Tax', amount: fed.total, category: 'income_tax', note: 'After $16,100 std. deduction' },
    { label: 'State Income Tax', amount: stateTax, category: 'state_tax', note: stateNote },
    { label: 'Social Security (6.2%)', amount: socialSecurity, category: 'social', note: 'Capped at $184,500' },
    { label: 'Medicare (1.45%+)', amount: medicare + addlMedicare, category: 'social', note: gross > 200000 ? 'Includes 0.9% addl. rate' : undefined },
  ];
  if (preTax > 0) {
    items.push({ label: 'Pre-tax 401(k)', amount: preTax, category: 'deduction' });
  }

  return buildResult(
    'us',
    gross,
    preTax,
    taxable,
    fed.total,
    stateTax,
    fica,
    0,
    fed.marginalRate + stateMarginal + ficaMarginal,
    fed.rows,
    items
  );
}

// 2. United Kingdom (2026/27 PAYE + NI + optional Student Loan Plan 2)
function calcUK(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.uk;
  const pension = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const adjustedGross = Math.max(0, gross - pension);

  // Personal allowance taper over £100,000
  const basePA = 12570;
  const reduction = adjustedGross > 100000 ? Math.floor((adjustedGross - 100000) / 2) : 0;
  const personalAllowance = Math.max(0, basePA - reduction);
  const taxable = Math.max(0, adjustedGross - personalAllowance);

  const ukBrackets: TaxBracket[] = [
    { min: 0, max: 37700, rate: 0.2, label: 'Basic Rate (20%)' },
    { min: 37700, max: 112570, rate: 0.4, label: 'Higher Rate (40%)' },
    { min: 112570, max: null, rate: 0.45, label: 'Additional Rate (45%)' },
  ];
  const inc = applyBrackets(taxable, ukBrackets);

  // Class 1 Employee NI (salary sacrifice lowers NI-able gross)
  const niBand1 = Math.max(0, Math.min(adjustedGross, 50270) - 12570) * 0.08;
  const niBand2 = Math.max(0, adjustedGross - 50270) * 0.02;
  const ni = niBand1 + niBand2;

  const studentLoan = input.studentLoan ? Math.max(0, adjustedGross - 28470) * 0.09 : 0;

  // Effective marginal rate including PA taper zone (£100k–£125,140 = 60% income tax)
  let marginalInc = inc.marginalRate;
  if (adjustedGross > 100000 && adjustedGross <= 125140) {
    marginalInc = 0.6;
  }
  const marginalNI = adjustedGross > 50270 ? 0.02 : adjustedGross > 12570 ? 0.08 : 0;
  const marginalSL = input.studentLoan && adjustedGross > 28470 ? 0.09 : 0;

  const items: TaxLineItem[] = [
    { label: 'PAYE Income Tax', amount: inc.total, category: 'income_tax', note: `Personal Allowance £${personalAllowance.toLocaleString('en-GB')}` },
    { label: 'National Insurance', amount: ni, category: 'social', note: '8% (£12.57k–£50.27k), 2% above' },
  ];
  if (studentLoan > 0) {
    items.push({ label: 'Student Loan (Plan 2)', amount: studentLoan, category: 'surtax', note: '9% above £28,470' });
  }
  if (pension > 0) {
    items.push({ label: 'Workplace Pension', amount: pension, category: 'deduction', note: 'Salary sacrifice' });
  }

  return buildResult(
    'uk',
    gross,
    pension,
    taxable,
    inc.total,
    0,
    ni,
    studentLoan,
    marginalInc + marginalNI + marginalSL,
    inc.rows,
    items
  );
}

// 3. Canada (2026 Federal + ON/BC + CPP/CPP2/EI)
function calcCanada(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.canada;
  const rrsp = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const taxableIncome = Math.max(0, gross - rrsp);

  const fedBrackets: TaxBracket[] = [
    { min: 0, max: 58523, rate: 0.145 },
    { min: 58523, max: 117045, rate: 0.205 },
    { min: 117045, max: 181440, rate: 0.26 },
    { min: 181440, max: 258482, rate: 0.29 },
    { min: 258482, max: null, rate: 0.33 },
  ];
  const fedRaw = applyBrackets(taxableIncome, fedBrackets);
  const fedBPA = 16452 * 0.145;
  const fedTax = Math.max(0, fedRaw.total - fedBPA);

  const provId = input.regionId || 'on';
  let provTax = 0;
  let provMarginal = 0;
  let provNote = 'Ontario brackets + surtax';

  if (provId === 'bc') {
    const bcRaw = applyBrackets(taxableIncome, [
      { min: 0, max: 50363, rate: 0.0506 },
      { min: 50363, max: 100728, rate: 0.077 },
      { min: 100728, max: 115648, rate: 0.105 },
      { min: 115648, max: 140430, rate: 0.1229 },
      { min: 140430, max: 190405, rate: 0.147 },
      { min: 190405, max: 265545, rate: 0.168 },
      { min: 265545, max: null, rate: 0.205 },
    ]);
    provTax = Math.max(0, bcRaw.total - 13216 * 0.0506);
    provMarginal = bcRaw.marginalRate;
    provNote = 'British Columbia progressive estimate';
  } else {
    const onRaw = applyBrackets(taxableIncome, [
      { min: 0, max: 53891, rate: 0.0505 },
      { min: 53891, max: 107785, rate: 0.0915 },
      { min: 107785, max: 150000, rate: 0.1116 },
      { min: 150000, max: 220000, rate: 0.1216 },
      { min: 220000, max: null, rate: 0.1316 },
    ]);
    const onBasic = Math.max(0, onRaw.total - 12989 * 0.0505);
    const surtax1 = onBasic > 5818 ? (onBasic - 5818) * 0.2 : 0;
    const surtax2 = onBasic > 7446 ? (onBasic - 7446) * 0.36 : 0;
    provTax = onBasic + surtax1 + surtax2;
    const surtaxMult = onBasic > 7446 ? 1.56 : onBasic > 5818 ? 1.2 : 1;
    provMarginal = onRaw.marginalRate * surtaxMult;
  }

  // CPP + CPP2 + EI (2026 ceilings)
  const cpp = Math.max(0, Math.min(gross, 74600) - 3500) * 0.0595;
  const cpp2 = Math.max(0, Math.min(gross, 85000) - 74600) * 0.04;
  const ei = Math.min(gross, 68900) * 0.0164;
  const social = cpp + cpp2 + ei;

  const socialMarg =
    (gross > 3500 && gross < 74600 ? 0.0595 : gross >= 74600 && gross < 85000 ? 0.04 : 0) +
    (gross < 68900 ? 0.0164 : 0);

  const items: TaxLineItem[] = [
    { label: 'Federal Income Tax', amount: fedTax, category: 'income_tax', note: 'Net of Basic Personal Amount' },
    { label: provId === 'bc' ? 'BC Provincial Tax' : 'Ontario Provincial Tax', amount: provTax, category: 'state_tax', note: provNote },
    { label: 'CPP & CPP2 Pension', amount: cpp + cpp2, category: 'social' },
    { label: 'Employment Insurance (EI)', amount: ei, category: 'social', note: '1.64% capped' },
  ];
  if (rrsp > 0) {
    items.push({ label: 'RRSP Contribution', amount: rrsp, category: 'deduction' });
  }

  return buildResult(
    'canada',
    gross,
    rrsp,
    taxableIncome,
    fedTax,
    provTax,
    social,
    0,
    fedRaw.marginalRate + provMarginal + socialMarg,
    fedRaw.rows,
    items
  );
}

// 4. Australia (2026 Resident Stage 3 + 2% Medicare Levy)
function calcAustralia(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.australia;
  const superSacrifice = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const taxable = Math.max(0, gross - superSacrifice);

  const auBrackets: TaxBracket[] = [
    { min: 0, max: 18200, rate: 0.0, label: 'Tax-free threshold' },
    { min: 18200, max: 45000, rate: 0.16 },
    { min: 45000, max: 135000, rate: 0.3 },
    { min: 135000, max: 190000, rate: 0.37 },
    { min: 190000, max: null, rate: 0.45 },
  ];
  const res = applyBrackets(taxable, auBrackets);
  const medicare = taxable > 27222 ? taxable * 0.02 : 0;

  const items: TaxLineItem[] = [
    { label: 'Federal Income Tax', amount: res.total, category: 'income_tax' },
    { label: 'Medicare Levy (2%)', amount: medicare, category: 'social', note: 'Resident levy' },
  ];
  if (superSacrifice > 0) {
    items.push({ label: 'Super Salary Sacrifice', amount: superSacrifice, category: 'deduction' });
  }

  return buildResult(
    'australia',
    gross,
    superSacrifice,
    taxable,
    res.total,
    0,
    medicare,
    0,
    res.marginalRate + (taxable > 27222 ? 0.02 : 0),
    res.rows,
    items
  );
}

// 5. Germany (2026 Tax Class I Lohnsteuer approximation + Soli + Social Insurance)
function calcGermany(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.germany;
  const bav = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const adjustedGross = Math.max(0, gross - bav);

  // Employee social contributions (~20.5% subject to statutory caps)
  const pensionUnempBase = Math.min(adjustedGross, 101400);
  const healthCareBase = Math.min(adjustedGross, 69750);
  const pensionContrib = pensionUnempBase * 0.093;
  const unempContrib = pensionUnempBase * 0.013;
  const healthContrib = healthCareBase * 0.0815; // 7.3% base + avg supplemental share
  const careContrib = healthCareBase * 0.0235; // childless avg
  const social = pensionContrib + unempContrib + healthContrib + careContrib;

  // Approximate taxable income (zvE) after basic allowances & social deduction share
  const employeeAllowance = 1230;
  const deductibleSocial = Math.min(social * 0.86, 29000);
  const zve = Math.max(0, adjustedGross - employeeAllowance - deductibleSocial);

  const deBrackets: TaxBracket[] = [
    { min: 0, max: 12348, rate: 0.0, label: 'Grundfreibetrag (0%)' },
    { min: 12348, max: 17799, rate: 0.19, label: 'Zone 2 avg (14%–24%)' },
    { min: 17799, max: 69878, rate: 0.31, label: 'Zone 3 avg (24%–42%)' },
    { min: 69878, max: 277825, rate: 0.42, label: 'Top Zone (42%)' },
    { min: 277825, max: null, rate: 0.45, label: 'Reichensteuer (45%)' },
  ];
  const inc = applyBrackets(zve, deBrackets);

  // Solidarity surcharge (5.5% of tax above €19,950 exemption threshold with mitigation)
  let soli = 0;
  if (inc.total > 19950) {
    soli = Math.min(inc.total * 0.055, (inc.total - 19950) * 0.119);
  }

  const socialMarginal =
    (adjustedGross < 101400 ? 0.106 : 0) + (adjustedGross < 69750 ? 0.105 : 0);

  const items: TaxLineItem[] = [
    { label: 'Lohnsteuer (Income Tax)', amount: inc.total, category: 'income_tax', note: 'Tax Class I estimate' },
    { label: 'Solidarity Surcharge', amount: soli, category: 'surtax', note: 'Exempt below €19,950 tax' },
    { label: 'Pension & Unemployment', amount: pensionContrib + unempContrib, category: 'social', note: '10.6% capped at €101.4k' },
    { label: 'Health & Long-Term Care', amount: healthContrib + careContrib, category: 'social', note: '10.5% capped at €69.75k' },
  ];
  if (bav > 0) {
    items.push({ label: 'bAV Pension Deduction', amount: bav, category: 'deduction' });
  }

  return buildResult(
    'germany',
    gross,
    bav,
    zve,
    inc.total,
    0,
    social,
    soli,
    Math.min(0.65, inc.marginalRate + socialMarginal),
    inc.rows,
    items
  );
}

// 6. India (FY 2026 New Regime vs Old Regime + Surcharge + 4% Cess)
function calcIndia(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const regime = input.regimeId || 'new';
  const voluntaryDed = clampDeduction(gross, input.preTaxDeductionPct);

  let stdDed = 75000;
  let taxableDed = 0;
  let brackets: TaxBracket[] = [];

  if (regime === 'old') {
    stdDed = 50000;
    taxableDed = Math.min(voluntaryDed, 200000); // 80C + NPS cap modeled
    brackets = [
      { min: 0, max: 250000, rate: 0.0, label: '₹0 – ₹2.5L (0%)' },
      { min: 250000, max: 500000, rate: 0.05, label: '₹2.5L – ₹5L (5%)' },
      { min: 500000, max: 1000000, rate: 0.2, label: '₹5L – ₹10L (20%)' },
      { min: 1000000, max: null, rate: 0.3, label: 'Above ₹10L (30%)' },
    ];
  } else {
    stdDed = 75000;
    taxableDed = 0; // EPF employee contribution does not reduce taxable income in New Regime
    brackets = [
      { min: 0, max: 400000, rate: 0.0, label: '₹0 – ₹4L (0%)' },
      { min: 400000, max: 800000, rate: 0.05, label: '₹4L – ₹8L (5%)' },
      { min: 800000, max: 1200000, rate: 0.1, label: '₹8L – ₹12L (10%)' },
      { min: 1200000, max: 1600000, rate: 0.15, label: '₹12L – ₹16L (15%)' },
      { min: 1600000, max: 2000000, rate: 0.2, label: '₹16L – ₹20L (20%)' },
      { min: 2000000, max: 2400000, rate: 0.25, label: '₹20L – ₹24L (25%)' },
      { min: 2400000, max: null, rate: 0.3, label: 'Above ₹24L (30%)' },
    ];
  }

  const taxable = Math.max(0, gross - stdDed - taxableDed);
  const res = applyBrackets(taxable, brackets);

  let taxAfterRebate = res.total;
  if (regime === 'new' && taxable <= 1200000) {
    taxAfterRebate = 0; // Section 87A rebate
  } else if (regime === 'new' && taxable > 1200000) {
    // Marginal relief so tax doesn't exceed income above ₹12L
    taxAfterRebate = Math.min(taxAfterRebate, taxable - 1200000);
  } else if (regime === 'old' && taxable <= 500000) {
    taxAfterRebate = 0;
  }

  // Surcharge
  let surchargeRate = 0;
  if (taxable > 5000000 && taxable <= 10000000) surchargeRate = 0.1;
  else if (taxable > 10000000 && taxable <= 20000000) surchargeRate = 0.15;
  else if (taxable > 20000000) surchargeRate = 0.25;

  const surcharge = taxAfterRebate * surchargeRate;
  const cess = (taxAfterRebate + surcharge) * 0.04;
  const otherTaxes = surcharge + cess;

  const marginalEff =
    taxAfterRebate === 0 && ((regime === 'new' && taxable <= 1200000) || (regime === 'old' && taxable <= 500000))
      ? 0
      : res.marginalRate * (1 + surchargeRate) * 1.04;

  const items: TaxLineItem[] = [
    {
      label: regime === 'old' ? 'Income Tax (Old Regime)' : 'Income Tax (New Regime)',
      amount: taxAfterRebate,
      category: 'income_tax',
      note: regime === 'new' && taxable <= 1200000 ? 'Zero after Sec 87A rebate' : `After ₹${(stdDed / 1000).toFixed(0)}k std. deduction`,
    },
    { label: 'Health & Education Cess (4%)', amount: cess, category: 'surtax' },
  ];
  if (surcharge > 0) {
    items.push({ label: `Surcharge (${(surchargeRate * 100).toFixed(0)}%)`, amount: surcharge, category: 'surtax' });
  }
  if (voluntaryDed > 0) {
    items.push({
      label: regime === 'old' ? '80C / NPS / EPF' : 'EPF / Voluntary Savings',
      amount: voluntaryDed,
      category: 'deduction',
      note: regime === 'new' ? 'Not tax-deductible under New Regime' : `₹${Math.round(taxableDed).toLocaleString('en-IN')} deducted`,
    });
  }

  return buildResult(
    'india',
    gross,
    voluntaryDed,
    taxable,
    taxAfterRebate,
    0,
    0,
    otherTaxes,
    marginalEff,
    res.rows,
    items
  );
}

// 7. Singapore (2026 Resident Income Tax + optional CPF Employee toggle)
function calcSingapore(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.singapore;
  const srs = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const includeCpf = Boolean(input.includeSocialToggle);
  const cpf = includeCpf ? Math.min(gross, 96000) * 0.2 : 0; // 20% capped at $8k/mo OW ceiling
  const taxable = Math.max(0, gross - srs - cpf);

  const sgBrackets: TaxBracket[] = [
    { min: 0, max: 20000, rate: 0.0 },
    { min: 20000, max: 30000, rate: 0.02 },
    { min: 30000, max: 40000, rate: 0.035 },
    { min: 40000, max: 80000, rate: 0.07 },
    { min: 80000, max: 120000, rate: 0.115 },
    { min: 120000, max: 160000, rate: 0.15 },
    { min: 160000, max: 200000, rate: 0.18 },
    { min: 200000, max: 240000, rate: 0.19 },
    { min: 240000, max: 280000, rate: 0.195 },
    { min: 280000, max: 320000, rate: 0.2 },
    { min: 320000, max: 500000, rate: 0.22 },
    { min: 500000, max: 1000000, rate: 0.23 },
    { min: 1000000, max: null, rate: 0.24 },
  ];
  const res = applyBrackets(taxable, sgBrackets);

  const items: TaxLineItem[] = [
    { label: 'IRAS Income Tax', amount: res.total, category: 'income_tax', note: 'Progressive resident rates' },
  ];
  if (cpf > 0) {
    items.push({ label: 'CPF Employee (20%)', amount: cpf, category: 'social', note: 'Capped at S$8,000/mo OW' });
  }
  if (srs > 0) {
    items.push({ label: 'SRS Contribution', amount: srs, category: 'deduction' });
  }

  return buildResult(
    'singapore',
    gross,
    srs,
    taxable,
    res.total,
    0,
    cpf,
    0,
    res.marginalRate + (includeCpf && gross < 96000 ? 0.2 : 0),
    res.rows,
    items
  );
}

// 8. United Arab Emirates (0% Income Tax)
function calcUAE(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const savings = clampDeduction(gross, input.preTaxDeductionPct);
  const rows: BracketRow[] = [
    { label: 'All Employment Income', min: 0, max: null, rate: 0, taxableAmount: gross, taxAmount: 0 },
  ];
  const items: TaxLineItem[] = [
    { label: 'Personal Income Tax', amount: 0, category: 'income_tax', note: '0% in Dubai & Abu Dhabi' },
  ];
  if (savings > 0) {
    items.push({ label: 'Personal Savings Allocation', amount: savings, category: 'deduction' });
  }
  return buildResult('uae', gross, savings, gross, 0, 0, 0, 0, 0, rows, items);
}

// 9. Netherlands (2026 Box 1 + General & Labour Credits + optional 30% ruling)
function calcNetherlands(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const pension = clampDeduction(gross, input.preTaxDeductionPct);
  const baseAfterPension = Math.max(0, gross - pension);

  const rulingBenefit = input.applyRuling ? Math.min(baseAfterPension, 246000) * 0.3 : 0;
  const taxable = Math.max(0, baseAfterPension - rulingBenefit);

  const nlBrackets: TaxBracket[] = [
    { min: 0, max: 38883, rate: 0.3575, label: 'Bracket 1 (35.75%)' },
    { min: 38883, max: 78426, rate: 0.3756, label: 'Bracket 2 (37.56%)' },
    { min: 78426, max: null, rate: 0.495, label: 'Bracket 3 (49.50%)' },
  ];
  const raw = applyBrackets(taxable, nlBrackets);

  // General tax credit (Algemene heffingskorting) estimate
  let genCredit = 3068;
  if (taxable > 28406) {
    genCredit = Math.max(0, 3068 - (taxable - 28406) * 0.06337);
  }

  // Labour tax credit (Arbeidskorting) estimate
  let labCredit = 0;
  if (taxable <= 12169) labCredit = taxable * 0.08053;
  else if (taxable <= 26288) labCredit = 980 + (taxable - 12169) * 0.3003;
  else if (taxable <= 43071) labCredit = 5220 + (taxable - 26288) * 0.02258;
  else if (taxable <= 129078) labCredit = Math.max(0, 5599 - (taxable - 43071) * 0.0651);
  else labCredit = 0;

  const totalCredits = Math.min(raw.total, genCredit + labCredit);
  const netTax = Math.max(0, raw.total - totalCredits);

  // Approximate split between national insurance portion (~27.65% of first bracket) & income tax
  const socialEst = Math.min(netTax, Math.min(taxable, 38883) * 0.2765 * 0.72);
  const incomeTaxPortion = Math.max(0, netTax - socialEst);

  const items: TaxLineItem[] = [
    { label: 'Box 1 Income Tax', amount: incomeTaxPortion, category: 'income_tax', note: input.applyRuling ? '30% ruling applied' : 'Net of tax credits' },
    { label: 'National Insurance (AOW/WLZ)', amount: socialEst, category: 'social' },
    { label: 'General & Labour Tax Credits', amount: -totalCredits, category: 'credit', note: 'Reduces Box 1 tax owed' },
  ];
  if (pension > 0) {
    items.push({ label: 'Pension Contribution', amount: pension, category: 'deduction' });
  }

  const effMarg = input.applyRuling ? raw.marginalRate * 0.7 : raw.marginalRate;

  return buildResult(
    'netherlands',
    gross,
    pension,
    taxable,
    incomeTaxPortion,
    0,
    socialEst,
    0,
    effMarg,
    raw.rows,
    items
  );
}

// 10. Switzerland (2026 Federal + ZH/ZG/GE Canton estimate + AHV/ALV/BVG)
function calcSwitzerland(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.switzerland;
  const pillar3a = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);

  // Social security: AHV/IV/EO (5.3%) + ALV (1.1% up to 148,200) + BVG est (~5.5% on coordinated salary)
  const ahv = gross * 0.053;
  const alv = Math.min(gross, 148200) * 0.011;
  const coordinatedSalary = Math.max(0, Math.min(gross, 88200) - 25725);
  const bvg = coordinatedSalary * 0.065;
  const social = ahv + alv + bvg;

  const taxable = Math.max(0, gross - social - pillar3a - 4600);

  const fedBrackets: TaxBracket[] = [
    { min: 0, max: 18300, rate: 0.0 },
    { min: 18300, max: 32500, rate: 0.0077 },
    { min: 32500, max: 42500, rate: 0.0088 },
    { min: 42500, max: 56900, rate: 0.0264 },
    { min: 56900, max: 74500, rate: 0.0297 },
    { min: 74500, max: 80500, rate: 0.0594 },
    { min: 80500, max: 106800, rate: 0.066 },
    { min: 106800, max: 138400, rate: 0.088 },
    { min: 138400, max: 181400, rate: 0.11 },
    { min: 181400, max: null, rate: 0.115 },
  ];
  const fed = applyBrackets(taxable, fedBrackets);

  const cantonId = input.regionId || 'zh';
  const cantonMultiplier = cantonId === 'zg' ? 0.56 : cantonId === 'ge' ? 1.48 : 1.0;
  const cantonBrackets: TaxBracket[] = [
    { min: 0, max: 12000, rate: 0.02 * cantonMultiplier },
    { min: 12000, max: 30000, rate: 0.06 * cantonMultiplier },
    { min: 30000, max: 60000, rate: 0.105 * cantonMultiplier },
    { min: 60000, max: 100000, rate: 0.135 * cantonMultiplier },
    { min: 100000, max: 180000, rate: 0.165 * cantonMultiplier },
    { min: 180000, max: null, rate: 0.195 * cantonMultiplier },
  ];
  const canton = applyBrackets(taxable, cantonBrackets);
  const cantonLabel =
    cantonId === 'zg' ? 'Zug' : cantonId === 'ge' ? 'Geneva' : 'Zurich';

  const items: TaxLineItem[] = [
    { label: 'Direct Federal Tax', amount: fed.total, category: 'income_tax' },
    { label: `${cantonLabel} Canton & Municipal`, amount: canton.total, category: 'state_tax', note: 'Single, excl. church tax' },
    { label: 'AHV / IV / EO & ALV', amount: ahv + alv, category: 'social', note: '~6.4% statutory' },
    { label: 'BVG Pillar 2 Pension', amount: bvg, category: 'social', note: 'Estimated age-neutral share' },
  ];
  if (pillar3a > 0) {
    items.push({ label: 'Pillar 3a Contribution', amount: pillar3a, category: 'deduction' });
  }

  return buildResult(
    'switzerland',
    gross,
    pillar3a,
    taxable,
    fed.total,
    canton.total,
    social,
    0,
    fed.marginalRate + canton.marginalRate + 0.053 + (gross < 148200 ? 0.011 : 0),
    canton.rows,
    items
  );
}

// 11. Ireland (2027 PAYE + USC + PRSI)
function calcIreland(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const pension = clampDeduction(gross, input.preTaxDeductionPct);
  const taxable = Math.max(0, gross - pension);

  const res = applyBrackets(taxable, [
    { min: 0, max: 44000, rate: 0.2, label: 'Standard Band (20%)' },
    { min: 44000, max: null, rate: 0.4, label: 'Higher Band (40%)' },
  ]);
  const credits = 4000; // Personal €2,000 + Employee €2,000
  const paye = Math.max(0, res.total - credits);

  // USC applies on gross (pension does not reduce USC)
  let usc = 0;
  let uscMarg = 0;
  if (gross > 13000) {
    const u = applyBrackets(gross, [
      { min: 0, max: 12012, rate: 0.005 },
      { min: 12012, max: 27382, rate: 0.02 },
      { min: 27382, max: 70044, rate: 0.03 },
      { min: 70044, max: null, rate: 0.08 },
    ]);
    usc = u.total;
    uscMarg = u.marginalRate;
  }

  // PRSI Class A employee (4.2% above €352/wk ≈ €18,304/yr)
  const prsi = gross > 18304 ? gross * 0.042 : 0;
  const prsiMarg = gross > 18304 ? 0.042 : 0;

  const items: TaxLineItem[] = [
    { label: 'PAYE Income Tax', amount: paye, category: 'income_tax', note: 'After €4,000 personal & employee credits' },
    { label: 'Universal Social Charge (USC)', amount: usc, category: 'surtax', note: 'Exempt below €13,000' },
    { label: 'PRSI (Class A)', amount: prsi, category: 'social', note: '4.2% on gross pay' },
  ];
  if (pension > 0) items.push({ label: 'PRSA / Pension', amount: pension, category: 'deduction' });

  return buildResult('ireland', gross, pension, taxable, paye, 0, prsi, usc, res.marginalRate + uscMarg + prsiMarg, res.rows, items);
}

// 12. Sweden (2027 Municipal + National Tax + Earned-Income Credit)
function calcSweden(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const savings = clampDeduction(gross, input.preTaxDeductionPct);
  const basicAllowance = Math.min(44000, Math.max(16800, gross * 0.08));
  const taxable = Math.max(0, gross - basicAllowance);

  const municipalTax = taxable * 0.306; // Stockholm avg
  const stateThreshold = 643100;
  const stateTax = Math.max(0, taxable - stateThreshold) * 0.2;
  const earnedCredit = Math.min(municipalTax * 0.35, 42000, Math.max(0, gross * 0.068));
  const pensionFee = Math.min(gross, 650400) * 0.07; // fully offset by tax reduction in practice, shown simplified as credit

  const rows: BracketRow[] = [
    { label: 'Municipal Tax (~30.6%)', min: 0, max: stateThreshold, rate: 0.306, taxableAmount: Math.min(taxable, stateThreshold), taxAmount: Math.min(taxable, stateThreshold) * 0.306 },
    { label: 'Municipal + State Tax (50.6%)', min: stateThreshold, max: null, rate: 0.506, taxableAmount: Math.max(0, taxable - stateThreshold), taxAmount: Math.max(0, taxable - stateThreshold) * 0.506 },
  ];

  const items: TaxLineItem[] = [
    { label: 'Municipal Income Tax (~30.6%)', amount: municipalTax, category: 'state_tax', note: 'Stockholm average' },
    { label: 'National State Tax (20%)', amount: stateTax, category: 'income_tax', note: 'Above SEK 643,100 taxable' },
    { label: 'Earned-Income Tax Credit', amount: -earnedCredit, category: 'credit', note: 'Jobbskatteavdrag estimate' },
    { label: 'General Pension Fee (offset)', amount: 0, category: 'social', note: `${Math.round(pensionFee).toLocaleString('en-US')} SEK credited back` },
  ];
  if (savings > 0) items.push({ label: 'Voluntary Savings / ITP', amount: savings, category: 'deduction' });

  return buildResult('sweden', gross, savings, taxable, Math.max(0, stateTax - Math.max(0, earnedCredit - municipalTax)), Math.max(0, municipalTax - Math.min(municipalTax, earnedCredit)), 0, 0, taxable > stateThreshold ? 0.506 : 0.306, rows, items);
}

// 13. Norway (2027 General 22% + Trinnskatt + 7.7% Trygdeavgift)
function calcNorway(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const ips = clampDeduction(gross, input.preTaxDeductionPct);
  const minstefradrag = Math.min(92000, gross * 0.46);
  const personalAllowance = 108550;
  const generalTaxable = Math.max(0, gross - minstefradrag - personalAllowance - ips);
  const generalTax = generalTaxable * 0.22;

  const trinn = applyBrackets(gross, [
    { min: 0, max: 217400, rate: 0.0, label: 'No bracket tax' },
    { min: 217400, max: 306050, rate: 0.017, label: 'Step 1 (1.7%)' },
    { min: 306050, max: 697150, rate: 0.04, label: 'Step 2 (4.0%)' },
    { min: 697150, max: 942400, rate: 0.137, label: 'Step 3 (13.7%)' },
    { min: 942400, max: 1410750, rate: 0.167, label: 'Step 4 (16.7%)' },
    { min: 1410750, max: null, rate: 0.177, label: 'Step 5 (17.7%)' },
  ]);

  const trygde = gross > 99650 ? gross * 0.077 : 0;

  const items: TaxLineItem[] = [
    { label: 'General Income Tax (22%)', amount: generalTax, category: 'income_tax', note: 'After minstefradrag & allowance' },
    { label: 'Bracket Tax (Trinnskatt)', amount: trinn.total, category: 'surtax', note: 'Progressive on gross pay' },
    { label: 'National Insurance (7.7%)', amount: trygde, category: 'social', note: 'Trygdeavgift' },
  ];
  if (ips > 0) items.push({ label: 'IPS / Private Pension', amount: ips, category: 'deduction' });

  return buildResult('norway', gross, ips, generalTaxable, generalTax, 0, trygde, trinn.total, 0.22 + trinn.marginalRate + (gross > 99650 ? 0.077 : 0), trinn.rows, items);
}

// 14. Denmark (2027 AM-bidrag + Bottom + Municipal + Top Tax)
function calcDenmark(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const pension = clampDeduction(gross, input.preTaxDeductionPct);
  const postPension = Math.max(0, gross - pension);

  const amBidrag = postPension * 0.08;
  const afterAM = postPension - amBidrag;
  const empDeduction = Math.min(55600, afterAM * 0.123);
  const personalAllowance = 51600;
  const taxable = Math.max(0, afterAM - personalAllowance);

  const bottomTax = taxable * 0.1201;
  const municipalTax = Math.max(0, taxable - empDeduction) * 0.237; // Copenhagen avg
  const topTax = Math.max(0, afterAM - 611800) * 0.15;

  const rows: BracketRow[] = [
    { label: 'AM-bidrag (Labour Market)', min: 0, max: null, rate: 0.08, taxableAmount: postPension, taxAmount: amBidrag },
    { label: 'Bottom + Municipal (~35.7%)', min: personalAllowance, max: 611800, rate: 0.357, taxableAmount: Math.max(0, Math.min(afterAM, 611800) - personalAllowance), taxAmount: bottomTax + municipalTax },
    { label: 'Top Tax (+15%)', min: 611800, max: null, rate: 0.15, taxableAmount: Math.max(0, afterAM - 611800), taxAmount: topTax },
  ];

  const items: TaxLineItem[] = [
    { label: 'AM-bidrag (8%)', amount: amBidrag, category: 'social', note: 'Deducted before income tax' },
    { label: 'State Bottom Tax (12.01%)', amount: bottomTax, category: 'income_tax' },
    { label: 'Municipal Tax (~23.7%)', amount: municipalTax, category: 'state_tax', note: 'Copenhagen avg less emp. deduction' },
    { label: 'Top Tax (15%)', amount: topTax, category: 'surtax', note: 'Above DKK 611,800 post-AM' },
  ];
  if (pension > 0) items.push({ label: 'Pre-tax Pension', amount: pension, category: 'deduction' });

  const marginal = afterAM > 611800 ? 0.5207 : 0.415;
  return buildResult('denmark', gross, pension, taxable, bottomTax, municipalTax, amBidrag, topTax, marginal, rows, items);
}

// 15. New Zealand (2027 PAYE + ACC Levy + optional KiwiSaver 3%)
function calcNewZealand(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraSavings = clampDeduction(gross, input.preTaxDeductionPct);

  const res = applyBrackets(gross, [
    { min: 0, max: 15600, rate: 0.105 },
    { min: 15600, max: 53500, rate: 0.175 },
    { min: 53500, max: 78100, rate: 0.3 },
    { min: 78100, max: 180000, rate: 0.33 },
    { min: 180000, max: null, rate: 0.39 },
  ]);

  const acc = Math.min(gross, 152790) * 0.0167;
  const kiwiSaver = input.includeSocialToggle ? gross * 0.03 : 0;

  const items: TaxLineItem[] = [
    { label: 'PAYE Income Tax', amount: res.total, category: 'income_tax' },
    { label: 'ACC Earner Levy (1.67%)', amount: acc, category: 'social', note: 'Capped at NZ$152,790' },
  ];
  if (kiwiSaver > 0) items.push({ label: 'KiwiSaver Employee (3%)', amount: kiwiSaver, category: 'social' });
  if (extraSavings > 0) items.push({ label: 'Extra Savings / Super', amount: extraSavings, category: 'deduction' });

  return buildResult('new-zealand', gross, extraSavings, gross, res.total, 0, acc + kiwiSaver, 0, res.marginalRate + (gross < 152790 ? 0.0167 : 0), res.rows, items);
}

// 16. France (2027 Single Filer Barème IR + ~22% Employee Social/CSG-CRDS)
function calcFrance(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const per = clampDeduction(gross, input.preTaxDeductionPct);
  const social = gross * 0.215; // employee social + CSG/CRDS avg
  const netBeforeTax = Math.max(0, gross - social - per);
  const stdDeduction = Math.min(14426, netBeforeTax * 0.1);
  const taxable = Math.max(0, netBeforeTax - stdDeduction);

  const res = applyBrackets(taxable, [
    { min: 0, max: 11497, rate: 0.0, label: '0% band' },
    { min: 11497, max: 29315, rate: 0.11 },
    { min: 29315, max: 83823, rate: 0.3 },
    { min: 83823, max: 180294, rate: 0.41 },
    { min: 180294, max: null, rate: 0.45 },
  ]);

  const items: TaxLineItem[] = [
    { label: 'Income Tax (Barème IR)', amount: res.total, category: 'income_tax', note: 'Single (1 part), after 10% std. deduction' },
    { label: 'Social Contributions & CSG/CRDS', amount: social, category: 'social', note: '~21.5% employee average' },
  ];
  if (per > 0) items.push({ label: 'PER Retirement Plan', amount: per, category: 'deduction' });

  return buildResult('france', gross, per, taxable, res.total, 0, social, 0, Math.min(0.65, 0.215 + res.marginalRate * 0.72), res.rows, items);
}

// 17. Spain (2027 IRPF State+Regional + 6.47% Social Security)
function calcSpain(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.spain;
  const pension = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const social = Math.min(gross, 58900) * 0.0647;
  const empRelief = 2000;
  const personalAllowance = 5550;
  const taxable = Math.max(0, gross - social - empRelief - pension);

  const irpfBrackets: TaxBracket[] = [
    { min: 0, max: 12450, rate: 0.19 },
    { min: 12450, max: 20200, rate: 0.24 },
    { min: 20200, max: 35200, rate: 0.3 },
    { min: 35200, max: 60000, rate: 0.37 },
    { min: 60000, max: 300000, rate: 0.45 },
    { min: 300000, max: null, rate: 0.47 },
  ];
  const raw = applyBrackets(taxable, irpfBrackets);
  const allowanceCredit = applyBrackets(personalAllowance, irpfBrackets).total;
  const irpf = Math.max(0, raw.total - allowanceCredit);

  const items: TaxLineItem[] = [
    { label: 'IRPF Income Tax', amount: irpf, category: 'income_tax', note: 'Combined state + regional est.' },
    { label: 'Social Security (6.47%)', amount: social, category: 'social', note: 'Capped at €58,900 base' },
  ];
  if (pension > 0) items.push({ label: 'Private Pension Plan', amount: pension, category: 'deduction', note: 'Capped at €1,500' });

  return buildResult('spain', gross, pension, taxable, irpf, 0, social, 0, raw.marginalRate + (gross < 58900 ? 0.0647 : 0), raw.rows, items);
}

// 18. Japan (2027 National Tax + 10% Resident Tax + Social Insurance)
function calcJapan(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.japan;
  const ideco = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);

  // Employment income deduction
  let empDed = 550000;
  if (gross <= 1625000) empDed = 550000;
  else if (gross <= 1800000) empDed = gross * 0.4 - 100000;
  else if (gross <= 3600000) empDed = gross * 0.3 + 80000;
  else if (gross <= 6600000) empDed = gross * 0.2 + 440000;
  else if (gross <= 8500000) empDed = gross * 0.1 + 1100000;
  else empDed = 1950000;

  // Social insurance employee share (~14.5% avg with caps on pension/health)
  const pensionSi = Math.min(gross, 7800000) * 0.0915;
  const healthSi = Math.min(gross, 16680000) * 0.05;
  const empSi = gross * 0.006;
  const social = pensionSi + healthSi + empSi;

  const basicNatDed = 480000;
  const taxableNat = Math.max(0, gross - empDed - social - ideco - basicNatDed);
  const natRes = applyBrackets(taxableNat, [
    { min: 0, max: 1950000, rate: 0.05 },
    { min: 1950000, max: 3300000, rate: 0.1 },
    { min: 3300000, max: 6950000, rate: 0.2 },
    { min: 6950000, max: 9000000, rate: 0.23 },
    { min: 9000000, max: 18000000, rate: 0.33 },
    { min: 18000000, max: 40000000, rate: 0.4 },
    { min: 40000000, max: null, rate: 0.45 },
  ]);
  const natTax = natRes.total * 1.021; // incl. 2.1% reconstruction surtax

  const taxableRes = Math.max(0, gross - empDed - social - ideco - 430000);
  const residentTax = taxableRes * 0.1 + 5000;

  const items: TaxLineItem[] = [
    { label: 'National Income Tax', amount: natTax, category: 'income_tax', note: 'Incl. 2.1% reconstruction surtax' },
    { label: 'Local Resident Tax (~10%)', amount: residentTax, category: 'state_tax', note: 'Juminzei (flat 10% + per-capita)' },
    { label: 'Social Insurance (Pension/Health/EI)', amount: social, category: 'social', note: '~14.75% with statutory caps' },
  ];
  if (ideco > 0) items.push({ label: 'iDeCo Contribution', amount: ideco, category: 'deduction' });

  const marginal = natRes.marginalRate * 1.021 + 0.1 + (gross < 7800000 ? 0.1 : 0.02);
  return buildResult('japan', gross, ideco, taxableNat, natTax, residentTax, social, 0, Math.min(0.56, marginal), natRes.rows, items);
}

// 19. South Korea (2027 National PIT + 10% Local + 4 Social Insurances)
function calcSouthKorea(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG['south-korea'];
  const irp = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);

  // 4 major social insurances
  const nps = Math.min(gross, 74040000) * 0.045;
  const healthLtc = gross * 0.0399;
  const ei = gross * 0.009;
  const social = nps + healthLtc + ei;

  // Earned income deduction (statutory approximation)
  let earnedDed = 0;
  if (gross <= 5000000) earnedDed = gross * 0.7;
  else if (gross <= 15000000) earnedDed = 3500000 + (gross - 5000000) * 0.4;
  else if (gross <= 45000000) earnedDed = 7500000 + (gross - 15000000) * 0.15;
  else if (gross <= 100000000) earnedDed = 12000000 + (gross - 45000000) * 0.05;
  else earnedDed = Math.min(20000000, 14750000 + (gross - 100000000) * 0.02);

  const basicDed = 1500000;
  const taxable = Math.max(0, gross - earnedDed - social - basicDed - irp);

  const res = applyBrackets(taxable, [
    { min: 0, max: 14000000, rate: 0.06 },
    { min: 14000000, max: 50000000, rate: 0.15 },
    { min: 50000000, max: 88000000, rate: 0.24 },
    { min: 88000000, max: 150000000, rate: 0.35 },
    { min: 150000000, max: 300000000, rate: 0.38 },
    { min: 300000000, max: 500000000, rate: 0.4 },
    { min: 500000000, max: null, rate: 0.45 },
  ]);

  const localTax = res.total * 0.1;

  const items: TaxLineItem[] = [
    { label: 'National Income Tax', amount: res.total, category: 'income_tax' },
    { label: 'Local Income Tax (10%)', amount: localTax, category: 'state_tax', note: '10% of national tax' },
    { label: 'National Pension (4.5% cap)', amount: nps, category: 'social' },
    { label: 'Health, LTC & Employment Ins.', amount: healthLtc + ei, category: 'social' },
  ];
  if (irp > 0) items.push({ label: 'IRP / Pension Savings', amount: irp, category: 'deduction' });

  return buildResult('south-korea', gross, irp, taxable, res.total, localTax, social, 0, res.marginalRate * 1.1 + 0.049, res.rows, items);
}

// 20. Hong Kong (2027 Salaries Tax: lower of Progressive vs Two-Tier Standard + MPF)
function calcHongKong(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG['hong-kong'];
  const tvc = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const mpf = input.includeSocialToggle ? Math.min(gross * 0.05, 18000) : 0;

  const netIncome = Math.max(0, gross - mpf - tvc);
  const netChargeable = Math.max(0, netIncome - 132000); // Basic allowance

  const prog = applyBrackets(netChargeable, [
    { min: 0, max: 50000, rate: 0.02 },
    { min: 50000, max: 100000, rate: 0.06 },
    { min: 100000, max: 150000, rate: 0.1 },
    { min: 150000, max: 200000, rate: 0.14 },
    { min: 200000, max: null, rate: 0.17 },
  ]);

  // Two-tier standard rate (15% first HK$5M, 16% above)
  const stdTax =
    Math.min(netIncome, 5000000) * 0.15 + Math.max(0, netIncome - 5000000) * 0.16;

  const useStandard = stdTax < prog.total;
  const finalTax = Math.min(prog.total, stdTax);

  const items: TaxLineItem[] = [
    {
      label: useStandard ? 'Salaries Tax (Standard Rate)' : 'Salaries Tax (Progressive)',
      amount: finalTax,
      category: 'income_tax',
      note: useStandard ? '15%/16% cap saved over progressive' : 'After HK$132,000 basic allowance',
    },
  ];
  if (mpf > 0) items.push({ label: 'MPF Employee (5%)', amount: mpf, category: 'social', note: 'Capped at HK$18,000/yr' });
  if (tvc > 0) items.push({ label: 'TVC / Qualifying Annuity', amount: tvc, category: 'deduction' });

  return buildResult(
    'hong-kong',
    gross,
    tvc,
    netChargeable,
    finalTax,
    0,
    mpf,
    0,
    useStandard ? (netIncome > 5000000 ? 0.16 : 0.15) : prog.marginalRate,
    prog.rows,
    items
  );
}

// 21. Qatar (0% Personal Income Tax)
function calcQatar(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const savings = clampDeduction(gross, input.preTaxDeductionPct);
  const rows: BracketRow[] = [{ label: 'All Employment Income', min: 0, max: null, rate: 0, taxableAmount: gross, taxAmount: 0 }];
  const items: TaxLineItem[] = [{ label: 'Personal Income Tax', amount: 0, category: 'income_tax', note: '0% in Qatar' }];
  if (savings > 0) items.push({ label: 'Personal Savings Allocation', amount: savings, category: 'deduction' });
  return buildResult('qatar', gross, savings, gross, 0, 0, 0, 0, 0, rows, items);
}

// 22. Saudi Arabia (0% Personal Income Tax for expats)
function calcSaudiArabia(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const savings = clampDeduction(gross, input.preTaxDeductionPct);
  const rows: BracketRow[] = [{ label: 'All Employment Income', min: 0, max: null, rate: 0, taxableAmount: gross, taxAmount: 0 }];
  const items: TaxLineItem[] = [{ label: 'Personal Income Tax', amount: 0, category: 'income_tax', note: '0% for expats in KSA' }];
  if (savings > 0) items.push({ label: 'Personal Savings Allocation', amount: savings, category: 'deduction' });
  return buildResult('saudi-arabia', gross, savings, gross, 0, 0, 0, 0, 0, rows, items);
}

// 23. Portugal (2027 Mainland IRS + 11% TSU Social Security)
function calcPortugal(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const ppr = clampDeduction(gross, input.preTaxDeductionPct);
  const social = gross * 0.11;
  const specificDed = Math.max(4462, social);
  const taxable = Math.max(0, gross - specificDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 8059, rate: 0.13 },
    { min: 8059, max: 12160, rate: 0.165 },
    { min: 12160, max: 17233, rate: 0.22 },
    { min: 17233, max: 22306, rate: 0.25 },
    { min: 22306, max: 28400, rate: 0.32 },
    { min: 28400, max: 41629, rate: 0.355 },
    { min: 41629, max: 44987, rate: 0.435 },
    { min: 44987, max: 83696, rate: 0.45 },
    { min: 83696, max: null, rate: 0.48 },
  ]);

  const items: TaxLineItem[] = [
    { label: 'IRS Income Tax', amount: res.total, category: 'income_tax', note: 'Mainland single estimate' },
    { label: 'Social Security (TSU 11%)', amount: social, category: 'social' },
  ];
  if (ppr > 0) items.push({ label: 'PPR Savings Plan', amount: ppr, category: 'deduction' });

  return buildResult('portugal', gross, ppr, taxable, res.total, 0, social, 0, Math.min(0.59, res.marginalRate + 0.11), res.rows, items);
}

// 24. Italy (2027 IRPEF 3-tier + Regional/Municipal + 9.19% INPS)
function calcItaly(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const cfg = COUNTRY_BY_SLUG.italy;
  const pension = clampDeduction(gross, input.preTaxDeductionPct, cfg.deductionCap);
  const inps = gross * 0.0919;
  const taxable = Math.max(0, gross - inps - pension);

  const res = applyBrackets(taxable, [
    { min: 0, max: 28000, rate: 0.23, label: 'Bracket 1 (23%)' },
    { min: 28000, max: 50000, rate: 0.35, label: 'Bracket 2 (35%)' },
    { min: 50000, max: null, rate: 0.43, label: 'Bracket 3 (43%)' },
  ]);

  // Employee tax credit estimate (detrazione lavoro dipendente)
  let empCredit = 0;
  if (taxable <= 15000) empCredit = 1955;
  else if (taxable <= 28000) empCredit = 1910 + 1190 * ((28000 - taxable) / 13000);
  else if (taxable <= 50000) empCredit = 1910 * ((50000 - taxable) / 22000);

  const irpef = Math.max(0, res.total - empCredit);
  const regMun = taxable * 0.021; // Milan/Rome avg combined regional + municipal

  const items: TaxLineItem[] = [
    { label: 'IRPEF Income Tax', amount: irpef, category: 'income_tax', note: 'Net of employee tax credit' },
    { label: 'Regional & Municipal Surtax', amount: regMun, category: 'state_tax', note: '~2.1% combined avg' },
    { label: 'INPS Social Contributions', amount: inps, category: 'social', note: '9.19% employee share' },
  ];
  if (pension > 0) items.push({ label: 'Previdenza Complementare', amount: pension, category: 'deduction', note: 'Capped at €5,164' });

  return buildResult('italy', gross, pension, taxable, irpef, regMun, inps, 0, Math.min(0.55, res.marginalRate + 0.021 + 0.0919), res.rows, items);
}

// 25. Poland (2027 UoP: 12%/32% PIT + 13.71% ZUS + 9% NFZ Health)
function calcPoland(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const ppk = clampDeduction(gross, input.preTaxDeductionPct);

  // ZUS social (pension 9.76% + disability 1.5% capped at ~260,190 + sickness 2.45%)
  const pensionDisabBase = Math.min(gross, 260190);
  const zus = pensionDisabBase * 0.1126 + gross * 0.0245;
  const healthBase = Math.max(0, gross - zus);
  const health = healthBase * 0.09;

  const costDed = 3000; // Standard employee cost deduction (PLN 250/mo)
  const taxable = Math.max(0, gross - zus - costDed - ppk);
  const res = applyBrackets(taxable, [
    { min: 0, max: 120000, rate: 0.12, label: 'Standard Rate (12%)' },
    { min: 120000, max: null, rate: 0.32, label: 'Higher Rate (32%)' },
  ]);
  const pit = Math.max(0, res.total - 3600); // PLN 30,000 tax-free allowance * 12%

  const items: TaxLineItem[] = [
    { label: 'PIT Income Tax', amount: pit, category: 'income_tax', note: 'After PLN 30,000 tax-free allowance' },
    { label: 'ZUS Social Contributions', amount: zus, category: 'social', note: '~13.71% with statutory ceiling' },
    { label: 'NFZ Health Insurance (9%)', amount: health, category: 'social', note: 'Non-deductible from PIT' },
  ];
  if (ppk > 0) items.push({ label: 'PPK / IKZE Allocation', amount: ppk, category: 'deduction' });

  return buildResult('poland', gross, ppk, taxable, pit, 0, zus + health, 0, Math.min(0.45, res.marginalRate + 0.09 + (gross < 260190 ? 0.1 : 0.02)), res.rows, items);
}

// 26. Austria (2027 est.: Eco-social progressive PIT + ~18.12% SV social insurance capped)
function calcAustria(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  // Annual Höchstbeitragsgrundlage ceiling estimate (~€90,300 including 14 payments / simplified)
  const svCap = 90300;
  const sv = Math.min(gross, svCap) * 0.1812;
  const taxable = Math.max(0, gross - sv - extraDed);
  const res = applyBrackets(taxable, [
    { min: 0, max: 13541, rate: 0, label: 'Tax-Free Allowance (0%)' },
    { min: 13541, max: 21992, rate: 0.2, label: 'Bracket 2 (20%)' },
    { min: 21992, max: 36458, rate: 0.3, label: 'Bracket 3 (30%)' },
    { min: 36458, max: 70365, rate: 0.4, label: 'Bracket 4 (40%)' },
    { min: 70365, max: 104859, rate: 0.48, label: 'Bracket 5 (48%)' },
    { min: 104859, max: 1000000, rate: 0.5, label: 'Bracket 6 (50%)' },
    { min: 1000000, max: null, rate: 0.55, label: 'Top Rate (55%)' },
  ]);

  const items: TaxLineItem[] = [
    { label: 'Income Tax (Lohnsteuer)', amount: res.total, category: 'income_tax', note: '2027 est. eco-social progressive scale' },
    { label: 'Social Insurance (SV)', amount: sv, category: 'social', note: '~18.12% employee share, capped at €90.3k' },
  ];
  if (extraDed > 0) items.push({ label: 'Additional Deductions', amount: extraDed, category: 'deduction' });

  const marginal = Math.min(0.62, res.marginalRate + (gross < svCap ? 0.1812 * (1 - res.marginalRate) : 0));
  return buildResult('austria', gross, extraDed, taxable, res.total, 0, sv, 0, marginal, res.rows, items);
}

// 27. Belgium (2027 est.: 13.07% ONSS + federal progressive 25%-50% + ~7% municipal tax avg)
function calcBelgium(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  const onss = gross * 0.1307;
  // Standard flat professional expense deduction (30% capped at ~€5,930)
  const profExp = Math.min(Math.max(0, gross - onss) * 0.3, 5930);
  const taxable = Math.max(0, gross - onss - profExp - extraDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 16320, rate: 0.25, label: 'Bracket 1 (25%)' },
    { min: 16320, max: 28800, rate: 0.4, label: 'Bracket 2 (40%)' },
    { min: 28800, max: 49840, rate: 0.45, label: 'Bracket 3 (45%)' },
    { min: 49840, max: null, rate: 0.5, label: 'Top Bracket (50%)' },
  ]);
  const taxFreeCredit = 10910 * 0.25;
  const fedTax = Math.max(0, res.total - taxFreeCredit);
  const municipalTax = fedTax * 0.07;

  const items: TaxLineItem[] = [
    { label: 'Federal Income Tax', amount: fedTax, category: 'income_tax', note: 'After €10,910 tax-free allowance' },
    { label: 'Municipal Tax (~7% avg)', amount: municipalTax, category: 'state_tax', note: 'Surcharge on net federal tax' },
    { label: 'ONSS Social Security (13.07%)', amount: onss, category: 'social' },
  ];
  if (extraDed > 0) items.push({ label: 'Pension / Deductions', amount: extraDed, category: 'deduction' });

  const marginal = Math.min(0.6, 0.1307 + (1 - 0.1307) * res.marginalRate * 1.07);
  return buildResult('belgium', gross, extraDed, taxable, fedTax, municipalTax, onss, 0, marginal, res.rows, items);
}

// 28. Finland (2027 est.: National progressive PIT + ~7.5% municipal avg + ~8.65% pension/social)
function calcFinland(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  // Employee TyEL pension (~7.15%) + unemployment (~0.59%) + health insurance (~0.91% est.)
  const social = gross * 0.0865;
  const workExpDed = Math.min(gross, 750);
  const taxable = Math.max(0, gross - social - workExpDed - extraDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 21200, rate: 0.1264, label: 'Base State Tax (12.64%)' },
    { min: 21200, max: 31500, rate: 0.19, label: 'Bracket 2 (19%)' },
    { min: 31500, max: 52100, rate: 0.3025, label: 'Bracket 3 (30.25%)' },
    { min: 52100, max: 88200, rate: 0.34, label: 'Bracket 4 (34%)' },
    { min: 88200, max: 150000, rate: 0.4175, label: 'Bracket 5 (41.75%)' },
    { min: 150000, max: null, rate: 0.4425, label: 'Top Bracket (44.25%)' },
  ]);
  const earnedIncomeCredit = Math.min(res.total, 3225);
  const stateTax = Math.max(0, res.total - earnedIncomeCredit);
  const municipalTax = Math.max(0, taxable - 6000) * 0.075;

  const items: TaxLineItem[] = [
    { label: 'National Income Tax', amount: stateTax, category: 'income_tax', note: 'After standard earned-income credit est.' },
    { label: 'Municipal Tax (~7.5% avg)', amount: municipalTax, category: 'state_tax', note: 'Helsinki / Tampere average baseline' },
    { label: 'Pension, Health & UI (~8.65%)', amount: social, category: 'social', note: 'TyEL + unemployment + health est.' },
  ];
  if (extraDed > 0) items.push({ label: 'Voluntary Deductions', amount: extraDed, category: 'deduction' });

  const marginal = Math.min(0.6, res.marginalRate + 0.075 + 0.0865 * (1 - res.marginalRate - 0.075));
  return buildResult('finland', gross, extraDed, taxable, stateTax, municipalTax, social, 0, marginal, res.rows, items);
}

// 29. Luxembourg (2027 est.: Class 1 progressive PIT + 7%/9% solidarity + ~12.45% social & dependency)
function calcLuxembourg(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  const socCap = 158000;
  const pensionHealth = Math.min(gross, socCap) * 0.1105; // 8% pension + 3.05% health
  const dependencyAllowance = 7800;
  const dependency = Math.max(0, gross - dependencyAllowance) * 0.014;
  const socialTotal = pensionHealth + dependency;

  const stdDed = 1020; // flat employee + special expense minimum est.
  const taxable = Math.max(0, gross - pensionHealth - stdDed - extraDed);
  const res = applyBrackets(taxable, [
    { min: 0, max: 13230, rate: 0, label: 'Tax-Free (0%)' },
    { min: 13230, max: 20500, rate: 0.1, label: 'Low Band avg (10%)' },
    { min: 20500, max: 30000, rate: 0.2, label: 'Mid Band 1 (20%)' },
    { min: 30000, max: 45000, rate: 0.29, label: 'Mid Band 2 (29%)' },
    { min: 45000, max: 68000, rate: 0.36, label: 'Upper Band (36%)' },
    { min: 68000, max: 112000, rate: 0.39, label: 'Higher Band (39%)' },
    { min: 112000, max: 200000, rate: 0.4, label: 'High Band (40%)' },
    { min: 200000, max: null, rate: 0.42, label: 'Top Band (42%)' },
  ]);
  const solidarityRate = taxable > 150000 ? 0.09 : 0.07;
  const solidarity = res.total * solidarityRate;

  const items: TaxLineItem[] = [
    { label: 'Income Tax (Class 1 est.)', amount: res.total, category: 'income_tax' },
    { label: `Solidarity Surcharge (${Math.round(solidarityRate * 100)}%)`, amount: solidarity, category: 'surtax' },
    { label: 'Pension & Health (11.05%)', amount: pensionHealth, category: 'social', note: 'Capped at statutory ceiling est.' },
    { label: 'Dependency Insurance (1.4%)', amount: dependency, category: 'social' },
  ];
  if (extraDed > 0) items.push({ label: 'Special Deductions', amount: extraDed, category: 'deduction' });

  const marginal = Math.min(0.55, res.marginalRate * (1 + solidarityRate) + 0.014 + (gross < socCap ? 0.1105 * (1 - res.marginalRate) : 0));
  return buildResult('luxembourg', gross, extraDed, taxable, res.total, 0, socialTotal, solidarity, marginal, res.rows, items);
}

// 30. Czechia (2027 est.: 15%/23% PIT - CZK 30,840 credit + 11.6% employee social/health)
function calcCzechia(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  const socialCap = 2234736; // ~48x avg wage cap est.
  const socialIns = Math.min(gross, socialCap) * 0.071; // 6.5% pension + 0.6% sickness
  const healthIns = gross * 0.045;
  const totalSocial = socialIns + healthIns;

  const taxable = Math.max(0, gross - extraDed);
  const higherThreshold = 1676052; // ~36x avg wage
  const res = applyBrackets(taxable, [
    { min: 0, max: higherThreshold, rate: 0.15, label: 'Standard Rate (15%)' },
    { min: higherThreshold, max: null, rate: 0.23, label: 'Higher Rate (23%)' },
  ]);
  const credit = 30840;
  const pit = Math.max(0, res.total - credit);

  const items: TaxLineItem[] = [
    { label: 'Personal Income Tax (15%/23%)', amount: pit, category: 'income_tax', note: 'After CZK 30,840 annual taxpayer credit' },
    { label: 'Social Insurance (7.1%)', amount: socialIns, category: 'social', note: 'Pension + sickness insurance' },
    { label: 'Public Health Insurance (4.5%)', amount: healthIns, category: 'social' },
  ];
  if (extraDed > 0) items.push({ label: 'DIP / Pension Savings', amount: extraDed, category: 'deduction' });

  const marginal = res.marginalRate + 0.045 + (gross < socialCap ? 0.071 : 0);
  return buildResult('czechia', gross, extraDed, taxable, pit, 0, totalSocial, 0, marginal, res.rows, items);
}

// 31. Hungary (2027 est.: Flat 15% SZJA PIT + flat 18.5% TB Social Security)
function calcHungary(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  const taxable = Math.max(0, gross - extraDed);
  const res = applyBrackets(taxable, [
    { min: 0, max: null, rate: 0.15, label: 'Flat PIT / SZJA (15%)' },
  ]);
  const social = gross * 0.185;

  const items: TaxLineItem[] = [
    { label: 'Personal Income Tax (SZJA 15%)', amount: res.total, category: 'income_tax', note: 'Flat statutory rate' },
    { label: 'Social Security (TB 18.5%)', amount: social, category: 'social', note: 'Pension, health & labor market' },
  ];
  if (extraDed > 0) items.push({ label: 'Voluntary Pension / Credit', amount: extraDed, category: 'deduction' });

  return buildResult('hungary', gross, extraDed, taxable, res.total, 0, social, 0, 0.335, res.rows, items);
}

// 32. Israel (2027 est.: Progressive 10%-50% PIT - 2.25 credit points + tiered Bituach Leumi & health)
function calcIsrael(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  const taxable = Math.max(0, gross - extraDed);
  const res = applyBrackets(taxable, [
    { min: 0, max: 84120, rate: 0.1, label: 'Bracket 1 (10%)' },
    { min: 84120, max: 120720, rate: 0.14, label: 'Bracket 2 (14%)' },
    { min: 120720, max: 193800, rate: 0.2, label: 'Bracket 3 (20%)' },
    { min: 193800, max: 269280, rate: 0.31, label: 'Bracket 4 (31%)' },
    { min: 269280, max: 560280, rate: 0.35, label: 'Bracket 5 (35%)' },
    { min: 560280, max: 721560, rate: 0.47, label: 'Bracket 6 (47%)' },
    { min: 721560, max: null, rate: 0.5, label: 'Top + Surtax (50%)' },
  ]);
  // 2.25 standard credit points (~ILS 242/month/point)
  const creditPoints = 2.25 * 242 * 12;
  const pit = Math.max(0, res.total - creditPoints);

  // Bituach Leumi (National Insurance) + Health Insurance: 3.5% on first ~90,264, 12% up to ~607,440
  const blTier1 = Math.min(gross, 90264) * 0.035;
  const blTier2 = Math.max(0, Math.min(gross, 607440) - 90264) * 0.12;
  const social = blTier1 + blTier2;

  const items: TaxLineItem[] = [
    { label: 'Income Tax (Mas Hachnasa)', amount: pit, category: 'income_tax', note: 'After 2.25 resident credit points est.' },
    { label: 'Bituach Leumi & Health Ins.', amount: social, category: 'social', note: '3.5% lower tier / 12% upper tier capped' },
  ];
  if (extraDed > 0) items.push({ label: 'Pension / Study Fund', amount: extraDed, category: 'deduction' });

  const blMarginal = gross <= 90264 ? 0.035 : gross <= 607440 ? 0.12 : 0;
  return buildResult('israel', gross, extraDed, taxable, pit, 0, social, 0, Math.min(0.6, res.marginalRate + blMarginal), res.rows, items);
}

// 33. Taiwan (2027 est.: 5%-40% PIT after exemptions + capped labor/health insurance)
function calcTaiwan(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct, gross * 0.06);

  // Personal exemption NT$97k + standard deduction NT$131k + salary special deduction NT$218k = NT$446k
  const totalExemptions = 446000;
  const taxable = Math.max(0, gross - totalExemptions - extraDed);
  const res = applyBrackets(taxable, [
    { min: 0, max: 590000, rate: 0.05, label: 'Bracket 1 (5%)' },
    { min: 590000, max: 1330000, rate: 0.12, label: 'Bracket 2 (12%)' },
    { min: 1330000, max: 2660000, rate: 0.2, label: 'Bracket 3 (20%)' },
    { min: 2660000, max: 4980000, rate: 0.3, label: 'Bracket 4 (30%)' },
    { min: 4980000, max: null, rate: 0.4, label: 'Top Bracket (40%)' },
  ]);

  // Labor insurance (~2.5% capped around NT$45,800/mo = NT$549,600/yr) + NHI (~1.55% capped)
  const laborIns = Math.min(gross, 549600) * 0.025;
  const nhiIns = Math.min(gross, 3756000) * 0.0155;
  const totalSocial = laborIns + nhiIns;

  const items: TaxLineItem[] = [
    { label: 'Individual Income Tax', amount: res.total, category: 'income_tax', note: 'After NT$446k personal/standard/salary exemptions' },
    { label: 'Labor & Health Insurance (NHI)', amount: totalSocial, category: 'social', note: 'Capped statutory employee shares' },
  ];
  if (extraDed > 0) items.push({ label: 'Voluntary Pension', amount: extraDed, category: 'deduction' });

  const socMarg = (gross < 549600 ? 0.025 : 0) + (gross < 3756000 ? 0.0155 : 0);
  return buildResult('taiwan', gross, extraDed, taxable, res.total, 0, totalSocial, 0, res.marginalRate + socMarg, res.rows, items);
}

// 34. Malaysia (2027 est.: 0%-30% PIT after RM 9,000 relief + optional EPF 11% / SOCSO toggle)
function calcMalaysia(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);
  const includeSoc = input.includeSocialToggle ?? true;

  const epf = includeSoc ? gross * 0.11 : 0;
  const socsoEis = includeSoc ? Math.min(gross, 72000) * 0.007 : 0; // SOCSO + EIS capped ~RM 6,000/mo
  const epfTaxRelief = Math.min(epf, 4000);
  const personalRelief = 9000;
  const taxable = Math.max(0, gross - personalRelief - epfTaxRelief - extraDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 5000, rate: 0, label: 'Band 1 (0%)' },
    { min: 5000, max: 20000, rate: 0.01, label: 'Band 2 (1%)' },
    { min: 20000, max: 35000, rate: 0.03, label: 'Band 3 (3%)' },
    { min: 35000, max: 50000, rate: 0.06, label: 'Band 4 (6%)' },
    { min: 50000, max: 70000, rate: 0.11, label: 'Band 5 (11%)' },
    { min: 70000, max: 100000, rate: 0.19, label: 'Band 6 (19%)' },
    { min: 100000, max: 400000, rate: 0.25, label: 'Band 7 (25%)' },
    { min: 400000, max: 600000, rate: 0.26, label: 'Band 8 (26%)' },
    { min: 600000, max: 2000000, rate: 0.28, label: 'Band 9 (28%)' },
    { min: 2000000, max: null, rate: 0.3, label: 'Top Band (30%)' },
  ]);
  const rebate = taxable <= 35000 ? Math.min(res.total, 400) : 0;
  const pit = Math.max(0, res.total - rebate);

  const items: TaxLineItem[] = [
    { label: 'LHDN Income Tax', amount: pit, category: 'income_tax', note: 'After RM 9,000 personal relief' },
  ];
  if (includeSoc) {
    items.push({ label: 'EPF (KWSP) Employee (11%)', amount: epf, category: 'social', note: 'Up to RM 4,000 tax relief applied' });
    items.push({ label: 'SOCSO & EIS', amount: socsoEis, category: 'social', note: 'Capped statutory monthly wage' });
  }
  if (extraDed > 0) items.push({ label: 'Extra Tax Reliefs', amount: extraDed, category: 'deduction' });

  return buildResult('malaysia', gross, extraDed, taxable, pit, 0, epf + socsoEis, 0, res.marginalRate + (includeSoc ? 0.11 : 0), res.rows, items);
}

// 35. Thailand (2027 est.: 0%-35% PIT after expense/personal allowances + capped SSO)
function calcThailand(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  const expenseDed = Math.min(gross * 0.5, 100000);
  const personalAllowance = 60000;
  const sso = Math.min(gross * 0.05, 9000); // 5% capped at THB 750/mo
  const taxable = Math.max(0, gross - expenseDed - personalAllowance - sso - extraDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 150000, rate: 0, label: 'Exempt Band (0%)' },
    { min: 150000, max: 300000, rate: 0.05, label: 'Band 2 (5%)' },
    { min: 300000, max: 500000, rate: 0.1, label: 'Band 3 (10%)' },
    { min: 500000, max: 750000, rate: 0.15, label: 'Band 4 (15%)' },
    { min: 750000, max: 1000000, rate: 0.2, label: 'Band 5 (20%)' },
    { min: 1000000, max: 2000000, rate: 0.25, label: 'Band 6 (25%)' },
    { min: 2000000, max: 5000000, rate: 0.3, label: 'Band 7 (30%)' },
    { min: 5000000, max: null, rate: 0.35, label: 'Top Band (35%)' },
  ]);

  const items: TaxLineItem[] = [
    { label: 'Personal Income Tax', amount: res.total, category: 'income_tax', note: 'After THB 100k expense + THB 60k personal allowance' },
    { label: 'Social Security (SSO)', amount: sso, category: 'social', note: '5% capped at THB 750/month' },
  ];
  if (extraDed > 0) items.push({ label: 'Provident Fund / RMF / SSF', amount: extraDed, category: 'deduction' });

  return buildResult('thailand', gross, extraDed, taxable, res.total, 0, sso, 0, res.marginalRate, res.rows, items);
}

// 36. Vietnam (2027 est.: 5%-35% PIT after VND 132M personal deduction + capped 10.5% insurance)
function calcVietnam(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  // BHXH (8%) + BHYT (1.5%) capped at 20x statutory base (~VND 561.6M/yr); BHTN (1%) capped higher (~VND 1.19B/yr)
  const bhxhBhytCap = 561600000;
  const bhtnCap = 1190400000;
  const social = Math.min(gross, bhxhBhytCap) * 0.095 + Math.min(gross, bhtnCap) * 0.01;

  const personalDeduction = 132000000; // VND 11M/month
  const taxable = Math.max(0, gross - social - personalDeduction - extraDed);
  const res = applyBrackets(taxable, [
    { min: 0, max: 60000000, rate: 0.05, label: 'Bracket 1 (5%)' },
    { min: 60000000, max: 120000000, rate: 0.1, label: 'Bracket 2 (10%)' },
    { min: 120000000, max: 216000000, rate: 0.15, label: 'Bracket 3 (15%)' },
    { min: 216000000, max: 384000000, rate: 0.2, label: 'Bracket 4 (20%)' },
    { min: 384000000, max: 624000000, rate: 0.25, label: 'Bracket 5 (25%)' },
    { min: 624000000, max: 960000000, rate: 0.3, label: 'Bracket 6 (30%)' },
    { min: 960000000, max: null, rate: 0.35, label: 'Top Bracket (35%)' },
  ]);

  const items: TaxLineItem[] = [
    { label: 'Personal Income Tax (PIT)', amount: res.total, category: 'income_tax', note: 'After VND 132M personal deduction' },
    { label: 'BHXH / BHYT / BHTN (10.5%)', amount: social, category: 'social', note: 'Mandatory insurance up to statutory caps' },
  ];
  if (extraDed > 0) items.push({ label: 'Additional Reliefs', amount: extraDed, category: 'deduction' });

  const socMarg = (gross < bhxhBhytCap ? 0.095 : 0) + (gross < bhtnCap ? 0.01 : 0);
  return buildResult('vietnam', gross, extraDed, taxable, res.total, 0, social, 0, Math.min(0.42, res.marginalRate + socMarg), res.rows, items);
}

// 37. Mexico (2027 est.: Annual progressive ISR 1.92%-35% + ~2.75% IMSS estimate)
function calcMexico(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  const imssCap = 1040000; // ~25 UMA annual est.
  const imss = Math.min(gross, imssCap) * 0.0275;
  const taxable = Math.max(0, gross - extraDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 8952, rate: 0.0192, label: 'Bracket 1 (1.92%)' },
    { min: 8952, max: 75985, rate: 0.064, label: 'Bracket 2 (6.4%)' },
    { min: 75985, max: 133536, rate: 0.1088, label: 'Bracket 3 (10.88%)' },
    { min: 133536, max: 155230, rate: 0.16, label: 'Bracket 4 (16%)' },
    { min: 155230, max: 185853, rate: 0.1792, label: 'Bracket 5 (17.92%)' },
    { min: 185853, max: 374838, rate: 0.2136, label: 'Bracket 6 (21.36%)' },
    { min: 374838, max: 590800, rate: 0.2352, label: 'Bracket 7 (23.52%)' },
    { min: 590800, max: 1127927, rate: 0.3, label: 'Bracket 8 (30%)' },
    { min: 1127927, max: 1503902, rate: 0.32, label: 'Bracket 9 (32%)' },
    { min: 1503902, max: 4511707, rate: 0.34, label: 'Bracket 10 (34%)' },
    { min: 4511707, max: null, rate: 0.35, label: 'Top Bracket (35%)' },
  ]);

  const items: TaxLineItem[] = [
    { label: 'ISR Income Tax', amount: res.total, category: 'income_tax', note: 'Annual progressive SAT schedule est.' },
    { label: 'IMSS Social Security (~2.75%)', amount: imss, category: 'social', note: 'Capped statutory employee contribution' },
  ];
  if (extraDed > 0) items.push({ label: 'Personal Deductions', amount: extraDed, category: 'deduction' });

  return buildResult('mexico', gross, extraDed, taxable, res.total, 0, imss, 0, res.marginalRate + (gross < imssCap ? 0.0275 : 0), res.rows, items);
}

// 38. Brazil (2027 est.: Progressive capped INSS + IRPF 0%-27.5% with simplified deduction option)
function calcBrazil(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct, gross * 0.12);

  // Progressive annual INSS brackets (approx 12x monthly ceiling ~R$97,888)
  const inssRes = applyBrackets(gross, [
    { min: 0, max: 18216, rate: 0.075, label: 'INSS 1' },
    { min: 18216, max: 33520, rate: 0.09, label: 'INSS 2' },
    { min: 33520, max: 50280, rate: 0.12, label: 'INSS 3' },
    { min: 50280, max: 97888, rate: 0.14, label: 'INSS 4' },
  ]);
  const inss = inssRes.total;

  // Choose higher of INSS+extraDed vs simplified deduction (~R$6,777.60/yr est.)
  const deductionUsed = Math.max(inss + extraDed, 6778);
  const taxable = Math.max(0, gross - deductionUsed);
  const res = applyBrackets(taxable, [
    { min: 0, max: 27110, rate: 0, label: 'Exempt Band (0%)' },
    { min: 27110, max: 33920, rate: 0.075, label: 'Bracket 2 (7.5%)' },
    { min: 33920, max: 45013, rate: 0.15, label: 'Bracket 3 (15%)' },
    { min: 45013, max: 55976, rate: 0.225, label: 'Bracket 4 (22.5%)' },
    { min: 55976, max: null, rate: 0.275, label: 'Top Bracket (27.5%)' },
  ]);

  const items: TaxLineItem[] = [
    { label: 'IRPF Income Tax', amount: res.total, category: 'income_tax', note: 'Annualized CLT progressive table est.' },
    { label: 'INSS Social Security', amount: inss, category: 'social', note: 'Progressive 7.5%–14%, capped at ceiling' },
  ];
  if (extraDed > 0) items.push({ label: 'PGBL / Deductions', amount: extraDed, category: 'deduction' });

  const inssMarg = gross < 97888 ? inssRes.marginalRate : 0;
  return buildResult('brazil', gross, extraDed, taxable, res.total, 0, inss, 0, Math.min(0.42, res.marginalRate + inssMarg * (1 - res.marginalRate)), res.rows, items);
}

// 39. South Africa (2027 est.: PAYE 18%-45% - R17,235 primary rebate + capped 1% UIF)
function calcSouthAfrica(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const raDed = clampDeduction(gross, input.preTaxDeductionPct, Math.min(gross * 0.275, 350000));
  const taxable = Math.max(0, gross - raDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 237100, rate: 0.18, label: 'Bracket 1 (18%)' },
    { min: 237100, max: 370500, rate: 0.26, label: 'Bracket 2 (26%)' },
    { min: 370500, max: 512800, rate: 0.31, label: 'Bracket 3 (31%)' },
    { min: 512800, max: 673000, rate: 0.36, label: 'Bracket 4 (36%)' },
    { min: 673000, max: 857900, rate: 0.39, label: 'Bracket 5 (39%)' },
    { min: 857900, max: 1817000, rate: 0.41, label: 'Bracket 6 (41%)' },
    { min: 1817000, max: null, rate: 0.45, label: 'Top Bracket (45%)' },
  ]);
  const primaryRebate = 17235;
  const pit = Math.max(0, res.total - primaryRebate);
  const uif = Math.min(gross * 0.01, 2125.44); // R177.12/mo cap

  const items: TaxLineItem[] = [
    { label: 'PAYE Income Tax', amount: pit, category: 'income_tax', note: 'After R17,235 primary annual rebate' },
    { label: 'UIF Contribution (1%)', amount: uif, category: 'social', note: 'Capped at R177.12/month (R2,125/yr)' },
  ];
  if (raDed > 0) items.push({ label: 'Retirement Annuity (RA)', amount: raDed, category: 'deduction' });

  return buildResult('south-africa', gross, raDed, taxable, pit, 0, uif, 0, res.marginalRate, res.rows, items);
}

// 40. Turkey (2027 est.: 15%-40% wage PIT + capped 15% SGK/UI + min-wage exemption est.)
function calcTurkey(input: TaxCalculationInput): TaxCalculationResult {
  const gross = Math.max(0, input.grossAnnual);
  const extraDed = clampDeduction(gross, input.preTaxDeductionPct);

  // SGK (14%) + unemployment (1%) capped at statutory annual ceiling (~TRY 2.8M est.)
  const sgkCap = 2800000;
  const sgk = Math.min(gross, sgkCap) * 0.15;
  const taxable = Math.max(0, gross - sgk - extraDed);

  const res = applyBrackets(taxable, [
    { min: 0, max: 158000, rate: 0.15, label: 'Bracket 1 (15%)' },
    { min: 158000, max: 330000, rate: 0.2, label: 'Bracket 2 (20%)' },
    { min: 330000, max: 1200000, rate: 0.27, label: 'Bracket 3 (27%)' },
    { min: 1200000, max: 4300000, rate: 0.35, label: 'Bracket 4 (35%)' },
    { min: 4300000, max: null, rate: 0.4, label: 'Top Bracket (40%)' },
  ]);
  // Approximate annual minimum-wage income tax exemption
  const minWageExemption = 45000;
  const pit = Math.max(0, res.total - minWageExemption);

  const items: TaxLineItem[] = [
    { label: 'Income Tax (Gelir Vergisi)', amount: pit, category: 'income_tax', note: 'Includes min-wage exemption est.' },
    { label: 'SGK & Unemployment (15%)', amount: sgk, category: 'social', note: '14% pension/health + 1% UI capped' },
  ];
  if (extraDed > 0) items.push({ label: 'Private Pension / Allowance', amount: extraDed, category: 'deduction' });

  const marg = Math.min(0.5, res.marginalRate + (gross < sgkCap ? 0.15 * (1 - res.marginalRate) : 0));
  return buildResult('turkey', gross, extraDed, taxable, pit, 0, sgk, 0, marg, res.rows, items);
}

export function calculateTax(input: TaxCalculationInput): TaxCalculationResult {
  switch (input.countrySlug) {
    case 'us':
      return calcUS(input);
    case 'uk':
      return calcUK(input);
    case 'canada':
      return calcCanada(input);
    case 'australia':
      return calcAustralia(input);
    case 'germany':
      return calcGermany(input);
    case 'india':
      return calcIndia(input);
    case 'singapore':
      return calcSingapore(input);
    case 'uae':
      return calcUAE(input);
    case 'netherlands':
      return calcNetherlands(input);
    case 'switzerland':
      return calcSwitzerland(input);
    case 'ireland':
      return calcIreland(input);
    case 'sweden':
      return calcSweden(input);
    case 'norway':
      return calcNorway(input);
    case 'denmark':
      return calcDenmark(input);
    case 'new-zealand':
      return calcNewZealand(input);
    case 'france':
      return calcFrance(input);
    case 'spain':
      return calcSpain(input);
    case 'japan':
      return calcJapan(input);
    case 'south-korea':
      return calcSouthKorea(input);
    case 'hong-kong':
      return calcHongKong(input);
    case 'qatar':
      return calcQatar(input);
    case 'saudi-arabia':
      return calcSaudiArabia(input);
    case 'portugal':
      return calcPortugal(input);
    case 'italy':
      return calcItaly(input);
    case 'poland':
      return calcPoland(input);
    case 'austria':
      return calcAustria(input);
    case 'belgium':
      return calcBelgium(input);
    case 'finland':
      return calcFinland(input);
    case 'luxembourg':
      return calcLuxembourg(input);
    case 'czechia':
      return calcCzechia(input);
    case 'hungary':
      return calcHungary(input);
    case 'israel':
      return calcIsrael(input);
    case 'taiwan':
      return calcTaiwan(input);
    case 'malaysia':
      return calcMalaysia(input);
    case 'thailand':
      return calcThailand(input);
    case 'vietnam':
      return calcVietnam(input);
    case 'mexico':
      return calcMexico(input);
    case 'brazil':
      return calcBrazil(input);
    case 'south-africa':
      return calcSouthAfrica(input);
    case 'turkey':
      return calcTurkey(input);
    default:
      return calcUS(input);
  }
}

/**
 * Reverse Salary Calculator (Net -> Gross) using client-side binary search.
 */
export function solveGrossFromNetMonthly(
  targetNetMonthly: number,
  baseInput: Omit<TaxCalculationInput, 'grossAnnual'>
): { requiredGrossAnnual: number; breakdown: TaxCalculationResult } {
  const targetAnnual = Math.max(0, targetNetMonthly) * 12;
  if (targetAnnual <= 0) {
    return {
      requiredGrossAnnual: 0,
      breakdown: calculateTax({ ...baseInput, grossAnnual: 0 }),
    };
  }

  let low = targetAnnual;
  let high = targetAnnual * 2.5 + 50000;

  while (calculateTax({ ...baseInput, grossAnnual: high }).netAnnual < targetAnnual && high < 1e12) {
    high *= 1.8;
  }

  for (let i = 0; i < 48; i++) {
    const mid = (low + high) / 2;
    const net = calculateTax({ ...baseInput, grossAnnual: mid }).netAnnual;
    if (net < targetAnnual) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const requiredGrossAnnual = Math.round(high);
  return {
    requiredGrossAnnual,
    breakdown: calculateTax({ ...baseInput, grossAnnual: requiredGrossAnnual }),
  };
}
