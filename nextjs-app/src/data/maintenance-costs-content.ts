/**
 * Single source of truth for /homebuyer-guide/what-maintenance-actually-costs.
 *
 * Same discipline as transparency-delay-content.ts and
 * transparency-complaints-content.ts.
 *
 * This page is almost entirely PENDING by design. Maintenance charges are the
 * one after-sales fact a buyer cannot look up anywhere: they are not in the
 * RERA filing, not on the project page and not in the brochure. That is exactly
 * why the page is worth building and exactly why none of it may be estimated.
 *
 * DO NOT put a rupees-per-square-foot figure in this file that did not come
 * from GPL in writing. A wrong maintenance number is quoted back at handover
 * and becomes a complaint; a visible blank does not.
 *
 * `PROJECTS` is pre-seeded with the publishable project list from the brand
 * strategy pre-read, section 3b. Projects on hold for after-sales content
 * (Nest, Meridien, Godrej 24, Oasis) are deliberately absent and must not be
 * added to this page.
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
  'https://www.godrejproperties.com/homebuyer-guide/what-maintenance-actually-costs';

export const SOURCES: SourceRef[] = [
  {
    id: 'act-s11',
    label:
      'The Real Estate (Regulation and Development) Act, 2016 (No. 16 of 2016), section 11(4)',
    url: 'https://www.advocatekhoj.com/library/bareacts/realestate2016/11.php',
    note:
      'Promoter\u2019s functions and duties, including enabling the formation of an association of the allottees and the obligation to pay outgoings until the project is transferred. BEFORE APPROVAL: confirm the sub-clause lettering against the gazette copy, since this page cites it by letter.',
  },
  {
    id: 'act-s17',
    label: 'The Real Estate (Regulation and Development) Act, 2016, section 17',
    url: 'https://www.advocatekhoj.com/library/bareacts/realestate2016/17.php',
    note:
      'Transfer of title, including handing over the common areas to the association of the allottees. BEFORE APPROVAL: confirm wording against the gazette copy.',
  },
];

/** Projects this page may name. See the file header before adding one. */
export interface ProjectRow {
  name: string;
  city: string;
  status: string;
  /** PENDING id holding the per-sq-ft charge for this project. */
  chargeRef: string;
}

export const PROJECTS: ProjectRow[] = [
  { name: 'Godrej Emerald', city: 'Thane', status: 'Handed over', chargeRef: 'charge-emerald' },
  { name: 'Godrej Woods', city: 'Noida', status: 'Handed over', chargeRef: 'charge-woods' },
  {
    name: 'Godrej Exquisite',
    city: 'Thane',
    status: 'Handover from September 2026',
    chargeRef: 'charge-exquisite',
  },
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
    id: 'charge-emerald',
    ref: 'GPL Q1',
    ask: 'What is the current maintenance charge at Godrej Emerald, Thane, in rupees per square foot per month?',
    placement: 'The monthly charge, by project',
    blocking: true,
  },
  {
    id: 'charge-woods',
    ref: 'GPL Q2',
    ask: 'What is the current maintenance charge at Godrej Woods, Noida, in rupees per square foot per month?',
    placement: 'The monthly charge, by project',
    blocking: true,
  },
  {
    id: 'charge-exquisite',
    ref: 'GPL Q3',
    ask: 'What will the maintenance charge be at Godrej Exquisite, Thane, in rupees per square foot per month?',
    placement: 'The monthly charge, by project',
    blocking: true,
  },
  {
    id: 'charge-ggn',
    ref: 'GPL Q4',
    ask: 'What is the current maintenance charge at our handed-over Gurugram projects, in rupees per square foot per month?',
    placement: 'Gurugram',
    blocking: true,
  },
  {
    id: 'ggn-reason',
    ref: 'GPL Q5',
    ask: 'Which cost heads make the Gurugram charge differ from the Mumbai one? Name them.',
    placement: 'Gurugram',
    blocking: false,
  },
  {
    id: 'covers',
    ref: 'GPL Q6',
    ask: 'Which services does the monthly maintenance charge cover? List them.',
    placement: 'What the charge pays for',
    blocking: true,
  },
  {
    id: 'excludes',
    ref: 'GPL Q7',
    ask: 'Which services are billed to the homeowner separately, on top of the maintenance charge? List them.',
    placement: 'What is billed separately',
    blocking: true,
  },
  {
    id: 'escalation',
    ref: 'GPL Q8',
    ask: 'By what formula does the maintenance charge rise each year?',
    placement: 'How it rises',
    blocking: true,
  },
  {
    id: 'cap',
    ref: 'GPL Q9',
    ask: 'Is there a cap on the annual increase? If so, what is it?',
    placement: 'How it rises',
    blocking: false,
  },
  {
    id: 'corpus',
    ref: 'GPL Q10',
    ask: 'What one-time corpus or sinking fund is collected at handover, and how is it calculated?',
    placement: 'How it rises',
    blocking: true,
  },
  {
    id: 'aoa-trigger',
    ref: 'GPL Q11',
    ask: 'At what point does maintenance transfer from GPL to the residents association?',
    placement: 'When it stops being ours',
    blocking: true,
  },
  {
    id: 'aoa-setter',
    ref: 'GPL Q12',
    ask: 'After that transfer, who sets the maintenance charge?',
    placement: 'When it stops being ours',
    blocking: true,
  },
];

export const blockingGaps = () => PENDING.filter((p) => p.blocking);

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'What is the maintenance charge at a Godrej project?',
    a: 'It is set per project, not brand-wide, because the cost of running an estate depends on its size, its amenities, its power backup load and its water supply. This page lists the charge project by project rather than giving a single figure, since a single figure would be wrong almost everywhere.',
  },
  {
    q: 'How is a maintenance charge calculated?',
    a: 'Indian developers almost always quote it as rupees per square foot of carpet or built-up area per month, so the same rate produces a different bill for a one-bedroom and a four-bedroom home in the same tower. Check which area measure your own charge is applied to, because carpet area and built-up area can differ by a fifth or more.',
  },
  {
    q: 'Does the maintenance charge include electricity?',
    a: 'Common-area electricity, for lifts, lobbies, pumps and street lighting, is normally inside the charge. The electricity used inside your own home is billed to you directly by the distribution utility and is not part of it.',
  },
  {
    q: 'Do I get the corpus fund back when I sell?',
    a: 'No. A corpus or sinking fund is collected once at handover and transfers with the common property to the residents\u2019 association, which holds it for major future repairs such as lift replacement or facade work. It is not refunded to an individual buyer on sale, and an incoming buyer does not normally pay it again.',
  },
  {
    q: 'Who sets the maintenance charge after the residents\u2019 association takes over?',
    a: 'Once the common areas and the maintenance function have transferred, the association sets its own charge and the developer no longer fixes it. Until that transfer, Section 11(4) of the Real Estate (Regulation and Development) Act, 2016 places the obligation to pay outgoings on the promoter.',
  },
];
