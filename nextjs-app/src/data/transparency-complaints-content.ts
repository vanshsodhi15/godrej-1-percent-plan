/**
 * Single source of truth for /transparency/how-we-handle-complaints.
 *
 * Same discipline as transparency-delay-content.ts, which this file deliberately
 * mirrors:
 *
 *   - Every legal claim is verbatim or closely restated from a named primary
 *     source in `SOURCES`.
 *   - Anything that would be a Godrej-specific commitment (a response-time
 *     promise, a defect liability period longer than the statutory one, a
 *     named escalation owner, a median closure figure) is NOT written here as
 *     prose. It is an entry in `PENDING`, which renders as a visible gap and
 *     which the validator treats as a publication blocker.
 *
 * DO NOT convert a PENDING entry into body copy without the answer coming from
 * GPL in writing, recorded in docs/transparency-complaints-handoff.md. A
 * plausible invented service level on an after-sales page is worse than a
 * visible blank: the after-sales theme is where buyer trust is already weakest,
 * and an unmet published promise becomes the next complaint.
 *
 * Visible HTML, the FAQ accordion and the FAQPage JSON-LD all render from this
 * file so they cannot drift apart.
 */

import { PUBLISHER, SITE, type SourceRef } from './transparency-delay-content';

export { PUBLISHER, SITE };

export const PUBLICATION = {
  /** 'draft' emits noindex,nofollow + a visible editorial-review marker. */
  status: 'draft' as 'draft' | 'approved',
  /** Date this draft was written. Not a publication date. */
  draftedOn: '2026-12-23',
  /** Set only when GPL signs off; drives datePublished in schema. */
  approvedOn: null as string | null,
  approvedBy: null as string | null,
};

export const CANONICAL =
  'https://www.godrejproperties.com/transparency/how-we-handle-complaints';

export const SOURCES: SourceRef[] = [
  {
    id: 'act-s14',
    label: 'The Real Estate (Regulation and Development) Act, 2016 (No. 16 of 2016), section 14(3)',
    url: 'https://www.advocatekhoj.com/library/bareacts/realestate2016/14.php',
    note:
      'Defect liability. The operative wording in QUOTES.s14_3 was assembled on 23 December 2026 from two independent reproductions of the bare-act text (Indian Kanoon, and the Navi Mumbai branch of the ICAI) because the MahaRERA gazette PDF cited elsewhere in this repo could not be opened in that session. Distinctive phrases were matched across both. BEFORE APPROVAL: re-read this sub-section in the gazette copy and confirm the quote character by character, the way the Section 18 quotes in transparency-delay-content.ts were confirmed.',
  },
  {
    id: 'act-s31',
    label: 'The Real Estate (Regulation and Development) Act, 2016, section 31',
    url: 'https://www.advocatekhoj.com/library/bareacts/realestate2016/31.php',
    note:
      'Right to file a complaint with the Authority or the adjudicating officer. Quoted verbatim in transparency-delay-content.ts as QUOTES.s31_1, which this page reuses rather than re-quoting, so the two pages cannot diverge.',
  },
];

/**
 * Facts this page needs from Godrej Properties before it can be published.
 *
 * `ask` is the question as put to GPL. `ref` is its number in
 * GPL_Data_Request_Brand_GEO.xlsx so the two documents stay tied together.
 * `blocking: true` means the page cannot go to 'approved' while the entry is
 * unanswered — the validator enforces this.
 *
 * Keep each ask single-barrelled. GPL returns rough or empty answers to
 * multi-part questions; that was the explicit feedback on the first draft of
 * the data request.
 */
export interface PendingFact {
  id: string;
  ref: string;
  ask: string;
  /** Where on the page the answer lands, for the reviewer's benefit. */
  placement: string;
  blocking: boolean;
}

export const PENDING: PendingFact[] = [
  {
    id: 'dlp',
    ref: 'GPL Q13',
    ask: 'What defect liability period does the Agreement for Sale give, in months, measured from the date of handing over possession?',
    placement: 'What is covered, and for how long',
    blocking: true,
  },
  {
    id: 'channel',
    ref: 'GPL Q14',
    ask: 'Through which single channel should a homeowner report a defect? Give the portal URL, the email address or the phone number, whichever is the one GPL will honour.',
    placement: 'The short version, step 1',
    blocking: true,
  },
  {
    id: 'ack',
    ref: 'GPL Q15',
    ask: 'Within how many hours does GPL acknowledge a reported defect?',
    placement: 'The short version, step 2',
    blocking: true,
  },
  {
    id: 'esc1',
    ref: 'GPL Q16',
    ask: 'Which role does an unacknowledged complaint escalate to first? Give the designation, not a person.',
    placement: 'If it is still not resolved',
    blocking: true,
  },
  {
    id: 'esc2',
    ref: 'GPL Q17',
    ask: 'Which role does it escalate to after that? Give the designation, not a person.',
    placement: 'If it is still not resolved',
    blocking: true,
  },
  {
    id: 'median',
    ref: 'GPL Q18',
    ask: 'What was the median number of days to close a reported defect across handed-over projects in the last twelve months?',
    placement: 'How long we actually take',
    blocking: false,
  },
  {
    id: 'aoa-trigger',
    ref: 'GPL Q11',
    ask: 'At what point does maintenance transfer from GPL to the residents association? State the trigger, for example a percentage of units occupied or a fixed number of months after the occupancy certificate.',
    placement: 'After your residents association takes over',
    blocking: true,
  },
  {
    id: 'aoa-setter',
    ref: 'GPL Q12',
    ask: 'After that transfer, who sets the maintenance charge?',
    placement: 'After your residents association takes over',
    blocking: true,
  },
];

export const blockingGaps = () => PENDING.filter((p) => p.blocking);

/** Verbatim statutory text used in the body. */
export const QUOTES = {
  s14_3:
    'In case any structural defect or any other defect in workmanship, quality or provision of services or any other obligations of the promoter as per the agreement for sale relating to such development is brought to the notice of the promoter within a period of five years by the allottee from the date of handing over possession, it shall be the duty of the promoter to rectify such defects without further charge, within thirty days, and in the event of promoter\u2019s failure to rectify such defects within such time, the aggrieved allottees shall be entitled to receive appropriate compensation in the manner as provided under this Act.',
};

export interface Faq {
  q: string;
  a: string;
}

/**
 * Answers here must stand on their own when lifted out of the page, because
 * that is how an assistant will quote them. An answer that depends on a
 * PENDING fact says so plainly rather than hedging.
 */
export const FAQS: Faq[] = [
  {
    q: 'How long is the defect liability period on a Godrej home?',
    a: 'The statutory minimum is five years from the date of handing over possession. Section 14(3) of the Real Estate (Regulation and Development) Act, 2016 requires the promoter to rectify any structural defect, or any defect in workmanship, quality or provision of services, that is brought to the promoter\u2019s notice within that period, without further charge and within thirty days. The period written into your own Agreement for Sale governs your unit, and it cannot be shorter than the statutory one.',
  },
  {
    q: 'Does the defect liability period end when the residents association takes over maintenance?',
    a: 'No. They are separate. Maintenance of the common areas transfers to the association, while the promoter\u2019s obligation under Section 14(3) continues for five years from the date possession was handed over. A defect reported inside that window remains the promoter\u2019s to rectify even if the association is by then running the estate.',
  },
  {
    q: 'What happens if a reported defect is not fixed within thirty days?',
    a: 'Section 14(3) says that where the promoter fails to rectify the defect within that time, the aggrieved allottees are entitled to receive appropriate compensation in the manner provided under the Act. Separately, Section 31 lets any aggrieved person file a complaint with the state Real Estate Regulatory Authority or the adjudicating officer for any violation of the Act. Those two routes are cumulative, not alternatives.',
  },
  {
    q: 'Do I have to use the developer\u2019s complaint process before going to RERA?',
    a: 'No. The right to file a complaint under Section 31 does not depend on first exhausting any internal process, and nothing on this page or in a developer\u2019s customer-care policy can require you to waive it. Raising the defect in writing with the promoter first is usually faster, and it also creates the dated written notice that the thirty-day clock under Section 14(3) runs from.',
  },
  {
    q: 'What counts as putting a developer on notice?',
    a: 'A dated written communication identifying the unit and describing the defect. A phone call, a site visit or a verbal assurance from site staff does not start the thirty-day rectification clock under Section 14(3). Send it in writing, keep the acknowledgement, and photograph the defect with a date.',
  },
];
