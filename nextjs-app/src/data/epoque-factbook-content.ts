/**
 * Godrej Epoque fact book: the facts, in one place.
 *
 * Published at:
 *   <project>/<REFERENCE_SEGMENT>/fact-book
 *
 * Sourcing rules, same as the Verano pages:
 *   - Project information published by Godrej Properties is the source for the
 *     commercial facts, marked `godrej`.
 *   - The official project page is the source for the registration identity,
 *     the permit, the possession date and the prices, marked `official`.
 *   - Figures the page works out from those are marked `computed`, and the page
 *     prints the inputs so the arithmetic can be checked.
 *   - No portal, broker or listing site is a source for anything here. There is
 *     deliberately no `third-party` member of `Provenance`, so a broker figure
 *     cannot be added without a type change a reviewer would see.
 *   - Where nothing published answers a question, the page says so and routes
 *     the buyer to the sales desk. It does not estimate.
 */

export type Provenance = 'godrej' | 'official' | 'computed';

export interface Fact {
  value: string;
  from: Provenance;
}
const f = (value: string, from: Provenance): Fact => ({ value, from });

/* ------------------------------------------------------------------ routes */

export const SITE = 'https://www.godrejproperties.com';
export const PROJECT_PAGE = `${SITE}/hyderabad/residential/godrej-epoque`;
/* The reference pages are served from our own origin behind a reverse proxy on
   this one path segment, exactly as the Verano pages are. Changing it moves the
   page, its canonical, its breadcrumb and every link that points at it. */
export const REFERENCE_SEGMENT = 'resources';
export const FACT_BOOK = `${PROJECT_PAGE}/${REFERENCE_SEGMENT}/fact-book`;
export const HUB = `${SITE}/project-highlights`;
export const EPOQUE_BLOG = `${HUB}/epoque-a-lifestyle-built-to-last`;
export const HYDERABAD_LISTING = `${SITE}/flats-in-hyderabad`;
export const COLLATERAL = `${SITE}/digitalcollateral/hyderabad/godrej-epoque/`;
export const UNIT_PLAN = `${SITE}/digitalcollateral/hyderabad/godrej-epoque/pdf/unit_plan.pdf`;
export const TGRERA_PORTAL = 'https://rera.telangana.gov.in/';

export const UPDATED = '10 December 2026';
export const UPDATED_ISO = '2026-12-10';

/* -------------------------------------------------------------- publisher */

export const PUBLISHER = {
  legalName: 'Godrej Properties Limited',
  shortName: 'Godrej Properties',
  cin: 'L74120MH1985PLC035308',
  url: SITE,
};

/* No phone number is published here. The project page carries the current
   enquiry route, and a number that moves does not belong in a reference page. */
export const SALES = {
  note:
    'The cost sheet and the agreement carry the figures for a specific home: the carpet area, ' +
    'the payment milestones and what parking is allotted against it. The enquiry form on the ' +
    'project page reaches the sales desk.',
};

/* ---------------------------------------------------------------- project */

export const PROJECT = {
  name: 'Godrej Epoque',
  location: 'Neopolis, Kokapet, Hyderabad',
  addressLocality: 'Kokapet',
  addressRegion: 'Telangana',
  postalCode: '500075',
  survey: f('Survey No. 239 and 240, Plot No. 16, Kokapet, Gandipet, Ranga Reddy', 'official'),
  reraNumber: f('P02400011291', 'official'),
  hmdaPermit: f('2439/HMDA/SWBP/2026', 'official'),
  possession: f('August 2031', 'official'),
  launch: f('October 2026', 'godrej'),
};

/* The Financial District figure is in the hero because it is the question this
   project is asked most and found against least. */
export const HEADLINES = [
  { value: 'Rs 2.99 Cr', label: 'Starting price', note: '3 BHK, all inclusive' },
  { value: 'August 2031', label: 'Possession', note: 'the published date' },
  { value: '4.8 km', label: 'Financial District', note: 'about 11 minutes' },
  { value: '1,018 homes', label: '2 towers, 57 floors', note: 'on 5.03 acres' },
];

export const BUILT_FORM = {
  landAcres: f('5.03', 'godrej'),
  towers: f('2', 'godrej'),
  floors: f('57', 'godrej'),
  totalUnits: f('1,018', 'godrej'),
  clubSqft: f('65,000', 'godrej'),
  liftsTower1: f('10 passenger lifts and 1 service lift', 'godrej'),
  liftsTower2: f('8 passenger lifts and 1 service lift', 'godrej'),
  basements: f('5 basement levels', 'godrej'),
};

/* Homes per acre is worked from the home count and the land area rather than
   quoted, so the page cannot carry a density that disagrees with its own
   inputs, and the page prints both inputs next to the result. */
export const UNITS = 1018;
export const ACRES = 5.03;
export const UNITS_PER_ACRE = Math.round(UNITS / ACRES);
export const UNITS_PER_TOWER = Math.round(UNITS / 2);

export const DENSITY_NOTE =
  `1,018 homes on 5.03 acres is about ${UNITS_PER_ACRE} homes per acre, in two towers of 57 ` +
  'floors. That is a higher figure than a low rise layout on the same land would produce, and it ' +
  'is published here rather than left for you to work out, because it is the number a buyer ' +
  'comparing projects in Neopolis will want. What it measures is the plot, not the building. It ' +
  'does not describe the size of the homes, which run from 1,960 to 3,236 sq ft saleable, the 65,000 sq ft ' +
  'of clubhouse, or how long you wait for a lift, which is set by the 10 and 8 passenger lifts in ' +
  'the two towers. If you are comparing this figure against another project, check that the other ' +
  'number counts homes against registered land in the same way, because many published density ' +
  'figures do not.';

/* ------------------------------------------------------------- home types */

export interface UnitPlan {
  type: string;
  carpet: number;
  balcony: number;
  utility: number;
  saleable: number;
}

/* The twelve distinct unit plans published in the Godrej Epoque unit plan, with
   the four areas each one states. Fourteen plans are drawn; two pairs are
   identical on all four areas, so they appear once here.

   This is what settles the carpet question. The seven figures circulating for
   this project, 1,960 to 3,228, are SALEABLE areas: every one of them is in the
   saleable column below. The carpet area is a different and much smaller
   number, and the page prints both so nobody has to guess which one a quote is
   built on. */
export const UNIT_PLANS: UnitPlan[] = [
  { type: '3 BHK Premium', carpet: 1235.36, balcony: 55.52, utility: 51.52, saleable: 1960.0 },
  { type: '3 BHK Luxe', carpet: 1369.07, balcony: 134.42, utility: 46.72, saleable: 2263.31 },
  { type: '3 BHK Luxe', carpet: 1383.44, balcony: 127.12, utility: 43.51, saleable: 2268.95 },
  { type: '3 BHK Luxe', carpet: 1407.67, balcony: 113.99, utility: 54.44, saleable: 2301.12 },
  { type: '3 BHK Luxe', carpet: 1407.67, balcony: 113.99, utility: 54.35, saleable: 2302.44 },
  { type: '3 BHK Luxe', carpet: 1492.09, balcony: 141.44, utility: 69.99, saleable: 2487.14 },
  { type: '3 BHK Grande', carpet: 1646.59, balcony: 144.79, utility: 60.97, saleable: 2704.42 },
  { type: '4 BHK Luxe', carpet: 1893.04, balcony: 205.28, utility: 57.7, saleable: 3147.79 },
  { type: '4 BHK Grande', carpet: 1983.33, balcony: 151.77, utility: 62.25, saleable: 3208.13 },
  { type: '4 BHK Grande', carpet: 1987.86, balcony: 140.7, utility: 78.31, saleable: 3222.03 },
  { type: '4 BHK Grande', carpet: 1993.46, balcony: 135.3, utility: 82.17, saleable: 3227.97 },
  { type: '4 BHK Grande', carpet: 1997.34, balcony: 135.29, utility: 83.83, saleable: 3236.03 },
];

export const VARIANTS = ['3 BHK Premium', '3 BHK Luxe', '3 BHK Grande', '4 BHK Luxe', '4 BHK Grande'];

/* Carpet as a share of saleable, recomputed from the table above rather than
   quoted, so the band cannot drift away from the figures it describes. */
export const carpetPct = (u: UnitPlan) => (u.carpet / u.saleable) * 100;
const pcts = UNIT_PLANS.map(carpetPct);
export const CARPET_PCT_LOW = Math.min(...pcts).toFixed(1);
export const CARPET_PCT_HIGH = Math.max(...pcts).toFixed(1);

export const SALEABLE_LOW = '1,960';
export const SALEABLE_HIGH = '3,236';
export const CARPET_LOW = '1,235';
export const CARPET_HIGH = '1,997';

export const SIZE_NOTE =
  `Carpet area at Godrej Epoque runs between ${CARPET_PCT_LOW} and ${CARPET_PCT_HIGH} per cent of ` +
  'saleable area across the twelve plans. That gap is the single most useful thing on this page: ' +
  `a home sold as ${SALEABLE_HIGH} sq ft has a RERA carpet area of about ${CARPET_HIGH} sq ft, and ` +
  'the balcony and the utility are counted separately again. If you are comparing Godrej Epoque ' +
  'against another project, compare carpet against carpet, because a saleable figure and a carpet ' +
  'figure for the same home differ by about a third.';

export const AREA_DEFINITIONS = [
  {
    term: 'RERA carpet area',
    meaning:
      'The usable floor area inside the walls of the home, measured from the unfinished wall and including the toilet and utility ledge walls. This is the measure a registered project has to disclose, and the one to compare across projects.',
  },
  {
    term: 'Balcony area',
    meaning: 'Counted separately from carpet. The published figure includes the up-stands.',
  },
  {
    term: 'Utility area',
    meaning: 'The service area off the kitchen, counted separately again.',
  },
  {
    term: 'Saleable area',
    meaning:
      'The figure a home is sold and priced on. It carries the carpet, the balcony, the utility and a share of the common areas of the building. It is always the largest of the four.',
  },
];

export const UNIT_SPLIT_NOTE =
  'How the 1,018 homes divide between the five variants is not published. If the mix matters to ' +
  'you, for resale or for how many large households the towers will hold, ask the sales desk.';

export const FLOORS_NOTE =
  'Every one of these plans is drawn for the ground floor and floors 1 to 57, so the layout does ' +
  'not change with height. The refuge floors are the 18th, 27th, 36th, 45th and 54th.';

/* ---------------------------------------------------------------- pricing */

export const PRICING = {
  startingPrice: 'Rs 2.99 Cr',
  fourBhkPrice: 'Rs 4.35 Cr',
  basis: 'all inclusive',
};

export const PRICE_INCLUDES = [
  'Base price',
  'Floor rise charge',
  'Preferential location charge',
  'Parking',
  'Amenities and infrastructure',
];

export const PRICE_EXCLUDES = ['Government taxes', 'Maintenance', 'Sinking fund'];

export const PRICE_NOTE =
  'Godrej Epoque is quoted as one all inclusive figure rather than a base price with charges ' +
  'added on top, so there is no separate base price to ask for. The figure already carries the ' +
  'floor rise charge, the preferential location charge, parking and the amenities and ' +
  'infrastructure cost. Government taxes, maintenance and the sinking fund are payable on top. ' +
  'The two prices above are the published starting figures for each configuration, not a quote ' +
  'for a specific home: the cost sheet for the floor and the facing you choose carries the final ' +
  'number, and offers move.';

export const MAINTENANCE = {
  monthly: f('Rs 6 per sq ft per month, charged on the size of the home', 'godrej'),
  sinkingFund: f('Rs 72 per sq ft', 'godrej'),
  advance: f('Rs 144 per sq ft', 'godrej'),
};

export const MAINTENANCE_NOTE =
  'These three are charged per sq ft, so what you pay depends on the size of the home. Ask which ' +
  'area figure the rate is applied to before you budget from it, because the same rate on a ' +
  'carpet area and on a saleable area are materially different bills.';

export const PAYMENT_PLANS = [
  {
    name: 'Construction linked plan',
    note: 'The plan Godrej Properties lists first for this project.',
  },
  { name: '20:20:60', note: 'Offered to international buyers.' },
  { name: '90 per cent down payment', note: 'The larger share of the price paid up front.' },
];

export const PAYMENT_NOTE =
  'Three plans are offered. The milestone schedule behind each one is not published, so ask for ' +
  'it in writing with the cost sheet and check what each stage triggers before you choose a ' +
  'plan. Any discount or revised structure is settled at the sales office rather than published.';

/* -------------------------------------------------------- where it stands */

export interface Commute {
  place: string;
  km: string;
  drive: string;
}

export const COMMUTES: Commute[] = [
  { place: 'Financial District', km: '4.8', drive: '11 minutes' },
  { place: 'Gachibowli', km: '7.1', drive: '17 minutes' },
  { place: 'HITEC City', km: '14.3', drive: '23 minutes' },
  { place: 'Outer Ring Road access', km: '0.2', drive: '2 minutes' },
  { place: 'Rajiv Gandhi International Airport', km: '30', drive: '50 minutes' },
];

export const COMMUTE_NOTE =
  'Distances and drive times are from the project gate, as published by Godrej Properties. Drive ' +
  'times are indicative and move with the traffic, so treat them as a free flowing benchmark ' +
  'rather than a peak hour promise.';

export const EMPLOYERS = ['Microsoft', 'Amazon', 'Google', 'Infosys', 'HCL', 'ICICI'];

export const EMPLOYER_NOTE =
  'These employers have offices in and around the Financial District and Gachibowli, inside the ' +
  'drive times in the table above. Headcounts and campus addresses are not published here, ' +
  'because this page does not take employment figures from third party sites.';

export const INTERCHANGE =
  'The Neopolis Trumpet Interchange at Outer Ring Road Exit 1A is completed and open to traffic, ' +
  'as published by Godrej Properties. It is the access the two minute figure in the table uses, ' +
  'and it is what puts the airport within a single road journey.';

export const METRO =
  'A metro corridor towards Kokapet Neopolis is part of the proposed Hyderabad Metro Phase 2 ' +
  'network. It is not operating. The alignment and the sanction position have both moved during ' +
  '2026, and no station, distance or opening date is published here for that reason. Nothing in ' +
  'the commute table above depends on the metro. If you are shown a specific metro station or ' +
  'date for this micro market, treat it as unconfirmed until the authority publishes it.';

export interface Destination {
  need: string;
  place: string;
  area: string;
  check: string;
}

/* The four destinations Godrej publishes in its own neighbourhood information
   for this project. No distance or drive time is published against any of them,
   and this page does not take distances from a listing site, so it names the
   destination and tells the buyer what to verify instead of inventing a number. */
export const NEIGHBOURHOOD: Destination[] = [
  {
    need: 'An international school option',
    place: 'Oakridge International School',
    area: 'Gachibowli',
    check: 'Campus, curriculum, admissions and the school run route',
  },
  {
    need: 'Another nearby school option',
    place: 'Phoenix Greens School',
    area: 'Kokapet',
    check: 'Grade availability, transport and the actual gate to gate journey',
  },
  {
    need: 'Hospital access',
    place: 'Continental Hospitals',
    area: 'Financial District',
    check: 'Required services, emergency access and travel at the hours that matter',
  },
  {
    need: 'Another healthcare option',
    place: 'Star Hospitals',
    area: 'Nanakramguda',
    check: 'The right facility, the specialty you need and route reliability',
  },
];

export const NEIGHBOURHOOD_NOTE =
  'These are the destinations Godrej Properties names in its neighbourhood information for ' +
  'Godrej Epoque. No distance or drive time is published against any of them, and this page does ' +
  'not take distances from a listing site, so none is given here. Naming a school or a hospital ' +
  'is not a quality ranking and it does not guarantee you a place, a consultation or an ' +
  'emergency response time. Check admissions with the school and clinical services with the ' +
  'hospital, and drive the route yourself on a weekday morning before you decide.';

export const MULTIGEN =
  'For a household with parents or grandparents living in, the shared spaces the brochure ' +
  'supports are a reading lounge, a meditation room, an elderly sit out and a yoga lawn. Ask on ' +
  'a site visit for the step free route from the car park through the lift to the apartment ' +
  'door, because that journey, rather than the amenity list, is what decides whether a home ' +
  'works for someone who cannot manage stairs.';

/* Vastu, in the terms the project itself publishes. The second sentence is the
   one that matters to a buyer and is routinely elided elsewhere. */
export const VASTU =
  'Godrej Epoque publishes its homes as fully Vastu compliant. Full Vastu compliance does not ' +
  'mean every home has an east facing entrance, and those are two different questions. If an ' +
  'east facing entrance is what you want, ask the project team for the plans and the units ' +
  'currently available with that orientation rather than assuming the compliance claim covers ' +
  'it. The orientation of any specific home is marked on its approved floor plan.';

/* Kokapet rent and investment figures are deliberately absent. The numbers in
   circulation are market commentary with no citable source, and a return figure
   is an investment claim, which this page does not make about its own project
   under any sourcing. */

/* ------------------------------------------------- the Telangana record */

export interface GodrejTelanganaProject {
  name: string;
  launch: string;
  reraPossession: string;
}

export const TELANGANA: GodrejTelanganaProject[] = [
  { name: 'Godrej Madison Avenue', launch: 'January 2025', reraPossession: 'January 2029' },
  { name: 'Godrej Regal Pavilion', launch: 'August 2025', reraPossession: 'October 2030' },
  { name: 'Godrej Brooklyn Avenue', launch: 'June 2026', reraPossession: '2031' },
  { name: 'Godrej Epoque', launch: 'October 2026', reraPossession: 'August 2031' },
];

export const TRACK_RECORD_ANSWER =
  'None, so far. Godrej Properties has four registered projects in Telangana and has handed over ' +
  'none of them. All four were launched between January 2025 and October 2026, and the earliest ' +
  'registered possession date among them is January 2029. So there is no Telangana handover ' +
  'record to show you, and this page does not claim one. What the table gives you instead is ' +
  'every Godrej project in the state with the date it was launched and the possession date ' +
  'registered against it, so you can hold those dates as they fall due. If a delivery record in ' +
  'this state is what decides your purchase, this is a young portfolio and you should weigh it ' +
  'that way.';

export const TRACK_RECORD_CAVEAT =
  'A registered possession date is a date committed to with the regulator. It is not evidence ' +
  'that a handover happened on it. Nothing on this page should be read as a claim about how ' +
  'reliably Godrej Properties hands over, in Telangana or anywhere else.';

/* ------------------------------------------------------------- the buyer */

export const POLICIES = [
  {
    q: 'When do I get possession?',
    a: 'The published possession date for Godrej Epoque is August 2031. Godrej Properties publishes one condition on handover: possession follows completion of the payment plan in full.',
  },
  {
    q: 'How does an NRI buy here?',
    a: 'A sales manager takes the discussion over a video call. If you proceed, payment is made online and the home is allotted against it.',
  },
  {
    q: 'What are my rights if possession is late?',
    a: 'The rights in the Real Estate (Regulation and Development) Act, 2016 and the Telangana rules made under it apply, which is the floor for every registered project in the state. No separate delay commitment is published for this project, so do not rely on one described to you verbally. Get it in the agreement.',
  },
  {
    q: 'Are there discounts?',
    a: 'Any discount or revised payment structure is settled at the sales office. None is published.',
  },
];

/* ------------------------------------------------------------------- faqs */

export const FAQS = [
  {
    q: 'What is the possession date for Godrej Epoque?',
    a: 'August 2031. That is the possession date Godrej Properties publishes for the project, which is registered with the Telangana Real Estate Regulatory Authority under P02400011291. It is the date to hold against any other date you are shown for this project, and you can check the registration on the authority portal.',
  },
  {
    q: 'What does a home at Godrej Epoque cost?',
    a: 'A 3 BHK starts at Rs 2.99 Cr and a 4 BHK at Rs 4.35 Cr, both all inclusive. Those figures already carry the floor rise charge, the preferential location charge, parking and the amenities and infrastructure cost. Government taxes, maintenance and the sinking fund are payable on top. They are starting figures for each configuration rather than a quote for a specific home, because the cost sheet for the floor and facing you choose carries the final number.',
  },
  {
    q: 'Is the quoted price at Godrej Epoque all inclusive?',
    a: 'Yes, in the sense that the price is quoted as one all inclusive figure rather than a base price with charges added to it. There is no separate base price for this project. What the figure includes is the base price, the floor rise charge, the preferential location charge, parking and the amenities and infrastructure cost. What it does not include is government taxes, maintenance at Rs 6 per sq ft per month, and the sinking fund at Rs 72 per sq ft.',
  },
  {
    q: 'How far is Godrej Epoque from the Financial District?',
    a: '4.8 km, about 11 minutes by road from the project gate. Gachibowli is 7.1 km and about 17 minutes, HITEC City is 14.3 km and about 23 minutes, and the Outer Ring Road is 200 m and about two minutes away through the Neopolis Trumpet Interchange at Exit 1A, which is open to traffic. Rajiv Gandhi International Airport is 30 km and about 50 minutes. Drive times are indicative and move with the traffic.',
  },
  {
    q: 'Which offices are near Godrej Epoque?',
    a: 'Microsoft, Amazon, Google, Infosys, HCL and ICICI have offices in and around the Financial District and Gachibowli, which are 4.8 km and 7.1 km from the project gate, about 11 and 17 minutes by road. The project sits 200 m from the Outer Ring Road, which is the road most Financial District and Gachibowli commutes use.',
  },
  {
    q: 'What is the maintenance cost at Godrej Epoque?',
    a: 'Rs 6 per sq ft per month, charged on the size of the home, plus a sinking fund of Rs 72 per sq ft and advance maintenance of Rs 144 per sq ft. All three are payable on top of the all inclusive price. Because they are per sq ft rates, ask which area figure the rate is applied to before budgeting from it: the same rate on a carpet area and on a saleable area produce materially different bills.',
  },
  {
    q: 'How many flats are there at Godrej Epoque, and how dense is it?',
    a: `1,018 homes in two towers of 57 floors on 5.03 acres, which is about ${UNITS_PER_ACRE} homes per acre and about ${UNITS_PER_TOWER} per tower. That is a higher figure than a low rise layout on the same land would produce. Homes per acre measures the plot rather than the building: it says nothing about the size of the homes, which run from 1,960 to 3,236 sq ft saleable, or the 65,000 sq ft clubhouse, or how long you wait for a lift, which is set by the 10 passenger lifts in Tower 1 and the 8 in Tower 2. If you compare this against another project, check that the other figure counts homes against registered land the same way, because many published density figures do not.`,
  },
  {
    q: 'What projects has Godrej Properties completed in Telangana so far?',
    a: 'None so far. Godrej Properties has four registered projects in Telangana and has handed over none of them. They were launched between January 2025 and October 2026, and the earliest registered possession date among them is January 2029. Godrej Madison Avenue is registered for January 2029, Godrej Regal Pavilion for October 2030, Godrej Brooklyn Avenue for 2031 and Godrej Epoque for August 2031. If a delivery record in this state is what decides your purchase, this is a young portfolio and you should weigh it that way.',
  },
  {
    q: 'What is the occupancy certificate position at Godrej Epoque?',
    a: 'The one handover condition Godrej Properties publishes is that possession follows completion of the payment plan in full. No separate occupancy certificate policy is published for this project. Ask the sales desk for the position in writing, and ask to see the certificate itself before you accept possession of a home, because that is the document that records a building as fit to occupy.',
  },
  {
    q: 'Is Godrej Epoque RERA registered and approved by HMDA?',
    a: 'Yes. The project is registered with the Telangana Real Estate Regulatory Authority under P02400011291 and carries HMDA permit 2439/HMDA/SWBP/2026, for the project at Survey No. 239 and 240, Plot No. 16 at Kokapet, Gandipet, Ranga Reddy. The registration can be checked on the authority portal, which asks for a captcha, so search the registration number there by hand.',
  },
  {
    q: 'Which payment plans does Godrej Epoque offer?',
    a: 'Three: a construction linked plan, a 20:20:60 plan offered to international buyers, and a 90 per cent down payment plan. The milestone schedule behind each one is not published, so ask for it in writing with the cost sheet and check what each stage triggers before you choose. Any discount or revised structure is settled at the sales office.',
  },
  {
    q: 'What sizes are the homes at Godrej Epoque?',
    a: 'Twelve distinct plans across five variants: 3 BHK Premium, 3 BHK Luxe, 3 BHK Grande, 4 BHK Luxe and 4 BHK Grande. Saleable areas run from 1,960 sq ft for the 3 BHK Premium to 3,236 sq ft for the largest 4 BHK Grande. The sizes usually quoted for this project are saleable areas. The RERA carpet areas are a different and much smaller set, from 1,235 sq ft to 1,997 sq ft, and both are published on this page against every plan.',
  },
  {
    q: 'What is the carpet area at Godrej Epoque?',
    a: 'From 1,235 sq ft on the 3 BHK Premium to 1,997 sq ft on the largest 4 BHK Grande. Across the twelve plans the RERA carpet area is between 60.0 and 63.0 per cent of the saleable area the home is priced on, with the balcony and the utility counted separately again. So a home sold as 3,236 sq ft has a carpet area of about 1,997 sq ft. Carpet area is measured from the unfinished wall and includes the toilet and utility ledge walls. When you compare Godrej Epoque against another project, compare carpet against carpet.',
  },
  {
    q: 'What happens if possession at Godrej Epoque is delayed?',
    a: 'The rights in the Real Estate (Regulation and Development) Act, 2016 and the Telangana rules made under it apply, which is the floor for every registered project in the state. No separate delay commitment is published for this project, so do not rely on one described to you verbally. Get it in the agreement before you sign.',
  },
  {
    q: 'Which schools and hospitals are near Godrej Epoque?',
    a: 'Godrej Properties names four in its neighbourhood information for this project: Oakridge International School in Gachibowli, Phoenix Greens School in Kokapet, Continental Hospitals in the Financial District and Star Hospitals in Nanakramguda. No distance or drive time is published against any of them, so none is given here. Naming a school or hospital is not a quality ranking and does not guarantee a place, a consultation or an emergency response time. Check admissions with the school and clinical services with the hospital, and drive the route yourself on a weekday morning.',
  },
  {
    q: 'Are the homes at Godrej Epoque Vastu compliant, and are they east facing?',
    a: 'Godrej Epoque publishes its homes as fully Vastu compliant. Full Vastu compliance does not mean every home has an east facing entrance, and those are two separate questions worth asking separately. If an east facing entrance matters to you, ask the project team for the plans and the units currently available with that orientation rather than assuming the compliance claim covers it. The orientation of any specific home is marked on its approved floor plan, and the approved plans are published in the digital collateral.',
  },
  {
    q: 'Is Godrej Epoque suitable for a joint family with parents living in?',
    a: 'The homes run to five variants from a 3 BHK Premium at 1,960 sq ft saleable to a 4 BHK Grande at 3,236 sq ft, and the larger plans carry a separate family lounge alongside the living and dining, which is the layout feature that matters most when three generations share a home. The shared spaces the brochure supports include a reading lounge, a meditation room, an elderly sit out and a yoga lawn. On a site visit, walk the step free route from the car park through the lift to the apartment door, because that journey decides whether a home works for someone who cannot manage stairs.',
  },
  {
    q: 'Will there be a metro station near Godrej Epoque?',
    a: 'A corridor towards Kokapet Neopolis is part of the proposed Hyderabad Metro Phase 2 network, but it is not operating, and the alignment and the sanction position have both moved during 2026. No station, distance or opening date is published here for that reason, and none of the commute figures on this page depend on a metro. If you are shown a specific station or date for this micro market, treat it as unconfirmed until the authority publishes it.',
  },
];

/* Hinglish and casually worded versions, folded into the same FAQPage schema so
   the page answers the question in the words a buyer actually types. */
export const CASUAL_FAQS = [
  {
    q: 'Godrej Epoque ka price kya hai?',
    a: '3 BHK Rs 2.99 crore se shuru aur 4 BHK Rs 4.35 crore se, dono all inclusive. Is price mein base price, floor rise charge, PLC, parking aur amenities ka cost already shamil hai. Upar se sirf government taxes, maintenance aur sinking fund lagta hai. Yeh dono starting figure hain, kisi ek ghar ka quote nahi: aapke floor aur facing ka final number cost sheet pe aata hai.',
  },
  {
    q: 'Possession kab milega?',
    a: 'August 2031. Yeh wahi date hai jo Godrej Properties project ke liye publish karti hai, aur project Telangana RERA ke saath P02400011291 ke under registered hai. Agar kahin aur koi doosri date dikhe, toh yeh wali date hold kijiye, aur registration authority ke portal pe khud check kar sakte hain.',
  },
  {
    q: 'Maintenance kitni hai?',
    a: 'Rs 6 per sq ft per month, aapke ghar ke size pe. Saath mein sinking fund Rs 72 per sq ft aur advance maintenance Rs 144 per sq ft. Teenon all inclusive price ke upar hain. Yeh per sq ft rate hain, toh pehle yeh pooch lijiye ki rate kis area pe lagta hai, kyunki carpet aur saleable pe wahi rate bahut alag bill banata hai.',
  },
  {
    q: 'Financial District kitni door hai?',
    a: 'Project gate se 4.8 km, lagbhag 11 minute. Gachibowli 7.1 km aur 17 minute, HITEC City 14.3 km aur 23 minute. ORR sirf 200 metre dur hai, Neopolis Trumpet Interchange Exit 1A se, jo khul chuka hai. Airport 30 km, lagbhag 50 minute. Drive time traffic ke hisaab se badalta hai.',
  },
  {
    q: 'Density zyada hai kya, 1018 flats 5 acre pe?',
    a: `Per acre dekha jaaye toh number zyada hai: lagbhag ${UNITS_PER_ACRE} homes per acre, aur low rise layout isi zameen pe isse kam number deta. Lekin per acre plot ki baat karta hai, building ki nahi. Ghar 1,960 se 3,236 sq ft saleable ke hain, clubhouse 65,000 sq ft ka hai, aur lift ka wait Tower 1 ke 10 aur Tower 2 ke 8 passenger lift se tay hota hai. Kisi doosre project se compare karte waqt yeh check kijiye ki unka number bhi registered land pe isi tarah ginaa gaya hai.`,
  },
  {
    q: 'Godrej ne Hyderabad mein kuch deliver kiya hai ab tak?',
    a: 'Abhi tak nahi. Telangana mein Godrej Properties ke chaar registered project hain, sab January 2025 se October 2026 ke beech launch hue, aur in mein sabse pehli registered possession date January 2029 hai. Toh state mein koi handed over project nahi hai, aur yeh page aisa koi claim nahi karta. Agar aapke liye delivery record hi sabse zaroori hai, toh yeh portfolio naya hai aur usi hisaab se tolna chahiye.',
  },
  {
    q: 'Carpet area kitna hai, aur saleable se kitna kam hai?',
    a: 'Carpet area 1,235 sq ft se 1,997 sq ft tak hai. Jo size aapko batayi jaati hai, 1,960 se 3,236 sq ft, woh saleable area hai. Barah plans mein carpet, saleable ka lagbhag 60 se 63 per cent hai, aur balcony aur utility alag se gine jaate hain. Matlab 3,236 sq ft wale ghar ka carpet lagbhag 1,997 sq ft hai. Doosre project se compare karte waqt carpet ko carpet se hi compare kijiye, warna comparison galat ho jaayega.',
  },
  {
    q: 'Vastu ke hisaab se ghar hai kya, east facing milega?',
    a: 'Godrej Epoque apne homes ko fully Vastu compliant batata hai. Lekin dhyan rakhiye: fully Vastu compliant hone ka matlab yeh nahi ki har ghar ka entrance east facing hai. Yeh do alag sawaal hain. Agar aapko east facing entrance chahiye toh project team se seedha poochiye ki abhi kaun se units us orientation mein available hain, aur unka plan mangwaiye. Kisi bhi ghar ka orientation uske approved floor plan pe marked hota hai, aur woh plans digital collateral mein publish hain.',
  },
  {
    q: 'Aas paas school aur hospital kaun se hain?',
    a: 'Godrej Properties apni neighbourhood information mein chaar naam deti hai: Oakridge International School (Gachibowli), Phoenix Greens School (Kokapet), Continental Hospitals (Financial District) aur Star Hospitals (Nanakramguda). In ke against koi distance ya drive time publish nahi hui hai, isliye yahan bhi nahi di gayi. Naam hona quality ki guarantee nahi hai, na hi admission ya emergency response ki. Admission school se aur clinical services hospital se khud confirm kijiye, aur route weekday subah khud drive karke dekhiye.',
  },
];

/* ---------------------------------------------------------------- sources */

export const SOURCES = [
  {
    name: 'Godrej Properties, project information for Godrej Epoque',
    note: 'Land area, towers, floors, home count, clubhouse area, lifts, basements, home sizes, price inclusions and exclusions, maintenance and sinking fund rates, payment plans, distances and drive times, nearby offices, the Outer Ring Road interchange, the Telangana project list with launch and registered possession dates, and the buyer policies.',
    url: null as string | null,
  },
  {
    name: 'Godrej Epoque official project page',
    note: 'The Telangana RERA registration number, the HMDA permit number, the survey and plot numbers, the August 2031 possession date and the Rs 2.99 Cr and Rs 4.35 Cr starting prices.',
    url: PROJECT_PAGE,
  },
  {
    name: 'Godrej Epoque unit plan',
    note: 'Every area figure on this page: the RERA carpet, balcony, utility and saleable areas for all twelve distinct plans, the five variant names, the floors each plan is drawn for and the refuge floors. It also carries the room by room dimensions for each plan.',
    url: UNIT_PLAN,
  },
  {
    name: 'Godrej Epoque digital collateral',
    note: 'The full set of approved floor plans and the project brochure, which carries the current list of nearby schools and hospitals.',
    url: COLLATERAL,
  },
  {
    name: 'Telangana Real Estate Regulatory Authority',
    note: 'Where registration P02400011291 can be checked against the authority record. The project search asks for a captcha, so it has to be opened and searched by hand rather than linked straight to the project.',
    url: TGRERA_PORTAL,
  },
  {
    name: 'Godrej Epoque: a lifestyle built to last',
    note: 'The named schools and hospitals in the neighbourhood table, the Vastu position and the shared spaces for a multigenerational household. It is the companion article on Project Highlights, and it also covers the architecture and the amenity plan rather than the commercial facts on this page.',
    url: EPOQUE_BLOG,
  },
];

export const DISCLAIMER =
  'This page is published by Godrej Properties Limited about its own project, so read it as the ' +
  'developer speaking rather than as an independent review. Every figure on it comes from the ' +
  'sources listed above, and where a question has no published answer the page says so instead ' +
  'of estimating. Kokapet rent and investment figures are not published here, because the ' +
  'numbers in circulation have no citable source and this page makes no investment claim ' +
  'about its own project. Nothing here is an offer or a contract, and the cost sheet and the ' +
  'agreement carry the terms that bind.';

/* Phrases that may not appear on this page. The first four carry over from the
   Verano gate; the rest are what this project in particular cannot claim. */
export const FORBIDDEN = [
  'low density',
  'all approvals in place',
  'guaranteed',
  'sold out',
  'best project',
  'delivers on time',
  'hands over on time',
  'proven track record',
  'rental yield',
  'assured return',
  'writ petition',
  'clear title',
];

/* Figures in circulation for this project that are wrong or unusable here, so
   the gate fails if any of them reaches the page. */
export const WITHDRAWN = [
  '204 homes per acre',
  '204 units per acre',
  'Rs 2.60 Cr',
  '2.60 Cr',
  'Rs 3.5 Cr',
  '45,000 to',
  '3.2%',
  '4.5%',
];

export const BANNED_SOURCES = [
  '99acres',
  'housing.com',
  'homznspace',
  'magicbricks',
  'squareyards',
  'nobroker',
  'proptiger',
  'epoqueneopolishyderabad',
];
