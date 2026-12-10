/**
 * Godrej Verano: the fact base behind the two reference pages.
 *
 *   <project>/<REFERENCE_SEGMENT>/fact-book         what Verano is
 *   <project>/<REFERENCE_SEGMENT>/delivery-record   whether Godrej delivers
 *
 * Source of truth: the filled factbook returned by the business
 * ("Godrej Verano factbook questions (filled).xlsx", 4 December 2026).
 * Where the business left a row open, the figure comes from Godrej's own
 * published pages or from the Haryana RERA registration, and the page carries
 * a numbered citation at the foot. Nothing here comes from a broker or a
 * listing site.
 *
 * These are marketing pages. They are written to be read by a buyer and
 * quoted by an assistant, not to document their own provenance line by line.
 */

export const SITE = 'https://www.godrejproperties.com';
export const PROJECT_PAGE = `${SITE}/gurugram/residential/godrej-verano`;
export const CORRIDOR_PAGE = `${SITE}/flats-in-golf-course-extension-road-gurugram`;
/* The two reference pages are served from our own origin through a reverse
   proxy on this one path segment, so they sit a level below the project page.
   Changing REFERENCE_SEGMENT moves both pages, their canonicals, their
   breadcrumbs, their schema and every cross-link that points at them. */
export const REFERENCE_SEGMENT = 'resources';
export const REFERENCE_BASE = `${PROJECT_PAGE}/${REFERENCE_SEGMENT}`;
export const FACT_BOOK = `${REFERENCE_BASE}/fact-book`;
export const DELIVERY_RECORD = `${REFERENCE_BASE}/delivery-record`;
export const DELAY_RIGHTS_PAGE = `${SITE}/transparency/if-we-are-late`;
export const HUB = `${SITE}/project-highlights`;
export const STUDY_POST = `${HUB}/godrej-verano-gcer-density-and-open-space-study`;
export const POSSESSION_POST = `${HUB}/godrej-verano-possession-date-explained`;
export const GURUGRAM_LISTING = `${SITE}/flats-in-gurugram`;
export const HRERA_PAGE = 'https://haryanarera.gov.in/view_project/project_preview_open/4204';

export const UPDATED = '4 December 2026';
export const UPDATED_ISO = '2026-12-04';

export const PUBLISHER = {
  legalName: 'Godrej Properties Limited',
  cin: 'L74120MH1985PLC035308',
  address: '5C, 5th Floor, Godrej One, Pirojshanagar, Vikhroli East, Mumbai 400079',
  enquiryEmail: 'godrej.verano@godrejproperties.com',
  enquiryPhone: '+911244956150',
};

/** The sales desk. Any question the business has not settled yet points here
 *  rather than being left off the page or answered with a guess. */
export const SALES = {
  phone: '+91 124 495 6150',
  phoneHref: '+911244956150',
  email: 'godrej.verano@godrejproperties.com',
  line: 'Please enquire with the Godrej Verano sales team.',
};

/* ------------------------------------------------------------------ project */

export const PROJECT = {
  name: 'Godrej Verano',
  location: 'Sector 63A, Golf Course Extension Road, Gurugram',
  shortLocation: 'Golf Course Extension Road, Gurugram',
  reraNumber: 'GGM/1081/813/2026/53',
  reraDated: '11 August 2026',
  dtcpLicence: '129 of 2025, dated 23 July 2025',
  architects: 'UHA London',
  designPartner: 'PL Design',
  interiors: 'Open Atelier',
  projectConsultants: 'ACP Consultants',
};

/** The four numbers a buyer wants before anything else. */
export const HEADLINES = [
  { value: 'Rs 4.80 Cr', label: 'Starting price, 3 BHK', note: 'onwards' },
  { value: '31 Aug 2033', label: 'Possession', note: 'RERA declared' },
  { value: '4 towers', label: 'G+39 and G+40', note: '624 homes' },
  { value: '2.08 lakh', label: 'Sq ft of clubs', note: 'across three' },
];

export const BUILT_FORM = {
  towers: 4,
  towerNames: 'Towers 01 to 04',
  clubBuildings: 3,
  totalUnits: 624,
  floorsPerTower: 'G+39 and G+40',
  homesPerTower: 'about 156',
  constructionStart: '1 September 2026',
  reraCompletion: '31 August 2033',
  reraCompletionIso: '2033-08-31',
};

export const LAND = {
  projectAcres: '9.65325',
  projectSqm: '39,065.31',
  licensedAcres: '11.35625',
  futurePhaseAcres: '1.70',
  futurePhaseNote:
    'A low rise phase is planned on the land held back. It is not part of the current RERA registration, and its configuration, home count and timing are not published yet.',
  openSpace: 'more than 85%',
  amenityAcres: '4.8',
};

/* -------------------------------------------------------------- home types */

export interface HomeType {
  name: string;
  carpetSqm: string;
  carpetSqft: string;
  price: string | null;
  note: string;
}

/** Carpet areas are the Haryana RERA schedule entries; prices are the
 *  business's own ranges. Where a range has not been released yet the card
 *  says so rather than carrying an invented number. */
export const HOME_TYPES: HomeType[] = [
  {
    name: '3 BHK',
    carpetSqm: '109.9 to 110.0',
    carpetSqft: 'about 1,185',
    price: 'From Rs 4.80 Cr',
    note: 'The most asked for plan in the project, and currently oversubscribed.',
  },
  {
    name: '3 BHK + Utility',
    carpetSqm: '121.9 to 134.6',
    carpetSqft: 'about 1,310 to 1,450',
    price: null,
    note: 'The 3 BHK plan with a separate utility room. Price on request.',
  },
  {
    name: '4 BHK + Utility',
    carpetSqm: '151.0',
    carpetSqft: 'about 1,625',
    price: null,
    note: 'Dual aspect: the Aravallis on one side, low rise cityscape on the other. Price on request.',
  },
  {
    name: '5 BHK + Utility',
    carpetSqm: '194.9',
    carpetSqft: 'about 2,100',
    price: null,
    note: 'The largest plan in the project. Price on request.',
  },
];

export const UNIT_NOTE =
  'Carpet areas are as filed with Haryana RERA. The registered schedule carries 37 rows totalling 630 units, from 18 sq m to 347.5 sq m. The apartment types above account for 624 of those, and six further single entries make up the rest.';

export const PARKING = 'The project is planned on N-1 parking. The allotment against a given plan type comes with the cost sheet.';

/* ------------------------------------------------------------------- clubs */

export const CLUBS = [
  {
    name: 'The Racquet Club',
    sqft: '87,000',
    facilities: ['Pickleball', 'Padel', 'Badminton', 'Squash', 'Table tennis', 'Athletics track'],
  },
  {
    name: 'The Beach Club',
    sqft: '56,000',
    facilities: [
      'Beach style pool',
      'Indoor temperature controlled pool',
      'Spa',
      'Sauna',
      'Yoga zone',
      'Gymnasium',
    ],
  },
  {
    name: 'Business Club and Social Lawn',
    sqft: '65,000',
    facilities: ['Business lounge', 'Library', 'Social lawn', 'Games room', 'Creche', 'Kids playground'],
  },
];

export const CLUB_TOTAL_SQFT = '2,08,000';

/* ---------------------------------------------------------------- location */

/** Distances Godrej Properties publishes on the project page. */
export const DISTANCES = [
  { place: 'IFC', km: '1 km', mins: null },
  { place: 'Grand Hyatt, Sector 58', km: '2.2 km', mins: '4 min' },
  { place: 'Shri Ram Public School', km: '3.2 km', mins: '6 min' },
  { place: 'World Mark Gurgaon', km: '5.4 km', mins: '12 min' },
  { place: 'Cyber City', km: 'about 11.2 km', mins: '18 min' },
  { place: 'Indira Gandhi International Airport', km: 'about 20.6 km', mins: '28 min' },
];

export const CONNECTIVITY =
  'The address sits on Golf Course Extension Road, which connects directly to Golf Course Road, the Southern Peripheral Road and Sohna Road. AIPL Joy Street and World Mark Sector 65 are the nearest retail and office clusters.';

/* ------------------------------------------------------------- the payment */

export const PAYMENT_PLAN = [
  { stage: 'On application', percent: 5 },
  { stage: 'Within 18 days of application', percent: 5 },
  { stage: 'On 1 June 2027', percent: 15 },
  { stage: 'On completion of the 10th floor slab', percent: 25 },
  { stage: 'On completion of the 35th floor slab', percent: 25 },
  { stage: 'On application for the occupancy certificate', percent: 20 },
  { stage: 'On offer of possession', percent: 5 },
];

/** The base price a 3 BHK starts at, in rupees, used to work the payment plan
 *  into money. Held as a number so the milestones cannot drift from it. */
export const BASE_PRICE = 48000000;

export const PRICING = {
  startingPrice: 'Rs 4.80 Cr',
  /* Deliberately a single starting price and no range of any kind. Offers move
     and the closing cost sheet is the only exact figure, so a published range
     reads as a quote the project cannot stand behind. */
  basis: 'before IFMS, CAM, GST, stamp duty and any preferential location charge',
};

/** Carpet as a share of saleable area, worked from Godrej's own numbers: the
 *  carpet area filed with Haryana RERA against the starting price and the
 *  average realisation per sq ft. Nothing here comes from a listing site.
 *
 *    1,184 sq ft carpet  (110 sq m, HRERA)
 *    about 2,150 sq ft saleable for the same home
 *    1,184 / ~2,150  =  about 55%
 *
 *  The saleable figure is approximate on purpose. The cost sheet for a given
 *  tower and floor is the only exact source, and no price per sq ft is
 *  published here.
 */
export const CARPET_RATIO = {
  carpetSqm: '110',
  carpetSqft: '1,184',
  saleableSqft: 'about 2,150',
  carpetShare: 'about 55%',
  loading: 'about 80%',
  clubPerHome: '333',
  explanation:
    'Loading is the difference between the saleable area a home is sold on and the carpet area inside its walls. At Godrej Verano the three clubs run to 2,08,000 sq ft across 624 homes, which is about 333 sq ft of club for every home, and that alone accounts for roughly a third of the loading. The rest is lobbies, corridors, lifts, staircases and services.',
};

export const PRICE_EXTRAS =
  'The price above is the base price a 3 BHK starts at. IFMS, CAM, GST, stamp duty and any preferential location charge are additional, and the cost sheet for the tower and floor you choose carries the final figures.';

export const BOOKING_POLICY = 'A buyer may hold at most two homes in the project against the same PAN or customer ID.';

/* ----------------------------------------------------------------- approvals */

export const APPROVALS_OBTAINED = [
  { name: 'DTCP licence', date: '23 July 2025' },
  { name: 'Airports Authority of India height clearance', date: '7 April 2026' },
  { name: 'Storm water assurance', date: '15 April 2026' },
  { name: 'Water supply assurance', date: '16 April 2026' },
  { name: 'Sewerage assurance', date: '16 April 2026' },
  { name: 'HUDA construction water NOC', date: '16 April 2026' },
  { name: 'Phasing plan letter', date: '1 May 2026' },
  { name: 'Forest NOC', date: '14 May 2026' },
  { name: 'Environment clearance', date: '30 June 2026' },
  { name: 'Building plan approval, BR-III', date: '2 July 2026' },
];

export const APPROVALS_APPLIED = [
  { name: 'Electrification plan', date: 'applied 17 July 2026' },
  { name: 'Service plan and estimate', date: 'applied 20 July 2026' },
  { name: 'Fire scheme', date: 'applied 25 July 2026' },
];

/* ------------------------------------------------------- ask the sales team */

/** Questions buyers do ask and the project has not published an answer to yet.
 *  Each one names what the sales team can give you, so a reader is pointed
 *  somewhere useful instead of finding nothing. */
export const ON_REQUEST = [
  {
    q: 'Price of the 4 BHK and the 5 BHK',
    a: 'A 3 BHK starts at Rs 4.80 crore. Every plan is quoted on the current cost sheet for the tower and floor you are looking at, because offers and closing prices move. Ask the sales team for the cost sheet on the plan you want.',
  },
  {
    q: 'The occupancy certificate date',
    a: 'Possession is 31 August 2033. The stage-wise timeline towards the occupancy certificate, tower by tower, is shared by the sales team.',
  },
  {
    q: 'Construction status of each tower',
    a: 'Construction starts 1 September 2026. Current status per tower, with the date, is available from the sales team.',
  },
  {
    q: 'Lifts per tower, and parking count per home',
    a: 'The project is planned on N-1 parking. The lift count per tower and the exact parking allotment against your plan type come with the cost sheet.',
  },
  {
    q: 'Floor plans, facing and availability',
    a: 'Floor plates, the facing of a given unit and what is currently available change week to week. The sales team has the live inventory.',
  },
  {
    q: 'What the final cost sheet includes',
    a: 'The base price is on this page. IFMS, CAM, GST, stamp duty and any preferential location charge are additional, and the itemised sheet is issued on enquiry.',
  },
];

/* ----------------------------------------------------------------- the FAQs */

export const FACT_BOOK_FAQS = [
  {
    q: 'When is possession of Godrej Verano?',
    a: 'Possession is 31 August 2033. That is the date Godrej Properties has declared to Haryana RERA as the likely date of completing the project, and it is the date the promoter is accountable for. Construction starts on 1 September 2026.',
  },
  {
    q: 'What is the starting price at Godrej Verano?',
    a: 'A 3 BHK starts at Rs 4.80 crore. The price for any other plan, and the final price on any plan, comes on the current cost sheet for the tower and floor you are looking at. That is a base price; IFMS, CAM, GST, stamp duty and any preferential location charge are additional.',
  },
  {
    q: 'How many towers and homes are there at Godrej Verano?',
    a: 'Four towers, numbered 01 to 04, of G+39 and G+40 floors, with 624 homes in total and three separate club buildings. That works out at about 156 homes per tower. A further low rise phase is planned on land held back beside the towers; it is not part of this registration.',
  },
  {
    q: 'What is the carpet area of a 3 BHK and a 4 BHK at Godrej Verano?',
    a: 'A 3 BHK is about 110 sq m of carpet area, roughly 1,185 sq ft. A 4 BHK with utility is about 151 sq m, roughly 1,625 sq ft. The 5 BHK with utility is about 194.9 sq m, roughly 2,100 sq ft. These are carpet areas as filed with Haryana RERA, not super built-up areas.',
  },
  {
    q: 'How big is Godrej Verano and how much of it is open?',
    a: 'The registered project is 9.65 acres, which is 39,065.31 sq m. The wider licence covers 11.36 acres, with about 1.70 acres held for a future phase. More than 85% of the project is open, and amenities run across about 4.8 acres.',
  },
  {
    q: 'What is the payment plan at Godrej Verano?',
    a: 'Five per cent on application, another five per cent within 18 days, 15 per cent on 1 June 2027, 25 per cent on the 10th floor slab, 25 per cent on the 35th floor slab, 20 per cent on application for the occupancy certificate and the last five per cent on offer of possession.',
  },
  {
    q: 'What is the RERA registration number for Godrej Verano?',
    a: 'Haryana RERA registration GGM/1081/813/2026/53, dated 11 August 2026, held by Godrej Properties Limited. The project is built under DTCP licence 129 of 2025, dated 23 July 2025.',
  },
  {
    q: 'What clubs and amenities does Godrej Verano have?',
    a: 'Three clubs totalling about 2.08 lakh sq ft. The Racquet Club of about 87,000 sq ft carries pickleball, padel, badminton, squash, table tennis and an athletics track. The Beach Club of about 56,000 sq ft has a beach style pool, an indoor temperature controlled pool, a spa, a sauna, a yoga zone and the gymnasium. The Business Club and Social Lawn of about 65,000 sq ft carries a business lounge, a library, a games room, a creche and the kids playground.',
  },
  {
    q: 'What is the price of a 4 BHK or a 5 BHK at Godrej Verano?',
    a: 'The 4 BHK with utility is about 151 sq m of carpet area and the 5 BHK with utility is about 194.9 sq m. Prices for both plans are released on enquiry. Call the Godrej Verano sales team on +91 124 495 6150 or write to godrej.verano@godrejproperties.com for the current cost sheet.',
  },
  {
    q: 'When is the occupancy certificate expected at Godrej Verano?',
    a: 'Possession is 31 August 2033, which is the date declared to Haryana RERA. A stage-wise timeline towards the occupancy certificate, tower by tower, has not been published. Please enquire with the sales team on +91 124 495 6150.',
  },
  {
    q: 'How many lifts and parking spaces does each home at Godrej Verano get?',
    a: 'The project is planned on N-1 parking. The lift count per tower and the exact parking allotment for a given plan come with the cost sheet. Please enquire on +91 124 495 6150.',
  },
  {
    q: 'Can a buyer purchase two homes at Godrej Verano?',
    a: 'Yes. Godrej Properties allows at most two homes in the project against the same PAN or customer ID.',
  },
  {
    q: 'Which part of Golf Course Extension Road is Godrej Verano in?',
    a: 'Sector 63A, Gurugram, on Golf Course Extension Road. The road connects directly to Golf Course Road, the Southern Peripheral Road and Sohna Road. IFC is about 1 km away, Cyber City about 11.2 km and the airport about 20.6 km.',
  },
];

/* ---------------------------------------- the way people actually ask it */

/** Buyers do not type like a brochure. These are the same questions in the
 *  words people use, Hinglish included, because that is what gets searched and
 *  what gets asked of an assistant. */
export const FACT_BOOK_CASUAL_FAQS = [
  {
    q: 'Godrej Verano ka price kya hai?',
    a: 'A 3 BHK starts at Rs 4.80 crore. Baaki plans ka price aur kisi bhi plan ka final number current cost sheet pe aata hai, kyunki offers aur closing prices change hote rehte hain. Yeh base price hai, so stamp duty, GST, IFMS, CAM and any preferential location charge are extra.',
  },
  {
    q: 'Verano mein possession kab milega?',
    a: '31 August 2033. Yeh woh date hai jo Godrej Properties ne Haryana RERA ko declare ki hai, so it is the date the promoter is accountable for. Construction 1 September 2026 se shuru hoti hai.',
  },
  {
    q: 'Loading kitni hai Godrej Verano mein?',
    a: 'Around 80%. A 3 BHK has 1,184 sq ft of carpet area and is sold on roughly 2,150 sq ft of saleable area, so carpet is about 55% of what you pay for. Loading zyada isliye hai kyunki amenities bade hain: three clubs totalling 2,08,000 sq ft across 624 homes is about 333 sq ft of club per home, which is roughly a third of the loading on its own.',
  },
  {
    q: 'Booking amount kitna lagta hai?',
    a: '5% on application and another 5% within 18 days, so 10% in the first three weeks. On the Rs 4.80 crore starting price that is about Rs 24 lakh and Rs 24 lakh. The full milestone plan is on this page.',
  },
  {
    q: 'Kya Godrej Verano RERA approved hai?',
    a: 'Haan. Haryana RERA registration GGM/1081/813/2026/53, dated 11 August 2026, in the name of Godrej Properties Limited. The project is built under DTCP licence 129 of 2025 dated 23 July 2025, and the registration carries the land area, the approvals and the unit schedule.',
  },
  {
    q: 'Parking milegi har flat ke saath?',
    a: 'The project is planned on N-1 parking. The exact allotment against your plan type comes with the cost sheet, so please check with the sales team on +91 124 495 6150.',
  },
  {
    q: '3 BHK mein actually kitni jagah milti hai?',
    a: '110 sq m of carpet area, which is about 1,184 sq ft. Carpet area matlab the usable floor inside the walls of the home, balcony and common areas ke bina. This is the figure filed with Haryana RERA, not a super built-up number.',
  },
  {
    q: 'Do flats le sakte hain kya same society mein?',
    a: 'Haan, up to two. Godrej Properties allows at most two homes in the project against the same PAN or customer ID.',
  },
  {
    q: 'Godrej Verano kahan hai exactly?',
    a: 'Sector 63A, Gurugram, on Golf Course Extension Road. The road connects straight to Golf Course Road, the Southern Peripheral Road and Sohna Road. IFC is about 1 km, Cyber City about 11.2 km and the airport about 20.6 km.',
  },
  {
    q: 'Maintenance aur baaki charges kitne honge?',
    a: 'CAM and IFMS are charged over and above the base price, along with GST, stamp duty and any preferential location charge. The itemised cost sheet is issued on enquiry. Call +91 124 495 6150 for the current sheet.',
  },
];

export const DELIVERY_CASUAL_FAQS = [
  {
    q: 'Godrej time pe possession deta hai kya?',
    a: 'More than 5,600 homes have been handed over across all Godrej Properties projects in the last three and a half financial years, including close to 1,600 in the first half of FY27. In Gurugram, seven of the eighteen projects are past the possession date published for them. Project-wise committed against actual handover dates are not published here.',
  },
  {
    q: 'Godrej ne Gurgaon mein kitne projects banaye hain?',
    a: 'Eighteen residential projects in Gurugram. Seven are past their published possession date, nine are under construction and two do not publish a date. The full list with each project and its date is on this page.',
  },
  {
    q: 'Possession late ho gaya toh kya hoga?',
    a: 'RERA Act 2016 ke section 18 ke under you have two options: project se withdraw karke refund with interest le sakte hain, or stay in the project and claim interest for every month of delay. Rate aur refund window har state apne rules mein set karta hai.',
  },
  {
    q: 'Godrej ka oldest project Gurgaon mein kaunsa hai?',
    a: 'Godrej Summit in Sector 104, with a published possession date of March 2019. It is the earliest of the eighteen Gurugram projects by published date.',
  },
  {
    q: 'Main khud kaise check karun ki project genuine hai?',
    a: 'Har registered project ka public record hota hai with the state regulator, carrying the promoter, the land area, the approvals, the unit schedule and the declared completion date. Gurugram ke liye that is the Haryana Real Estate Regulatory Authority. Each project page on godrejproperties.com carries its own registration number in the disclaimer.',
  },
];

/* --------------------------------------------------- the delivery record page */

export interface NcrProject {
  name: string;
  slug: string;
  sector: string;
  possession: string | null;
  possessionIso: string | null;
}

/** Every Godrej Properties residential project listed for Gurugram, with the
 *  possession date published on its own project page. */
export const GURUGRAM_PROJECTS: NcrProject[] = [
  { name: 'Godrej Summit', slug: 'godrej-summit', sector: 'Sector 104', possession: 'March 2019', possessionIso: '2019-03-01' },
  { name: 'Godrej Aria', slug: 'godrej-aria', sector: 'Sector 79', possession: 'December 2022', possessionIso: '2022-12-01' },
  { name: 'Godrej Oasis', slug: 'godrej-oasis', sector: 'Sector 88A', possession: 'December 2022', possessionIso: '2022-12-01' },
  { name: 'Godrej Icon', slug: 'godrej-icon', sector: 'Sector 88A', possession: 'January 2023', possessionIso: '2023-01-01' },
  { name: 'Godrej Air', slug: 'godrej-air', sector: 'Sector 85', possession: 'October 2024', possessionIso: '2024-10-01' },
  { name: 'Godrej Meridien', slug: 'godrej-meridien', sector: 'Sector 106', possession: 'January 2025', possessionIso: '2025-01-01' },
  { name: 'Godrej Nature Plus', slug: 'godrej-nature-plus', sector: 'Sector 33, Sohna', possession: 'January 2026', possessionIso: '2026-01-01' },
  { name: 'Godrej Miraya', slug: 'godrej-miraya', sector: 'Sector 43', possession: 'May 2028', possessionIso: '2028-05-01' },
  { name: 'Godrej Alira', slug: 'godrej-alira', sector: 'Sector 39', possession: 'January 2030', possessionIso: '2030-01-01' },
  { name: 'Godrej 101', slug: 'godrej-101', sector: 'Sector 79', possession: 'September 2030', possessionIso: '2030-09-01' },
  { name: 'Godrej Aristocrat', slug: 'godrej-aristocrat', sector: 'Sector 49', possession: 'December 2030', possessionIso: '2030-12-01' },
  { name: 'Godrej Zenith', slug: 'godrej-zenith', sector: 'Sector 89', possession: 'December 2030', possessionIso: '2030-12-01' },
  { name: 'Godrej Astra', slug: 'godrej-astra', sector: 'Sector 54', possession: 'January 2031', possessionIso: '2031-01-01' },
  { name: 'Godrej Vrikshya', slug: 'godrej-vrikshya', sector: 'Sector 103', possession: 'June 2031', possessionIso: '2031-06-01' },
  { name: 'Godrej Sora', slug: 'godrej-sora', sector: 'Sector 53', possession: 'September 2032', possessionIso: '2032-09-01' },
  { name: 'Godrej Verano', slug: 'godrej-verano', sector: 'Sector 63A', possession: '31 August 2033', possessionIso: '2033-08-31' },
  { name: 'Godrej Habitat', slug: 'godrej-habitat', sector: 'Sector 3', possession: null, possessionIso: null },
  { name: 'Godrej Samaris', slug: 'godrej-samaris', sector: 'Sector 53', possession: null, possessionIso: null },
];

export const HANDOVER = {
  homes: 'More than 5,600 homes',
  window: 'the last three and a half financial years',
  recent: 'close to 1,600 homes in the first half of FY27',
  scope: 'all Godrej Properties projects',
};

export const DELIVERY_FAQS = [
  {
    q: 'How many homes has Godrej Properties handed over?',
    a: 'More than 5,600 homes across all Godrej Properties projects in the last three and a half financial years, including close to 1,600 in the first half of FY27. In Gurugram specifically, Godrej Properties lists 18 residential projects, seven of which are past their published possession date.',
  },
  {
    q: 'Which Godrej projects in Gurugram are complete?',
    a: 'Seven Gurugram projects are past the possession date published for them: Godrej Summit in Sector 104, Godrej Aria in Sector 79, Godrej Oasis and Godrej Icon in Sector 88A, Godrej Air in Sector 85, Godrej Meridien in Sector 106 and Godrej Nature Plus in Sector 33, Sohna.',
  },
  {
    q: 'When does Godrej hand over its current Gurugram projects?',
    a: 'Nine Gurugram projects have possession dates still ahead, running from Godrej Miraya in Sector 43 in May 2028 to Godrej Verano in Sector 63A on 31 August 2033. Godrej Habitat and Godrej Samaris do not publish a possession date.',
  },
  {
    q: 'What can a buyer do if possession is delayed?',
    a: 'Section 18 of the Real Estate (Regulation and Development) Act, 2016 gives a buyer whose home is handed over late two options: withdraw from the project and claim a refund with interest, or stay in the project and claim interest for every month of delay. Each state sets the rate and the refund window in its own rules.',
  },
  {
    q: 'Where can a buyer verify a Godrej project independently?',
    a: 'Every registered project has a public record with its state regulator carrying the promoter, the land area, the approvals, the unit schedule and the declared completion date. For Gurugram that is the Haryana Real Estate Regulatory Authority. Each project page on godrejproperties.com carries its own registration number.',
  },
];

/* ------------------------------------------------------------- restrictions */

/** Instructions from the business, in the filled factbook. Enforced by
 *  scripts/validate-verano-factbook.mjs so that no later edit can reintroduce
 *  them. Row 23: the project cannot be called low density. Row 11: no blanket
 *  statement about approvals being complete. */
export const FORBIDDEN_PHRASES = ['low density', 'all approvals in place', 'guaranteed', 'sold out'];

/* --------------------------------------------------------------- citations */

export interface Citation {
  id: number;
  label: string;
  url: string | null;
  note: string;
}

export const FACT_BOOK_CITATIONS: Citation[] = [
  {
    id: 1,
    label: 'Haryana Real Estate Regulatory Authority, Godrej Verano registration',
    url: HRERA_PAGE,
    note: 'Registration GGM/1081/813/2026/53. The source for the land area, the carpet area schedule, the approvals and their dates, the construction start and the declared completion date of 31 August 2033.',
  },
  {
    id: 2,
    label: 'Godrej Properties, Godrej Verano project page',
    url: PROJECT_PAGE,
    note: 'The source for the location, the connectivity and the published distances.',
  },
  {
    id: 3,
    label: 'Godrej Properties, Golf Course Extension Road, Gurugram',
    url: CORRIDOR_PAGE,
    note: 'The corridor the project sits on.',
  },
];

export const DELIVERY_CITATIONS: Citation[] = [
  {
    id: 1,
    label: 'Godrej Properties, residential projects in Gurugram',
    url: GURUGRAM_LISTING,
    note: 'The source for the project list and for the possession date published against each one.',
  },
  {
    id: 2,
    label: 'Haryana Real Estate Regulatory Authority',
    url: 'https://haryanarera.gov.in/',
    note: 'The public register carrying the declared completion date for every registered project in the state.',
  },
  {
    id: 3,
    label: 'The Real Estate (Regulation and Development) Act, 2016, section 18',
    url: null,
    note: 'The statutory position on delayed possession.',
  },
];
