/**
 * Santorra at Godrej MSR City fact book: the facts, in one place.
 *
 * Published at:
 *   /bengaluru/residential/santorra-at-godrej-msr-city/resources/fact-book
 *
 * Sourcing rules, same as the Verano and Epoque pages:
 *   - The project fact pack the business supplied on 18 December 2026 is the
 *     source for the commercial facts, marked `godrej`. That pack consolidates
 *     the Karnataka RERA record, the 98 unit floor plans, the master layout
 *     plans for Buildings 9, 10 and 11, and the cost sheet format (Annexure F,
 *     14 December 2026).
 *   - The official project page and the Karnataka RERA record are the source
 *     for the registration identity and the completion date, marked `official`.
 *   - Figures worked out from those are marked `computed`, and the page prints
 *     the inputs so the arithmetic can be checked.
 *   - A fact that only a named public report supports is marked `reported` and
 *     is cited inline. Nothing is `reported` unless the citation is in SOURCES.
 *   - No portal, broker or listing site is a source for anything here. There is
 *     deliberately no `third-party` member of `Provenance`, so a broker figure
 *     cannot be added without a type change a reviewer would see.
 *   - Anything the fact pack marked "To confirm" is NOT on this page. The pack
 *     carries yellow To-confirm markers against the launch date, the 2 BHK and
 *     1 BHK starting prices, the specification, the parking ratio per home
 *     type, the sales office address and hours, and what a buyer receives after
 *     registering. Every one of those is held back rather than estimated, and
 *     the release gate fails the build if the phrase reaches the page.
 *   - The pack's "2,500 families" figure for Barca is NOT published. The pack's
 *     own review note flags it as uncited, and the public record at launch is
 *     over 1,450 homes. The cited figure is used instead.
 */

export type Provenance = 'godrej' | 'official' | 'computed' | 'reported';

export interface Fact {
  value: string;
  from: Provenance;
}
const f = (value: string, from: Provenance): Fact => ({ value, from });

/* ------------------------------------------------------------------ routes */

export const SITE = 'https://www.godrejproperties.com';
export const PROJECT_PAGE = `${SITE}/bengaluru/residential/santorra-at-godrej-msr-city`;
/* The reference pages are served from our own origin behind a reverse proxy on
   this one path segment. Godrej and Ethinos agreed on 31 December 2026 that every
   fact book uses `/resources/fact-book`, so Verano, Epoque, Santorra and
   Brookstead all share it. Changing it moves the page, its canonical, its
   breadcrumb and every link that points at it. */
export const REFERENCE_SEGMENT = 'resources';
export const FACT_BOOK = `${PROJECT_PAGE}/${REFERENCE_SEGMENT}/fact-book`;
export const BARCA_PAGE = `${SITE}/bengaluru/residential/barca-at-godrej-msr-city`;
export const TOWNSHIP_PAGE = `${SITE}/bengaluru/residential/godrej-msr-city`;
export const BENGALURU_LISTING = `${SITE}/flats-in-bangalore`;
export const HUB = `${SITE}/project-highlights`;
export const KRERA_PORTAL = 'https://rera.karnataka.gov.in/';

export const UPDATED = '18 December 2026';
export const UPDATED_ISO = '2026-12-18';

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
    'Anything this page does not answer is held by the sales team. The enquiry route on the ' +
    'project page is the current one.',
};

/* ---------------------------------------------------------------- project */

export const PROJECT = {
  name: 'Santorra at Godrej MSR City',
  registeredName: 'SANTORRA AT GODREJ MSR CITY',
  location: 'Devanahalli, North Bengaluru',
  addressLocality: 'Devanahalli',
  addressRegion: 'Karnataka',
  postalCode: '562110',
  street: f(
    'Akkalenahalli-Mallenahalli Village, Kasaba Hobli, Devanahalli Taluk, Bengaluru Rural',
    'godrej',
  ),
  locality: f('Shettigere, off NH 44 (Bellary Road)', 'godrej'),
  reraNumber: f('PRM/KA/RERA/1250/303/PR/041226/009147', 'official'),
  completion: f('31 December 2031', 'official'),
  status: f('New phase, under development; open for registration', 'godrej'),
  theme: f('Santorini: white facades, soft arches and blue accents', 'godrej'),
  developer: f('Godrej Properties Limited, of the Godrej Group, in India since 1897', 'godrej'),
};

/* The names buyers actually use. The registered name is the one in the RERA
   record; the rest are what the fact pack records buyers searching for. These
   are also the schema alternateName values, so the two cannot drift. */
export const ALSO_CALLED = [
  'Godrej Santorra',
  'Santorra Godrej MSR City',
  'Godrej MSR City Santorra',
];

export const NAME_NOTES: [string, string][] = [
  [
    'Santorra, with two r values spelled S-A-N-T-O-R-R-A',
    'The registered name is SANTORRA AT GODREJ MSR CITY. It is one word, with a double r. ' +
      'Searches for Godrej Santorra, Santorra Godrej MSR City and Godrej MSR City Santorra all ' +
      'mean this project.',
  ],
  [
    'Santorra is not Santorini',
    'Santorini is the Greek island the design takes its mood from. Santorra is the project at ' +
      'Devanahalli. A search for Godrej Santorini is almost always looking for this phase, but ' +
      'the project is not in Greece and is not called Santorini.',
  ],
  [
    'Santorra is not Barca',
    'Barca was the first phase of the same township and has its own Karnataka RERA ' +
      'registration. Santorra is the second phase. They are different registrations, different ' +
      'towers and different possession dates.',
  ],
  [
    'MSR is M S Ramaiah',
    'Godrej MSR City is the township. Santorra is a phase inside it, so the full name carries ' +
      'both: Santorra at Godrej MSR City.',
  ],
];

/* ------------------------------------------------------------------ scale */

export const SCALE: [string, Fact][] = [
  ['Towers', f('13 towers in 3 buildings, numbered 9, 10 and 11', 'godrej')],
  ['Homes', f('803', 'godrej')],
  ['Land', f('12.29 acres', 'godrej')],
  ['Height', f('Buildings 9 and 10: basement, stilt and 15 floors', 'godrej')],
  ['Height', f('Building 11: two basements, stilt and 13 floors', 'godrej')],
  ['Homes per typical floor', f('Building 9: 19 · Building 10: 18 · Building 11: 20', 'godrej')],
  ['Clubhouses', f('Two: about 48,000 sq ft within Santorra, and about 1.47 lakh sq ft at Godrej MSR City, shared across the township', 'godrej')],
  ['Township', f('Godrej MSR City, about 62 acres, about 5.6 million sq ft developable', 'godrej')],
];

export const PLAN_SET_UNITS = 795;
export const HOMES = 803;
/* One template literal, deliberately. Written as two interpolated template
   literals joined by +, the production minifier folded the constant wrongly
   and silently dropped the tail of the first segment, so the built page read
   "Godrej states 803the fact pack covers 795". The release gate now asserts
   this sentence survives the build. */
export const HOME_COUNT_NOTE = `Godrej states ${HOMES} homes for the registered phase. The floor-plan set published with the fact pack covers ${PLAN_SET_UNITS} unit positions, so counts on this page that are read off the plans say so. The Karnataka RERA record carries the registered count.`;

/* ------------------------------------------------------------------ homes */

export interface HomeType {
  type: string;
  beds: string;
  carpetLow: number;
  carpetHigh: number;
  saleLow: number;
  saleHigh: number;
  balconies: string;
  where: string;
  price: string;
}

/* Areas are as printed on the Santorra unit floor plans. */
export const HOME_TYPES: HomeType[] = [
  {
    type: '3 BHK Luxe',
    beds: '3 bed, 3 bath',
    carpetLow: 1063.8,
    carpetHigh: 1261.43,
    saleLow: 1938.7,
    saleHigh: 2309.09,
    balconies: '2',
    where: 'All three buildings; every home in Building 11 Towers A, C and E',
    price: 'On request',
  },
  {
    type: '3 BHK Premium',
    beds: '3 bed, 2 bath',
    carpetLow: 960.15,
    carpetHigh: 991.36,
    saleLow: 1705.46,
    saleHigh: 1805.06,
    balconies: '1 or 2',
    where: 'Buildings 9 and 10',
    price: 'From Rs 2.09 Cr',
  },
  {
    type: '2 BHK',
    beds: '2 bed, 2 bath',
    carpetLow: 676.41,
    carpetHigh: 815.16,
    saleLow: 1155.88,
    saleHigh: 1389.96,
    balconies: '1',
    where: 'All three buildings',
    price: 'On request',
  },
  {
    type: '1 BHK',
    beds: '1 bed, 1 bath',
    carpetLow: 771.56,
    carpetHigh: 791.15,
    saleLow: 1454.86,
    saleHigh: 1486.4,
    balconies: '1',
    where: 'Building 11, first floor only, 5 homes',
    price: 'On request',
  },
];

export const PRICE_FROM = 'Rs 2.09 Cr';
export const NO_FOUR_BHK =
  'There is no 4 BHK at Santorra. The floor plans cover 1 BHK, 2 BHK, 3 BHK Premium and 3 BHK ' +
  'Luxe, and the largest layout is the Building 11 3 BHK Luxe at up to 1,261 sq ft of RERA ' +
  'carpet area.';

export const AREA_DEFINITIONS: [string, string][] = [
  [
    'RERA carpet area',
    'The net usable floor area inside the home, including internal partition walls but ' +
      'excluding external walls, service shafts, exclusive balconies and open terraces. This is ' +
      'the area the Real Estate (Regulation and Development) Act, 2016 defines and the one the ' +
      'Agreement for Sale is written against.',
  ],
  [
    'Saleable area',
    'Carpet area plus balcony and utility, plus a share of the common areas. It is a pricing ' +
      'convention, not a statutory measure.',
  ],
  [
    'How the plans measure',
    'Dimensions are structure to structure. Carpet area is calculated from the unfinished wall ' +
      'and includes toilet ledge walls. Balcony area includes the up-stand.',
  ],
];

/* Typical room sizes, as printed on the plans. */
export const ROOMS: [string, string, string, string, string][] = [
  ['Living and dining', '20\'2" x 13\'9"', '21\'2" x 17\'6"', '19\'8" x 13\'9"', 'Living 11\' x 9\'1"; dining 14\'11" x 11\'1"'],
  ['Master bedroom', '13\' x 11\'2"', '14\'6" x 11\'8"', '13\' x 11\'2"', '15\'2" x 11\'7"'],
  ['Bedroom 2', '12\'10" x 10\'11"', '15\'6" x 11\'', '12\'4" x 10\'11"', '12\'4" x 10\'6"'],
  ['Bedroom 3', '12\'2" x 11\'', '13\'6" x 11\'', '11\'2" x 10\'6"', 'Not applicable'],
  ['Kitchen', '11\' x 8\'', '13\' x 8\'6"', '11\' x 8\'', '10\'11" x 8\''],
  ['Utility', '11\'5" x 3\'6"', '11\'11" x 3\'6"', '11\'5" x 3\'6"', '5\'5" x 3\''],
  ['Toilets', '3', '3', '2', '2'],
];
export const ROOM_HEADS = [
  'Room',
  '3 BHK Luxe, Buildings 9 and 10',
  '3 BHK Luxe, Building 11',
  '3 BHK Premium',
  '2 BHK, larger layout',
];
export const ROOM_NOTE =
  'Corner 3 BHK Luxe homes, at Building 9 Tower D unit 05 and Building 10 Tower A unit 05, are ' +
  'larger, at about 1,215 to 1,217 sq ft of carpet area with a living and dining room of about ' +
  '22\'5" to 22\'10" by 16\'3". The largest layout of all is the first-floor 3 BHK Luxe in ' +
  'Building 11, at 1,261.43 sq ft of carpet area and 2,309.09 sq ft saleable.';

/* ----------------------------------------------------------------- money */

export const PAYMENT_PLAN: [string, string, string][] = [
  ['On booking', '5%', '5%'],
  ['Within 15 days of booking', '5%', '10%'],
  ['Within 60 days of booking', '10%', '20%'],
  ['On completion of excavation', '10%', '30%'],
  ['On completion of the 2nd floor', '7.5%', '37.5%'],
  ['On completion of the 5th floor', '7.5%', '45%'],
  ['On completion of the 9th floor', '10%', '55%'],
  ['On completion of the 12th floor', '7.5%', '62.5%'],
  ['On completion of the terrace', '7.5%', '70%'],
  ['On commencement of external painting', '10%', '80%'],
  ['On receipt of the Fire CC', '10%', '90%'],
  ['On notice of possession', '10%', '100%'],
];

export const PAYMENT_NOTE =
  'A construction-linked plan, set out in Annexure F of the Application Form. Every milestone ' +
  'after booking refers to the buyer\'s own tower, not to the project as a whole, so two buyers ' +
  'in different towers pay on different dates. GST is added to each instalment, and the buyer ' +
  'deducts 1% TDS under section 194IA of the Income-tax Act, 1961 and hands over the ' +
  'certificate. Advance maintenance and the sinking fund fall due with the possession notice.';

export const FIRST_SIXTY_DAYS =
  '20% of the sale consideration plus GST is paid in the first 60 days: 5% on booking, 5% ' +
  'within 15 days and 10% within 60 days. Application money is 10% of the sale consideration, ' +
  'which is the first two of those instalments.';

export const COST_ITEMS: [string, string, string][] = [
  ['Flat cost', 'Part of the sale consideration, and it already includes covered car parking', '5%'],
  ['Infrastructure charges', 'Part of the sale consideration', '5%'],
  ['Floor rise and preferred location charges', 'Where they apply', '5%'],
  ['Advance maintenance charges', 'An estimated other charge, paid at possession', '18%'],
  ['Sinking fund deposit', 'An estimated other charge, paid at possession', 'None'],
  [
    'Stamp duty and registration',
    'Paid by the buyer on actuals. The Agreement for Sale is registered within 30 days of booking',
    'None',
  ],
  [
    'Fit-out, move-in and move-out, society maintenance',
    'Communicated and collected around possession',
    'None',
  ],
];

export const GST_NOTE =
  'A 1 BHK whose sale consideration is under Rs 45 lakh attracts 1% GST in place of 5%. GST ' +
  'rates follow the regulations in force and can change.';

export const SAMPLE_UNIT: [string, string][] = [
  ['Home', 'Building 11, Tower A, 4th floor, unit 02. A 3 BHK Luxe, entrance facing northeast'],
  ['RERA carpet area', '115.19 sq m, which is 1,239.91 sq ft'],
  ['Exclusive area', '21.39 sq m: balcony 16.34 and utility 5.05'],
  ['Total area', '136.58 sq m. Saleable area 2,278.73 sq ft'],
  ['Parking', 'One single car park, 5.5 m by 2.5 m'],
  ['Infrastructure charges', 'Rs 6,83,619'],
  ['Advance maintenance', 'Rs 3,28,137, plus 18% GST'],
  ['Sinking fund deposit', 'Rs 1,64,069'],
];

export const SAMPLE_NOTE =
  'From the draft cost sheet dated 14 December 2026 for unit B11-A-0402. The flat cost is the ' +
  'one on the buyer\'s own cost sheet, so it is not reproduced here. The three charges above ' +
  'are the ones that do not change with the price negotiated. Pay only into the Santorra ' +
  'collection account named on your own Godrej cost sheet, and take those account details from ' +
  'that sheet or the sales team rather than from any other source.';

export const COST_TERMS: string[] = [
  'The cost sheet is Annexure F and forms part of the Application Form.',
  'Application money is 10% of the sale consideration. If the cheque for it is not honoured the first time, Godrej may cancel the Application Form.',
  'Cheque dishonour charges are Rs 5,000 the first time and Rs 10,000 the second. After that only demand drafts are accepted.',
  'The buyer deducts 1% TDS under section 194IA of the Income-tax Act, 1961 on each payment and submits the TDS certificate.',
  'Stamp duty, registration and any present or future government levy are paid by the buyer on actuals, and the Agreement for Sale must be registered within 30 days of booking.',
  'Estimated other charges are compulsory, are payable over and above the sale consideration, and can change.',
  'Taxes and government levies are not refundable.',
  'Payments go to the M S Ramaiah Ventures LLP - Santorra at Godrej MSR City Collection Account at HDFC Bank. NRI buyers can remit to it through NRE, NRO or FCNR channels.',
];

export const PARKING =
  'Covered car parking is included in the flat cost on the Santorra cost sheet, so it is not a ' +
  'separate line. The draft cost sheet for a 3 BHK Luxe in Building 11 allots one single car ' +
  'park of 5.5 m by 2.5 m. Parking sits in the basements: Buildings 9 and 10 each have one ' +
  'basement and a stilt level, and Building 11 has two basements and a stilt level. The number ' +
  'of car parks for each home type is set on your own cost sheet.';

/* --------------------------------------------------------------- facing */

export const FACING: [string, number][] = [
  ['Northeast', 390],
  ['Northwest', 365],
  ['Southeast', 26],
  ['Southwest', 14],
];

export const FACING_NOTE =
  `Counted across the ${PLAN_SET_UNITS} unit positions in the floor-plan set. Every Santorra ` +
  'floor plan marks the direction the main entrance faces and carries a north arrow, so the ' +
  'kitchen, the master bedroom and a pooja space can be read against it on the plan of the ' +
  'exact home you are shortlisting. South-facing entrances are limited to two 2 BHK stacks: ' +
  'Building 10 Tower C unit 05 faces southwest, and Building 11 Tower B unit 02 and Tower D ' +
  'unit 03 face southeast. Godrej has not published a Vastu certification for Santorra, and ' +
  'this page does not claim one.';

/* ------------------------------------------------------------- the theme */

export const THEME_POINTS: [string, string][] = [
  [
    'What the theme actually is',
    'Santorra takes its name and its mood from Santorini, the Greek island in the Aegean. In ' +
      'built form that means white facades, soft arches and blue accents, with water and shade ' +
      'carried through the pool decks and the landscaped courts.',
  ],
  [
    'Why a second Mediterranean phase',
    'Barca, the first phase of the township, was Barcelona-inspired. Santorra moves along the ' +
      'same Mediterranean coast to the Greek islands, so the two phases share a family ' +
      'resemblance without repeating each other.',
  ],
  [
    'What a theme does and does not tell you',
    'A design theme describes the elevation, the colour palette and the landscape. It is not a ' +
      'specification, and it does not change the carpet area, the payment plan or the ' +
      'completion date. Those are set out elsewhere on this page.',
  ],
];

/* ------------------------------------------------------- Santorra v Barca */

export const VS_BARCA: [string, string, string][] = [
  ['Phase', 'Second phase', 'First phase'],
  ['Status', 'Open for registration', 'Sold out'],
  ['Theme', 'Santorini, Greek island', 'Barcelona, Mediterranean'],
  [
    'Karnataka RERA',
    'PRM/KA/RERA/1250/303/PR/041226/009147',
    'PRM/KA/RERA/1250/303/PR/010425/007644',
  ],
  ['Price', '3 BHK from Rs 2.09 Cr', 'Launched from Rs 1.37 Cr, a past launch price'],
  ['RERA completion', '31 December 2031', 'March 2030'],
  ['Clubhouse within the phase', 'About 48,000 sq ft', 'Not published separately'],
  ['Township clubhouse', 'About 1.47 lakh sq ft, shared', 'About 1.47 lakh sq ft, shared'],
];

export const BARCA_LAUNCH =
  'Godrej Properties launched Barca, the first phase of Godrej MSR City, in April 2025, and ' +
  'announced in June 2025 that it had sold over 1,450 homes for more than Rs 2,000 crore, ' +
  'across more than 2.2 million sq ft. The company said at the time that a substantial part of ' +
  'the township remained to be launched. Barca is now sold out, and Santorra is the phase that ' +
  'is open.';

/* ------------------------------------------------------------- distances */

export const DISTANCES: [string, string][] = [
  [
    'Transport',
    'NH 44, Bellary Road, 2 km · Doddajala metro station on the Blue Line, upcoming, 6 km · ' +
      'Kempegowda International Airport 9 km · Peripheral Ring Road, upcoming, 12 km · ' +
      'Satellite Town Ring Road 15 km',
  ],
  [
    'Workplaces',
    'Aero City 6 km · IFCI Financial City 8 km · KIADB Hardware Tech Park 8 km · Signature ' +
      'Business Park 8 km · KIADB Aerospace Tech Park 9 km · Horizon, an Amazon office, 11 km · ' +
      'Ecopolis, Hinduja, 12 km · Bagmane Sierra 17 km · L&T Tech Park 18 km · Manyata Tech ' +
      'Park 21 km · Karle Town SEZ 23 km',
  ],
  [
    'Schools and colleges',
    'Jawahar Navodaya Vidyalaya 9 km · Stone Hill International School 10 km · Sir M. ' +
      'Visvesvaraya Institute of Technology 10 km · Canadian International School 14 km · Reva ' +
      'University 14 km · Delhi Public School Bengaluru North 15 km · Ryan International School ' +
      '21 km',
  ],
  [
    'Hospitals',
    'Relive Hospital 11 km · Cytecare Hospital 11 km · Sparsh Hospital 14 km · Manipal Hospital ' +
      '19 km · Aster CMI 21 km · Baptist Hospital 21 km',
  ],
  [
    'Malls and hotels',
    '13 Degree Mall 2 km · JW Marriott 2 km · Taj Airport Hotel 7 km · Bhartiya Mall of ' +
      'Bengaluru 16 km · Galleria Mall 17 km · Mall of Asia 18 km · Elements Mall 22 km',
  ],
];

export const DISTANCE_NOTE =
  'Approximate road distances from the project site, read off Google Maps and rounded. Travel ' +
  'time is a different question from distance on the airport corridor, so allow for peak-hour ' +
  'traffic on NH 44. Devanahalli sits roughly 25 km north of central Bengaluru.';

export const METRO_NOTE =
  'The Doddajala station is on the Blue Line, the 58.19 km corridor that will link Central Silk ' +
  'Board to Kempegowda International Airport by way of KR Puram and Hebbal. Trial running began ' +
  'in November 2026. The first section is targeted to open from mid-2027 and the full line in ' +
  'March 2028, a date that has already moved more than once. Treat the metro as a medium-term ' +
  'benefit and the road as the link that works today.';

/* ------------------------------------------------------------- amenities */

export const AMENITIES: [string, string][] = [
  [
    "In Santorra's clubhouse, about 48,000 sq ft",
    'Banquet hall, cafe, kids\' play arena, party terrace, auditorium and guest rooms',
  ],
  [
    'In the township clubhouse, about 1.47 lakh sq ft',
    'At Godrej MSR City and shared across its phases, Santorra included. Godrej has not ' +
      'published a separate facility list for it.',
  ],
  [
    'Outdoors',
    'Lap pool, kids\' pool and jacuzzi, pet park, futsal and tennis courts, paddle court, mini ' +
      'golf, net cricket, skating rink, wall climbing, sand pit, cycle and jogging tracks, ' +
      'outdoor gym, amphitheatre and landscaped gardens',
  ],
  ['In the towers', 'Gym, games room, co-working area, creche, and a clinic and pharmacy'],
];

/* ------------------------------------------------------------- approvals */

export const APPROVALS: [string, Fact][] = [
  ['Karnataka RERA registration', PROJECT.reraNumber],
  ['Registered project name', f(PROJECT.registeredName, 'official')],
  ['RERA completion date', PROJECT.completion],
  ['Developer', PROJECT.developer],
  [
    'Payments collected by',
    f('M S Ramaiah Ventures LLP - Santorra at Godrej MSR City Collection Account, HDFC Bank', 'godrej'),
  ],
];

export const RERA_NOTE =
  'Verify any registration yourself at rera.karnataka.gov.in: open the registered projects ' +
  'search and enter the number or the project name. The record shows the promoter, the carpet ' +
  'areas and the declared completion date. Search for Santorra and for Barca separately, ' +
  'because each phase has its own record. Where this page and the RERA record differ, the RERA ' +
  'record and the Agreement for Sale govern.';

export const RERA_PROTECTIONS: [string, string][] = [
  [
    'Seventy per cent in a separate account',
    'A promoter must deposit 70% of the money collected from buyers in a separate account and ' +
      'use it only for that project\'s construction and land cost.',
  ],
  [
    'Five years on structural defects',
    'A promoter must repair a structural defect reported within five years of possession at no ' +
      'charge to the buyer. The Agreement for Sale sets out how to report one.',
  ],
  [
    'Interest if possession is late',
    'Delay remedies come from the Act and the Karnataka rules and are written into the ' +
      'Agreement for Sale. They include interest for the period of the delay. Read the ' +
      'possession and delay clauses before you sign.',
  ],
  [
    'Quarterly progress on the public record',
    'A registered promoter files progress updates, and they are public on the Karnataka RERA ' +
      'portal.',
  ],
];

/* ------------------------------------------------------------------ FAQs */

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'What is Santorra at Godrej MSR City?',
    a:
      'Santorra at Godrej MSR City is the second phase of Godrej Properties\' Godrej MSR City ' +
      'township at Devanahalli, North Bengaluru. It is Santorini-themed, has 13 towers in three ' +
      'buildings and 803 homes on 12.29 acres, and is registered with Karnataka RERA as ' +
      'SANTORRA AT GODREJ MSR CITY under PRM/KA/RERA/1250/303/PR/041226/009147, with a ' +
      'completion date of 31 December 2031. Its 3 BHK homes start from Rs 2.09 Cr.',
  },
  {
    q: 'Is Godrej Santorra the same as Santorra at Godrej MSR City?',
    a:
      'Yes. The registered name is SANTORRA AT GODREJ MSR CITY. Buyers also search for it as ' +
      'Godrej Santorra, Santorra Godrej MSR City and Godrej MSR City Santorra, and all of those ' +
      'mean the same phase at Devanahalli. The name is spelled with a double r.',
  },
  {
    q: 'Is Santorra the same as Godrej Santorini?',
    a:
      'No, and the confusion is understandable. Santorini is the Greek island the design takes ' +
      'its mood from, which is why the phase is called Santorra and why the elevations use ' +
      'white facades, soft arches and blue accents. The project itself is at Devanahalli in ' +
      'North Bengaluru and its registered name is SANTORRA AT GODREJ MSR CITY. There is no ' +
      'Godrej project called Santorini.',
  },
  {
    q: 'Is Santorra the new name for Barca?',
    a:
      'No. Barca was the first phase of Godrej MSR City and Santorra is the second. They have ' +
      'separate Karnataka RERA registrations, separate towers and separate completion dates. ' +
      'Barca is sold out, so a buyer looking for a home at Godrej MSR City today is looking at ' +
      'Santorra.',
  },
  {
    q: 'What is the difference between Barca and Santorra at Godrej MSR City?',
    a:
      'Barca is the first phase, Barcelona-inspired and sold out, registered under ' +
      'PRM/KA/RERA/1250/303/PR/010425/007644 with possession in March 2030. Santorra is the ' +
      'second phase, Santorini-themed and open for registration, registered under ' +
      'PRM/KA/RERA/1250/303/PR/041226/009147 with a completion date of 31 December 2031. ' +
      'Santorra\'s 3 BHK homes start from Rs 2.09 Cr; Barca launched from Rs 1.37 Cr, which is ' +
      'a past launch price and not a guide to Santorra. Santorra has its own clubhouse of about ' +
      '48,000 sq ft, and residents also use the clubhouse of about 1.47 lakh sq ft at Godrej ' +
      'MSR City, which is shared across the township rather than belonging to either phase.',
  },
  {
    q: 'Are there Santorini-themed or Greek island inspired apartments in Bengaluru?',
    a:
      'Santorra at Godrej MSR City at Devanahalli, North Bengaluru, is a Santorini-themed phase ' +
      'by Godrej Properties, with white facades, soft arches and blue accents, and water and ' +
      'shade carried through the pool decks and landscaped courts. The earlier phase of the ' +
      'same township, Barca, was Barcelona-inspired and is sold out, so both phases draw on the ' +
      'Mediterranean.',
  },
  {
    q: 'What does a Santorini-themed apartment project actually mean?',
    a:
      'It describes the architecture and the landscape rather than the home itself: white ' +
      'facades, soft arched openings, blue accents and a lot of water and shade, which is the ' +
      'visual language of the Cycladic islands. It does not change the carpet area, the ' +
      'specification, the payment plan or the completion date, so judge a themed project on the ' +
      'same facts as any other.',
  },
  {
    q: 'What is the price of Santorra at Godrej MSR City?',
    a:
      'A 3 BHK at Santorra starts from Rs 2.09 Cr. That is the 3 BHK Premium, which has three ' +
      'bedrooms and two bathrooms. Prices for the 3 BHK Luxe, the 2 BHK and the 1 BHK are ' +
      'shared on request. GST, stamp duty, registration, floor-rise and preferred-location ' +
      'charges are additional, and the binding price is the one in the Application Form and the ' +
      'Agreement for Sale.',
  },
  {
    q: 'What configurations are available at Santorra at Godrej MSR City?',
    a:
      'Four. A 3 BHK Premium with two bathrooms, about 960 to 991 sq ft of RERA carpet area. A ' +
      '3 BHK Luxe with three bathrooms, about 1,064 to 1,261 sq ft. A 2 BHK with two bathrooms, ' +
      'about 676 to 815 sq ft. And five 1 BHK homes on the first floor of Building 11, about ' +
      '772 to 791 sq ft.',
  },
  {
    q: 'Does Santorra at Godrej MSR City have 4 BHK homes?',
    a:
      'No. The floor plans cover 1 BHK, 2 BHK, 3 BHK Premium and 3 BHK Luxe only. The largest ' +
      'layout is the 3 BHK Luxe in Building 11, at up to 1,261 sq ft of RERA carpet area and ' +
      '2,309 sq ft saleable.',
  },
  {
    q: 'What is the difference between 3 BHK Premium and 3 BHK Luxe at Santorra?',
    a:
      'A 3 BHK Premium has three bedrooms and two bathrooms and about 960 to 991 sq ft of ' +
      'carpet area, and sits in Buildings 9 and 10. A 3 BHK Luxe has three bathrooms, about ' +
      '1,064 to 1,261 sq ft, a larger living and dining room and two balconies. The Luxe homes ' +
      'in Building 11 are the largest at Santorra.',
  },
  {
    q: 'What is the payment plan at Santorra at Godrej MSR City?',
    a:
      'A construction-linked plan tied to the buyer\'s own tower: 5% on booking, 5% within 15 ' +
      'days, 10% within 60 days, 10% on excavation, 7.5% each on the 2nd and 5th floors, 10% on ' +
      'the 9th floor, 7.5% each on the 12th floor and the terrace, 10% when external painting ' +
      'starts, 10% on the Fire CC and 10% on the notice of possession. GST is added to each ' +
      'instalment. Advance maintenance and the sinking fund fall due at possession.',
  },
  {
    q: 'How much do I pay in the first 60 days at Santorra at Godrej MSR City?',
    a:
      '20% of the sale consideration plus GST: 5% on booking, 5% within 15 days and 10% within ' +
      '60 days. Application money is 10% of the sale consideration, which is the first two of ' +
      'those instalments. The remaining 80% follows construction of your own tower.',
  },
  {
    q: 'Is the price at Santorra at Godrej MSR City all-inclusive?',
    a:
      'No. The sale consideration is the flat cost, which already includes covered car parking, ' +
      'plus infrastructure charges. Advance maintenance and a sinking fund deposit are ' +
      'estimated other charges payable at possession. GST is charged on each instalment, stamp ' +
      'duty and registration are paid on actuals, and fit-out, move-in and society charges are ' +
      'collected around possession. Ask for the full cost sheet before you book.',
  },
  {
    q: 'Is car parking included in the price at Santorra?',
    a:
      'Yes. On the Santorra cost sheet, covered car parking sits inside the flat cost rather ' +
      'than as a separate charge. The draft cost sheet for a 3 BHK Luxe in Building 11 allots ' +
      'one single car park of 5.5 m by 2.5 m. Parking is in the basements. Check the parking ' +
      'allotted to your own home on your own cost sheet.',
  },
  {
    q: 'What GST applies at Santorra at Godrej MSR City?',
    a:
      'Under the rates in force, 5% on the flat cost, on floor-rise and preferred-location ' +
      'charges and on infrastructure charges, and 18% on advance maintenance. A 1 BHK whose ' +
      'sale consideration is under Rs 45 lakh attracts 1% in place of 5%. Stamp duty and ' +
      'registration are separate and are paid on actuals. GST rates can change.',
  },
  {
    q: 'When is possession of Santorra at Godrej MSR City?',
    a:
      'The completion date registered with Karnataka RERA is 31 December 2031, and that is the ' +
      'date the Agreement for Sale is written against. Barca\'s possession date of March 2030 ' +
      'applies to Barca only.',
  },
  {
    q: 'Is Santorra at Godrej MSR City RERA registered?',
    a:
      'Yes. It is registered with the Karnataka Real Estate Regulatory Authority as SANTORRA AT ' +
      'GODREJ MSR CITY under PRM/KA/RERA/1250/303/PR/041226/009147. Barca holds a separate ' +
      'registration. Verify either at rera.karnataka.gov.in before you book.',
  },
  {
    q: 'How far is Santorra at Godrej MSR City from Kempegowda International Airport?',
    a:
      'About 9 km by road, with NH 44, the Bellary Road, about 2 km away. That is the link that ' +
      'works today. The upcoming Doddajala metro station on the Blue Line is about 6 km away.',
  },
  {
    q: 'Is there a metro station near Santorra at Godrej MSR City?',
    a:
      'The Doddajala station on the Blue Line is about 6 km away and is still being built. The ' +
      'Blue Line is a 58.19 km corridor from Central Silk Board to the airport by way of KR ' +
      'Puram and Hebbal. Trial running began in November 2026, the first section is targeted ' +
      'from mid-2027 and the full line in March 2028. That date has moved before, so treat the ' +
      'metro as a medium-term benefit.',
  },
  {
    q: 'Where exactly is Santorra at Godrej MSR City?',
    a:
      'At Akkalenahalli-Mallenahalli Village, Kasaba Hobli, Devanahalli Taluk, Bengaluru Rural, ' +
      'Karnataka 562110, at Shettigere off NH 44 on the North Bengaluru airport corridor, ' +
      'roughly 25 km north of central Bengaluru.',
  },
  {
    q: 'Which direction do the homes at Santorra face?',
    a:
      'Across the 795 unit positions in the floor-plan set, 390 entrances face northeast and ' +
      '365 northwest, so the large majority face north of east or west. Only 40 face south: 26 ' +
      'southeast and 14 southwest, and all of those are 2 BHK homes, at Building 10 Tower C ' +
      'unit 05 and at Building 11 Tower B unit 02 and Tower D unit 03. Every plan carries a ' +
      'north arrow, so you can check the exact home you shortlist. Godrej has not published a ' +
      'Vastu certification for the project.',
  },
  {
    q: 'What is the carpet area and how does it differ from saleable area?',
    a:
      'RERA carpet area is the net usable floor area inside the home, including internal ' +
      'partition walls but excluding external walls, service shafts, exclusive balconies and ' +
      'open terraces. Saleable area adds balcony and utility and a share of the common areas, ' +
      'and is a pricing convention rather than a statutory measure. Both are printed on every ' +
      'Santorra floor plan.',
  },
  {
    q: 'How large is the Godrej MSR City township?',
    a:
      'About 62 acres at Devanahalli, with roughly 5.6 million sq ft of developable area, built ' +
      'in phases. Santorra covers 12.29 acres of it. Barca was the first phase and is sold out.',
  },
  {
    q: 'What amenities does Santorra at Godrej MSR City have?',
    a:
      'Two clubhouses. Santorra\'s own is about 48,000 sq ft, with a banquet hall, cafe, ' +
      'kids\' play arena, party terrace, auditorium and guest rooms. Residents also use the ' +
      'clubhouse of about 1.47 lakh sq ft at Godrej MSR City, shared across the township. Outdoors there is a lap pool, a kids\' pool and ' +
      'jacuzzi, a pet park, futsal and tennis courts, a paddle court, mini golf, net cricket, a ' +
      'skating rink, wall climbing, a sand pit, cycle and jogging tracks, an outdoor gym, an ' +
      'amphitheatre and landscaped gardens. The towers add a gym, games room, co-working area, ' +
      'creche, and a clinic and pharmacy.',
  },
  {
    q: 'Who develops Santorra at Godrej MSR City, and who do payments go to?',
    a:
      'Santorra is developed under the Godrej Properties brand, with Godrej Properties Limited ' +
      'of the Godrej Group, in India since 1897. Buyer payments go to the M S Ramaiah Ventures ' +
      'LLP - Santorra at Godrej MSR City Collection Account at HDFC Bank. Take the account ' +
      'details only from your own Godrej cost sheet or the sales team, never from a third party.',
  },
  {
    q: 'Can NRIs and OCI cardholders buy at Santorra at Godrej MSR City?',
    a:
      'Yes. NRIs, persons of Indian origin and OCI cardholders may buy residential property in ' +
      'India under the RBI framework, paying through normal banking channels or from an NRE, ' +
      'NRO or FCNR account. Agricultural land, farmhouses and plantations are excluded. Foreign ' +
      'nationals who are not NRIs or OCIs face restrictions under FEMA that depend on residency ' +
      'and visa status, so speak to your bank or a legal adviser first.',
  },
  {
    q: 'What protections do I have as a buyer under RERA?',
    a:
      'A promoter must keep 70% of the money collected from buyers in a separate account for ' +
      'that project, must repair structural defects reported within five years of possession at ' +
      'no charge, and owes interest for the period of any delay in possession on the terms in ' +
      'the Agreement for Sale and the Karnataka rules. Quarterly progress is filed on the ' +
      'public record.',
  },
  {
    q: 'What happens if I cancel my booking at Santorra?',
    a:
      'Cancellation and refund terms are in the Application Form and the Agreement for Sale, ' +
      'and so are the terms for transferring or nominating a booking before possession. Read ' +
      'both before you pay the booking amount, and ask the sales team before booking if you may ' +
      'need to resell.',
  },
  {
    q: 'Is there aircraft noise at Santorra at Godrej MSR City?',
    a:
      'Noise from flights depends on the tower, the floor and the flight paths in use, so this ' +
      'is a question the page cannot answer for a specific home. Visit the site at different ' +
      'times of day and ask the sales team which towers face the airport side.',
  },
  {
    q: 'Is a completion date of December 2031 a long wait?',
    a:
      'It is about five years from registration, which suits a buyer who wants staged payments ' +
      'and time to arrange finance, and does not suit anyone who needs to move in now. A ' +
      'construction-linked plan means most of the money follows the building rather than ' +
      'falling due at booking. If you need a home sooner, a ready-to-move apartment is the ' +
      'better fit.',
  },
  {
    q: 'Can property prices fall?',
    a:
      'Yes. Prices can fall as well as rise, and no developer or adviser can promise ' +
      'appreciation. Nothing on this page is a forecast or a guarantee of return. The checks ' +
      'that are within a buyer\'s control are the RERA record, the Agreement for Sale, the ' +
      'developer\'s delivery history and the state of local infrastructure.',
  },
];

/* A short set in the Hinglish a Bengaluru buyer actually types. These are
   separate from FAQS so the gate can count them and so the English set stays
   the canonical wording. */
export const CASUAL_FAQS: Faq[] = [
  {
    q: 'Santorra aur Barca mein kya difference hai?',
    a:
      'Barca Godrej MSR City ka pehla phase tha aur ab sold out hai. Santorra doosra phase hai ' +
      'aur abhi registration ke liye open hai. Dono ka Karnataka RERA registration alag hai, ' +
      'towers alag hain aur completion date alag hai: Barca March 2030, Santorra 31 December ' +
      '2031. Santorra ke 3 BHK Rs 2.09 Cr se shuru hote hain.',
  },
  {
    q: 'Santorra at Godrej MSR City mein 3 BHK ka price kya hai?',
    a:
      '3 BHK Rs 2.09 Cr se shuru hota hai, jo 3 BHK Premium hai, teen bedroom aur do bathroom ' +
      'ke saath. GST, stamp duty, registration aur floor-rise charges alag se lagte hain. Jo ' +
      'price Application Form aur Agreement for Sale mein likha hai, wahi final hai.',
  },
  {
    q: 'Airport Santorra se kitni door hai?',
    a:
      'Kempegowda International Airport road se lagbhag 9 km hai, aur NH 44 sirf 2 km. Doddajala ' +
      'metro station lagbhag 6 km hai lekin abhi ban raha hai. Peak hours mein NH 44 par traffic ' +
      'ke liye extra time rakhiye.',
  },
  {
    q: 'Booking ke pehle 60 din mein kitna paisa dena padega?',
    a:
      'Sale consideration ka 20% plus GST: booking par 5%, 15 din ke andar 5%, aur 60 din ke ' +
      'andar 10%. Application money 10% hoti hai. Baaki 80% aapke apne tower ke construction ke ' +
      'saath milestone-wise jaata hai.',
  },
  {
    q: 'Kya Santorra RERA registered hai?',
    a:
      'Haan. Karnataka RERA mein SANTORRA AT GODREJ MSR CITY ke naam se, number ' +
      'PRM/KA/RERA/1250/303/PR/041226/009147. Booking se pehle rera.karnataka.gov.in par khud ' +
      'verify kar lijiye. Barca ka registration alag hai.',
  },
  {
    q: 'Ghar ka mukh kis disha mein hai?',
    a:
      'Floor-plan set ke 795 units mein se 390 ka entrance northeast aur 365 ka northwest hai. ' +
      'Sirf 40 south ki taraf hain, aur woh sab 2 BHK hain. Har plan par north arrow hai, to ' +
      'jo ghar aap shortlist karein uska plan dekh lijiye. Godrej ne Vastu certification ' +
      'publish nahi ki hai.',
  },
];

/* --------------------------------------------------------------- sources */

export interface Source {
  label: string;
  href?: string;
  note: string;
}

export const SOURCES: Source[] = [
  {
    label: 'Karnataka RERA, registered project SANTORRA AT GODREJ MSR CITY',
    href: KRERA_PORTAL,
    note:
      'Registration PRM/KA/RERA/1250/303/PR/041226/009147. The registered name, the promoter, ' +
      'the carpet areas and the declared completion date of 31 December 2031. Barca is ' +
      'registered separately under PRM/KA/RERA/1250/303/PR/010425/007644. Read 18 December 2026.',
  },
  {
    label: 'Santorra at Godrej MSR City project page, Godrej Properties',
    href: PROJECT_PAGE,
    note: 'Project identity, the Rs 2.09 Cr starting price and the Santorini design. Read 18 December 2026.',
  },
  {
    label: 'Santorra unit floor plans and master layout plans, Buildings 9, 10 and 11',
    note:
      'Supplied by Godrej Properties, 18 December 2026. Carpet, balcony, utility and saleable ' +
      'areas, room dimensions, entry facing and unit positions. 98 plan sheets covering 795 ' +
      'unit positions.',
  },
  {
    label: 'Santorra cost sheet format, Annexure F to the Application Form',
    note:
      'Supplied by Godrej Properties, dated 14 December 2026. The construction-linked payment ' +
      'schedule, the GST treatment of each item, the three estimated other charges and the ' +
      'terms reproduced on this page. Rupee figures for the flat cost are not reproduced.',
  },
  {
    label: 'Godrej Properties sells over 1,450 homes for more than Rs 2,000 crore at Barca',
    href: 'https://www.deccanherald.com/india/karnataka/bengaluru/godrej-properties-sells-inventory-worth-over-rs-2000-crore-in-devanahalli-3599318',
    note:
      'Deccan Herald, June 2025. The Barca launch volume and value, and the statement that a ' +
      'substantial part of the township remained to be launched. Read 18 December 2026.',
  },
  {
    label: 'Bengaluru Metro Blue Line full opening moved to March 2028',
    href: 'https://www.constructionworld.in/transport-infrastructure/aviation-and-airport-infra/bengaluru-metro-blue-line-full-opening-delayed-to-march-2028/96457',
    note:
      'Construction World. The 58.19 km Central Silk Board to airport corridor and the revised ' +
      'completion date. Read 18 December 2026.',
  },
  {
    label: 'Bengaluru Metro Blue Line trials begin, services targeted for mid-2027',
    href: 'https://www.constructionworld.in/transport-infrastructure/metro-rail-and-railways-infrastructure/bengaluru-metro-blue-line-trials-begin-services-targeted-for-mid-2027/101035',
    note: 'Construction World, November 2026. Trial running and the phased opening. Read 18 December 2026.',
  },
  {
    label: 'Distances',
    note:
      'Approximate road distances from the project site, read off Google Maps on 18 December ' +
      '2026 and rounded. Distances change with the route taken.',
  },
];

export const DISCLAIMER =
  'This page is a reference sheet for buyers, compiled from the Karnataka RERA record, the ' +
  'project page, the Santorra floor plans and the cost sheet format. It is not an offer or an ' +
  'invitation to offer, and it creates no obligation. Areas, specifications, amenities and ' +
  'dates are indicative and can change. Where this page and the RERA record or the Agreement ' +
  'for Sale differ, the RERA record and the Agreement for Sale govern. Nothing here is ' +
  'investment, tax or legal advice.';
