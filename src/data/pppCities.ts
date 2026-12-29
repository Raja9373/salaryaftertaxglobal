import { CityLivingCost, CountrySlug } from '../types/tax';

/**
 * Baseline monthly living cost estimates (2026) in local currency for a single
 * working professional renting a 1-bedroom apartment in or near the city center.
 * PPP index is relative to New York City = 100.
 */
export const PPP_CITIES: CityLivingCost[] = [
  // United States (USD)
  {
    id: 'nyc',
    countrySlug: 'us',
    name: 'New York City',
    rent1BR: 3650,
    utilitiesInternet: 220,
    groceries: 550,
    transport: 132,
    pppIndexVsNYC: 100,
    note: 'Baseline index city (Manhattan / inner boroughs average)',
  },
  {
    id: 'sf',
    countrySlug: 'us',
    name: 'San Francisco',
    rent1BR: 3300,
    utilitiesInternet: 210,
    groceries: 520,
    transport: 100,
    pppIndexVsNYC: 92,
    note: 'Tech hub with high rent, walkable transit core',
  },
  {
    id: 'austin',
    countrySlug: 'us',
    name: 'Austin',
    rent1BR: 1750,
    utilitiesInternet: 185,
    groceries: 420,
    transport: 210,
    pppIndexVsNYC: 62,
    note: 'No state income tax; modest car/transit budget included',
  },

  // United Kingdom (GBP)
  {
    id: 'london',
    countrySlug: 'uk',
    name: 'London',
    rent1BR: 1950,
    utilitiesInternet: 210,
    groceries: 340,
    transport: 165,
    pppIndexVsNYC: 77,
    note: 'Zones 2–3 average with monthly TfL travel pass',
  },
  {
    id: 'manchester',
    countrySlug: 'uk',
    name: 'Manchester',
    rent1BR: 1120,
    utilitiesInternet: 175,
    groceries: 290,
    transport: 85,
    pppIndexVsNYC: 53,
    note: 'Strong regional tech & finance hub',
  },
  {
    id: 'edinburgh',
    countrySlug: 'uk',
    name: 'Edinburgh',
    rent1BR: 1220,
    utilitiesInternet: 185,
    groceries: 300,
    transport: 68,
    pppIndexVsNYC: 55,
    note: 'Compact center with lower transit costs',
  },

  // Canada (CAD)
  {
    id: 'toronto',
    countrySlug: 'canada',
    name: 'Toronto',
    rent1BR: 2350,
    utilitiesInternet: 185,
    groceries: 440,
    transport: 156,
    pppIndexVsNYC: 64,
    note: 'Downtown/midtown 1BR with TTC monthly pass',
  },
  {
    id: 'vancouver',
    countrySlug: 'canada',
    name: 'Vancouver',
    rent1BR: 2550,
    utilitiesInternet: 170,
    groceries: 450,
    transport: 110,
    pppIndexVsNYC: 67,
    note: 'High housing demand, strong public transit',
  },
  {
    id: 'ottawa',
    countrySlug: 'canada',
    name: 'Ottawa',
    rent1BR: 1900,
    utilitiesInternet: 175,
    groceries: 410,
    transport: 128,
    pppIndexVsNYC: 54,
    note: 'Balanced cost profile for Ontario professionals',
  },

  // Australia (AUD)
  {
    id: 'sydney',
    countrySlug: 'australia',
    name: 'Sydney',
    rent1BR: 2950,
    utilitiesInternet: 240,
    groceries: 520,
    transport: 180,
    pppIndexVsNYC: 71,
    note: 'Inner suburbs rent; Opal cap transit estimate',
  },
  {
    id: 'melbourne',
    countrySlug: 'australia',
    name: 'Melbourne',
    rent1BR: 2350,
    utilitiesInternet: 230,
    groceries: 490,
    transport: 170,
    pppIndexVsNYC: 62,
    note: 'Lower rent than Sydney with free tram zone',
  },
  {
    id: 'brisbane',
    countrySlug: 'australia',
    name: 'Brisbane',
    rent1BR: 2150,
    utilitiesInternet: 225,
    groceries: 470,
    transport: 110,
    pppIndexVsNYC: 56,
    note: 'Fast-growing hub with subsidized transit fares',
  },

  // Germany (EUR)
  {
    id: 'berlin',
    countrySlug: 'germany',
    name: 'Berlin',
    rent1BR: 1320,
    utilitiesInternet: 245,
    groceries: 340,
    transport: 58,
    pppIndexVsNYC: 58,
    note: 'Includes Deutschlandticket nationwide transit pass',
  },
  {
    id: 'munich',
    countrySlug: 'germany',
    name: 'Munich',
    rent1BR: 1720,
    utilitiesInternet: 260,
    groceries: 365,
    transport: 58,
    pppIndexVsNYC: 69,
    note: 'Highest rent city in Germany; high tech salaries',
  },
  {
    id: 'frankfurt',
    countrySlug: 'germany',
    name: 'Frankfurt',
    rent1BR: 1450,
    utilitiesInternet: 250,
    groceries: 350,
    transport: 58,
    pppIndexVsNYC: 61,
    note: 'Major European banking and finance center',
  },

  // India (INR)
  {
    id: 'bengaluru',
    countrySlug: 'india',
    name: 'Bengaluru',
    rent1BR: 28000,
    utilitiesInternet: 4200,
    groceries: 11500,
    transport: 4500,
    pppIndexVsNYC: 22,
    note: 'Prime IT corridors (Indiranagar / Koramangala / HSR)',
  },
  {
    id: 'mumbai',
    countrySlug: 'india',
    name: 'Mumbai',
    rent1BR: 42000,
    utilitiesInternet: 4800,
    groceries: 12500,
    transport: 4000,
    pppIndexVsNYC: 26,
    note: 'Suburban/central 1BR near finance and media hubs',
  },
  {
    id: 'delhi_ncr',
    countrySlug: 'india',
    name: 'Delhi NCR (Gurugram)',
    rent1BR: 26000,
    utilitiesInternet: 4500,
    groceries: 10500,
    transport: 5000,
    pppIndexVsNYC: 21,
    note: 'Modern apartment near Metro & Cyber City',
  },

  // Singapore (SGD)
  {
    id: 'singapore_central',
    countrySlug: 'singapore',
    name: 'Singapore (Central)',
    rent1BR: 3250,
    utilitiesInternet: 220,
    groceries: 490,
    transport: 128,
    pppIndexVsNYC: 79,
    note: 'City fringe condo/HDB studio with MRT pass',
  },
  {
    id: 'singapore_east',
    countrySlug: 'singapore',
    name: 'Singapore (East / Tampines)',
    rent1BR: 2550,
    utilitiesInternet: 200,
    groceries: 450,
    transport: 128,
    pppIndexVsNYC: 69,
    note: 'Popular residential zone near Changi Business Park',
  },

  // UAE (AED)
  {
    id: 'dubai',
    countrySlug: 'uae',
    name: 'Dubai',
    rent1BR: 6900,
    utilitiesInternet: 950,
    groceries: 1650,
    transport: 550,
    pppIndexVsNYC: 61,
    note: '0% income tax; DEWA & cooling utilities included',
  },
  {
    id: 'abu_dhabi',
    countrySlug: 'uae',
    name: 'Abu Dhabi',
    rent1BR: 5600,
    utilitiesInternet: 820,
    groceries: 1500,
    transport: 480,
    pppIndexVsNYC: 54,
    note: 'Lower housing cost than Dubai for similar roles',
  },

  // Netherlands (EUR)
  {
    id: 'amsterdam',
    countrySlug: 'netherlands',
    name: 'Amsterdam',
    rent1BR: 1950,
    utilitiesInternet: 230,
    groceries: 360,
    transport: 95,
    pppIndexVsNYC: 72,
    note: 'Competitive rental market; cycling cuts transit cost',
  },
  {
    id: 'rotterdam',
    countrySlug: 'netherlands',
    name: 'Rotterdam',
    rent1BR: 1480,
    utilitiesInternet: 215,
    groceries: 340,
    transport: 88,
    pppIndexVsNYC: 60,
    note: 'More spacious housing at lower monthly rent',
  },
  {
    id: 'eindhoven',
    countrySlug: 'netherlands',
    name: 'Eindhoven',
    rent1BR: 1350,
    utilitiesInternet: 210,
    groceries: 330,
    transport: 80,
    pppIndexVsNYC: 56,
    note: 'Semiconductor & engineering talent center',
  },

  // Switzerland (CHF)
  {
    id: 'zurich',
    countrySlug: 'switzerland',
    name: 'Zurich',
    rent1BR: 2450,
    utilitiesInternet: 220,
    groceries: 620,
    transport: 85,
    pppIndexVsNYC: 96,
    note: 'High purchasing power despite elevated local prices',
  },
  {
    id: 'geneva',
    countrySlug: 'switzerland',
    name: 'Geneva',
    rent1BR: 2380,
    utilitiesInternet: 215,
    groceries: 610,
    transport: 70,
    pppIndexVsNYC: 94,
    note: 'International organizations & private banking hub',
  },
  {
    id: 'zug',
    countrySlug: 'switzerland',
    name: 'Zug',
    rent1BR: 2300,
    utilitiesInternet: 205,
    groceries: 590,
    transport: 80,
    pppIndexVsNYC: 91,
    note: 'One of Switzerland’s lowest cantonal tax rates',
  },

  // Ireland (EUR)
  { id: 'dublin', countrySlug: 'ireland', name: 'Dublin', rent1BR: 2150, utilitiesInternet: 215, groceries: 390, transport: 120, pppIndexVsNYC: 74, note: 'Major EU tech & pharma headquarters hub' },
  { id: 'cork', countrySlug: 'ireland', name: 'Cork', rent1BR: 1580, utilitiesInternet: 195, groceries: 360, transport: 85, pppIndexVsNYC: 58, note: 'Lower rent alternative with strong life-science jobs' },

  // Sweden (SEK)
  { id: 'stockholm', countrySlug: 'sweden', name: 'Stockholm', rent1BR: 15200, utilitiesInternet: 1250, groceries: 3900, transport: 1020, pppIndexVsNYC: 56, note: 'Includes SL monthly transit pass' },
  { id: 'gothenburg', countrySlug: 'sweden', name: 'Gothenburg', rent1BR: 11800, utilitiesInternet: 1150, groceries: 3650, transport: 840, pppIndexVsNYC: 48, note: 'Automotive & engineering center on west coast' },

  // Norway (NOK)
  { id: 'oslo', countrySlug: 'norway', name: 'Oslo', rent1BR: 15800, utilitiesInternet: 1650, groceries: 4800, transport: 897, pppIndexVsNYC: 66, note: 'High salaries paired with Ruter transit network' },
  { id: 'bergen', countrySlug: 'norway', name: 'Bergen', rent1BR: 12400, utilitiesInternet: 1450, groceries: 4450, transport: 810, pppIndexVsNYC: 56, note: 'Energy & maritime hub with lower housing cost' },

  // Denmark (DKK)
  { id: 'copenhagen', countrySlug: 'denmark', name: 'Copenhagen', rent1BR: 12800, utilitiesInternet: 1350, groceries: 3100, transport: 680, pppIndexVsNYC: 68, note: 'Bike-friendly capital with strong public services' },
  { id: 'aarhus', countrySlug: 'denmark', name: 'Aarhus', rent1BR: 9200, utilitiesInternet: 1180, groceries: 2850, transport: 520, pppIndexVsNYC: 53, note: 'Denmark’s second city and growing tech center' },

  // New Zealand (NZD)
  { id: 'auckland', countrySlug: 'new-zealand', name: 'Auckland', rent1BR: 2350, utilitiesInternet: 225, groceries: 560, transport: 215, pppIndexVsNYC: 55, note: 'Largest NZ job market; inner-city apartment avg' },
  { id: 'wellington', countrySlug: 'new-zealand', name: 'Wellington', rent1BR: 2150, utilitiesInternet: 220, groceries: 540, transport: 165, pppIndexVsNYC: 52, note: 'Compact capital with walkable downtown core' },

  // France (EUR)
  { id: 'paris', countrySlug: 'france', name: 'Paris', rent1BR: 1480, utilitiesInternet: 195, groceries: 390, transport: 88, pppIndexVsNYC: 66, note: 'Intra-muros 1BR with subsidized Navigo pass' },
  { id: 'lyon', countrySlug: 'france', name: 'Lyon', rent1BR: 950, utilitiesInternet: 170, groceries: 340, transport: 72, pppIndexVsNYC: 48, note: 'Strong quality-of-life ratio outside Paris' },

  // Spain (EUR)
  { id: 'madrid', countrySlug: 'spain', name: 'Madrid', rent1BR: 1320, utilitiesInternet: 165, groceries: 310, transport: 55, pppIndexVsNYC: 48, note: 'Vibrant capital with affordable transit pass' },
  { id: 'barcelona', countrySlug: 'spain', name: 'Barcelona', rent1BR: 1380, utilitiesInternet: 168, groceries: 315, transport: 52, pppIndexVsNYC: 49, note: 'International tech & startup hub on the coast' },

  // Japan (JPY)
  { id: 'tokyo', countrySlug: 'japan', name: 'Tokyo', rent1BR: 145000, utilitiesInternet: 18500, groceries: 48000, transport: 12000, pppIndexVsNYC: 49, note: '23 wards central-fringe 1LDK/1K average' },
  { id: 'osaka', countrySlug: 'japan', name: 'Osaka', rent1BR: 98000, utilitiesInternet: 16500, groceries: 42000, transport: 10500, pppIndexVsNYC: 38, note: 'Major commercial hub with much lower rent' },

  // South Korea (KRW)
  { id: 'seoul', countrySlug: 'south-korea', name: 'Seoul', rent1BR: 1250000, utilitiesInternet: 180000, groceries: 480000, transport: 65000, pppIndexVsNYC: 46, note: 'Wolse monthly rent est.; Climate Card transit' },
  { id: 'busan', countrySlug: 'south-korea', name: 'Busan', rent1BR: 780000, utilitiesInternet: 155000, groceries: 420000, transport: 58000, pppIndexVsNYC: 35, note: 'Port & coastal hub with lower living costs' },

  // Hong Kong (HKD)
  { id: 'hk_island', countrySlug: 'hong-kong', name: 'Hong Kong Island', rent1BR: 19500, utilitiesInternet: 1450, groceries: 4200, transport: 650, pppIndexVsNYC: 74, note: 'Central/Wan Chai/Quarry Bay compact studio/1BR' },
  { id: 'kowloon', countrySlug: 'hong-kong', name: 'Kowloon', rent1BR: 15500, utilitiesInternet: 1350, groceries: 3900, transport: 600, pppIndexVsNYC: 63, note: 'Lower rent than HK Island with quick MTR access' },

  // Qatar (QAR)
  { id: 'doha', countrySlug: 'qatar', name: 'Doha', rent1BR: 6400, utilitiesInternet: 620, groceries: 1500, transport: 450, pppIndexVsNYC: 56, note: '0% income tax; West Bay / Pearl expat avg' },
  { id: 'lusail', countrySlug: 'qatar', name: 'Lusail', rent1BR: 5500, utilitiesInternet: 580, groceries: 1450, transport: 420, pppIndexVsNYC: 50, note: 'Modern planned waterfront city north of Doha' },

  // Saudi Arabia (SAR)
  { id: 'riyadh', countrySlug: 'saudi-arabia', name: 'Riyadh', rent1BR: 4800, utilitiesInternet: 620, groceries: 1450, transport: 550, pppIndexVsNYC: 46, note: '0% personal income tax; KAFD/Olaya avg' },
  { id: 'jeddah', countrySlug: 'saudi-arabia', name: 'Jeddah', rent1BR: 3800, utilitiesInternet: 580, groceries: 1380, transport: 500, pppIndexVsNYC: 40, note: 'Red Sea commercial hub with lower housing cost' },

  // Portugal (EUR)
  { id: 'lisbon', countrySlug: 'portugal', name: 'Lisbon', rent1BR: 1350, utilitiesInternet: 145, groceries: 295, transport: 40, pppIndexVsNYC: 46, note: 'Popular remote-work & European startup base' },
  { id: 'porto', countrySlug: 'portugal', name: 'Porto', rent1BR: 1020, utilitiesInternet: 135, groceries: 270, transport: 40, pppIndexVsNYC: 38, note: 'Lower rent northern tech and culture hub' },

  // Italy (EUR)
  { id: 'milan', countrySlug: 'italy', name: 'Milan', rent1BR: 1450, utilitiesInternet: 190, groceries: 350, transport: 39, pppIndexVsNYC: 53, note: 'Finance, design, and multinational headquarters' },
  { id: 'rome', countrySlug: 'italy', name: 'Rome', rent1BR: 1180, utilitiesInternet: 175, groceries: 330, transport: 35, pppIndexVsNYC: 46, note: 'Public sector, tourism, and media capital' },

  // Poland (PLN)
  { id: 'warsaw', countrySlug: 'poland', name: 'Warsaw', rent1BR: 4400, utilitiesInternet: 950, groceries: 1350, transport: 110, pppIndexVsNYC: 38, note: 'Central Europe finance & engineering hub' },
  { id: 'krakow', countrySlug: 'poland', name: 'Krakow', rent1BR: 3650, utilitiesInternet: 880, groceries: 1250, transport: 90, pppIndexVsNYC: 33, note: 'Major R&D and IT services destination' },
];

export function getCitiesByCountry(countrySlug: CountrySlug): CityLivingCost[] {
  return PPP_CITIES.filter((c) => c.countrySlug === countrySlug);
}

export function getCityById(cityId: string | undefined, fallbackCountry?: CountrySlug): CityLivingCost {
  if (cityId) {
    const match = PPP_CITIES.find((c) => c.id === cityId);
    if (match) return match;
  }
  if (fallbackCountry) {
    const countryMatch = PPP_CITIES.find((c) => c.countrySlug === fallbackCountry);
    if (countryMatch) return countryMatch;
  }
  return PPP_CITIES[0];
}

export function getMonthlyLivingTotal(city: CityLivingCost): number {
  return city.rent1BR + city.utilitiesInternet + city.groceries + city.transport;
}
