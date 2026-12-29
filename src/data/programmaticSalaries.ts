import rawData from './programmaticSalaries.json';
import { CountrySlug } from '../types/tax';

export interface RegionalRouteConfig {
  slug: string;
  regionId: string;
  name: string;
  cityId: string;
}

export interface RegionalGroup {
  country: CountrySlug;
  regions: RegionalRouteConfig[];
  salaries: number[];
}

export interface CityRouteGroup {
  country: CountrySlug;
  cities: string[];
  salaries: number[];
}

export const PROGRAMMATIC_SALARIES: Record<CountrySlug, number[]> =
  rawData.salariesByCountry as Record<CountrySlug, number[]>;

export const REGIONAL_ROUTE_GROUPS: RegionalGroup[] =
  rawData.regionalRoutes as RegionalGroup[];

export const CITY_ROUTE_GROUPS: CityRouteGroup[] =
  rawData.cityHubRoutes as CityRouteGroup[];

/**
 * Maps URL city slug (e.g. 'delhi-ncr', 'abu-dhabi') to internal PPP city id.
 */
export const CITY_URL_SLUG_TO_ID: Record<string, { cityId: string; name: string }> = {
  london: { cityId: 'london', name: 'London' },
  manchester: { cityId: 'manchester', name: 'Manchester' },
  edinburgh: { cityId: 'edinburgh', name: 'Edinburgh' },
  sydney: { cityId: 'sydney', name: 'Sydney' },
  melbourne: { cityId: 'melbourne', name: 'Melbourne' },
  brisbane: { cityId: 'brisbane', name: 'Brisbane' },
  berlin: { cityId: 'berlin', name: 'Berlin' },
  munich: { cityId: 'munich', name: 'Munich' },
  frankfurt: { cityId: 'frankfurt', name: 'Frankfurt' },
  bengaluru: { cityId: 'bengaluru', name: 'Bengaluru' },
  mumbai: { cityId: 'mumbai', name: 'Mumbai' },
  'delhi-ncr': { cityId: 'delhi_ncr', name: 'Delhi NCR' },
  central: { cityId: 'singapore_central', name: 'Singapore Central' },
  east: { cityId: 'singapore_east', name: 'Singapore East' },
  dubai: { cityId: 'dubai', name: 'Dubai' },
  'abu-dhabi': { cityId: 'abu_dhabi', name: 'Abu Dhabi' },
  amsterdam: { cityId: 'amsterdam', name: 'Amsterdam' },
  rotterdam: { cityId: 'rotterdam', name: 'Rotterdam' },
  eindhoven: { cityId: 'eindhoven', name: 'Eindhoven' },
  dublin: { cityId: 'dublin', name: 'Dublin' },
  cork: { cityId: 'cork', name: 'Cork' },
  stockholm: { cityId: 'stockholm', name: 'Stockholm' },
  gothenburg: { cityId: 'gothenburg', name: 'Gothenburg' },
  oslo: { cityId: 'oslo', name: 'Oslo' },
  bergen: { cityId: 'bergen', name: 'Bergen' },
  copenhagen: { cityId: 'copenhagen', name: 'Copenhagen' },
  aarhus: { cityId: 'aarhus', name: 'Aarhus' },
  auckland: { cityId: 'auckland', name: 'Auckland' },
  wellington: { cityId: 'wellington', name: 'Wellington' },
  paris: { cityId: 'paris', name: 'Paris' },
  lyon: { cityId: 'lyon', name: 'Lyon' },
  madrid: { cityId: 'madrid', name: 'Madrid' },
  barcelona: { cityId: 'barcelona', name: 'Barcelona' },
  tokyo: { cityId: 'tokyo', name: 'Tokyo' },
  osaka: { cityId: 'osaka', name: 'Osaka' },
  seoul: { cityId: 'seoul', name: 'Seoul' },
  busan: { cityId: 'busan', name: 'Busan' },
  'hong-kong-island': { cityId: 'hk_island', name: 'Hong Kong Island' },
  kowloon: { cityId: 'kowloon', name: 'Kowloon' },
  doha: { cityId: 'doha', name: 'Doha' },
  lusail: { cityId: 'lusail', name: 'Lusail' },
  riyadh: { cityId: 'riyadh', name: 'Riyadh' },
  jeddah: { cityId: 'jeddah', name: 'Jeddah' },
  lisbon: { cityId: 'lisbon', name: 'Lisbon' },
  porto: { cityId: 'porto', name: 'Porto' },
  milan: { cityId: 'milan', name: 'Milan' },
  rome: { cityId: 'rome', name: 'Rome' },
  warsaw: { cityId: 'warsaw', name: 'Warsaw' },
  krakow: { cityId: 'krakow', name: 'Krakow' },
  vienna: { cityId: 'vienna', name: 'Vienna' },
  graz: { cityId: 'graz', name: 'Graz' },
  brussels: { cityId: 'brussels', name: 'Brussels' },
  antwerp: { cityId: 'antwerp', name: 'Antwerp' },
  helsinki: { cityId: 'helsinki', name: 'Helsinki' },
  tampere: { cityId: 'tampere', name: 'Tampere' },
  'luxembourg-city': { cityId: 'luxembourg_city', name: 'Luxembourg City' },
  'esch-sur-alzette': { cityId: 'esch_sur_alzette', name: 'Esch-sur-Alzette' },
  prague: { cityId: 'prague', name: 'Prague' },
  brno: { cityId: 'brno', name: 'Brno' },
  budapest: { cityId: 'budapest', name: 'Budapest' },
  debrecen: { cityId: 'debrecen', name: 'Debrecen' },
  'tel-aviv': { cityId: 'tel_aviv', name: 'Tel Aviv' },
  jerusalem: { cityId: 'jerusalem', name: 'Jerusalem' },
  taipei: { cityId: 'taipei', name: 'Taipei' },
  hsinchu: { cityId: 'hsinchu', name: 'Hsinchu' },
  'kuala-lumpur': { cityId: 'kuala_lumpur', name: 'Kuala Lumpur' },
  penang: { cityId: 'penang', name: 'Penang' },
  bangkok: { cityId: 'bangkok', name: 'Bangkok' },
  'chiang-mai': { cityId: 'chiang_mai', name: 'Chiang Mai' },
  'ho-chi-minh-city': { cityId: 'ho_chi_minh_city', name: 'Ho Chi Minh City' },
  hanoi: { cityId: 'hanoi', name: 'Hanoi' },
  'mexico-city': { cityId: 'mexico_city', name: 'Mexico City' },
  guadalajara: { cityId: 'guadalajara', name: 'Guadalajara' },
  'sao-paulo': { cityId: 'sao_paulo', name: 'Sao Paulo' },
  'rio-de-janeiro': { cityId: 'rio_de_janeiro', name: 'Rio de Janeiro' },
  johannesburg: { cityId: 'johannesburg', name: 'Johannesburg' },
  'cape-town': { cityId: 'cape_town', name: 'Cape Town' },
  istanbul: { cityId: 'istanbul', name: 'Istanbul' },
  ankara: { cityId: 'ankara', name: 'Ankara' },
};

export function findRegionRoute(
  countrySlug: CountrySlug,
  subSlug: string
): RegionalRouteConfig | undefined {
  const group = REGIONAL_ROUTE_GROUPS.find((g) => g.country === countrySlug);
  if (!group) return undefined;
  return group.regions.find((r) => r.slug === subSlug.toLowerCase());
}

export function findCityRoute(
  countrySlug: CountrySlug,
  subSlug: string
): { cityId: string; name: string; slug: string } | undefined {
  const group = CITY_ROUTE_GROUPS.find((g) => g.country === countrySlug);
  if (!group) return undefined;
  const clean = subSlug.toLowerCase();
  if (!group.cities.includes(clean)) return undefined;
  const mapped = CITY_URL_SLUG_TO_ID[clean];
  if (!mapped) return undefined;
  return { ...mapped, slug: clean };
}

/**
 * Returns up to 3 nearby lower and 3 nearby higher salary tiers for internal ladder linking.
 */
export function getNearbySalaries(
  countrySlug: CountrySlug,
  currentAmount: number,
  regionSlug?: string
): { lower: number[]; higher: number[]; baseList: number[] } {
  let list = PROGRAMMATIC_SALARIES[countrySlug] || [];
  if (regionSlug) {
    const group = REGIONAL_ROUTE_GROUPS.find((g) => g.country === countrySlug);
    if (group && group.regions.some((r) => r.slug === regionSlug)) {
      list = group.salaries;
    } else {
      const cityGroup = CITY_ROUTE_GROUPS.find((g) => g.country === countrySlug);
      if (cityGroup && cityGroup.cities.includes(regionSlug)) {
        list = cityGroup.salaries;
      }
    }
  }

  const lower = list.filter((s) => s < currentAmount).slice(-3);
  const higher = list.filter((s) => s > currentAmount).slice(0, 3);
  return { lower, higher, baseList: list };
}

export function getTotalProgrammaticRouteCount(): number {
  const base = 3; // /, /compare, /reverse-calculator
  const hubs = Object.keys(PROGRAMMATIC_SALARIES).length;
  const countrySalaries = Object.values(PROGRAMMATIC_SALARIES).reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  const regional = REGIONAL_ROUTE_GROUPS.reduce(
    (sum, g) => sum + g.regions.length * g.salaries.length,
    0
  );
  const cities = CITY_ROUTE_GROUPS.reduce(
    (sum, g) => sum + g.cities.length * g.salaries.length,
    0
  );
  return base + hubs + countrySalaries + regional + cities;
}
