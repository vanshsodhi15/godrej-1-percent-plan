/**
 * Brookstead Estate by Godrej Properties fact book: the facts, in one place.
 *
 * Published at:
 *   /chennai/plotted/brookstead-estate/resources/fact-book
 *
 * The parent is the PLOTTED path, not the residential one. The business
 * confirmed on 22 December 2026 that two Brookstead pages exist on the site
 * and that /chennai/plotted/brookstead-estate is the main one. Every link,
 * the canonical and the breadcrumb follow that.
 *
 * Sourcing rules, same as the Verano, Epoque and Santorra pages:
 *   - The Tamil Nadu RERA record is the source for the registered identity,
 *     the layout as filed and the approvals, marked `rera`. It was read on
 *     22 December 2026 from the register listing and from the Form A detail
 *     page, both linked in SOURCES.
 *   - The business fact pack of 22 December 2026 is the source for the
 *     commercial facts, marked `godrej`.
 *   - The live project page is the source for what Godrej publishes today,
 *     marked `official`.
 *   - Figures worked out from those are marked `computed`, and the page
 *     prints the inputs so the arithmetic can be checked.
 *   - No portal, broker or listing site is a source for anything here. There
 *     is deliberately no `third-party` member of `Provenance`, so a broker
 *     figure cannot be added without a type change a reviewer would see.
 *
 * HELD BACK, deliberately, and the release gate fails the build if any
 * reaches the page:
 *   - The project bank account details in the RERA filing (HDFC Bank,
 *     Churchgate, and the three masked RERA account numbers). Same rule as
 *     Santorra.
 *   - The fact pack's "approximately 65% of the project is open space". The
 *     filing says 60.9% of the layout is plottable, so the non-plot area is
 *     at most 39.1%. The 65% figure is not supportable and is not published.
 *   - The fact pack's "roughly 45% sold out". A sales-velocity figure goes
 *     stale in weeks and reads as pressure on a reference page.
 *   - The fact pack's local-developer price range of Rs 3,500 to Rs 4,000
 *     per sq ft. It is uncited third-party data about named competitors.
 *   - Every rival name, and every figure from the AI visibility study.
 *   - The fact pack's "best option", "watch their money appreciate" and
 *     "need not worry about possession". A reference page does not sell.
 *   - godrejsbrooksteadestate.in, whose ownership is unconfirmed.
 */

export type Provenance = 'rera' | 'godrej' | 'official' | 'computed';

export interface Fact {
  value: string;
  from: Provenance;
}
const f = (value: string, from: Provenance): Fact => ({ value, from });

/* ------------------------------------------------------------------ routes */

export const SITE = 'https://www.godrejproperties.com';
/* The plotted path, as the business confirmed. */
export const PROJECT_PAGE = `${SITE}/chennai/plotted/brookstead-estate`;
/* The reference pages are served from our own origin behind a reverse proxy on
   this one path segment. Godrej and Ethinos agreed on 31 December 2026 that every
   fact book uses `/resources/fact-book`, so Verano, Epoque, Santorra and
   Brookstead all share it. Changing it moves the page, its canonical, its
   breadcrumb and every link that points at it. */
export const REFERENCE_SEGMENT = 'resources';
export const FACT_BOOK = `${PROJECT_PAGE}/${REFERENCE_SEGMENT}/fact-book`;
export const CHENNAI_LISTING = `${SITE}/flats-in-chennai`;
export const PLOTTED_LISTING = `${SITE}/property/plotted`;

/* The companion blog, written by the editorial team, owns the commute
   question. ASSUMED PATH: the Verano posts publish under /project-highlights/,
   so this follows that pattern. If the blog lands anywhere else, this one
   constant is the only thing to change, and the release gate prints it. */
export const BLOG_PAGE = `${SITE}/project-highlights/brookstead-estate-drive-times-omr-siruseri-kelambakkam`;
export const BLOG_TITLE =
  'Brookstead Estate by Godrej Properties: drive times to Siruseri, Navalur, Sholinganallur and Kelambakkam';

export const RERA_PORTAL = 'https://rera.tn.gov.in/';
export const RERA_LAYOUT_LIST = 'https://rera.tn.gov.in/registered-layout/tn';
export const RERA_FORM_A =
  'https://rera.tn.gov.in/public-view2/layout/pfirm/46afef60-d47a-11f1-a9d9-7f0f062d5cb7';

export const UPDATED = '22 December 2026';
export const UPDATED_ISO = '2026-12-22';
export const RERA_READ_ON = '22 December 2026';

/* -------------------------------------------------------------- publisher */

export const PUBLISHER = {
  legalName: 'Godrej Properties Limited',
  shortName: 'Godrej Properties',
  cin: 'L74120MH1985PLC035308',
  url: SITE,
};

/* No phone number here. The project page carries the current enquiry route,
   and a number that moves does not belong in a reference page. */
export const SALES = {
  note:
    'Anything this page does not answer is held by the sales team. The enquiry route on the ' +
    'project page is the current one.',
};

/* ---------------------------------------------------------------- project */

export const PROJECT = {
  name: 'Brookstead Estate by Godrej Properties',
  shortName: 'Brookstead Estate',
  registeredName: 'BROOK STEAD ESTATE',
  location: 'Thiruporur, Chengalpattu District, Chennai',
  addressLocality: 'Thiruporur',
  addressRegion: 'Tamil Nadu',
  postalCode: '603103',
  village: f('Illalur Village, Thiruporur Taluk, Chengalpattu District', 'rera'),
  locality: f('Beside Wonderla Amusement Park, on the Thiruporur to Kattur road', 'godrej'),
  fromOmr: f('3 km from OMR main road', 'godrej'),
  reraNumber: f('TNRERA/35/LO/4155/2026', 'rera'),
  reraDated: f('1 December 2026', 'rera'),
  reraStatus: f('Under Construction', 'rera'),
  projectType: f('Residential layout', 'rera'),
  latitude: '12.744926',
  longitude: '80.171273',
  launched: f('Officially launched in December 2026', 'godrej'),
  theme: f('Victorian-inspired architecture', 'official'),
  developer: f('Godrej Properties Limited, of the Godrej Group, in India since 1897', 'godrej'),
};

export const ALSO_CALLED = [
  'Brookstead Estate',
  'Godrej Brookstead Estate',
  'Brook Stead Estate',
  'Godrej Brookstead Chennai',
  'Godrej plots Thiruporur',
];

export const NAME_NOTES: [string, string][] = [
  [
    'The name to use is Brookstead Estate by Godrej Properties',
    'The business confirmed this is the name for the project. Brookstead is one word. ' +
      'Searches for Godrej Brookstead Estate, Godrej Brookstead Chennai and Godrej plots ' +
      'Thiruporur all mean this project.',
  ],
  [
    'The RERA register spells it as two words',
    'The Tamil Nadu RERA register carries the project as BROOK STEAD ESTATE, with a space. ' +
      'That is the registered spelling and it is the one to search the register with. It is ' +
      'the same project as Brookstead Estate; nothing turns on the space.',
  ],
  [
    'Godrej Wonderla is not the name of anything',
    'The site is beside Wonderla Amusement Park, so some listings and some AI answers call it ' +
      'Godrej Wonderla. Wonderla is a separate company and its park is a neighbour, not part ' +
      'of this project. There is no Godrej project called Wonderla.',
  ],
  [
    'There are two Brookstead pages on this site',
    'The main one is the plotted page this fact book sits under. Where the two differ, the ' +
      'plotted page is the one to read.',
  ],
];

/* -------------------------------------------------- the completion dates */

/* The centre of this page. Five different dates are in public circulation for
   this project, two of them on Tamil Nadu RERA's own site. The page prints all
   of them with their source rather than picking one quietly, because a buyer
   can check the register in under a minute and any page that shows a single
   unexplained date loses on the first check. */
export interface DateRow {
  date: string;
  what: string;
  where: string;
  note: string;
}

export const COMPLETION_DATES: DateRow[] = [
  {
    date: '10 July 2033',
    what: 'Project completion date',
    where: 'Tamil Nadu RERA, registered projects (layout) listing',
    note:
      'The date in the Project Completion Date column of the register listing against ' +
      'TNRERA/35/LO/4155/2026. This is the latest of the dates in circulation.',
  },
  {
    date: '31 October 2031',
    what: 'Project completion date',
    where: 'Tamil Nadu RERA, Form A detail record for the same registration',
    note:
      'The same field on the Form A page of the same registration shows a different date. ' +
      'This is almost certainly the source of the November 2031 date that AI assistants quote.',
  },
  {
    date: 'February 2030',
    what: 'Possession',
    where: 'The Brookstead Estate project page on this site',
    note: 'What the project page displays today in its possession field.',
  },
  {
    date: '2027',
    what: 'Internal handover target for plots',
    where: 'The Godrej Properties project team',
    note:
      'The team states an internal target of one year from launch for handing over plots, ' +
      'after which an owner can begin construction. This is a plot-handover target, which is ' +
      'not the same thing as the registered project completion date.',
  },
];

export const DATES_NOTE =
  'These are not all measuring the same thing. A plot handover target is the point at which ' +
  'an owner can take the plot and start building. A registered project completion date is the ' +
  'date the promoter has committed to the authority for the project as a whole. They can ' +
  'legitimately differ. What cannot be explained that way is the register showing two ' +
  'different completion dates for the same registration, and Godrej Properties is reconciling ' +
  'that with the authority. Until it is reconciled, this page shows every date with its ' +
  'source so a buyer can see exactly what each one is and check it.';

export const DATES_ADVICE =
  'If you are deciding on this project, the date to hold Godrej Properties to is the one in ' +
  'your agreement for sale. Ask for it in writing before you pay, and check it against the ' +
  'register entry linked below.';

/* ------------------------------------------------------- the layout as filed */

export const PLOTS_REGULAR = 777;
export const PLOTS_EWS = 201;
export const PLOTS_SHOP = 10;
export const PLOTS_TOTAL = 988;
export const PLOTS_HOUSE_SITES = PLOTS_REGULAR + PLOTS_EWS;
export const PLOTS_BUSINESS = 975;

export const PLOT_BREAKDOWN: [string, string, string][] = [
  ['Regular plots', String(PLOTS_REGULAR), 'House sites sold on the open market'],
  [
    'EWS plots',
    String(PLOTS_EWS),
    'House sites reserved for economically weaker sections, as the layout approval requires',
  ],
  ['Shop sites', String(PLOTS_SHOP), 'Commercial sites within the layout'],
  ['Owner use', '0', 'None retained for the promoter'],
  ['Commercial sites', '0', 'None beyond the ten shop sites'],
  ['Total sites registered', String(PLOTS_TOTAL), 'The figure the registration covers'],
];

/* One template literal. The Santorra build found the production minifier
   folding an interpolated constant built by concatenation and silently
   dropping characters from the middle, so these long sentences are written
   as single literals and the release gate asserts they survive the build. */
export const PLOT_COUNT_NOTE = `The RERA filing registers ${PLOTS_TOTAL} sites in all: ${PLOTS_REGULAR} regular plots, ${PLOTS_EWS} EWS plots and ${PLOTS_SHOP} shop sites. The ${PLOTS_REGULAR} and ${PLOTS_EWS} together make ${PLOTS_HOUSE_SITES} house sites, which is the figure the project page carries. The project team states ${PLOTS_BUSINESS} plots launched in a single phase. The difference between ${PLOTS_BUSINESS} and ${PLOTS_HOUSE_SITES} is not explained by anything in the filing, so this page prints both and the registered breakdown is the one to rely on.`;

/* ------------------------------------------------------------ land and area */

/* Every area here is read from the Form A record in square metres. The acre
   column is computed, at the statutory 4046.8564224 sq m to the acre, and the
   page prints the conversion so the arithmetic can be checked. */
export const SQM_PER_ACRE = 4046.8564224;
export const LAYOUT_SQM = 186091;

export interface AreaRow {
  what: string;
  sqm: number;
  note: string;
}

export const AREAS: AreaRow[] = [
  {
    what: 'Total layout area',
    sqm: 186091,
    note: 'The whole registered layout. Also the net area for registration.',
  },
  {
    what: 'Plottable area',
    sqm: 113294.18,
    note: 'The part of the layout that becomes plots.',
  },
  {
    what: 'Road area gifted',
    sqm: 58294.33,
    note: 'Handed to the local body. Roads inside the layout.',
  },
  {
    what: 'OSR gifted',
    sqm: 13098.48,
    note:
      'Open Space Reservation handed to the local body. This is the statutory open space, ' +
      'and it is land the promoter no longer owns.',
  },
  {
    what: 'Public purpose gifted',
    sqm: 1404.49,
    note: 'Handed to TANGEDCO or the local body, for example for a substation.',
  },
  {
    what: 'EWS area',
    sqm: 13171,
    note: 'The area of the EWS plots. It sits inside the plottable area, not beside it.',
  },
];

export const AREA_NOTE =
  'The four parts that make up the layout are the plottable area, the road area, the OSR and ' +
  'the public purpose area. They sum to the total layout area to within half a square metre, ' +
  'which is rounding. The EWS area is not a fifth part: those plots are inside the plottable ' +
  'area, and adding it in would double count them.';

export const OPEN_SPACE_NOTE =
  'On open space, the figure that is on the public record is the OSR: 13,098.48 sq m gifted to ' +
  'the local body, which is 7.0 per cent of the layout. Read the other way, 60.9 per cent of ' +
  'the layout is plottable, so at most 39.1 per cent of the land is anything other than a plot, ' +
  'and most of that is road. Larger open-space percentages are in circulation for this project ' +
  'and this page does not carry them, because the filing does not support them.';

export const AMENITY_LAND_NOTE =
  'Parks, walking tracks and the clubhouse sit on land inside the layout. The project team ' +
  'states two parks, walking tracks laid around the project and more than 3,000 trees. Those ' +
  'are commitments from the team rather than figures on the register, and they are marked that ' +
  'way in the table.';

/* ------------------------------------------------------------- plot sizes */

export interface PlotBand {
  name: string;
  low: number;
  high: number;
  suits: string;
}

export const PLOT_BANDS: PlotBand[] = [
  { name: 'Cottage', low: 605, high: 764, suits: 'The smallest plots in the layout' },
  { name: 'Villa', low: 1000, high: 1194, suits: 'A compact independent house' },
  {
    name: 'Bungalow',
    low: 1200,
    high: 1346,
    suits: 'From here up, the team says a 3 BHK or a larger family home fits',
  },
  { name: 'Mansion', low: 1357, high: 1552, suits: 'A larger family home' },
  { name: 'Estate', low: 1569, high: 4033, suits: 'The largest plots in the layout' },
];

export const PLOT_BAND_NOTE =
  'Five size bands, as the project team gives them. Sizes are plot areas in square feet. The ' +
  'team states that plots from 1,200 sq ft, which is where the Bungalow band starts, are the ' +
  'ones it would point a buyer to for a 3 BHK or a bigger family home. There is a gap between ' +
  'the Cottage band ending at 764 sq ft and the Villa band starting at 1,000 sq ft; the team ' +
  'has not said whether any plot falls in it.';

/* --------------------------------------------------------------- position */

export const FACING: [string, string][] = [
  ['East facing', '350+'],
  ['West facing', '360+'],
  ['North facing', '128+'],
  ['South facing', '117'],
  ['Park facing', '52'],
  ['Corner', 'About 140'],
];

export const FACING_NOTE =
  'Counts from the project team. The four compass figures are given as approximate and they ' +
  'total about 955, against 978 house sites, so read them as the team describing the layout ' +
  'rather than as an exact census. Park facing and corner plots overlap with the compass ' +
  'figures, so these rows do not add up to a total. Corner and park-facing plots, and plots on ' +
  'the 40 ft and 60 ft roads, carry a location premium.';

/* ------------------------------------------------------------------ price */

export const RATE_PER_SQFT = 4100;
export const TICKET_FROM = '29.99 Lakh';
export const TICKET_FROM_SQFT = 731;

export const PRICE_NOTE = `The project page shows plots from Rs ${TICKET_FROM}, and the project team gives a starting rate of Rs ${RATE_PER_SQFT} per sq ft. Those two agree: Rs 29,99,000 at Rs ${RATE_PER_SQFT} per sq ft is about ${TICKET_FROM_SQFT} sq ft, which is inside the Cottage band. The rate is a starting rate, so a given plot can cost more per sq ft than this.`;

export const PRICE_TITLE_NOTE =
  'The browser tab title on the project page currently reads Rs 38.99 Lakh. That figure does ' +
  'not match the price the same page displays, and at the starting rate it would be about 951 ' +
  'sq ft, which falls between the Cottage and Villa bands. It is being corrected. The figure to ' +
  'use is the one in the price block on the project page.';

export interface CostHead {
  head: string;
  included: boolean;
  note: string;
}

export const COST_HEADS: CostHead[] = [
  {
    head: 'Sale consideration for the plot',
    included: true,
    note: `Calculated from the plot area at the applicable rate, which starts at Rs ${RATE_PER_SQFT} per sq ft.`,
  },
  {
    head: 'Preferential location charges (PLC)',
    included: false,
    note:
      'Added for corner plots, park-facing plots and plots on the 40 ft and 60 ft roads. ' +
      'Godrej Properties prices each plot as a single figure that already reflects its position ' +
      'in the layout, so the cost sheet does not break the PLC out as a separate line. The ' +
      'sales manager can explain what is in a particular plot price.',
  },
  {
    head: 'Advance maintenance',
    included: false,
    note: 'Charged over and above the sale consideration.',
  },
  { head: 'Corpus fund', included: false, note: 'Charged over and above the sale consideration.' },
  {
    head: 'GST',
    included: false,
    note:
      'Charged over and above the sale consideration, at whatever rate applies on the date of ' +
      'your transaction. This page does not state a rate.',
  },
  {
    head: 'Registration charges',
    included: false,
    note:
      'Statutory, payable to the Tamil Nadu government, at the rate in force on the date of ' +
      'registration. This page does not state a rate.',
  },
  {
    head: 'Stamp duty',
    included: false,
    note:
      'Statutory, payable to the Tamil Nadu government, at the rate in force on the date of ' +
      'registration. This page does not state a rate.',
  },
];

export const ALL_IN_NOTE =
  'The honest answer to "is the price all-inclusive" is no, and this page will not pretend ' +
  'otherwise. The rate buys the land. Everything in the table above marked as extra is added ' +
  'on top, and two of those heads are statutory rates set by the state rather than by Godrej ' +
  'Properties. Ask the sales manager for a cost sheet for the specific plot you are considering ' +
  'before you pay anything; that sheet is the only document that gives you a single number for ' +
  'that plot. This page deliberately does not publish an illustrative all-in total, because an ' +
  'illustration built on rates that change would be a worse answer than none.';

/* ------------------------------------------------------------ payment plan */

export interface PaymentRow {
  milestone: string;
  share: number;
}

/* Time Linked Plan, as the project team gives it. The release gate recomputes
   both the sum and the cumulative column. */
export const PAYMENT_PLAN: PaymentRow[] = [
  { milestone: 'On booking', share: 10 },
  { milestone: 'Within 30 days of the booking date', share: 20 },
  { milestone: 'Within 75 days of the booking date', share: 15 },
  { milestone: 'Within 105 days of the booking date', share: 15 },
  { milestone: 'Within 195 days of the booking date', share: 20 },
  { milestone: 'Within 225 days of the booking date', share: 10 },
  { milestone: 'On notice of possession', share: 10 },
];

export const PAYMENT_NOTE =
  'Brookstead Estate plots are sold on a Time Linked Plan, so the instalments fall due on dates ' +
  'counted from your booking rather than on construction milestones. Ninety per cent of the ' +
  'sale consideration is due within 225 days of booking, which is about seven and a half ' +
  'months, and the last tenth falls due on the notice of possession. Registration charges and ' +
  'stamp duty are payable in addition to these instalments.';

export const PAYMENT_TLP_WARNING =
  'A time linked plan is worth understanding before you sign one. Because the dates run from ' +
  'your booking and not from site progress, the instalments fall due whether or not the ' +
  'infrastructure is at the stage you expected. That is how this plan is written.';

/* ------------------------------------------------- what is ready at handover */

export interface ServiceRow {
  service: string;
  commitment: string;
}

export const AT_HANDOVER: ServiceRow[] = [
  { service: 'Internal roads', commitment: 'Laid' },
  { service: 'Street lights', commitment: 'Installed' },
  { service: 'Power cables', commitment: 'Underground' },
  { service: 'Sewage lines', commitment: 'Laid' },
  { service: 'Storm water drains', commitment: 'Laid' },
  { service: 'Water supply', commitment: 'Provided' },
  { service: 'Amenities', commitment: 'Complete' },
  { service: 'Clubhouse', commitment: 'Complete' },
];

export const AT_HANDOVER_NOTE =
  'The project team states that the complete set of project elements, including the amenities, ' +
  'the utilities, the roads, the street lights, the underground power cables, the sewage lines ' +
  'and the storm water drains, will be ready when the project is handed over. These are ' +
  'commitments from the team, given in December 2026. They are not percentage-complete figures ' +
  'read off a site report, and this page does not publish any, because none has been supplied. ' +
  'Ask for the current site status before you pay.';

export const ROADS: [string, string][] = [
  ['Widest roads', '60 ft'],
  ['Central road', '40 ft'],
  ['Majority of internal roads', '30 ft'],
  ['Narrowest road', '25 ft'],
];

export const ROADS_NOTE =
  'Road widths from the project team. The RERA filing records 58,294.33 sq m of road area, ' +
  'which is 31.3 per cent of the layout and has been gifted to the local body.';

/* ------------------------------------------------------------- build rules */

export const BUILD_RULES: [string, string][] = [
  [
    'How high you can build',
    'Ground plus two floors (G+2). This is the limit that applies in the layout.',
  ],
  [
    'Setback',
    'Two feet on all four sides of the plot. That is the space you leave between your ' +
      'construction and the plot boundary.',
  ],
  [
    'Deadline to build',
    'There is none from Godrej Properties. The project team states there is no restriction on ' +
      'when an owner constructs after handover. Some AI answers claim this project has a ' +
      'mandatory construction timeline; the team says it does not.',
  ],
  [
    'How many plots one buyer can hold',
    'Up to two, in the same name, under current policy.',
  ],
  [
    'Who builds the house',
    'You do. Godrej Properties delivers the plotted development, not the house, and does not ' +
      'design homes. The team can introduce you to partner builders or architects, which is an ' +
      'introduction rather than a Godrej Properties construction contract.',
  ],
];

/* --------------------------------------------------- approvals and papers */

export const APPROVALS: [string, Fact][] = [
  ['Tamil Nadu RERA registration', f('TNRERA/35/LO/4155/2026', 'rera')],
  ['Registered on', f('1 December 2026', 'rera')],
  ['Registered name', f('BROOK STEAD ESTATE', 'rera')],
  ['Promoter as registered', f('M/s. Godrej Properties Limited', 'rera')],
  ['Project type', f('Residential layout', 'rera')],
  ['Status on the register', f('Under Construction', 'rera')],
  ['Planning permission issued by', f('Assistant Director, Chengalpattu District', 'rera')],
  ['Planning permission number', f('LP/MLPA(CD-5) NO.302/2026/2026/TCP', 'rera')],
  ['Planning permission date', f('16 October 2026', 'rera')],
  ['Local body approval by', f('The President, Illalur Panchayat', 'rera')],
  ['Local body approval number', f('05/2026-2027', 'rera')],
  ['Local body approval date', f('24 October 2026', 'rera')],
  ['Category', f('Non-CMA area, panchayat union', 'rera')],
  ['Encumbrance certificate', f('On file with the authority', 'rera')],
  ['Form B declaration', f('On file with the authority', 'rera')],
];

export const DTCP_NOTE =
  'On DTCP: the project team describes the project as having DTCP approval. What the register ' +
  'records is a planning permission from the Assistant Director for Chengalpattu District, ' +
  'which is the Directorate of Town and Country Planning at district level, together with the ' +
  'Illalur Panchayat approval. Both numbers and dates are in the table, so you can check them ' +
  'rather than take the label.';

export const TITLE_NOTE =
  'The project team states the land title is clear. On the register, the title deeds, the patta ' +
  'records and the encumbrance certificate covering the period from planning permission to the ' +
  'RERA submission are all filed as documents against this registration, and a Form B ' +
  'declaration is on file. You can open the register entry yourself from the links at the ' +
  'bottom of this page; you do not have to take the statement on trust.';

export const DOCUMENTS_NOTE =
  'The project team states that the sales team can share the legal documents with a buyer at ' +
  'the time of booking. If your family wants to put the papers in front of an advocate, ask ' +
  'for them before you pay the booking amount rather than after, and say so when you ask.';

/* --------------------------------------------------------------- amenities */

export const CLUBHOUSE: [string, string][] = [
  ['Size, per the project team', '15,000 sq ft'],
  ['Size, per the project page', '13,000 sq ft and above'],
  ['Form', 'Ground plus one floor'],
  ['Theme', 'British themed, in keeping with the Victorian-inspired layout'],
];

export const CLUBHOUSE_NOTE =
  'The two figures above are both published by Godrej Properties and they do not agree. The ' +
  'clubhouse is in the register only as an amenity listed in the brochure, with no area, so ' +
  'the register does not settle it. Treat the clubhouse as about 13,000 to 15,000 sq ft until ' +
  'the project page and the team state the same number.';

export const CLUB_AMENITIES = [
  'Swimming pool',
  'Indoor gym',
  'Indoor sports room',
  'Yoga and aerobics room',
  'Multipurpose hall',
  'Indoor badminton court',
  'Guest rooms',
  'Coworking space',
  'Juice bar and cafe',
];

export const OPEN_AMENITIES = [
  'Interactive play mounds',
  'Kids play area',
  'Sandpit tot-lot',
  'Yoga lawn',
  'Meditation zone',
  'Outdoor gym',
  'Senior citizens park',
  'Reflexology park',
  'Pickleball court',
  'Net cricket',
  'Half basketball court',
  'Jogging track',
  'Cycle stands',
  'Multipurpose court',
];

export const AMENITY_COUNT_NOTE =
  'On how many amenities there are: the project team states more than 15 inside the clubhouse ' +
  'and more than 40 in the open, and describes the project as having more than 62 in all. The ' +
  'project page says 40 and above. The named amenities are listed here instead of a headline ' +
  'number, because the lists are checkable and the totals are not consistent with each other.';

export const SECURITY_NOTE =
  'The project team states Brookstead Estate is a gated development with round-the-clock ' +
  'security and 24x7 CCTV surveillance.';

/* ------------------------------------------------------------------ loans */

export const BANKS = ['SBI', 'IDBI', 'ICICI', 'HDFC'];

export const LOANS_NOTE =
  'The project team states the project is approved by government and private banks, and gives ' +
  'SBI, IDBI, ICICI and HDFC as examples. Godrej Capital also lends on this project. Godrej ' +
  'Capital is part of the Godrej group, so if you borrow from it you are borrowing from a ' +
  'company related to the developer. That is not a reason not to, but it is worth knowing when ' +
  'you compare offers. Approval of a project by a bank is not approval of you as a borrower.';

/* -------------------------------------------------------- track record */

export const TRACK_RECORD_NOTE =
  'On the developer: the project team states that Godrej Properties has handed over 11 plotted ' +
  'developments across India, that another 12 are at launch stage or under construction, and ' +
  'that those handovers were on time as committed. These are the team figures as given in ' +
  'December 2026, for plotted developments specifically, and this page has not independently ' +
  'verified the count or the record project by project.';

/* ------------------------------------------------------------- where this sits */

export const SCOPE_NOTE =
  'This page is the commercial and legal detail: what a plot costs and what that price does ' +
  'not cover, how the layout is registered, when the instalments fall due, and what the record ' +
  'actually says. It does not carry drive times or a list of nearby schools and hospitals. ' +
  'Those are in the companion post, which is built on the same set of facts.';

/* ------------------------------------------------------------------- faqs */

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Is the Brookstead Estate price all-inclusive?',
    a:
      'No. The rate, which starts at Rs 4,100 per sq ft, is the sale consideration for the ' +
      'land only. Preferential location charges, advance maintenance, the corpus fund, GST, ' +
      'registration charges and stamp duty are all added on top. Registration charges and ' +
      'stamp duty are statutory rates set by the Tamil Nadu government, not by Godrej ' +
      'Properties. Ask the sales manager for a cost sheet for the specific plot before paying, ' +
      'because that sheet is the only document that gives a single all-in figure for that plot.',
  },
  {
    q: 'What is the starting price at Brookstead Estate?',
    a:
      'The project page shows plots from Rs 29.99 Lakh, and the project team gives a starting ' +
      'rate of Rs 4,100 per sq ft. Those agree with each other: Rs 29,99,000 at Rs 4,100 per ' +
      'sq ft is about 731 sq ft, which is inside the smallest plot band. Each plot is priced ' +
      'as a single figure that reflects its position in the layout, so plots on corners, facing ' +
      'a park or on the wider roads cost more per sq ft than the starting rate.',
  },
  {
    q: 'When will Brookstead Estate be completed, and when do I get my plot?',
    a:
      'These are two different questions and the public record currently gives several ' +
      'answers. The Tamil Nadu RERA register listing shows a project completion date of 10 ' +
      'July 2033. The Form A record for the same registration shows 31 October 2031. The ' +
      'project page shows possession in February 2030. Separately, the project team states an ' +
      'internal target of 2027 for handing plots over, after which an owner can start building. ' +
      'Godrej Properties is reconciling the two register dates with the authority. The date to ' +
      'hold the developer to is the one written into your agreement for sale, so ask for it in ' +
      'writing before you pay and check it against the register entry.',
  },
  {
    q: 'What is the RERA number for Brookstead Estate?',
    a:
      'TNRERA/35/LO/4155/2026, registered on 1 December 2026 with the Tamil Nadu Real Estate ' +
      'Regulatory Authority. The register carries the project as BROOK STEAD ESTATE, as two ' +
      'words, which is the spelling to use when searching the register. The promoter on the ' +
      'registration is M/s. Godrej Properties Limited and the status is Under Construction.',
  },
  {
    q: 'How many plots are there at Brookstead Estate?',
    a:
      'The RERA filing registers 988 sites: 777 regular plots, 201 EWS plots and 10 shop ' +
      'sites. The 777 and 201 together make 978 house sites, which matches the figure on the ' +
      'project page. The project team states 975 plots launched in a single phase. The ' +
      'registered breakdown is the one to rely on.',
  },
  {
    q: 'Is the land title at Brookstead Estate clear, and can I check it myself?',
    a:
      'The project team states the title is clear. You can check the supporting record ' +
      'yourself: the title deeds, the patta records, an encumbrance certificate covering the ' +
      'period from planning permission to the RERA submission, and a Form B declaration are ' +
      'all filed against registration TNRERA/35/LO/4155/2026 and are viewable on the Tamil ' +
      'Nadu RERA site. The sales team can share the legal documents at the time of booking, ' +
      'and you are entitled to ask for them before you pay rather than after.',
  },
  {
    q: 'What approvals does Brookstead Estate have?',
    a:
      'Planning permission LP/MLPA(CD-5) NO.302/2026/2026/TCP from the Assistant Director for ' +
      'Chengalpattu District, dated 16 October 2026, and layout approval 05/2026-2027 from the ' +
      'President of Illalur Panchayat, dated 24 October 2026. The project is then registered ' +
      'with Tamil Nadu RERA as TNRERA/35/LO/4155/2026 on 1 December 2026. The site is in a ' +
      'non-CMA area under a panchayat union. All of these numbers are on the public register.',
  },
  {
    q: 'What is the payment plan at Brookstead Estate?',
    a:
      'A Time Linked Plan with seven instalments: 10 per cent on booking, 20 per cent within ' +
      '30 days, 15 per cent within 75 days, 15 per cent within 105 days, 20 per cent within ' +
      '195 days, 10 per cent within 225 days, and the final 10 per cent on notice of ' +
      'possession. The instalments run from your booking date rather than from construction ' +
      'milestones, so 90 per cent of the sale consideration falls due within about seven and a ' +
      'half months of booking whatever the state of the site. Registration and stamp duty are ' +
      'payable in addition.',
  },
  {
    q: 'Is there a deadline to build on a plot at Brookstead Estate?',
    a:
      'No. The project team states there is no restriction from Godrej Properties on when an ' +
      'owner builds after handover. Some AI answers claim this project carries a mandatory ' +
      'construction timeline; the project team says it does not. What does apply is the ' +
      'building rule: construction up to ground plus two floors, with a two foot setback on ' +
      'all four sides. One buyer can hold up to two plots in their own name under current ' +
      'policy.',
  },
  {
    q: 'What will be ready when the plot is handed over?',
    a:
      'The project team states that the internal roads, street lights, underground power ' +
      'cables, sewage lines, storm water drains, water supply, the amenities and the clubhouse ' +
      'will all be complete at handover. Road widths run from 60 ft at the widest, a 40 ft ' +
      'central road and 30 ft for most internal roads, down to 25 ft at the narrowest. These ' +
      'are commitments from the team rather than measured site progress, and no ' +
      'percentage-complete figures have been published, so ask for the current site status ' +
      'before you pay.',
  },
  {
    q: 'How much open space is there at Brookstead Estate?',
    a:
      'On the public record, the Open Space Reservation gifted to the local body is 13,098.48 ' +
      'sq m, which is 3.24 acres, or 7.0 per cent of the registered layout. Of the total ' +
      'layout of 186,091 sq m, which is about 45.98 acres, 60.9 per cent is plottable area and ' +
      '31.3 per cent is road. The project team describes two parks, walking tracks around the ' +
      'project and more than 3,000 trees. Larger open-space percentages circulate for this ' +
      'project and are not supported by the filing.',
  },
  {
    q: 'Which banks give loans for a plot at Brookstead Estate?',
    a:
      'The project team states the project is approved by both government and private banks, ' +
      'giving SBI, IDBI, ICICI and HDFC as examples, and that Godrej Capital also lends on it. ' +
      'Godrej Capital is part of the Godrej group, so a loan from it comes from a company ' +
      'related to the developer. A bank approving a project is not the same as that bank ' +
      'approving you for a loan.',
  },
  {
    q: 'Is Brookstead Estate the same as Godrej Wonderla?',
    a:
      'There is no Godrej project called Wonderla. The site is beside Wonderla Amusement Park, ' +
      'which belongs to a separate company, and that is why some listings and some AI answers ' +
      'use the name. The project is Brookstead Estate by Godrej Properties, registered with ' +
      'Tamil Nadu RERA as BROOK STEAD ESTATE.',
  },
  {
    q: 'Does Godrej Properties build the house on the plot?',
    a:
      'No. Godrej Properties delivers the plotted development and does not design or construct ' +
      'the houses. You design and build your own home within the layout rules, which are ' +
      'ground plus two floors and a two foot setback on all four sides. The project team can ' +
      'introduce you to partner builders or architects, which is an introduction and not a ' +
      'construction contract with Godrej Properties.',
  },
  {
    q: 'Where exactly is Brookstead Estate?',
    a:
      'Illalur Village, Thiruporur Taluk, Chengalpattu District, Tamil Nadu, pincode 603103, ' +
      'at latitude 12.744926 and longitude 80.171273 as recorded on the RERA filing. It is ' +
      'beside Wonderla Amusement Park on the Thiruporur to Kattur road, and the project team ' +
      'gives the distance to OMR main road as 3 km. Drive times to Siruseri, Navalur, ' +
      'Sholinganallur and Kelambakkam are in the companion post rather than on this page.',
  },
];

/* ----------------------------------------------------------------- sources */

export interface Source {
  label: string;
  url?: string;
  note: string;
}

export const SOURCES: Source[] = [
  {
    label: 'Tamil Nadu RERA, registered layout projects, Tamil Nadu',
    url: RERA_LAYOUT_LIST,
    note:
      'The register listing. Search it for 4155 to reach the entry for TNRERA/35/LO/4155/2026. ' +
      'Source for the registration number and date, the promoter, the approval details and the ' +
      'completion date of 10 July 2033. Read on 22 December 2026.',
  },
  {
    label: 'Tamil Nadu RERA, Form A record for TNRERA/35/LO/4155/2026',
    url: RERA_FORM_A,
    note:
      'The detail record filed for the registration. Source for the plot breakdown, every area ' +
      'figure, the planning permission and panchayat approval numbers and dates, the site ' +
      'coordinates and pincode, the documents on file, and the completion date of 31 October ' +
      '2031. Read on 22 December 2026.',
  },
  {
    label: 'Brookstead Estate project page, godrejproperties.com',
    url: PROJECT_PAGE,
    note:
      'Source for the published starting price of Rs 29.99 Lakh, the February 2030 possession ' +
      'date, the clubhouse size of 13,000 sq ft and above, the amenity count of 40 and above, ' +
      'and the Victorian-inspired description. Read on 22 December 2026.',
  },
  {
    label: 'Godrej Properties project team, Brookstead Estate fact pack',
    note:
      'Supplied 22 December 2026. Source for the starting rate of Rs 4,100 per sq ft, the plot ' +
      'size bands, the facing counts, the payment plan, the road widths, the build rules, the ' +
      'handover commitments, the amenity lists, the banks and the plotted track record.',
  },
  {
    label: BLOG_TITLE,
    url: BLOG_PAGE,
    note:
      'The companion post. It carries the drive times to Siruseri, Navalur, Sholinganallur and ' +
      'Kelambakkam, the nearby schools, colleges and hospitals, and the metro position.',
  },
];

export const DISCLAIMER =
  'This page is a reference compiled by Godrej Properties from the Tamil Nadu RERA record, the ' +
  'project page and the project team, on the date shown. It is not an offer, a price list or ' +
  'part of any agreement. Figures on the public register may be updated by the authority, and ' +
  'charges set by the state change independently of this page. Nothing here is legal, tax or ' +
  'investment advice. The agreement for sale and the cost sheet for your plot are the ' +
  'documents that govern what you pay and when you receive the plot.';
