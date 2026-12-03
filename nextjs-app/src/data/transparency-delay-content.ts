/**
 * Single source of truth for /transparency/if-we-are-late.
 *
 * Every claim here is either (a) verbatim or closely restated from a named
 * primary source listed in `SOURCES`, or (b) a pointer telling the reader where
 * their own binding terms live. Nothing here is a Godrej-specific commitment
 * beyond what the Act, the applicable state Rules and the buyer's own
 * Agreement for Sale already impose.
 *
 * Visible HTML, the FAQ accordion and the FAQPage JSON-LD are all rendered from
 * this file so they cannot drift apart.
 *
 * DO NOT add a compensation figure, a Godrej-specific delay formula, a grace
 * period or a possession date here without written GPL legal approval recorded
 * in docs/transparency-if-we-are-late-handoff.md.
 */

export const PUBLICATION = {
  /** 'draft' emits noindex,nofollow + a visible editorial-review marker. */
  status: 'draft' as 'draft' | 'approved',
  /** Date this draft was written. Not a publication date. */
  draftedOn: '2026-12-03',
  /** Set only when GPL legal signs off; drives datePublished in schema. */
  approvedOn: null as string | null,
  approvedBy: null as string | null,
};

export const CANONICAL = 'https://www.godrejproperties.com/transparency/if-we-are-late';
export const SITE = 'https://www.godrejproperties.com';

export interface SourceRef {
  id: string;
  label: string;
  url: string;
  note: string;
}

export const SOURCES: SourceRef[] = [
  {
    id: 'act',
    label: 'The Real Estate (Regulation and Development) Act, 2016 (No. 16 of 2016)',
    url: 'https://maharera.maharashtra.gov.in/sites/default/files/acts/Real_Estate_Act_2016-26-03-2016.pdf',
    note: 'Gazette of India Extraordinary text, dated 25 March 2016, as originally enacted. Sections 2(za), 4, 6, 11, 18, 19, 31 and 71 are quoted on this page. Read 3 December 2026; later central amendments were not checked.',
  },
  {
    id: 'mh-rules',
    label:
      'Maharashtra Real Estate (Regulation and Development) (Registration of Real Estate Projects, Registration of Real Estate Agents, Rates of Interest and Disclosures on Website) Rules, 2017',
    url:
      'https://maharera.maharashtra.gov.in/sites/default/files/rules_grs_circulars/Maharashtra_Real_Estate_Regulation_and_Development_Registration_of_Real_Estate_Projects_Registration_of_Real_Estate_Agents_Rates_of_Interest_and_Disclosures_on_Website_Rules_2017.pdf',
    note:
      'Maharashtra Government Gazette, April 2017. Rules 18 and 19 are quoted on this page. These are Maharashtra rules; other states prescribe their own. Read 3 December 2026, together with the Amendment Rules notified on 6 June 2019, which amend other provisions and leave rules 18 and 19 unchanged. Amendments after June 2019 were not checked.',
  },
  {
    id: 'afs',
    label: "MahaRERA Model Form of Agreement for Sale (Annexure 'A', see rule 10(1))",
    url: 'https://maharera.maharashtra.gov.in/sites/default/files/inline-files/afs.pdf',
    note:
      'Clauses 4.1, 6, 7.1, 7.2 and 7.3 are quoted or described on this page. The explanatory note states that clauses which are mandatory under the Act must be retained in every agreement, and that the form may be adapted case by case \u2014 so your executed agreement governs. Read 3 December 2026.',
  },
];

/** State RERA portals. Each is the authority that holds the registered completion date. */
export const RERA_PORTALS: { state: string; url: string }[] = [
  { state: 'Maharashtra', url: 'https://maharera.maharashtra.gov.in' },
  { state: 'Karnataka', url: 'https://rera.karnataka.gov.in' },
  { state: 'Tamil Nadu', url: 'https://rera.tn.gov.in' },
  { state: 'Telangana', url: 'https://rera.telangana.gov.in' },
  { state: 'Haryana', url: 'https://haryanarera.gov.in' },
  { state: 'Delhi', url: 'https://rera.delhi.gov.in' },
  { state: 'Uttar Pradesh', url: 'https://www.up-rera.in' },
  { state: 'West Bengal', url: 'https://rera.wb.gov.in' },
];

export interface Faq {
  q: string;
  /** Plain-text answer. Rendered visibly AND emitted in FAQPage JSON-LD. */
  a: string;
}

/**
 * Short, directly answerable buyer questions. Each answer stands on its own
 * and names its authority, so an extraction engine can quote one answer
 * without the surrounding page.
 */
export const FAQS: Faq[] = [
  {
    q: 'What date counts as late?',
    a: 'The date written into your Agreement for Sale. Section 18(1)(a) of the Real Estate (Regulation and Development) Act, 2016 applies when the promoter fails to give possession "in accordance with the terms of the agreement for sale or, as the case may be, duly completed by the date specified therein". A brochure, an advertisement, a sales conversation or a construction-progress estimate does not replace that date.',
  },
  {
    q: 'What are my two options if possession is late?',
    a: 'Section 18(1) gives you a choice. You may withdraw from the project, in which case the promoter is liable on demand to return the amount received in respect of that apartment with interest at the prescribed rate, including compensation. Or you may stay in the project, in which case the proviso to Section 18(1) says you "shall be paid, by the promoter, interest for every month of delay, till the handing over of the possession, at such rate as may be prescribed".',
  },
  {
    q: 'What interest rate applies to a delay?',
    a: 'The Act does not fix one national rate; it says "such rate as may be prescribed", and each state prescribes its own through its RERA rules. In Maharashtra, Rule 18 of the 2017 Rules sets it as "the State Bank of India highest Marginal Cost of Lending Rate plus two percent". Check the rule for the state where your project is registered, and the rate named in your own agreement.',
  },
  {
    q: 'Is the interest rate the same for me and for the developer?',
    a: 'Yes. The explanation to Section 2(za) of the Act states that the rate of interest chargeable from the allottee by the promoter, in case of default, "shall be equal to the rate of interest which the promoter shall be liable to pay the allottee, in case of default". Clause 4.1 of the MahaRERA model agreement applies the same rate in both directions.',
  },
  {
    q: 'How quickly must a refund be paid?',
    a: 'In Maharashtra, Rule 19 of the 2017 Rules requires refund with applicable interest and compensation to be made within thirty days from the date it becomes due and payable, and requires the promoter to report every such instance to the Authority within thirty days. Refund timelines in other states are set by their own rules.',
  },
  {
    q: 'What can legitimately extend the committed date?',
    a: 'Two separate things can move, and it is worth keeping them apart. Section 6 of the Act lets the Authority extend a project\'s registration on the promoter\'s application due to force majeure, which that section defines as "a case of war, flood, drought, fire, cyclone, earthquake or any other calamity caused by nature affecting the regular development of the real estate project". A proviso to the same section separately lets the Authority extend a registration "in reasonable circumstances, without default on the part of the promoter", for reasons recorded in writing, and that extension "shall, in aggregate, not exceed a period of one year". Section 6 extends the registration, not the date in your agreement. Clause 6 of the MahaRERA model agreement is the contractual counterpart: it entitles the promoter to a reasonable extension of the delivery date where completion is delayed by war, civil commotion, act of God, or a government or court order.',
  },
  {
    q: 'What happens after the Occupation Certificate is issued?',
    a: 'Under clause 7.1 of the MahaRERA model agreement the promoter must offer possession to the allottee in writing "within 7 days of receiving the occupancy certificate of the Project". The model form then sets a period for the allottee to take possession, and it states two different ones: clause 7.1 says possession is "to be taken within 3 (three) months from the date of issue of such notice", while clause 7.2 says the allottee "shall take possession of the Apartment within 15 days of the written notice". Read the period actually written into your own executed agreement. Under clause 7.3, an allottee who does not take possession in time remains liable for maintenance charges.',
  },
  {
    q: 'Where do I raise a delay claim?',
    a: 'Raise it with Godrej Properties first, in writing, using the grievance address for your project so the claim is on record. If it is not resolved, Section 31(1) of the Act lets any aggrieved person file a complaint with the Authority or the adjudicating officer for your state. Compensation under Sections 12, 14, 18 and 19 is adjudged by an adjudicating officer appointed under Section 71(1), who must be or have been a District Judge.',
  },
];

/** Verbatim quotations used in the body. Kept here so the page and any */
/** exported review copy quote identical text. */
export const QUOTES = {
  s18_1: 'If the promoter fails to complete or is unable to give possession of an apartment, plot or building,— (a) in accordance with the terms of the agreement for sale or, as the case may be, duly completed by the date specified therein; or (b) due to discontinuance of his business as a developer on account of suspension or revocation of the registration under this Act or for any other reason, he shall be liable on demand to the allottees, in case the allottee wishes to withdraw from the project, without prejudice to any other remedy available, to return the amount received by him in respect of that apartment, plot, building, as the case may be, with interest at such rate as may be prescribed in this behalf including compensation in the manner as provided under this Act',
  s18_1_proviso:
    'Provided that where an allottee does not intend to withdraw from the project, he shall be paid, by the promoter, interest for every month of delay, till the handing over of the possession, at such rate as may be prescribed.',
  s18_3:
    'If the promoter fails to discharge any other obligations imposed on him under this Act or the rules or regulations made thereunder or in accordance with the terms and conditions of the agreement for sale, he shall be liable to pay such compensation to the allottees, in the manner as provided under this Act.',
  s19_4:
    'The allottee shall be entitled to claim the refund of amount paid along with interest at such rate as may be prescribed and compensation in the manner as provided under this Act, from the promoter, if the promoter fails to comply or is unable to give possession of the apartment, plot or building, as the case may be, in accordance with the terms of agreement for sale',
  s2za_explanation:
    'the rate of interest chargeable from the allottee by the promoter, in case of default, shall be equal to the rate of interest which the promoter shall be liable to pay the allottee, in case of default',
  s6_main:
    'The registration granted under section 5 may be extended by the Authority on an application made by the promoter due to force majeure, in such form and on payment of such fee as may be specified by regulations made by the Authority',
  s6_proviso:
    'Provided that the Authority may in reasonable circumstances, without default on the part of the promoter, based on the facts of each case, and for reasons to be recorded in writing, extend the registration granted to a project for such time as it considers necessary, which shall, in aggregate, not exceed a period of one year',
  s11_1_e: 'quarterly up-to-date status of the project',
  s11_2:
    'The advertisement or prospectus issued or published by the promoter shall mention prominently the website address of the Authority, wherein all details of the registered project have been entered and include the registration number obtained from the Authority and such other matters incidental thereto.',
  s2za_refund_window:
    'the interest payable by the promoter to the allottee shall be from the date the promoter received the amount or any part thereof till the date the amount or part thereof and interest thereon is refunded',
  afs_7_1_offer:
    'The Promoter on its behalf shall offer the possession to the Allottee in writing within 7 days of receiving the occupancy certificate of the Project.',
  afs_7_2:
    'The Allottee shall take possession of the Apartment within 15 days of the written notice from the promotor to the Allottee intimating that the said Apartments are ready for use and occupancy',
  s6_forcemajeure:
    'For the purpose of this section, the expression "force majeure" shall mean a case of war, flood, drought, fire, cyclone, earthquake or any other calamity caused by nature affecting the regular development of the real estate project.',
  s6_cap:
    'extend the registration granted to a project for such time as it considers necessary, which shall, in aggregate, not exceed a period of one year',
  s4_escrow:
    'that seventy per cent. of the amounts realised for the real estate project from the allottees, from time to time, shall be deposited in a separate account to be maintained in a scheduled bank to cover the cost of construction and the land cost and shall be used only for that purpose',
  s31_1:
    'Any aggrieved person may file a complaint with the Authority or the adjudicating officer, as the case may be, for any violation or contravention of the provisions of this Act or the rules and regulations made thereunder against any promoter allottee or real estate agent, as the cae may be.',
  mh_rule18:
    'The rate of interest payable by the promoters to the allottees or by the allottees to the promoters, as the case may be, shall be the State Bank of India highest Marginal Cost of Lending Rate plus two percent',
  mh_rule19:
    'The refund of any amount which is payable by the promoters to allottees along with the applicable interest and compensation, if any, under the Act or the Rules and Regulations, shall be made by the Promoter to the allottee within thirty days from the date on which such refund along with applicable Interest and Compensation, becomes due and payable to the allottee',
  afs_4_1:
    'If the Promoter fails to abide by the time schedule for completing the project and handing over the [Apartment/Plot] to the Allottee, the Promoter agrees to pay to the Allottee, who does not intend to withdraw from the project, interest as specified in the Rule, on all the amounts paid by the Allottee, for every month of delay, till the handing over of the possession.',
  afs_6_extension:
    'Provided that the Promoter shall be entitled to reasonable extension of time for giving delivery of Apartment on the aforesaid date, if the completion of building in which the Apartment is to be situated is delayed on account of - (i) war, civil commotion or act of God; (ii) any notice, order, rule, notification of the Government and/or other public or competent authority/court.',
  afs_7_1:
    'The Promoter, upon obtaining the occupancy certificate from the competent authority and the payment made by the Allottee as per the agreement shall offer in writing the possession of the [Apartment/Plot], to the Allottee in terms of this Agreement to be taken within 3 (three) months from the date of issue of such notice',
};

/** From docs/sourced-facts.md — read off the live godrejproperties.com pages. */
export const PUBLISHER = {
  legalName: 'Godrej Properties Limited',
  cin: 'L74120MH1985PLC035308',
  address:
    'Unit No 5C, 5th Floor, Godrej One, Pirojshanagar, Vikhroli East, Mumbai 400 079',
  enquiryEmail: 'marketing@godrejproperties.com',
};
