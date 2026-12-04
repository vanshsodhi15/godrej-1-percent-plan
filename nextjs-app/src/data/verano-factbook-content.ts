/**
 * Shared fact base for the two Godrej Verano reference pages:
 *   /gurugram/residential/godrej-verano/fact-book
 *   /gurugram/residential/godrej-verano/delivery-record
 *
 * Both pages render from this module so the two cannot drift from each other,
 * which is the whole point of a fact book: one number, quoted everywhere.
 *
 * Every value carries its provenance. That is not decoration. The combat
 * strategy's finding was that three prices and two possession dates were in
 * circulation at once, so a fact here without a traceable source would
 * reproduce the problem the pages exist to retire.
 *
 * Nothing in this module is approved for publication. The filled factbook
 * returned by the business on 4 December 2026 records sign-off as pending on
 * figures and sources, on pricing and legal answers, and on the buyer Q&A
 * (its rows 42 to 44). PUBLICATION.status therefore stays 'draft', which
 * drives noindex and a visible review banner on both pages.
 */

export const PUBLICATION = {
  status: 'draft' as 'draft' | 'approved',
  draftedOn: '2026-12-04',
  approvedOn: null as string | null,
  approvedBy: null as string | null,
  /** Factbook rows 42 to 44, verbatim in substance. */
  signOffsPending: [
    'All project figures and sources',
    'Pricing details and legal answers',
    'Buyer Q&A and final copy',
  ],
};

export const SITE = 'https://www.godrejproperties.com';
export const PROJECT_PAGE = `${SITE}/gurugram/residential/godrej-verano`;
export const CORRIDOR_PAGE = `${SITE}/flats-in-golf-course-extension-road-gurugram`;
export const FACT_BOOK = `${PROJECT_PAGE}/fact-book`;
export const DELIVERY_RECORD = `${PROJECT_PAGE}/delivery-record`;
/** Already built, verified and sourced. The delivery record links to it rather
 *  than restating section 18 of the RERA Act in different words. */
export const DELAY_RIGHTS_PAGE = `${SITE}/transparency/if-we-are-late`;

/**
 * Where a value came from. Ordered roughly by how much weight it carries.
 *
 *  hrera        the project's own HRERA filing, Form REP-I, read 4 Dec 2026
 *  gpl-site     godrejproperties.com, read 4 Dec 2026
 *  factbook     supplied by the business in the filled factbook, 4 Dec 2026
 *  derived      arithmetic on an hrera or gpl-site figure; the formula is shown
 *  third-party  a broker or portal page, labelled as such, not approved
 *  absent       not available anywhere; the owner who must supply it is named
 */
export type Provenance = 'hrera' | 'gpl-site' | 'factbook' | 'derived' | 'third-party' | 'absent';

export const PROVENANCE_LABEL: Record<Provenance, string> = {
  hrera: 'Haryana RERA filing',
  'gpl-site': 'godrejproperties.com',
  factbook: 'Godrej Properties, supplied',
  derived: 'Calculated here',
  'third-party': 'Third party, not approved',
  absent: 'Not available',
};

export interface SourceRef {
  id: string;
  label: string;
  url: string;
  readOn: string;
  note: string;
}

export const SOURCES: SourceRef[] = [
  {
    id: 'hrera-filing',
    label: 'Haryana RERA, Godrej Verano, Form REP-I as filed',
    url: 'https://haryanarera.gov.in/view_project/project_preview_open/4204',
    readOn: '2026-12-04',
    note:
      'The promoter’s own registration application, as published by the Authority. Temp Project Id RERA-GRG-PROJ-2274-2026, submitted 09-07-2026. Parts B and C carry the land, FAR, licence, approval, unit-schedule and completion-date figures used on these pages.',
  },
  {
    id: 'hrera-registration',
    label: 'Haryana RERA registration certificate reference',
    url: 'https://haryanarera.gov.in/searchprojectDetail/4204',
    readOn: '2026-12-04',
    note:
      'Registration No. RC/REP/HARERA/GGM/1081/813/2026/53 dated 11.08.2026. The same number appears in the disclaimer on the Godrej project page, so the registration identity is in sync across the two.',
  },
  {
    id: 'gpl-project-page',
    label: 'Godrej Verano project page, godrejproperties.com',
    url: 'https://www.godrejproperties.com/gurugram/residential/godrej-verano',
    readOn: '2026-12-04',
    note:
      'The official project page. Its legal disclaimer is the authorised source for the land areas, the DTCP licence number, the sale deed, the registered sectors and the project’s own neighbourhood distances.',
  },
  {
    id: 'filled-factbook',
    label: 'Godrej Verano factbook questions, filled by the business',
    url: '',
    readOn: '2026-12-04',
    note:
      'Internal document, not a public URL. Returned 4 December 2026 against 44 questions. Supplies the clubs, the payment milestones, the purchase policy, the design team and the handover aggregate, and records which answers are still unapproved.',
  },
];

/* ------------------------------------------------------------------------- */
/* Project identity                                                           */
/* ------------------------------------------------------------------------- */

export const PROJECT = {
  name: 'Godrej Verano',
  promoter: 'Godrej Properties Limited',
  cin: 'L74120MH1985PLC035308',
  /** The project page's disclaimer names both sectors. The HRERA record and
   *  most third-party pages name 63A alone, which is why "Sector 63A or 65 or
   *  Badshahpur" was an open question in the factbook. */
  registeredLocation: 'Village Ullawas, Tehsil Wazirabad, Sector 60 and 63A, Gurugram, Haryana',
  marketedLocation: 'Golf Course Extension Road, Gurugram',
  reraNumber: 'RC/REP/HARERA/GGM/1081/813/2026/53',
  reraDated: '11 August 2026',
  reraTempProjectId: 'RERA-GRG-PROJ-2274-2026',
  dtcpLicence: '129 of 2025 dated 23 July 2025',
  licencePolicy: 'New Integrated Licensing Policy',
  projectEmail: 'godrej.verano@godrejproperties.com',
  projectPhone: '+911244956150',
  projectPhoneDisplay: '0124 4956150',
  registeredOffice:
    'Godrej GCR, 16th Floor, Sector 42, Golf Course Road, Gurugram, Haryana 122002',
  estimatedCostLakhs: 293577.92,
};

/* ------------------------------------------------------------------------- */
/* The conflicts this page exists to retire                                   */
/* ------------------------------------------------------------------------- */

export interface Conflict {
  id: string;
  subject: string;
  /** What is in circulation, and where each version comes from. */
  circulating: { value: string; where: string; provenance: Provenance }[];
  /** The position these pages take, and why it is defensible. */
  position: string | null;
  settled: boolean;
  owner?: string;
}

export const CONFLICTS: Conflict[] = [
  {
    id: 'possession',
    subject: 'Possession date',
    circulating: [
      { value: 'June 2033', where: 'The project page hero, godrejproperties.com', provenance: 'gpl-site' },
      {
        value: '31 August 2033',
        where: 'HRERA Form REP-I, Part C item 7(ii), "likely date of completing the project"',
        provenance: 'hrera',
      },
      { value: '2 June 2033', where: 'reratracker.com listing', provenance: 'third-party' },
      {
        value: 'March 2031',
        where: 'Quoted in the November 2026 AI visibility study as the then-current website date',
        provenance: 'third-party',
      },
    ],
    position:
      'The two Godrej-controlled sources are about two months apart, not twenty-nine. The project page says June 2033 and the RERA filing says 31 August 2033. Both are consistent with the quarterly construction schedule in the same filing, which shows apartment expenditure running out in the first half of 2033. The March 2031 date measured in November 2026 is no longer on the project page.',
    settled: true,
  },
  {
    id: 'price',
    subject: 'Starting price',
    circulating: [
      { value: 'Rs 4.80 Cr onwards', where: 'The project page hero and its page title', provenance: 'gpl-site' },
      { value: 'Rs 4.80 Cr onwards, 3 BHK', where: 'Supplied by the business', provenance: 'factbook' },
      {
        value: 'Rs 4.91 Cr and Rs 5.91 Cr',
        where: 'Two further starting prices recorded in circulation by the November 2026 study',
        provenance: 'third-party',
      },
    ],
    position:
      'Rs 4.80 Cr onwards is what the project page publishes today and what the business supplied, so the two agree. The per-configuration ranges below are supplied but not yet signed off.',
    settled: false,
    owner: 'Sales and Finance',
  },
  {
    id: 'configurations',
    subject: 'Configurations offered',
    circulating: [
      { value: '3, 4 and 5 BHK', where: 'The project page hero', provenance: 'gpl-site' },
      {
        value: '3 BHK, 3 BHK + Utility, 4 BHK + Utility, 5 BHK + Utility',
        where: 'Broker listings',
        provenance: 'third-party',
      },
    ],
    position:
      'The project page says 3, 4 and 5 BHK. The RERA filing lists carpet areas and counts but does not label them by configuration, so the mapping from carpet area to bedroom count is not published anywhere and is not asserted here.',
    settled: true,
  },
  {
    id: 'land',
    subject: 'Land area',
    circulating: [
      {
        value: '9.65325 acres registered, 11.35625 acres licensed, 1.7030 acres future phase',
        where: 'HRERA Part B and the project page disclaimer, which agree',
        provenance: 'hrera',
      },
      { value: '11.36 or 11.5 acres', where: 'Broker listings, quoting the licensed total', provenance: 'third-party' },
    ],
    position:
      'Both Godrej sources give the same three figures. The project is 9.65325 acres; the licence covers 11.35625 acres; the balance of 1.7030 acres is a future phase. A broker quoting 11.36 acres is quoting the licence, not the registered project.',
    settled: true,
  },
  {
    id: 'licence',
    subject: 'DTCP licence number',
    circulating: [
      { value: '129 of 2025 dated 23.07.2025', where: 'HRERA Part B item 5 and the project page disclaimer', provenance: 'hrera' },
      {
        value: '116 of 2021',
        where: 'Text of an HRERA hearing dated 3 August 2026, as recorded in the factbook',
        provenance: 'third-party',
      },
    ],
    position:
      'Licence 129 of 2025 dated 23 July 2025 is what both the Authority’s own filing and the project page carry, so it is the number to quote.',
    settled: true,
  },
  {
    id: 'open-space',
    subject: 'Open space share',
    circulating: [
      { value: '81%', where: 'The most quoted positive phrase in the November 2026 AI study', provenance: 'third-party' },
      { value: '91% open or green', where: 'A third-party project review', provenance: 'third-party' },
      { value: 'More than 85%', where: 'Supplied by the business as safe wording', provenance: 'factbook' },
    ],
    position: null,
    settled: false,
    owner: 'Projects and Legal',
  },
];

/* ------------------------------------------------------------------------- */
/* Land, as filed                                                             */
/* ------------------------------------------------------------------------- */

export const LAND = {
  projectSqm: 39065.31,
  projectAcres: 9.65325,
  licensedAcres: 11.35625,
  futurePhaseAcres: 1.703,
  permissibleFar: 2.6209,
  proposedFar: 2.4,
  sellerName: 'Fortunea Infrastructure Private Limited',
  saleDeed: 'dated 2 March 2026, registered as document no. 20518 with the Sub-Registrar, Wazirabad',
  layoutPlanApproved: '2 July 2026',
  buildingPlanApproved: '2 July 2026',
};

/** HRERA Part C item 2, verbatim rows. Sums to LAND.projectSqm, and the gate
 *  checks that it still does. Published as filed, with no row combined into a
 *  friendlier total: this table is the only sourced basis for any statement
 *  about how much of Verano is not building. */
export const LAND_USE: { usage: string; sqm: number }[] = [
  { usage: 'Land used for construction of apartments', sqm: 3697.53 },
  { usage: 'Construction of roads', sqm: 8207 },
  { usage: 'Hardscape', sqm: 10539.9 },
  { usage: 'Softscape', sqm: 7026.16 },
  { usage: 'To be left for transfer to the government for community services', sqm: 4597.22 },
  { usage: 'Club house', sqm: 1953.38 },
  { usage: 'Electricity sub-station', sqm: 1600 },
  { usage: 'Vehicle parking', sqm: 1246.12 },
  { usage: 'Rain', sqm: 198 },
  { usage: 'Plots to be sold', sqm: 0 },
  { usage: 'Pavements', sqm: 0 },
  { usage: 'Parks and playgrounds', sqm: 0 },
  { usage: 'Green belts', sqm: 0 },
  { usage: 'Sewage and solid waste treatment facility', sqm: 0 },
  { usage: 'Any other', sqm: 0 },
];

/* ------------------------------------------------------------------------- */
/* Built form and unit schedule                                               */
/* ------------------------------------------------------------------------- */

export const BUILT_FORM = {
  towers: 4,
  clubBuildings: 3,
  totalUnits: 630,
  scheduleEntries: 37,
  /** Factbook row 2, from the plan titles on the HRERA filing. Marked Partial
   *  there, and the filing itself does not state a floor count, so this is the
   *  one structural figure with no primary source. */
  floorsPerTower: 'G+39 and G+40',
  floorsProvenance: 'factbook' as Provenance,
  constructionStart: '1 September 2026',
  reraCompletion: '31 August 2033',
  siteCompletion: 'June 2033',
};

/** HRERA Part C item 7(iv), aggregated by carpet area across the 37 filed
 *  entries. The filing does not say which entries are apartments and which are
 *  shops or other buildings, so none is labelled here. */
export const UNIT_SCHEDULE: { carpetSqm: number; count: number }[] = [
  { carpetSqm: 18, count: 1 },
  { carpetSqm: 37.2, count: 1 },
  { carpetSqm: 77.5, count: 1 },
  { carpetSqm: 86.9, count: 3 },
  { carpetSqm: 95.6, count: 3 },
  { carpetSqm: 101, count: 3 },
  { carpetSqm: 105.6, count: 1 },
  { carpetSqm: 109.9, count: 72 },
  { carpetSqm: 110, count: 78 },
  { carpetSqm: 121.9, count: 39 },
  { carpetSqm: 123, count: 75 },
  { carpetSqm: 123.5, count: 39 },
  { carpetSqm: 124.6, count: 3 },
  { carpetSqm: 128.3, count: 38 },
  { carpetSqm: 128.7, count: 38 },
  { carpetSqm: 133.8, count: 3 },
  { carpetSqm: 134.6, count: 76 },
  { carpetSqm: 151, count: 70 },
  { carpetSqm: 157.7, count: 1 },
  { carpetSqm: 169.4, count: 3 },
  { carpetSqm: 177.3, count: 3 },
  { carpetSqm: 194.9, count: 70 },
  { carpetSqm: 213, count: 1 },
  { carpetSqm: 214, count: 1 },
  { carpetSqm: 234, count: 2 },
  { carpetSqm: 263, count: 2 },
  { carpetSqm: 263.2, count: 1 },
  { carpetSqm: 347.5, count: 2 },
];

export const SQM_TO_SQFT = 10.7639;

/* ------------------------------------------------------------------------- */
/* Approvals, as filed                                                        */
/* ------------------------------------------------------------------------- */

/** Factbook row 11 is explicit: do not publish an "all approvals in place"
 *  claim. So this is a status list with dates and nothing more. Publishing the
 *  pending items is deliberate: "fire scheme approval pending" and
 *  "electrification plan pending" are already among the most frequent negative
 *  phrases in AI answers about Verano, so a dated status retires a rumour. */
export interface Approval {
  name: string;
  status: 'obtained' | 'applied' | 'pending';
  date: string | null;
}

export const APPROVALS: Approval[] = [
  { name: 'DTCP licence 129 of 2025', status: 'obtained', date: '23 July 2025' },
  { name: 'Airports Authority of India', status: 'obtained', date: '7 April 2026' },
  { name: 'Storm water assurance', status: 'obtained', date: '15 April 2026' },
  { name: 'Water supply assurance', status: 'obtained', date: '16 April 2026' },
  { name: 'Sewerage assurance', status: 'obtained', date: '16 April 2026' },
  { name: 'HUDA construction water NOC', status: 'obtained', date: '16 April 2026' },
  { name: 'Phasing plan letter', status: 'obtained', date: '1 May 2026' },
  { name: 'Forest NOC', status: 'obtained', date: '14 May 2026' },
  { name: 'Environment Clearance', status: 'obtained', date: '30 June 2026' },
  { name: 'Building plan approval, BR-III', status: 'obtained', date: '2 July 2026' },
  { name: 'Electrification plan', status: 'applied', date: '17 July 2026' },
  { name: 'Service plan and estimate', status: 'applied', date: '20 July 2026' },
  { name: 'Fire scheme', status: 'applied', date: '25 July 2026' },
  { name: 'Mining permission', status: 'pending', date: null },
];

/** HRERA Part C item 3: external connecting services. */
export const EXTERNAL_SERVICES: { facility: string; agency: string; approved: string }[] = [
  { facility: 'Water supply', agency: 'GMDA', approved: 'Yes' },
  { facility: 'Electricity', agency: 'DHVBN', approved: 'Yes' },
  { facility: 'Sewage disposal', agency: 'GMDA', approved: 'Yes' },
  { facility: 'Storm water drainage', agency: 'GMDA', approved: 'Yes' },
  { facility: 'Roads', agency: 'Already connected', approved: 'No' },
];

/* ------------------------------------------------------------------------- */
/* Money                                                                      */
/* ------------------------------------------------------------------------- */

export const PRICING = {
  startingPrice: 'Rs 4.80 Cr onwards',
  startingPriceProvenance: 'gpl-site' as Provenance,
  /** Supplied by the business, sign-off pending per factbook rows 42 and 43. */
  ranges: [
    { type: '3 BHK', range: 'Rs 4.80 Cr to Rs 5.60 Cr' },
    { type: '3 BHK with utility', range: 'Rs 5.77 Cr to Rs 7.00 Cr' },
  ],
  rangesApproved: false,
  averageRate: 'Rs 22,000 to Rs 22,499 per sq ft, average price realisation range',
  averageRateApproved: false,
  included: 'Base price',
  excluded: ['IFMS', 'CAM', 'GST', 'Stamp duty', 'Preferential location charges'],
  costSheetNote:
    'A full all-in cost sheet per configuration is available only after allotment, so no single final number per unit type is published here yet.',
  owner: 'Sales and Finance',
};

/** Factbook row 34. Sums to 100, and the gate checks that it still does. */
export const PAYMENT_PLAN: { milestone: string; percent: number }[] = [
  { milestone: 'On application', percent: 5 },
  { milestone: 'Within 18 days of application', percent: 5 },
  { milestone: 'On 1 June 2027', percent: 15 },
  { milestone: 'On completion of the 10th floor slab', percent: 25 },
  { milestone: 'On completion of the 35th floor slab', percent: 25 },
  { milestone: 'On application for the occupancy certificate', percent: 20 },
  { milestone: 'On offer of possession', percent: 5 },
];

export const PURCHASE_POLICY = {
  maxHomesPerBuyer:
    'Up to two homes may be booked against the same PAN or customer ID, as a matter of current policy.',
  provenance: 'factbook' as Provenance,
};

/* ------------------------------------------------------------------------- */
/* Clubs and amenities                                                        */
/* ------------------------------------------------------------------------- */

/** Supplied by the business. Sums to the 2.08 lakh sq ft total it also
 *  supplied, and the gate checks that. */
export const CLUBS: { name: string; sqft: number; note: string }[] = [
  {
    name: 'Racquet Club',
    sqft: 87000,
    note: 'Named by the business. Broker listings describe pickleball, padel, badminton, squash, table tennis and an athletics track, which is not approved detail.',
  },
  {
    name: 'Beach Club',
    sqft: 56000,
    note: 'Named by the business. Broker listings describe a beach-style pool, an indoor temperature-controlled pool, a spa and a sauna, which is not approved detail.',
  },
  {
    name: 'Business Club and Social Lawn',
    sqft: 65000,
    note: 'Named by the business. Broker listings describe a business lounge and a library, which is not approved detail.',
  },
];

export const AMENITY_FOOTPRINT = {
  totalSqft: 208000,
  spreadAcres: 4.8,
  clubBuildingsFiled: 3,
  clubHouseLandSqm: 1953.38,
  note:
    'The business gives roughly 2 lakh sq ft of amenity across three clubs, spread over more than 4.8 acres. The HRERA filing separately records 1,953.38 sq m of project land under club house, which is the ground footprint and not the built amenity area. The two measure different things.',
};

export const DESIGN_TEAM = [
  { role: 'Architects', name: 'UHA London' },
  { role: 'Architects', name: 'PL Design' },
  { role: 'Interior consultants', name: 'Open Atlier' },
  { role: 'Project consultants', name: 'ACP Consultants' },
];

/* ------------------------------------------------------------------------- */
/* Location                                                                   */
/* ------------------------------------------------------------------------- */

/** Only the distances the project page itself publishes, with its own Google
 *  Maps attribution. The broker drive times in the factbook are deliberately
 *  left out: the factbook answer to those rows was "refer brochure", and an
 *  approved brochure figure has not been supplied. */
export const DISTANCES: { place: string; distance: string; drive: string | null }[] = [
  { place: 'IFC', distance: '1 km', drive: null },
  { place: 'Grand Hyatt Gurgaon, Sector 58', distance: '2.2 km', drive: '4 min' },
  { place: 'Shri Ram Public School', distance: '3.2 km', drive: '6 min' },
  { place: 'World Mark Gurgaon', distance: '5.4 km', drive: '12 min' },
];

/* ------------------------------------------------------------------------- */
/* Delivery record                                                            */
/* ------------------------------------------------------------------------- */

/** The one handover figure the business supplied. It is company-wide, not NCR,
 *  and not per project, which is exactly the limitation the delivery-record
 *  page has to state rather than paper over. */
export const HANDOVER_AGGREGATE = {
  homes: 'More than 5,600 homes',
  window: 'the last three and a half financial years',
  recent: 'close to 1,600 homes in the first half of FY27',
  scope: 'all Godrej Properties projects, not Gurugram or NCR alone',
  provenance: 'factbook' as Provenance,
};

/** What a per-project delivery table needs, and who owns each column. The
 *  delivery-record page publishes this as an open data request rather than
 *  implying the table exists. Factbook rows 8, 12 and 14. */
export const DELIVERY_GAPS: { item: string; owner: string; factbookRow: string }[] = [
  { item: 'Committed handover date against actual handover date, per NCR project', owner: 'Projects', factbookRow: 'row 14' },
  { item: 'Occupancy certificate date and number, per NCR project', owner: 'Projects', factbookRow: 'row 8' },
  { item: 'Current construction status of each Verano tower, with a date', owner: 'Projects', factbookRow: 'row 12' },
  { item: 'Expected occupancy certificate date for Verano, stage-wise by tower', owner: 'Projects', factbookRow: 'row 8' },
  { item: 'Which NCR projects ran late, and by how long', owner: 'Projects and Legal', factbookRow: 'row 14' },
  { item: 'Approved resident feedback on quality and upkeep', owner: 'Marketing and Legal', factbookRow: 'row 13' },
];

/* ------------------------------------------------------------------------- */
/* Phrases the gate refuses                                                   */
/* ------------------------------------------------------------------------- */

/**
 * Restrictions the business set in the filled factbook, turned into something a
 * build can check. A reviewer will not reliably catch these in two thousand
 * words; a regex will.
 *
 * Two tiers, because one tier was wrong. A flat ban on "91% open" failed the
 * page for the sentence that exists to retire the 91% claim. Naming a figure in
 * order to disown it is the opposite of publishing it, so those move to
 * MUST_QUALIFY: they may appear, but only in a sentence that also disclaims
 * them. FORBIDDEN stays absolute, because the page has no reason to use any of
 * those phrases even in a negation; rewrite the sentence instead.
 */
export const FORBIDDEN_PHRASES: { pattern: string; why: string }[] = [
  {
    pattern: 'low density',
    why: 'Factbook row 23: the public numbers, about 55 to 65 homes per acre, do not support the label for four towers of about forty floors.',
  },
  {
    pattern: 'all approvals in place',
    why: 'Factbook row 11: this claim must not be published, and legal has still to draft approved wording.',
  },
  {
    pattern: 'guaranteed',
    why: 'No return, appreciation or delivery guarantee is permitted on a Godrej page.',
  },
  {
    pattern: 'sold out',
    why: 'Factbook row 20 records the 3 BHK as oversubscribed, which is not the same as sold out and is not approved inventory wording.',
  },
];

/** Figures that may be named only while being disowned in the same sentence. */
export const MUST_QUALIFY: { pattern: string; why: string }[] = [
  {
    pattern: '91% open',
    why: 'Factbook row 22: a third-party claim, unverified.',
  },
  {
    pattern: '81% open',
    why: 'An AI-quoted figure with no Godrej or RERA source behind it.',
  },
  {
    pattern: 'more than 85%',
    why: 'Supplied by the business as safe wording, but not reconcilable with the filed land-use table under any stated definition of open.',
  },
];

/** A sentence naming a MUST_QUALIFY figure has to carry one of these. */
export const QUALIFIERS = [
  'in circulation',
  'not sourced',
  'unverified',
  'third party',
  'no position',
  'not approved',
];

/* ------------------------------------------------------------------------- */
/* FAQs                                                                       */
/* ------------------------------------------------------------------------- */

/** One array per page, rendered visibly and emitted as FAQPage JSON-LD from the
 *  same strings, so the two cannot disagree. Questions are taken from the
 *  measured prompts in the November 2026 study where the brand loses, not
 *  invented, and every answer stays inside what this module can source. */
export interface Faq {
  q: string;
  a: string;
}

export const FACT_BOOK_FAQS: Faq[] = [
  {
    q: 'Is the possession date for Godrej Verano the same on Haryana RERA and on the Godrej website?',
    a: 'Not exactly, and the difference is about two months. The project page at godrejproperties.com gives June 2033. The registration filed with Haryana RERA gives 31 August 2033 as the likely date of completing the project. A RERA completion date is the outer date the promoter files with the Authority, and it carries deliberate buffer; it is not the construction target. The quarterly expenditure schedule inside the same filing shows apartment spend running out in the first half of 2033, which is consistent with both dates.',
  },
  {
    q: 'What is the starting price of a home at Godrej Verano?',
    a: 'The project page publishes Rs 4.80 Cr onwards, and the business has confirmed the same figure for a 3 BHK. Per-configuration ranges have been supplied but are not yet signed off, so they are shown on this page as unapproved. A full cost sheet, including IFMS, CAM, GST, stamp duty and preferential location charges, is issued after allotment.',
  },
  {
    q: 'How big is Godrej Verano, and how many homes are there?',
    a: 'The registered project is 9.65325 acres, which is 39,065.31 sq m, out of a licensed total of 11.35625 acres; the balance of 1.7030 acres is a future phase. The filing schedules 630 units across 37 entries, in four towers. Both Godrej sources, the project page disclaimer and the RERA filing, give the same land figures.',
  },
  {
    q: 'How much of Godrej Verano is open space rather than building?',
    a: 'The RERA filing breaks the 39,065.31 sq m of project land into its uses, and 3,697.53 sq m of it, which is 9.46%, is land used for construction of apartments. The rest is roads, hardscape, softscape, the club house, parking, the sub-station, rain provision and land to be transferred to the government. Figures of 81%, 85% and 91% open space are all in circulation; none of them is sourced to the filing, so the land-use table is published here instead of a headline percentage.',
  },
  {
    q: 'What are the carpet areas at Godrej Verano?',
    a: 'The filing schedules carpet areas from 18 sq m to 347.5 sq m. The largest groups are 110.0 sq m with 78 units, 134.6 sq m with 76, 123.0 sq m with 75, 109.9 sq m with 72, and 151.0 sq m and 194.9 sq m with 70 each. The filing does not label which carpet area corresponds to which bedroom count, so this page does not map them to 3, 4 or 5 BHK.',
  },
  {
    q: 'Which approvals does Godrej Verano already have?',
    a: 'Ten are recorded as obtained, including the DTCP licence of 23 July 2025, Airports Authority clearance of 7 April 2026, Environment Clearance of 30 June 2026 and building plan approval of 2 July 2026. Three were applied for in July 2026 and are awaited: the electrification plan, the service plan and estimate, and the fire scheme. Mining permission was also outstanding at the hearing of 3 August 2026. The full dated list is on this page.',
  },
  {
    q: 'What is the payment plan for Godrej Verano?',
    a: 'Five per cent on application and a further five within eighteen days, fifteen per cent on 1 June 2027, twenty-five per cent each on the tenth and thirty-fifth floor slabs, twenty per cent on application for the occupancy certificate and five per cent on offer of possession. The milestones total one hundred per cent of the base price, and taxes and other charges are additional.',
  },
  {
    q: 'Can one buyer book two homes at Godrej Verano?',
    a: 'Yes. Current policy allows up to two homes against the same PAN or customer ID.',
  },
];

export const DELIVERY_FAQS: Faq[] = [
  {
    q: 'Has Godrej Properties actually handed over homes, and how many?',
    a: 'Yes. The business reports more than 5,600 homes handed over across all Godrej Properties projects in the last three and a half financial years, including close to 1,600 in the first half of FY27. That figure is company-wide rather than Gurugram or NCR alone, and a project-by-project table for NCR has not yet been released.',
  },
  {
    q: 'What is the construction status of each Godrej Verano tower today?',
    a: 'Not published. Construction was recorded as likely to start on 1 September 2026 in the RERA filing, and at the hearing of 3 August 2026 only boundary wall work was under way. A tower-by-tower status with a date has been requested from the Projects team and is not available on this page yet.',
  },
  {
    q: 'When is the occupancy certificate for Godrej Verano expected?',
    a: 'No occupancy certificate date is published. The only dated indicators are the RERA completion date of 31 August 2033 and the payment plan, which places twenty per cent of the base price on application for the occupancy certificate. A stage-wise expected date has been requested from the Projects team.',
  },
  {
    q: 'What can a buyer do if possession of a Godrej home is delayed?',
    a: 'Under section 18 of the Real Estate (Regulation and Development) Act, 2016, a buyer whose home is not handed over by the date in the agreement for sale can either withdraw and claim a refund with interest, or stay in the project and claim interest for every month of delay. Haryana prescribes the rate and the refund window in its own RERA rules. Godrej Properties sets out the general position, with the rules for each state, on its page about delayed possession.',
  },
];

/* ------------------------------------------------------------------------- */
/* Publisher                                                                  */
/* ------------------------------------------------------------------------- */

export const PUBLISHER = {
  legalName: 'Godrej Properties Limited',
  cin: 'L74120MH1985PLC035308',
  address:
    'Unit No 5C, 5th Floor, Godrej One, Pirojshanagar, Vikhroli East, Mumbai 400 079',
  enquiryEmail: 'marketing@godrejproperties.com',
};
