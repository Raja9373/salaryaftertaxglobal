import { CountrySlug } from '../types/tax';

export interface TaxAuthorityRef {
  agency: string;
  acronym: string;
  url: string;
}

/**
 * Official national revenue / tax authority portals for all 40 supported countries.
 * Used as authoritative E-E-A-T references in the calculator sidebar, /methodology,
 * and /editorial-policy.
 */
export const TAX_AUTHORITIES: Record<CountrySlug, TaxAuthorityRef> = {
  us: {
    agency: 'Internal Revenue Service',
    acronym: 'IRS',
    url: 'https://www.irs.gov/',
  },
  uk: {
    agency: 'HM Revenue & Customs',
    acronym: 'HMRC',
    url: 'https://www.gov.uk/government/organisations/hm-revenue-customs',
  },
  canada: {
    agency: 'Canada Revenue Agency',
    acronym: 'CRA',
    url: 'https://www.canada.ca/en/revenue-agency.html',
  },
  australia: {
    agency: 'Australian Taxation Office',
    acronym: 'ATO',
    url: 'https://www.ato.gov.au/',
  },
  germany: {
    agency: 'Federal Ministry of Finance',
    acronym: 'BMF',
    url: 'https://www.bundesfinanzministerium.de/',
  },
  india: {
    agency: 'Income Tax Department of India',
    acronym: 'CBDT',
    url: 'https://www.incometax.gov.in/',
  },
  singapore: {
    agency: 'Inland Revenue Authority of Singapore',
    acronym: 'IRAS',
    url: 'https://www.iras.gov.sg/',
  },
  uae: {
    agency: 'Federal Tax Authority',
    acronym: 'FTA',
    url: 'https://tax.gov.ae/',
  },
  netherlands: {
    agency: 'Belastingdienst',
    acronym: 'BD',
    url: 'https://www.belastingdienst.nl/',
  },
  switzerland: {
    agency: 'Federal Tax Administration',
    acronym: 'ESTV',
    url: 'https://www.estv.admin.ch/',
  },
  ireland: {
    agency: 'Revenue Commissioners',
    acronym: 'Revenue',
    url: 'https://www.revenue.ie/',
  },
  sweden: {
    agency: 'Swedish Tax Agency',
    acronym: 'Skatteverket',
    url: 'https://www.skatteverket.se/',
  },
  norway: {
    agency: 'Norwegian Tax Administration',
    acronym: 'Skatteetaten',
    url: 'https://www.skatteetaten.no/',
  },
  denmark: {
    agency: 'Danish Tax Agency',
    acronym: 'Skattestyrelsen',
    url: 'https://sktst.dk/',
  },
  'new-zealand': {
    agency: 'Inland Revenue Department',
    acronym: 'IRD',
    url: 'https://www.ird.govt.nz/',
  },
  france: {
    agency: 'Direction générale des Finances publiques',
    acronym: 'DGFiP',
    url: 'https://www.impots.gouv.fr/',
  },
  spain: {
    agency: 'Agencia Tributaria',
    acronym: 'AEAT',
    url: 'https://sede.agenciatributaria.gob.es/',
  },
  japan: {
    agency: 'National Tax Agency',
    acronym: 'NTA',
    url: 'https://www.nta.go.jp/',
  },
  'south-korea': {
    agency: 'National Tax Service',
    acronym: 'NTS',
    url: 'https://www.nts.go.kr/',
  },
  'hong-kong': {
    agency: 'Inland Revenue Department',
    acronym: 'IRD HK',
    url: 'https://www.ird.gov.hk/',
  },
  qatar: {
    agency: 'General Tax Authority',
    acronym: 'GTA',
    url: 'https://www.gta.gov.qa/',
  },
  'saudi-arabia': {
    agency: 'Zakat, Tax and Customs Authority',
    acronym: 'ZATCA',
    url: 'https://zatca.gov.sa/',
  },
  portugal: {
    agency: 'Autoridade Tributária e Aduaneira',
    acronym: 'AT',
    url: 'https://www.portaldasfinancas.gov.pt/',
  },
  italy: {
    agency: 'Agenzia delle Entrate',
    acronym: 'AdE',
    url: 'https://www.agenziaentrate.gov.it/',
  },
  poland: {
    agency: 'Ministry of Finance / Krajowa Administracja Skarbowa',
    acronym: 'KAS',
    url: 'https://www.podatki.gov.pl/',
  },
  austria: {
    agency: 'Federal Ministry of Finance Austria',
    acronym: 'BMF AT',
    url: 'https://www.bmf.gv.at/',
  },
  belgium: {
    agency: 'Federal Public Service Finance',
    acronym: 'FPS Finance',
    url: 'https://finance.belgium.be/',
  },
  finland: {
    agency: 'Finnish Tax Administration',
    acronym: 'Vero',
    url: 'https://www.vero.fi/',
  },
  luxembourg: {
    agency: 'Administration des contributions directes',
    acronym: 'ACD',
    url: 'https://impotsdirects.public.lu/',
  },
  czechia: {
    agency: 'Financial Administration of the Czech Republic',
    acronym: 'FS ČR',
    url: 'https://www.financnisprava.cz/',
  },
  hungary: {
    agency: 'National Tax and Customs Administration',
    acronym: 'NAV',
    url: 'https://nav.gov.hu/',
  },
  israel: {
    agency: 'Israel Tax Authority',
    acronym: 'ITA',
    url: 'https://www.gov.il/en/departments/israel_tax_authority',
  },
  taiwan: {
    agency: 'Ministry of Finance (National Taxation Bureaus)',
    acronym: 'MOF TW',
    url: 'https://www.mof.gov.tw/',
  },
  malaysia: {
    agency: 'Inland Revenue Board of Malaysia',
    acronym: 'LHDN',
    url: 'https://www.hasil.gov.my/',
  },
  thailand: {
    agency: 'Revenue Department of Thailand',
    acronym: 'RD TH',
    url: 'https://www.rd.go.th/',
  },
  vietnam: {
    agency: 'General Department of Taxation',
    acronym: 'GDT VN',
    url: 'https://www.gdt.gov.vn/',
  },
  mexico: {
    agency: 'Servicio de Administración Tributaria',
    acronym: 'SAT',
    url: 'https://www.sat.gob.mx/',
  },
  brazil: {
    agency: 'Receita Federal do Brasil',
    acronym: 'RFB',
    url: 'https://www.gov.br/receitafederal/',
  },
  'south-africa': {
    agency: 'South African Revenue Service',
    acronym: 'SARS',
    url: 'https://www.sars.gov.za/',
  },
  turkey: {
    agency: 'Revenue Administration of Turkey',
    acronym: 'GİB',
    url: 'https://www.gib.gov.tr/',
  },
};
