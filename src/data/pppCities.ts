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

  // Austria (EUR)
  { id: 'vienna', countrySlug: 'austria', name: 'Vienna', rent1BR: 1180, utilitiesInternet: 220, groceries: 370, transport: 31, pppIndexVsNYC: 52, note: 'High quality of life; €365 annual transit pass' },
  { id: 'graz', countrySlug: 'austria', name: 'Graz', rent1BR: 860, utilitiesInternet: 205, groceries: 345, transport: 60, pppIndexVsNYC: 42, note: 'Lower-rent university & engineering city' },

  // Belgium (EUR)
  { id: 'brussels', countrySlug: 'belgium', name: 'Brussels', rent1BR: 1250, utilitiesInternet: 210, groceries: 380, transport: 52, pppIndexVsNYC: 54, note: 'EU headquarters & multinational hub' },
  { id: 'antwerp', countrySlug: 'belgium', name: 'Antwerp', rent1BR: 1050, utilitiesInternet: 195, groceries: 365, transport: 49, pppIndexVsNYC: 48, note: 'Port, logistics, and design center' },

  // Finland (EUR)
  { id: 'helsinki', countrySlug: 'finland', name: 'Helsinki', rent1BR: 1260, utilitiesInternet: 165, groceries: 390, transport: 71, pppIndexVsNYC: 54, note: 'Nordic tech & gaming capital with reliable transit' },
  { id: 'tampere', countrySlug: 'finland', name: 'Tampere', rent1BR: 920, utilitiesInternet: 150, groceries: 360, transport: 60, pppIndexVsNYC: 43, note: 'Growing inland tech & university city' },

  // Luxembourg (EUR)
  { id: 'luxembourg_city', countrySlug: 'luxembourg', name: 'Luxembourg City', rent1BR: 1950, utilitiesInternet: 245, groceries: 450, transport: 0, pppIndexVsNYC: 71, note: 'Free nationwide public transport; high rent baseline' },
  { id: 'esch_sur_alzette', countrySlug: 'luxembourg', name: 'Esch-sur-Alzette', rent1BR: 1450, utilitiesInternet: 230, groceries: 430, transport: 0, pppIndexVsNYC: 59, note: 'University/Belval hub; free national transit' },

  // Czechia (CZK)
  { id: 'prague', countrySlug: 'czechia', name: 'Prague', rent1BR: 24500, utilitiesInternet: 5500, groceries: 8200, transport: 550, pppIndexVsNYC: 42, note: 'Central Europe tech hub with low-cost transit' },
  { id: 'brno', countrySlug: 'czechia', name: 'Brno', rent1BR: 18500, utilitiesInternet: 4900, groceries: 7500, transport: 550, pppIndexVsNYC: 35, note: 'Major software engineering & university hub' },

  // Hungary (HUF)
  { id: 'budapest', countrySlug: 'hungary', name: 'Budapest', rent1BR: 255000, utilitiesInternet: 62000, groceries: 105000, transport: 9500, pppIndexVsNYC: 34, note: 'Central European capital with strong expat appeal' },
  { id: 'debrecen', countrySlug: 'hungary', name: 'Debrecen', rent1BR: 175000, utilitiesInternet: 54000, groceries: 95000, transport: 8000, pppIndexVsNYC: 27, note: 'Expanding manufacturing & university hub' },

  // Israel (ILS)
  { id: 'tel_aviv', countrySlug: 'israel', name: 'Tel Aviv', rent1BR: 6900, utilitiesInternet: 880, groceries: 1850, transport: 230, pppIndexVsNYC: 69, note: 'High-salary startup capital; premium central rents' },
  { id: 'jerusalem', countrySlug: 'israel', name: 'Jerusalem', rent1BR: 5100, utilitiesInternet: 820, groceries: 1720, transport: 230, pppIndexVsNYC: 56, note: 'Lower rent than Tel Aviv with biotech/public sectors' },

  // Taiwan (TWD)
  { id: 'taipei', countrySlug: 'taiwan', name: 'Taipei', rent1BR: 24000, utilitiesInternet: 3200, groceries: 10500, transport: 1200, pppIndexVsNYC: 35, note: 'Efficient MRT transit; affordable dining & groceries' },
  { id: 'hsinchu', countrySlug: 'taiwan', name: 'Hsinchu', rent1BR: 17500, utilitiesInternet: 2900, groceries: 9800, transport: 1000, pppIndexVsNYC: 29, note: 'Semiconductor science park hub south of Taipei' },

  // Malaysia (MYR)
  { id: 'kuala_lumpur', countrySlug: 'malaysia', name: 'Kuala Lumpur', rent1BR: 2600, utilitiesInternet: 450, groceries: 1100, transport: 200, pppIndexVsNYC: 27, note: 'High-rise condo living with very low everyday costs' },
  { id: 'penang', countrySlug: 'malaysia', name: 'Penang', rent1BR: 1850, utilitiesInternet: 400, groceries: 980, transport: 180, pppIndexVsNYC: 23, note: 'Island tech/manufacturing hub popular with expats' },

  // Thailand (THB)
  { id: 'bangkok', countrySlug: 'thailand', name: 'Bangkok', rent1BR: 21000, utilitiesInternet: 3800, groceries: 9500, transport: 1600, pppIndexVsNYC: 28, note: 'Condo along BTS/MRT line; affordable local food' },
  { id: 'chiang_mai', countrySlug: 'thailand', name: 'Chiang Mai', rent1BR: 11500, utilitiesInternet: 2900, groceries: 7500, transport: 1200, pppIndexVsNYC: 20, note: 'Top remote-worker hub with low monthly rent' },

  // Vietnam (VND)
  { id: 'ho_chi_minh_city', countrySlug: 'vietnam', name: 'Ho Chi Minh City', rent1BR: 13500000, utilitiesInternet: 2200000, groceries: 5500000, transport: 800000, pppIndexVsNYC: 22, note: 'Fast-growing tech & finance hub; District 1/2/3 avg' },
  { id: 'hanoi', countrySlug: 'vietnam', name: 'Hanoi', rent1BR: 11000000, utilitiesInternet: 2000000, groceries: 5000000, transport: 750000, pppIndexVsNYC: 20, note: 'Capital city with Tay Ho expat & tech ecosystem' },

  // Mexico (MXN)
  { id: 'mexico_city', countrySlug: 'mexico', name: 'Mexico City', rent1BR: 19500, utilitiesInternet: 2200, groceries: 5800, transport: 800, pppIndexVsNYC: 32, note: 'Roma/Condesa/Polanco blended remote & local avg' },
  { id: 'guadalajara', countrySlug: 'mexico', name: 'Guadalajara', rent1BR: 13500, utilitiesInternet: 1950, groceries: 5000, transport: 700, pppIndexVsNYC: 25, note: 'Mexico’s Silicon Valley tech & startup base' },

  // Brazil (BRL)
  { id: 'sao_paulo', countrySlug: 'brazil', name: 'Sao Paulo', rent1BR: 3900, utilitiesInternet: 680, groceries: 1450, transport: 340, pppIndexVsNYC: 28, note: 'LATAM finance & tech capital; Pinheiros/Itaim avg' },
  { id: 'rio_de_janeiro', countrySlug: 'brazil', name: 'Rio de Janeiro', rent1BR: 3400, utilitiesInternet: 650, groceries: 1380, transport: 310, pppIndexVsNYC: 26, note: 'Zona Sul coastal living with strong remote appeal' },

  // South Africa (ZAR)
  { id: 'johannesburg', countrySlug: 'south-africa', name: 'Johannesburg', rent1BR: 10500, utilitiesInternet: 2400, groceries: 4200, transport: 1600, pppIndexVsNYC: 27, note: 'Sandton/Rosebank commercial & finance hub' },
  { id: 'cape_town', countrySlug: 'south-africa', name: 'Cape Town', rent1BR: 14500, utilitiesInternet: 2500, groceries: 4400, transport: 1500, pppIndexVsNYC: 31, note: 'Scenic coastal tech hub; higher rent than Joburg' },

  // Turkey (TRY)
  { id: 'istanbul', countrySlug: 'turkey', name: 'Istanbul', rent1BR: 28000, utilitiesInternet: 4500, groceries: 11500, transport: 1400, pppIndexVsNYC: 28, note: 'Major Europe–Asia commercial & startup metropolis' },
  { id: 'ankara', countrySlug: 'turkey', name: 'Ankara', rent1BR: 19500, utilitiesInternet: 4100, groceries: 10500, transport: 1200, pppIndexVsNYC: 23, note: 'Capital city with lower rent than Istanbul' },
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
