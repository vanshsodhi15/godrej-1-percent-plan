/**
 * Fact base for the two Godrej Verano Project Highlights posts.
 *
 *   /project-highlights/godrej-verano-gcer-density-and-open-space-study
 *   /project-highlights/godrej-verano-possession-date-explained
 *
 * Every figure here is read from a Form REP-I filed with the Haryana Real
 * Estate Regulatory Authority, Gurugram, or from the promoter's own site.
 * No listing portal or broker site is a source for anything on either page.
 *
 * Derived figures are computed in this module rather than typed in, so a
 * change to a filing figure moves every number that depends on it.
 * scripts/validate-verano-blogs.mjs holds its own copy of the source figures
 * and recomputes independently, so drift fails the build.
 *
 * Read on 8 December 2026.
 */

import {
  CORRIDOR_PAGE,
  DELAY_RIGHTS_PAGE,
  DELIVERY_RECORD,
  FACT_BOOK,
  HUB,
  POSSESSION_POST,
  PROJECT_PAGE,
  PUBLISHER,
  SALES,
  SITE,
  STUDY_POST,
} from './verano-factbook-content';

export { CORRIDOR_PAGE, DELAY_RIGHTS_PAGE, DELIVERY_RECORD, FACT_BOOK, HUB, PROJECT_PAGE, PUBLISHER, SALES, SITE };

export const STUDY = STUDY_POST;
export const POSSESSION = POSSESSION_POST;

export const UPDATED = '8 December 2026';
export const UPDATED_ISO = '2026-12-08';
export const PUBLISHED_ISO = '2026-12-08';

/** The authority's own project register. Every row below links to its filing. */
export const HRERA_REGISTER = 'https://haryanarera.gov.in/admincontrol/registered_projects/2';
const FILING = (id: number) => `https://haryanarera.gov.in/view_project/project_preview_open/${id}`;

const SQFT_PER_SQM = 10.76391;
const SQFT_PER_ACRE = 43560;

/* ------------------------------------------------------- the five filings */

export interface Filing {
  /** Name the project is marketed under. */
  name: string;
  /** Name on the filing, where it differs from the marketing name. */
  filedAs?: string;
  /** Source for the marketing-name mapping, the promoter's own page. */
  filedAsSource?: string;
  promoter: string;
  sector: string;
  hreraId: number;
  registration: string;
  registeredOn: string;
  /** Part B item 1, the registered project area. */
  acres: number;
  /** Part B item 4, the licensed colony this project sits in. */
  licensedAcres: number;
  /** Part B items 2 and 3. */
  farPermissible: number;
  farProposed: number;
  /** Units in the Part C schedule, every row, residential and not. This is the
   *  comparison denominator, because it is the only count every filing states
   *  on the same basis. */
  units: number;
  /** The published home count, where the promoter publishes one separately from
   *  the schedule. Only used for the home count stated on the page and in the
   *  schema, never as a comparison denominator. */
  homes?: number;
  /** Part C item 2, the land-use table. Units as the filing states them. */
  landUnit: 'sqm' | 'acre';
  siteArea: number;
  land: Record<string, number>;
  startDate: string;
  completionDate: string;
  completionLabel: string;
  /** False where the registered area is a small carve-out of the licence, so
   *  per-unit figures describe the filing and not what a resident uses. */
  comparable: boolean;
  note?: string;
}

export const FILINGS: Filing[] = [
  {
    name: 'Godrej Verano',
    promoter: 'Godrej Properties Limited',
    sector: 'Sector 63A',
    hreraId: 4204,
    registration: 'GGM/1081/813/2026/53',
    registeredOn: '11 August 2026',
    acres: 9.65325,
    licensedAcres: 11.35625,
    farPermissible: 2.6209,
    farProposed: 2.4,
    units: 630,
    homes: 624,
    landUnit: 'sqm',
    siteArea: 39065.31,
    land: {
      'Land for construction of apartments': 3697.53,
      'Construction of roads': 8207,
      'Vehicle parkings': 1246.12,
      'Electricity sub-station': 1600,
      'Club house': 1953.38,
      'To be transferred to the government for community services': 4597.22,
      Rain: 198,
      Softscape: 7026.16,
      Hardscape: 10539.9,
    },
    startDate: '1 September 2026',
    completionDate: '2033-08-31',
    completionLabel: '31 August 2033',
    comparable: true,
  },
  {
    name: 'DLF The Arbour',
    filedAs: 'The Sixty Three',
    filedAsSource: 'https://www.dlf.in/homes/luxury/thearbour/compliance',
    promoter: 'DLF Home Developers Limited',
    sector: 'Sector 63',
    hreraId: 2076,
    registration: 'GGM/671/403/2023/15',
    registeredOn: '23 January 2023',
    acres: 25.087,
    licensedAcres: 25.087,
    farPermissible: 3.15,
    farProposed: 3.14204,
    units: 1155,
    landUnit: 'acre',
    siteArea: 25.087,
    land: {
      'Land for construction of apartments': 2.68,
      'Construction of roads': 4.89,
      'Parks and playgrounds': 3.8,
      'Any other': 11.06,
      'Area under commercial units': 0.09,
      Schools: 0.5,
      'Open parking area': 0.34,
      EWS: 0.39,
      'Area under twenty four meter road': 1.34,
    },
    startDate: '1 September 2022',
    completionDate: '2030-03-31',
    completionLabel: '31 March 2030',
    comparable: true,
    note: 'The land-use rows add to 25.09 acres against a stated site area of 25.087, a rounding difference in the filing itself.',
  },
  {
    name: 'DLF The Aureva',
    promoter: 'DLF Home Developers Limited',
    sector: 'Sector 63',
    hreraId: 4183,
    registration: 'GGM/1092/824/2026/64',
    registeredOn: '14 September 2026',
    acres: 4.16875,
    licensedAcres: 4.16875,
    farPermissible: 3.15,
    farProposed: 3.12935,
    units: 176,
    landUnit: 'sqm',
    siteArea: 16870.295,
    land: {
      'Land for construction of apartments': 1555.447,
      'Construction of roads': 5038.136,
      Pavements: 81.79,
      'Parks and playgrounds': 667.952,
      'Green belts': 1016.316,
      'Vehicle parkings': 1559.42,
      'Club house': 1815.842,
      'Any other': 4948.533,
      Commercial: 186.859,
    },
    startDate: '15 September 2026',
    completionDate: '2033-10-31',
    completionLabel: '31 October 2033',
    comparable: true,
  },
  {
    name: 'Sobha Crescent Phase 1',
    promoter: 'Sobha Limited',
    sector: 'Sector 63A',
    hreraId: 3992,
    registration: 'GGM/1054/786/2026/26',
    registeredOn: '3 April 2026',
    acres: 4.96,
    licensedAcres: 11.9968,
    farPermissible: 2.62,
    farProposed: 1.27,
    units: 336,
    landUnit: 'sqm',
    siteArea: 20072.41,
    land: {
      'Land for construction of apartments': 2013.105,
      'Parks and playgrounds': 6479.252,
      'Any other': 9198.053,
      Construction: 2382,
    },
    startDate: '1 October 2026',
    completionDate: '2033-03-31',
    completionLabel: '31 March 2033',
    comparable: true,
    note: 'This filing is phase 1 only, 41 per cent of the licensed colony, and it uses 1.27 of a permissible floor area ratio of 2.62. Later phases are not in it.',
  },
  {
    name: 'M3M Altitude',
    promoter: 'Manglam Multiplex Private Limited',
    sector: 'Sector 65',
    hreraId: 2884,
    registration: 'GGM/821/553/2024/48',
    registeredOn: '29 April 2024',
    acres: 2.79,
    licensedAcres: 60.025,
    farPermissible: 1.935,
    farProposed: 1.935,
    units: 342,
    landUnit: 'acre',
    siteArea: 2.79,
    land: {
      'Land for construction of apartments': 1.003,
      'Construction of roads': 1.29,
      Underground: 0.205,
      STP: 0.146,
      Electrical: 0.141,
      'Any other': 0.004,
      Parking: 0.001,
    },
    startDate: '1 May 2024',
    completionDate: '2031-07-31',
    completionLabel: '31 July 2031',
    comparable: false,
    note: 'The registered area is 2.79 of 60.025 licensed acres, under 5 per cent of the colony. Its per-home figures describe that carve-out, not the grounds a resident uses, so they are not set against the others.',
  },
];

/* -------------------------------------------------------- derived measures */

export interface Measured extends Filing {
  siteSqft: number;
  apartmentSqft: number;
  /** Site area less the apartment-block footprint. The only row every one of
   *  the five filings fills in, so the only basis they can share. */
  notUnderBlocksSqft: number;
  notUnderBlocksShare: number;
  sqftPerHome: number;
  homesPerAcre: number;
  homesPerLicensedAcre: number;
  farUtilisation: number;
  registeredShareOfLicence: number;
  anyOtherShare: number;
  categoriesUsed: number;
  filingUrl: string;
}

const APARTMENT_ROW = 'Land for construction of apartments';

function measure(f: Filing): Measured {
  const toSqft = f.landUnit === 'sqm' ? SQFT_PER_SQM : SQFT_PER_ACRE;
  const siteSqft = f.siteArea * toSqft;
  const apartmentSqft = f.land[APARTMENT_ROW] * toSqft;
  const notUnderBlocksSqft = siteSqft - apartmentSqft;
  return {
    ...f,
    siteSqft,
    apartmentSqft,
    notUnderBlocksSqft,
    notUnderBlocksShare: (100 * notUnderBlocksSqft) / siteSqft,
    sqftPerHome: notUnderBlocksSqft / f.units,
    homesPerAcre: f.units / f.acres,
    homesPerLicensedAcre: f.units / f.licensedAcres,
    farUtilisation: (100 * f.farProposed) / f.farPermissible,
    registeredShareOfLicence: (100 * f.acres) / f.licensedAcres,
    anyOtherShare: (100 * (f.land['Any other'] ?? 0)) / f.siteArea,
    categoriesUsed: Object.keys(f.land).length,
    filingUrl: FILING(f.hreraId),
  };
}

export const MEASURED: Measured[] = FILINGS.map(measure);

function byName(name: string): Measured {
  const m = MEASURED.find((x) => x.name === name);
  if (!m) throw new Error(`verano-blogs-content: no filing named ${name}`);
  return m;
}

export const VERANO = byName('Godrej Verano');
export const ARBOUR = byName('DLF The Arbour');
export const AUREVA = byName('DLF The Aureva');
export const SOBHA = byName('Sobha Crescent Phase 1');
export const M3M = byName('M3M Altitude');
/** The four whose registered area is most of their licence. */
export const COMPARABLE = MEASURED.filter((m) => m.comparable);

export const fmt = {
  n: (v: number) => Math.round(v).toLocaleString('en-IN'),
  one: (v: number) => v.toFixed(1),
  two: (v: number) => v.toFixed(2),
  pc: (v: number) => `${v.toFixed(1)}%`,
};

/** Every land-use category, and how many of the five filings fill it in. */
export const CATEGORY_USE: { category: string; filings: string[] }[] = (() => {
  const map = new Map<string, string[]>();
  for (const f of FILINGS) {
    for (const [c, a] of Object.entries(f.land)) {
      if (a > 0) map.set(c, [...(map.get(c) ?? []), f.name]);
    }
  }
  return [...map.entries()]
    .map(([category, filings]) => ({ category, filings }))
    .sort((a, b) => b.filings.length - a.filings.length || a.category.localeCompare(b.category));
})();

export const SHARED_CATEGORIES = CATEGORY_USE.filter((c) => c.filings.length === FILINGS.length);
export const SINGLE_USE_CATEGORIES = CATEGORY_USE.filter((c) => c.filings.length === 1);

export const SHARE_RANGE = {
  low: Math.min(...COMPARABLE.map((m) => m.notUnderBlocksShare)),
  high: Math.max(...COMPARABLE.map((m) => m.notUnderBlocksShare)),
};
export const PER_HOME_RANGE = {
  low: Math.min(...COMPARABLE.map((m) => m.sqftPerHome)),
  high: Math.max(...COMPARABLE.map((m) => m.sqftPerHome)),
};
/** Where Verano places on space per unit, best first, among the comparable. */
export const VERANO_RANK =
  [...COMPARABLE].sort((a, b) => b.sqftPerHome - a.sqftPerHome).findIndex((m) => m.name === VERANO.name) + 1;

/* --------------------------------------------- the study: what the page says */

export const STUDY_TITLE =
  'Density and open space on Golf Course Extension Road: a RERA filing comparison';
export const STUDY_H1 =
  'How five Golf Course Extension Road projects compare on density and open space';
export const STUDY_DESC =
  'Five Gurugram projects, read from their Haryana RERA filings in December 2026. Of the land-use categories the filings use, exactly one is filled in by all five, so the open space percentages advertised on this corridor cannot be compared. Registered area, units per acre, floor area ratio and site not under apartment blocks for each.';

export const STUDY_METHOD = [
  'Every figure comes from the project’s own Form REP-I, filed with the Haryana Real Estate Regulatory Authority, Gurugram, and read on 8 December 2026. Each row below links to the filing it came from. No listing portal or broker page is a source for anything here.',
  'Land area is Part B item 1, the registered project area, not the licensed colony. Both are given, because they differ by a lot and the difference changes what a per-home figure means. Floor area ratio is Part B items 2 and 3.',
  'Unit counts are every row in the Part C apartment schedule, residential and not, because that is the only count all five filings state on the same basis. Per-unit figures below use that schedule total for every project, so they compare like with like. Godrej Verano is the one project here with a separately published home count: its schedule carries 630 units, of which the apartment types account for 624, and six further single entries from 18 sq m to 263.2 sq m make up the rest. Using 624 for Godrej Verano alone would read 610 sq ft of site not under apartment blocks per home rather than 604 per unit, and would change no ordering in this study.',
  'Site not under apartment blocks is the stated site area less the row called land for construction of apartments. That row is the only one of the land-use categories that all five filings fill in. It is not a measure of garden: for Godrej Verano it includes 8,207 sq m of roads and 4,597 sq m to be transferred to the government.',
  'Tower counts, floor counts, lift counts and tower spacing are not compared. The Part C column headed number of towers is filled in per schedule row rather than per project, so it does not carry a tower count, and no filing publishes lift numbers or spacing.',
];

export const STUDY_FAQS = [
  {
    q: 'Which Golf Course Extension Road project has the most open space?',
    a: 'There is no answer that holds, and the filings show why. Of the land-use categories the five filings use, exactly one is filled in by all five: the land under apartment blocks. Two filings state their land in acres and three in square metres. Two book more than 40 per cent of their site in a category called any other. On the one basis they share, the site not under apartment blocks runs from 89.3 to 90.8 per cent across the four comparable projects, a spread of 1.5 percentage points. Any advertised figure outside that band is measuring something else and not saying what.',
  },
  {
    q: 'Why is there more than one open space figure for the same project?',
    a: 'Because each is a different subtraction from the same filed table, and a figure quoted on its own does not say which subtraction it used. Godrej Verano sits on 39,065.31 sq m with 630 units in its registered schedule, 624 of them apartments. Take away the apartment footprint alone and 90.5 per cent of the site is left. Take away the apartment footprint and the club house and 85.5 per cent is left. Take away the apartment footprint, the club house and the electricity sub-station and 81.4 per cent is left. Take away vehicle parking as well and 78.2 per cent is left. Planted ground on its own, the softscape row, is 18.0 per cent. Every one of those is arithmetic on the same filing, and the same spread of answers can be produced for any project on the corridor.',
  },
  {
    q: 'How many homes per acre is Godrej Verano?',
    a: '65.3 units per registered acre, from the 630 units in its Part C schedule on 9.65325 acres, or 55.5 per acre across the 11.35625 licensed acres the project sits within. Of the four comparable projects in this study it is the second highest on the registered basis. DLF The Arbour is 46.0 and DLF The Aureva is 42.2, both lower; Sobha Crescent Phase 1 is 67.7, higher. Of those 630 entries 624 are apartments, which is 64.6 homes per registered acre. Godrej Verano uses 2.40 of a permissible floor area ratio of 2.6209, which is 91.6 per cent of what it is entitled to build.',
  },
  {
    q: 'How much open space does each home get at Godrej Verano?',
    a: '604 sq ft of site not under apartment blocks per unit, from 35,367.78 sq m across the 630 units in its registered schedule. Among the four comparable projects that is third of four. DLF The Aureva is 937 sq ft per unit and DLF The Arbour is 845; Sobha Crescent Phase 1 is 579. On the project’s 624 apartments the same land reads 610 sq ft. The spread is driven mainly by home size rather than by grounds: the two DLF projects average around 2,200 to 2,300 sq ft of carpet area per home against about 1,450 at Godrej Verano and Sobha Crescent.',
  },
  {
    q: 'Can I compare open space between Gurugram projects using their RERA filings?',
    a: 'Only on the land under apartment blocks, and only if you also read the licensed area. The regulator’s form lets a promoter name its own land-use categories, and across these five filings 18 categories are used by exactly one filing each, including softscape, hardscape, schools, EWS, area under twenty four meter road and a row called underground. Two filings use acres and three use square metres. Separately, a registered project can be a small part of its colony: M3M Altitude registers 2.79 of 60.025 licensed acres, so its per-home figures describe under 5 per cent of the development and are not comparable with the others.',
  },
  {
    q: 'Why is DLF The Arbour not called The Arbour in the RERA register?',
    a: 'It is registered as The Sixty Three, by DLF Home Developers Limited, in Sector 63. DLF’s own compliance page for The Arbour gives the registration as RC/REP/HARERA/GGM/671/403/2023/15 dated 23 January 2023, which is the certificate the authority lists against The Sixty Three. A buyer searching the register for the marketing name finds nothing. This is one of the plainer reasons corridor comparisons go wrong.',
  },
  {
    q: 'What does a project put in the any other land-use row?',
    a: 'The filing does not have to say, and the amounts are large. DLF The Arbour books 11.06 of 25.087 acres as any other, which is 44.1 per cent of the site. Sobha Crescent Phase 1 books 9,198.05 of 20,072.41 sq m, which is 45.8 per cent. DLF The Aureva books 29.3 per cent. Godrej Verano books nothing in that row and itemises its site across nine named categories including softscape, hardscape and rain. Where close to half of a site is in an unnamed category, no open space percentage drawn from that filing can be checked.',
  },
  {
    q: 'Which project on Golf Course Extension Road has built the least of what it is allowed to?',
    a: 'Of these five, Sobha Crescent Phase 1, at 1.27 of a permissible 2.62, which is 48.5 per cent, though later phases are not in that filing and will use more of the licence. Among the projects whose filing covers their whole licence, Godrej Verano is the lowest at 91.6 per cent of its permitted floor area ratio. The two DLF projects are at 99.7 and 99.3 per cent, so they have taken up very nearly all of their entitlement.',
  },
];

export const STUDY_CITATIONS = [
  {
    label: 'Haryana Real Estate Regulatory Authority, Gurugram, register of registered projects',
    url: HRERA_REGISTER,
    note: 'The source for every registration number, promoter name and project identifier in this study.',
  },
  ...MEASURED.map((m) => ({
    label: `Form REP-I, ${m.filedAs ?? m.name}, ${m.promoter}, registration ${m.registration} dated ${m.registeredOn}`,
    url: m.filingUrl,
    note: `Land area, floor area ratio, land-use table, unit schedule and declared completion date. Read 8 December 2026.`,
  })),
  {
    label: 'DLF, The Arbour compliance page',
    url: 'https://www.dlf.in/homes/luxury/thearbour/compliance',
    note: 'The promoter’s own statement of the registration number for The Arbour, which is how the marketing name is matched to the filed name The Sixty Three.',
  },
];

/* ------------------------------------- the possession post: what it says */

export const POSSESSION_TITLE =
  'Godrej Verano possession date: 31 August 2033, and what that date means';
export const POSSESSION_H1 = 'When is possession at Godrej Verano, and what does the date mean?';
export const POSSESSION_DESC =
  'Possession at Godrej Verano is 31 August 2033. What a declared completion date in a Haryana RERA filing commits a promoter to, how it differs from a construction target, what the filed spend schedule shows, and how to check any Gurugram project yourself.';

export const POSSESSION_ANSWER = 'Possession at Godrej Verano is 31 August 2033.';

/** Part C item 7 of Godrej Verano's own filing. */
export const FILED_DATES = {
  start: '1 September 2026',
  completion: '31 August 2033',
  completionIso: '2033-08-31',
  layoutApproved: '2 July 2026',
  buildingPlansApproved: '2 July 2026',
};

/** Part C quarterly schedule for apartments, in rupees crore per quarter.
 *  Read from Godrej Verano's filing, which states the figures in lakhs. */
export const SPEND_CURVE = [
  { period: 'Oct to Dec 2026', crore: 29.2 },
  { period: 'through 2027 and 2028', crore: 21.6, range: 'about Rs 21.6 Cr to Rs 22.1 Cr a quarter' },
  { period: '2029', crore: 45.2, range: 'rising from about Rs 45.2 Cr to Rs 108.2 Cr a quarter' },
  { period: '2030 and into 2031', crore: 108.2, range: 'the peak, about Rs 105.9 Cr to Rs 108.2 Cr a quarter' },
  { period: 'late 2031 and 2032', crore: 48.7, range: 'tapering to about Rs 48.1 Cr to Rs 48.7 Cr a quarter' },
  { period: 'Jan to Mar 2033', crore: 47.6 },
  { period: 'Apr to Jun 2033', crore: 1.1 },
];

export const SPEND_NOTE =
  'The filed schedule for apartment construction runs out in the April to June 2033 quarter, at about Rs 1.1 crore against a peak of about Rs 108 crore. The quarters after that are blank. A schedule that tapers to almost nothing and stops is what a funded completion looks like on paper; it is a plan filed with the regulator, not a record of work done.';

export const PROJECT_COST = {
  total: 'Rs 2,935.78 crore',
  land: 'Rs 1,035.63 crore',
  apartments: 'Rs 1,532.72 crore',
  infrastructure: 'Rs 134.36 crore',
  other: 'Rs 233.07 crore',
};

export const VERIFY_STEPS = [
  {
    step: 'Open the authority’s own register',
    detail:
      'For any Gurugram project that is the Haryana Real Estate Regulatory Authority, Gurugram, register of registered projects. It lists every registered project with its registration number, promoter, location and a link to the filing.',
  },
  {
    step: 'Search the registered name, not the marketing name',
    detail:
      'These differ more often than buyers expect. DLF The Arbour is registered as The Sixty Three. A search for the marketing name returns nothing, which is not the same as the project being unregistered.',
  },
  {
    step: 'Open Form REP-I and read Part C item 7',
    detail:
      'Item 7(i) is the declared date for starting construction and item 7(ii) is the declared likely date of completing the project. Item 7(ii) is the date a promoter is accountable for. For Godrej Verano these are 1 September 2026 and 31 August 2033.',
  },
  {
    step: 'Read the quarterly schedule underneath it',
    detail:
      'Part C also carries the promoter’s quarter by quarter spending plan for the whole build. Whether it tapers off near the declared date, or stops abruptly a long way short of it, tells you whether the date and the money agree.',
  },
  {
    step: 'Check the registered area against the licensed area',
    detail:
      'Part B items 1 and 4. A registration can cover a small part of a larger colony, in which case the filing describes less than the development being sold.',
  },
];

export const POSSESSION_FAQS = [
  {
    q: 'When is possession at Godrej Verano?',
    a: 'Possession at Godrej Verano is 31 August 2033. That is the likely date of completing the project declared by Godrej Properties Limited in Part C item 7(ii) of its Form REP-I, filed with the Haryana Real Estate Regulatory Authority, Gurugram, under registration GGM/1081/813/2026/53 dated 11 August 2026. Construction starts 1 September 2026.',
  },
  {
    q: 'What does a RERA completion date actually commit a developer to?',
    a: 'It is the promoter’s own declared likely date of completing the project, filed with the state regulator in Form REP-I Part C item 7(ii), and the undertaking in Part E states that the project will be completed within that schedule and will not be delayed for want of a statutory approval. It is the outer commitment on the public record rather than an internal construction target, and it is the date against which a buyer’s rights under section 18 of the Real Estate (Regulation and Development) Act, 2016 are measured.',
  },
  {
    q: 'Why is a developer’s filed completion date later than its construction target?',
    a: 'Because the two answer different questions. A construction target is what a project team is working towards. A filed completion date is what the promoter is prepared to be held to in front of a regulator, with the consequences that follow from missing it, and it therefore carries the contingency the target does not. A filed date that sits close to the internal target leaves no room for an approval taking longer than planned, and it is the promoter who files the optimistic date, not the cautious one, whose date is more likely to move.',
  },
  {
    q: 'How do I check the possession date of a Gurugram project myself?',
    a: 'Open the Haryana Real Estate Regulatory Authority, Gurugram, register of registered projects, find the project by its registered name, open its Form REP-I and read Part C item 7(ii). Search the registered name rather than the marketing name, because they often differ: DLF The Arbour is registered as The Sixty Three. Then read the quarterly spending schedule in the same part, which shows whether the promoter’s own money plan reaches the declared date.',
  },
  {
    q: 'What happens if possession at Godrej Verano is late?',
    a: 'Section 18 of the Real Estate (Regulation and Development) Act, 2016 gives a buyer whose home is not handed over by the date in the agreement two routes: withdraw from the project and claim a refund with interest, or stay in the project and claim interest for every month of delay. Each state sets the interest rate and the refund window in its own rules. The state by state position is set out on the Godrej Properties page on what happens if a handover is late.',
  },
  {
    q: 'Does the filed spending schedule support the 31 August 2033 date?',
    a: 'The schedule filed for apartment construction peaks at about Rs 108 crore a quarter across 2030 and into 2031, tapers to roughly Rs 48 crore a quarter through 2032, then runs about Rs 47.6 crore in the January to March 2033 quarter and about Rs 1.1 crore in the April to June 2033 quarter, after which the quarters are blank. The estimated project cost is Rs 2,935.78 crore, of which Rs 1,532.72 crore is apartment construction. This is a plan filed with the regulator rather than a record of work completed.',
  },
  {
    q: 'Which other Golf Course Extension Road projects have declared completion dates near Godrej Verano?',
    a: 'Among five corridor projects read from their filings in December 2026, DLF The Arbour has declared 31 March 2030, M3M Altitude 31 July 2031, Sobha Crescent Phase 1 31 March 2033, Godrej Verano 31 August 2033 and DLF The Aureva 31 October 2033. These are declared completion dates from each promoter’s own filing, not handover records.',
  },
  {
    q: 'Has Godrej Properties handed over its Gurugram projects on time?',
    a: 'Committed against actual handover dates for each project are not published, so this page does not claim a record either way. What is published is the possession date for each Godrej Properties project in Gurugram, which is set out on the Godrej Verano delivery record page alongside the eighteen Gurugram projects and their dates.',
  },
];

export const POSSESSION_CASUAL_FAQS = [
  {
    q: 'Godrej Verano mein possession kab milega?',
    a: '31 August 2033. Yeh woh likely date of completing the project hai jo Godrej Properties ne Haryana RERA ko Form REP-I Part C item 7(ii) mein declare ki hai, under registration GGM/1081/813/2026/53 dated 11 August 2026. Construction 1 September 2026 se shuru hoti hai.',
  },
  {
    q: 'RERA ki date aur builder ki date alag kyun hoti hai?',
    a: 'Dono alag sawaal ka jawab dete hain. Construction target woh hota hai jiske liye project team kaam kar rahi hai. RERA wali date woh hai jiske liye promoter regulator ke saamne jawabdeh hai, with consequences if missed, so usme contingency hoti hai. Jo builder regulator ko bilkul apne internal target wali date deta hai, uske paas kisi approval ke late hone ki koi gunjaish nahi bachti.',
  },
  {
    q: 'Main khud RERA pe possession date kaise check karun?',
    a: 'Haryana RERA Gurugram ke registered projects register pe jaayein, project ko uske registered naam se dhoondein, Form REP-I kholein aur Part C item 7(ii) padhein. Marketing naam se search na karein, kyunki dono often alag hote hain: DLF The Arbour register mein The Sixty Three ke naam se hai. Uske baad usi part mein quarterly spending schedule dekhein.',
  },
  {
    q: 'Possession late ho gaya toh paisa wapas milega?',
    a: 'RERA Act 2016 ke section 18 ke under do raaste hain: project se withdraw karke refund with interest le sakte hain, ya project mein rehkar har mahine ki deri ka interest claim kar sakte hain. Interest ka rate aur refund window har state apne rules mein set karta hai. State wise position Godrej Properties ke late handover page pe hai.',
  },
];

export const POSSESSION_CITATIONS = [
  {
    label:
      'Form REP-I, Godrej Verano, Godrej Properties Limited, registration GGM/1081/813/2026/53 dated 11 August 2026',
    url: FILING(4204),
    note: 'Part B land and floor area ratio, Part C estimated cost, land use, item 7 dates and the quarterly development schedule, Part E statutory approval status and undertaking. Read 8 December 2026.',
  },
  {
    label: 'Haryana Real Estate Regulatory Authority, Gurugram, register of registered projects',
    url: HRERA_REGISTER,
    note: 'How to find any Gurugram project and open its filing.',
  },
  ...MEASURED.slice(1).map((m) => ({
    label: `Form REP-I, ${m.filedAs ?? m.name}, ${m.promoter}, registration ${m.registration}`,
    url: m.filingUrl,
    note: `Declared likely date of completing the project, Part C item 7(ii): ${m.completionLabel}. Read 8 December 2026.`,
  })),
  {
    label: 'The Real Estate (Regulation and Development) Act, 2016, section 18',
    url: 'https://www.indiacode.nic.in/handle/123456789/2158',
    note: 'The buyer’s options where a home is not handed over by the agreed date.',
  },
];

/** Phrases the business has ruled out, enforced by the release gate. Row 23 of
 *  the filled factbook rules out calling the project low density; row 11 rules
 *  out any blanket statement that approvals are complete. The handover claims
 *  are ruled out because committed against actual handover dates are not
 *  published, so neither page may assert a record either way. A question
 *  containing the words "on time" is fine; a claim is not, so the banned
 *  strings are the claim forms only. */
export const BLOG_FORBIDDEN = [
  'low density',
  'all approvals in place',
  'guaranteed',
  'sold out',
  'best project',
  'hands over on time',
  'hand over on time',
  'delivers on time',
  'always on time',
  'never delayed',
  'no delays',
];

/** Sources struck out of this work. The gate fails on any of them. */
export const BANNED_SOURCES = [
  'triversehomes',
  'truthestate',
  'reratracker',
  '99acres',
  'mypropertypoint',
  'magicbricks',
  'silverdomerealtors',
  'squareyards',
  'propium',
];
