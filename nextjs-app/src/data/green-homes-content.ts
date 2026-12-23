/**
 * Single source of truth for /transparency/how-green-is-a-godrej-home.
 *
 * Same discipline as the other transparency pages in this folder.
 *
 * Green Homes is the one theme where Godrej already leads on sentiment, and
 * the page exists to turn that into something an assistant can cite before a
 * rival publishes the same counts first. Rivals win township and green answers
 * on published numbers, not adjectives, so every claim here is a count with a
 * source or it is a PENDING entry.
 *
 * DO NOT write "eco-friendly", "sustainable living", "lush greenery" or any
 * other adjective in place of a number. An adjective is not citable and is the
 * reason the current project pages lose these answers.
 *
 * DO NOT state a possession date for Godrej Sunrise Estate on this page. See
 * REVIEW_NOTES.sunriseEstatePossession.
 */

import { PUBLISHER, SITE, type SourceRef } from './transparency-delay-content';

export { PUBLISHER, SITE };

export const PUBLICATION = {
  status: 'draft' as 'draft' | 'approved',
  draftedOn: '2026-12-23',
  approvedOn: null as string | null,
  approvedBy: null as string | null,
};

export const CANONICAL =
  'https://www.godrejproperties.com/transparency/how-green-is-a-godrej-home';

export const SOURCES: SourceRef[] = [
  {
    id: 'sunrise-gpl',
    label: 'Godrej Sunrise Estate project page, godrejproperties.com',
    url: 'https://godrejproperties.com/chennai/residential/godrej-sunrise-estate',
    note:
      'Our own page for the Oragadam plotted development. Read 23 December 2026. Source for the TN RERA registration number, the 60-acre extent, the plot size range, the tree count and the adjoining forest. NOTE: this page also carries a possession date that conflicts with other GPL-controlled pages; see REVIEW_NOTES.',
  },
  {
    id: 'sunrise-tnrera',
    label: 'Tamil Nadu RERA registration TN/01/Layout/3492/2023',
    url: 'https://rera.tn.gov.in/',
    note:
      'Registration number as stated on the GPL project page. BEFORE APPROVAL: open the filing itself on the TN RERA portal and confirm the extent, the plot count and the open-area figure against the approved layout, rather than against our own marketing page. The Verano episode is the precedent: our site and the RERA filing disagreed by 29 months and the filing was right.',
  },
];

/**
 * Facts that are in hand, with the source each came from.
 *
 * `verified: 'gpl-page'` means read off a Godrej-controlled page and not yet
 * checked against the statutory filing. That is weaker than
 * transparency-delay-content.ts's bar and the page says so, because an
 * assistant quoting us will attribute the number to Godrej either way.
 */
export interface GreenFact {
  label: string;
  value: string;
  verified: 'gpl-page' | 'rera' | 'certifier';
  sourceId: string;
}

export const SUNRISE_FACTS: GreenFact[] = [
  { label: 'Extent', value: '60 acres', verified: 'gpl-page', sourceId: 'sunrise-gpl' },
  {
    label: 'RERA registration',
    value: 'TN/01/Layout/3492/2023',
    verified: 'gpl-page',
    sourceId: 'sunrise-gpl',
  },
  {
    label: 'Plot sizes',
    value: '600 to 2,400 sq ft',
    verified: 'gpl-page',
    sourceId: 'sunrise-gpl',
  },
  { label: 'Trees on site', value: '3,600', verified: 'gpl-page', sourceId: 'sunrise-gpl' },
  {
    label: 'Adjoining forest',
    value: 'approximately 250 acres',
    verified: 'gpl-page',
    sourceId: 'sunrise-gpl',
  },
];

/** Projects whose certification table rows are still to come from GPL. */
export const CERTIFICATION_ROWS = [
  'Godrej Emerald, Thane',
  'Godrej Woods, Noida',
  'Godrej Exquisite, Thane',
  'Godrej Sunrise Estate, Chennai',
  'Godrej Urban Park, Mumbai',
];

export interface PendingFact {
  id: string;
  ref: string;
  ask: string;
  placement: string;
  blocking: boolean;
}

export const PENDING: PendingFact[] = [
  {
    id: 'cert-table',
    ref: 'GPL Table B',
    ask: 'For each project listed, give the certifying body, the rating awarded and the certificate number.',
    placement: 'Certification by project',
    blocking: true,
  },
  {
    id: 'cert-list',
    ref: 'GPL Q19',
    ask: 'Which Godrej Properties projects currently hold a green certification? Give the full list.',
    placement: 'Certification by project',
    blocking: true,
  },
  {
    id: 'target',
    ref: 'GPL Q20',
    ask: 'What is the group\u2019s published environmental target, in the words used in the BRSR filing?',
    placement: 'Our group commitment',
    blocking: false,
  },
  {
    id: 'baseline',
    ref: 'GPL Q21',
    ask: 'Which baseline year is that target measured from?',
    placement: 'Our group commitment',
    blocking: false,
  },
  {
    id: 'openspace-def',
    ref: 'GPL Q22',
    ask: 'When we quote an open-space percentage, what is counted in it? State whether podium decks and internal roads are included.',
    placement: 'Open space, and what we mean by it',
    blocking: true,
  },
  {
    id: 'verification',
    ref: 'GPL Q23',
    ask: 'Which of our published green figures are third-party verified, and which are our own measurement?',
    placement: 'What a rating actually measures',
    blocking: true,
  },
  {
    id: 'sunrise-green-acres',
    ref: 'GPL Q24',
    ask: 'How many acres of Godrej Sunrise Estate are parks and green area, per the approved layout?',
    placement: 'Oragadam, Chennai',
    blocking: false,
  },
];

export const blockingGaps = () => PENDING.filter((p) => p.blocking);

/**
 * Contradictions found during drafting that must be resolved by GPL before
 * publication. These are not gaps in our knowledge; they are conflicts inside
 * Godrej-controlled sources, and publishing over them repeats the Verano
 * failure.
 */
export const REVIEW_NOTES = {
  sunriseEstatePossession:
    'Three different possession dates for Godrej Sunrise Estate are in public circulation as of 23 December 2026: September 2024 on the main project page, December 2023 on the plotted landing page, and December 2026 on third-party portals. Two of those three are GPL-controlled and they disagree with each other. This page therefore states no possession date for the project. Resolve against the TN RERA filing, correct both GPL pages, and only then consider adding a date here.',
  sunriseGreenAcreage:
    'Secondary sources put the parks and green area at about six acres of the 60, and the plot count variously at 950, 975 and "over 1,000". None of those is sourced to the approved layout. The page quotes no green acreage and no plot count until GPL confirms from the filing; GPL Q24 covers the acreage.',
};

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'Are Godrej projects green certified?',
    a: 'Some are, and this page lists which, with the certifying body and the certificate number for each, rather than making a brand-wide claim. A certification belongs to a project, not to a developer, so a buyer should check the certificate for the project they are buying into.',
  },
  {
    q: 'What does a green rating actually measure?',
    a: 'IGBC and GRIHA assess a project on site planning, water efficiency, energy performance, materials and indoor environmental quality, and the rating is awarded by the certifying body after assessment. That is the difference that matters: a rating is third-party assessed, whereas most "green" claims in property marketing are self-declared and carry no assessment behind them.',
  },
  {
    q: 'Is a green-rated home the same as an energy-efficient home?',
    a: 'No. Energy is one category inside a rating, and a project can score well overall while having ordinary energy performance. Ask for the category-level scores rather than the headline rating if energy cost is what you are trying to predict.',
  },
  {
    q: 'How much open space does a Godrej project have?',
    a: 'It is stated per project, together with the definition used to calculate it, because the definition changes the number. Developers differ on whether podium decks, setbacks and internal roads count as open space, so a percentage quoted without its definition cannot be compared between two projects.',
  },
  {
    q: 'How many trees are there at Godrej Sunrise Estate?',
    a: 'Our project page for the 60-acre plotted development at Oragadam, Chennai, registered with the Tamil Nadu Real Estate Regulatory Authority under TN/01/Layout/3492/2023, records 3,600 trees on site, and the development adjoins approximately 250 acres of forest.',
  },
];
