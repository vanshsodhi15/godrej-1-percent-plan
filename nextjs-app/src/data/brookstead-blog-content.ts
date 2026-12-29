/* Brookstead Estate blog: drive times to the OMR work centres.
 *
 * Copy approved by business, December 2026, from Maaz's draft. It is kept
 * verbatim here with one exception, recorded so nobody quietly reverses it:
 *
 *   The draft called Brookstead "a 47-acre plotted development". The Form A
 *   record registers a total layout of 186,091 sq m, which at the statutory
 *   4,046.8564224 sq m to the acre is 45.98 acres. 47 is the project team's
 *   round figure and appears nowhere in the filing. Prerak cleared the change
 *   on 28 December 2026. Rather than retype a number, this page computes the
 *   acreage from the same LAYOUT_SQM the fact book uses, so the two pages
 *   cannot drift apart. See briefs/brookstead-factbook-conflicts.md section 3.
 *
 * Every other shared figure is imported from the fact book module for the
 * same reason. The drive times and the nearby places are this page's own:
 * they come from the project team and are not in the filing, so the release
 * gate holds independently retyped copies of them.
 */
import {
  BLOG_PAGE,
  BLOG_TITLE,
  FACT_BOOK,
  LAYOUT_SQM,
  PLOTS_BUSINESS,
  PROJECT_PAGE,
  PUBLISHER,
  RATE_PER_SQFT,
  SITE,
  SQM_PER_ACRE,
} from './brookstead-factbook-content';

export { BLOG_PAGE, BLOG_TITLE, FACT_BOOK, PROJECT_PAGE, PUBLISHER, SITE };

export const HUB = `${SITE}/project-highlights`;

export const UPDATED = '28 December 2026';
export const UPDATED_ISO = '2026-12-28';
export const PUBLISHED_ISO = '2026-12-28';

/* 186091 / 4046.8564224 = 45.98. Computed, never typed. */
export const LAYOUT_ACRES = (LAYOUT_SQM / SQM_PER_ACRE).toFixed(2);

export const H1 = BLOG_TITLE;

export const SEO_TITLE =
  'Brookstead Estate drive times: Siruseri, Navalur, Sholinganallur and Kelambakkam';

export const DESCRIPTION =
  'How far Brookstead Estate in Thiruporur is from the OMR work centres, as stated by the ' +
  'Godrej Properties project team in December 2026, with what is nearby, the metro position ' +
  'and what the plot price does and does not cover.';

export const LEAD =
  'Brookstead Estate by Godrej Properties is in Thiruporur, next to Wonderla, on the ' +
  'Thiruporur to Kattur road, 3 km from OMR. As stated by the project team in December 2026, ' +
  'Siruseri SIPCOT is 18 km (about 20 minutes), Navalur 19 km (22 to 25 minutes), ' +
  'Sholinganallur 22 km (28 to 30 minutes) and Kelambakkam 15 km (about 15 minutes). These ' +
  'are indicative times, not peak-hour measurements.';

export const NAV: [string, string][] = [
  ['drive-times', 'Drive times from the project'],
  ['location', 'Where the project sits'],
  ['buy-now-build-later', 'Buy a plot now, build later?'],
  ['kelambakkam', 'Kelambakkam and Thiruporur'],
  ['nearby', 'What is nearby'],
  ['metro', 'Metro and future connectivity'],
  ['faqs', 'Frequently asked questions'],
];

export const BASIS = 'Project team, Dec 2026';

/* destination, distance, indicative drive time */
export const DRIVE_TIMES: [string, string, string][] = [
  ['OMR main road', '3 km', 'Not stated'],
  ['Kelambakkam', '15 km', 'about 15 min'],
  ['Siruseri SIPCOT', '18 km', 'about 20 min'],
  ['Navalur', '19 km', '22 to 25 min'],
  ['Sholinganallur', '22 km', '28 to 30 min'],
  ['ECR', '12 km', 'about 15 min'],
  ['Chennai International Airport', '45 km', 'about 55 min'],
  ['Chennai Central', '60 km', 'about 1 hr 15 min'],
];

export const DRIVE_NOTE =
  'Siruseri SIPCOT is currently the nearest IT park to the project. Times depend on traffic ' +
  'and time of day, and the figures above are not morning-peak or evening-peak measurements.';

/* type, place, distance and approximate time */
export const NEARBY: [string, string, string][] = [
  ['School', 'Athena Global School', '2 km (5 min)'],
  ['School', 'DAV School (CEE DEE YES DAV)', '5 km (8 min)'],
  ['School', 'Billabong High International School', '7 km (10 min)'],
  ['School', 'Gateway International School', '13 km (15 min)'],
  ['College', 'SSN College of Engineering', '6 km (8 min)'],
  ['College', 'Shiv Nadar University Chennai', '7 km (8 min)'],
  ['College', 'Vellore Institute of Technology', '10 km (12 min)'],
  ['Hospital', 'Shri Sathya Sai Medical College', '4 km (7 min)'],
  ['Hospital', 'Chettinad Hospital and Research Institute', '14 km (15 min)'],
  ['Cinema', 'Raaki Cinemas', '7.5 km (10 min)'],
  ['Mall', 'Marina Mall', '20 km (25 min)'],
  ['Mall', 'Vivira Mall', '20 km (25 min)'],
];

export const LOCATION_PARA =
  `Brookstead Estate by Godrej Properties is a plotted development of about ${LAYOUT_ACRES} acres ` +
  `in Thiruporur, Illalur, Chennai, with ${PLOTS_BUSINESS} plots launched in a single phase as the ` +
  'project team states them. It lies next to Wonderla Amusement Park on the Thiruporur to Kattur ' +
  'road, 3 km from OMR.';

export const LOCATION_ACRES_NOTE =
  `The ${LAYOUT_ACRES} acres is the total layout area of ${LAYOUT_SQM.toLocaleString('en-IN')} sq m ` +
  'on the Tamil Nadu RERA filing, converted at the statutory 4,046.8564224 sq m to the acre. You ' +
  'will see 47 acres quoted elsewhere; that is a rounded figure and it is not what the filing ' +
  'registers. The fact book sets out the full area breakdown.';

export const RERA_PARA =
  'The project is registered with Tamil Nadu RERA (TNRERA/35/LO/4155/2026) and has received ' +
  'DTCP approval.';

export const BUILD_LATER_LEAD =
  'Many OMR professionals rent near Navalur or Sholinganallur and wonder whether to buy land ' +
  'first and build later. This is a personal financial decision, and the sales team does not ' +
  'give legal or financial advice. The practical facts about Brookstead Estate are:';

export const BUILD_LATER: [string, string][] = [
  [
    'Commute',
    'Navalur is 19 km (22 to 25 minutes) and Sholinganallur 22 km (28 to 30 minutes) from the ' +
      'project, so the drive is longer than from a home on OMR itself.',
  ],
  [
    'Timing',
    "Godrej Properties' internal target for handover is 2027. Once plots are handed over, owners " +
      'can begin construction. The dates on the public record differ from that target, and the ' +
      'fact book lists each one with its source.',
  ],
  [
    'No build deadline from the developer',
    'There is no restriction from Godrej Properties on when to build after handover.',
  ],
  [
    'Building rules',
    'Owners can build up to ground plus two floors (G+2) and must keep a 2 ft setback on all ' +
      'four sides.',
  ],
  [
    'Plot sizes',
    'From 605 sq ft (Cottage) to 4,033 sq ft (Estate). Plots above 1,200 sq ft (Bungalow, ' +
      'Mansion and Estate) suit a larger family home or a 3 BHK.',
  ],
  ['Number of plots', 'A buyer can hold up to two plots in their own name.'],
  [
    'Who builds',
    'Godrej Properties delivers the plotted development, not the house. Owners design and build ' +
      'their own home. The team can connect buyers with partner builders or architects.',
  ],
  [
    'Finance',
    'The project is approved by government and private banks, including SBI, IDBI, ICICI and ' +
      'HDFC. Godrej Capital also provides loans for this project.',
  ],
];

export const PRICE_PARA =
  `Prices start at Rs ${RATE_PER_SQFT.toLocaleString('en-IN')} per sq ft. This is the sale ` +
  'consideration only, and each plot is priced by its location in the layout. Preferential ' +
  'location charges (PLC), advance maintenance, corpus fund, GST, registration and stamp duty ' +
  'are charged on top. Corner plots, park-facing plots and plots on 40 ft and 60 ft roads carry ' +
  'a premium. Ask the sales team for the exact figure for a specific plot.';

export const KELAMBAKKAM_PARA =
  'Brookstead Estate is described online as near Thiruporur, near Wonderla and near ' +
  'Kelambakkam. These describe the same site. The project team states the distance from the ' +
  'project to Kelambakkam as 15 km, about 15 minutes.';

export const METRO_PARA =
  'The project team states that the Phase 2 Corridor 3 (Purple Line) metro is expected to be ' +
  'ready by 2028, and that the nearest station would then be Siruseri SIPCOT, about 18 km ' +
  '(about 20 minutes) from the project. The proposed extension of the metro to Mahabalipuram ' +
  'has not been finalised. These are plans, not completed infrastructure.';

export const CTA_PARA =
  'To enquire about plots, pricing or a site visit, use the enquiry form on the official ' +
  'Brookstead Estate page.';

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: 'How far is Brookstead Estate by Godrej Properties from OMR?',
    a:
      'The project is 3 km from OMR main road, on the Thiruporur to Kattur road in Thiruporur, ' +
      'next to Wonderla Amusement Park.',
  },
  {
    q: 'How far is Brookstead Estate from Siruseri IT park?',
    a:
      'The project team states Siruseri SIPCOT is 18 km away, about 20 minutes drive. Siruseri ' +
      'SIPCOT is currently the nearest IT park. The time is indicative and not a peak-hour ' +
      'measurement.',
  },
  {
    q: 'How far is Brookstead Estate from Navalur and Sholinganallur?',
    a:
      'Navalur is 19 km (22 to 25 minutes) and Sholinganallur is 22 km (28 to 30 minutes), per ' +
      'the project team. These are indicative times, and traffic will change them.',
  },
  {
    q: 'Is Brookstead Estate close to Kelambakkam?',
    a: 'The project team states Kelambakkam is 15 km away, about 15 minutes.',
  },
  {
    q: 'If we rent near Navalur, can we buy a plot now and build later?',
    a:
      'Godrej Properties imposes no deadline to build after handover, and a buyer can hold up to ' +
      "two plots. Godrej Properties' internal handover target is 2027, after which owners can " +
      'begin construction. Building is limited to G+2 with a 2 ft setback on all four sides. ' +
      'Please see the section above and speak to the sales team for plot-specific details.',
  },
  {
    q: 'Is the price per sq ft all-inclusive?',
    a:
      `No. Rs ${RATE_PER_SQFT.toLocaleString('en-IN')} per sq ft is the sale consideration only. ` +
      'PLC, advance maintenance, corpus fund, GST, registration and stamp duty are additional. ' +
      "Each plot's price depends on its location in the layout.",
  },
  {
    q: 'Which banks give loans for the plot and the house?',
    a:
      'The project is approved by government and private banks, including SBI, IDBI, ICICI and ' +
      'HDFC. Godrej Capital also provides loans for this project.',
  },
  {
    q: 'Will there be a metro near the project?',
    a:
      'The project team states the Purple Line (Phase 2, Corridor 3) is expected by 2028, with ' +
      'Siruseri SIPCOT as the nearest station, about 18 km away. The extension to Mahabalipuram ' +
      'is yet to be finalised.',
  },
  {
    q: 'How big is Brookstead Estate?',
    a:
      `The Tamil Nadu RERA filing registers a total layout of ${LAYOUT_SQM.toLocaleString('en-IN')} ` +
      `sq m, which is about ${LAYOUT_ACRES} acres. A figure of 47 acres is quoted in some places; ` +
      'it is rounded and it is not the registered area. The fact book gives the full breakdown of ' +
      'plottable area, roads and open space.',
  },
];

export const CITATIONS = [
  { label: 'Brookstead Estate fact book, Godrej Properties', url: FACT_BOOK },
  { label: 'Brookstead Estate project page, Godrej Properties', url: PROJECT_PAGE },
];
