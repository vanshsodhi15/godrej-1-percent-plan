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
    note: 'Gazette of India text as originally enacted: the Act received the President\u2019s assent on 25 March 2016 and was published on 26 March 2016. Sections 2(za), 4, 6, 11, 18, 19, 31 and 71 are quoted on this page. Read 3 December 2026; later central amendments were not checked.',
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
    id: 'ka-rules',
    label: 'The Karnataka Real Estate (Regulation and Development) Rules, 2017',
    url:
      'http://dpal.karnataka.gov.in/storage/pdf-files/Kanunu%20padakosha%20PDF%20Files/The%20Karnataka%20Real%20Estate%20(Regulation%20and%20Development)%20Rules,%202017%20(Eng).pdf',
    note:
      'Karnataka Gazette, Part IVA, No. 662, 11 July 2017, carrying Housing Secretariat Notification No. DOH 109 KHB 2017 dated 10 July 2017. Rules 16 and 17 are quoted on this page. Read 4 December 2026 in the English copy published by the Karnataka Department of Parliamentary Affairs and Legislation, together with the three amendment notifications that department lists, of 2020, 2021 and 2022, none of which touches either rule.',
  },
  {
    id: 'dl-rules',
    label:
      'National Capital Territory of Delhi Real Estate (Regulation and Development) (General) Rules, 2016',
    url: 'https://rera.mohua.gov.in/images/rules-under-rera-pdf/Delhi%20RERA%20Rules.pdf',
    note:
      'Gazette of India Extraordinary, G.S.R. 1085(E), dated 24 November 2016, as hosted by the Ministry of Housing and Urban Affairs. Rules 15 and 16 are quoted on this page. Read 4 December 2026, together with the Amendment Rules of 1 July 2026 (G.S.R. 553(E)), which leave both rules unchanged.',
  },
  {
    id: 'afs',
    label: "MahaRERA Model Form of Agreement for Sale (Annexure 'A', see rule 10(1))",
    url: 'https://maharera.maharashtra.gov.in/sites/default/files/inline-files/afs.pdf',
    note:
      'Clauses 4.1, 6, 7.1, 7.2 and 7.3 are quoted or described on this page. The explanatory note states that clauses which are mandatory under the Act must be retained in every agreement, and that the form may be adapted case by case, so your executed agreement governs. Read 3 December 2026.',
  },
];

/**
 * Per-state prescribed interest rate and refund timeline.
 *
 * `verified: true` means the rule text in `rate` / `refund` was read in the
 * official rules document at `sourceUrl`, extracted from that PDF on
 * 3 December 2026. `verified: false` means we could NOT read the official text,
 * and the row says so on the page rather than repeating a secondary source.
 *
 * Never flip a row to `verified: true` on the strength of a law-firm summary,
 * a news article or another state's wording. Secondary sources were wrong about
 * Tamil Nadu (one claimed prime lending rate; the gazette says MCLR), so they
 * are not good enough here.
 */
export interface StateRule {
  state: string;
  cities: string;
  portal: string;
  verified: boolean;
  /** Rule number prescribing the rate, e.g. 'Rule 18'. */
  rateRule: string | null;
  /** The operative wording, quoted. */
  rate: string | null;
  refundRule: string | null;
  refund: string | null;
  /**
   * True where the rules document was read and prescribes no rate at all. That
   * is a finding, not a gap: no further reading will fill the cell.
   */
  rateNotPrescribed?: boolean;
  sourceLabel: string;
  sourceUrl: string;
  /** A second official document this row's note quotes from. */
  extraSourceLabel?: string;
  extraSourceUrl?: string;
  note?: string;
}

export const STATE_RULES: StateRule[] = [
  {
    state: 'Maharashtra',
    cities: 'Mumbai, Pune',
    portal: 'https://maharera.maharashtra.gov.in',
    verified: true,
    rateRule: 'Rule 18',
    rate: 'State Bank of India highest Marginal Cost of Lending Rate plus two percent',
    refundRule: 'Rule 19',
    refund: 'Thirty days from the date the refund becomes due and payable',
    sourceLabel: 'Maharashtra Rules, 2017 (Gazette, April 2017)',
    sourceUrl:
      'https://maharera.maharashtra.gov.in/sites/default/files/rules_grs_circulars/Maharashtra_Real_Estate_Regulation_and_Development_Registration_of_Real_Estate_Projects_Registration_of_Real_Estate_Agents_Rates_of_Interest_and_Disclosures_on_Website_Rules_2017.pdf',
    note:
      'The promoter must also report each refund to the Authority within thirty days. The Amendment Rules of 6 June 2019 were checked and do not touch rules 18 or 19; amendments after that date were not checked.',
  },
  {
    state: 'Tamil Nadu',
    cities: 'Chennai',
    portal: 'https://rera.tn.gov.in',
    verified: true,
    rateRule: 'Rule 18',
    rate: 'State Bank of India highest Marginal Cost of Lending Rate plus two per cent',
    refundRule: 'Rule 19(1)',
    refund: 'Ninety days from the date the refund becomes due',
    sourceLabel:
      'Tamil Nadu Rules, 2017 (G.O.(Ms.)No.112, 22 June 2017; Gazette Extraordinary Issue No. 188)',
    sourceUrl: 'https://rera.tn.gov.in/homePageFiles/Rules.pdf',
    note: 'As notified in 2017; later amendments were not checked.',
  },
  {
    state: 'Telangana',
    cities: 'Hyderabad',
    portal: 'https://rera.telangana.gov.in',
    verified: true,
    rateRule: 'Rule 15',
    rate: 'Highest Marginal Cost of Lending Rate of State Bank of India plus two per cent',
    refundRule: 'Rule 16',
    refund: 'Ninety days from the date the refund becomes due',
    sourceLabel: 'Telangana Rules, 2017 (G.O.Ms.No.202, 31 July 2017)',
    sourceUrl:
      'https://rerait.telangana.gov.in/PDF/Telangana%20State%20Real%20Estate%20_Regulation%20and%20Development_%20Rules-2017.pdf',
    note:
      'As notified in 2017. A later order, G.O.Ms.No.60 of 2025 dated 4 March 2025, is published only as a scanned image and could not be read, so whether it affects these rules is unconfirmed.',
  },
  {
    state: 'Haryana',
    cities: 'Gurugram, Panipat',
    portal: 'https://haryanarera.gov.in',
    verified: true,
    rateRule: 'Rule 15',
    rate: 'State Bank of India highest marginal cost of lending rate +2%',
    refundRule: 'Rule 16(1)',
    refund: 'Ninety days from the date the refund is ordered by the Authority',
    sourceLabel: 'Haryana Amendment Rules (Haryana Government Gazette Extraordinary, 12 September 2019)',
    sourceUrl:
      'https://haryanarera.gov.in/regulations/haryana_Real_Estate_Regulation_and_Development_Amendment_gurugram.pdf',
    note:
      'Note the trigger: Haryana runs its ninety days from the Authority\u2019s order, not from the date the money fell due. Rule 16(2) adds that for an allottee who stays in the project, arrears of delay interest accrued at the date of the order are payable within ninety days of it, and ongoing monthly delay interest is payable before the tenth day of the following month. As amended to September 2019; later amendments were not checked.',
  },
  {
    state: 'West Bengal',
    cities: 'Kolkata',
    portal: 'https://rera.wb.gov.in',
    verified: true,
    rateRule: 'Rule 17',
    rate: 'Prime lending rate of State Bank of India plus two percent',
    refundRule: 'Rule 18',
    refund: 'Forty-five days from the date the refund becomes due',
    sourceLabel: 'West Bengal Rules (Kolkata Gazette Extraordinary, 27 July 2021)',
    sourceUrl: 'https://rera.wb.gov.in/img/pdf/West-Bengal-Real-Estate-Rules.pdf',
    note:
      'West Bengal is the outlier: it uses the prime lending rate, not the Marginal Cost of Lending Rate. As notified in 2021; later amendments were not checked.',
  },
  {
    state: 'Uttar Pradesh',
    cities: 'Noida',
    portal: 'https://www.up-rera.in',
    verified: false,
    rateNotPrescribed: true,
    rateRule: 'Rule 15',
    rate: null,
    refundRule: 'Rule 16',
    refund: 'Forty-five days from the date the refund becomes due',
    sourceLabel: 'UP Rules, 2016 (English translation of Notification No. 1438/Eight-3-16-65Vividh/16, 27 October 2016)',
    sourceUrl: 'https://www.up-rera.in/pdf/rera.pdf',
    extraSourceLabel:
      'UP Real Estate (Regulation and Development) (Agreement for Sale/Lease) Rules, 2018 (notification dated 17 August 2018)',
    extraSourceUrl: 'https://www.up-rera.in/pdf/UPRERA_ATS_2018.pdf',
    note:
      'In the English translation published on the UP-RERA website, the text printed under the Rule 15 heading \u201cRate of interest payable by the promoter and the allottee\u201d repeats the preceding rule about website back-ups, so that document states no rate. The separate 2018 model agreement does name one: on termination by the allottee it requires refund with \u201cinterest at the rate equal to MCLR (Marginal Cost of Lending Rate) on home loan of State Bank of India +1% unless provided otherwise under the Rules\u201d within forty-five days, and for an allottee who does not withdraw it defers to \u201cthe rate prescribed in the Rules\u201d, payable within forty-five days of becoming due. Confirm the operative rate with UP-RERA.',
  },
  {
    state: 'Karnataka',
    cities: 'Bengaluru',
    portal: 'https://rera.karnataka.gov.in',
    verified: true,
    rateRule: 'Rule 16',
    rate: 'State Bank of India highest marginal cost of lending rate plus two percent',
    refundRule: 'Rule 17',
    refund: 'Sixty days from the date the refund becomes due',
    sourceLabel:
      'Karnataka Rules, 2017 (Karnataka Gazette Part IVA No. 662, 11 July 2017; Housing Secretariat Notification No. DOH 109 KHB 2017 dated 10 July 2017)',
    sourceUrl:
      'http://dpal.karnataka.gov.in/storage/pdf-files/Kanunu%20padakosha%20PDF%20Files/The%20Karnataka%20Real%20Estate%20(Regulation%20and%20Development)%20Rules,%202017%20(Eng).pdf',
    extraSourceLabel: 'The same rules as listed on the K-RERA portal, not read for this page',
    extraSourceUrl: 'https://rera.karnataka.gov.in/resources/staticpage/FinalRERA_Rules-2017.pdf',
    note:
      'The text quoted is from the English copy published by the Karnataka Department of Parliamentary Affairs and Legislation, which is the gazette notification itself. The K-RERA portal lists a file under the same title; it is over the size limit this page\u2019s checks could fetch and was not read here. The three amendment notifications that the legislation department lists were all read: the First Amendment Rules, 2020 insert rule 8A and Annexure A on the agreement for sale, the Amendment Rules, 2021 add a registration-fee exemption to rule 3, and the Amendment Rules, 2022 substitute a clause in rule 19 on the pay of Members. None of them touches rule 16 or rule 17. No search was made for anything notified after 2022.',
  },
  {
    state: 'Delhi',
    cities: 'Delhi',
    portal: 'https://rera.delhi.gov.in',
    verified: true,
    rateRule: 'Rule 15',
    rate: 'State Bank of India highest Marginal Cost of Funds based Lending Rate plus two per cent',
    refundRule: 'Rule 16',
    refund: 'Forty-five days from the date the refund becomes due',
    sourceLabel:
      'NCT of Delhi General Rules, 2016 (G.S.R. 1085(E), 24 November 2016, Gazette of India Extraordinary)',
    sourceUrl: 'https://rera.mohua.gov.in/images/rules-under-rera-pdf/Delhi%20RERA%20Rules.pdf',
    extraSourceLabel: 'NCT of Delhi General Amendment Rules, 2026 (G.S.R. 553(E), 1 July 2026)',
    extraSourceUrl: 'https://rera.mohua.gov.in/images/rules-under-rera-pdf/NCT%20of%20Delhi.pdf',
    note:
      'These rules were made by the Central Government rather than by a state government. Rule 15 names the benchmark as the Marginal Cost of Funds based Lending Rate, where the other states verified here name the marginal cost of lending rate, and it adds a proviso for a replacement benchmark if the State Bank of India stops using that one. The 2026 Amendment Rules were checked: they omit one row from the penalty table in rule 32 and leave rules 15 and 16 untouched.',
  },
];

/** Portals only, for readers who just want the regulator. */
export const RERA_PORTALS: { state: string; url: string }[] = STATE_RULES.map((r) => ({
  state: r.state,
  url: r.portal,
}));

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
    a: 'The Act does not fix one national rate; it says "such rate as may be prescribed", and each state prescribes its own through its RERA rules. Maharashtra, Tamil Nadu, Telangana, Haryana and Karnataka all set it at the State Bank of India\'s highest marginal cost of lending rate plus two per cent, and Delhi at the State Bank of India highest Marginal Cost of Funds based Lending Rate plus two per cent. West Bengal is the outlier: Rule 17 of its 2021 Rules uses the State Bank of India prime lending rate plus two per cent instead. Check the rule for the state where your project is registered, and the rate named in your own agreement.',
  },
  {
    q: 'Is the interest rate the same for me and for the developer?',
    a: 'Yes. The explanation to Section 2(za) of the Act states that the rate of interest chargeable from the allottee by the promoter, in case of default, "shall be equal to the rate of interest which the promoter shall be liable to pay the allottee, in case of default". Clause 4.1 of the MahaRERA model agreement applies the same rate in both directions.',
  },
  {
    q: 'How quickly must a refund be paid?',
    a: 'That depends on the state, and the spread is wide. Maharashtra gives the promoter thirty days from the date the refund becomes due; West Bengal, Uttar Pradesh and Delhi give forty-five; Karnataka gives sixty; Tamil Nadu and Telangana give ninety. Haryana also gives ninety days, but counts them from the date the Authority orders the refund rather than from the date it fell due, which can be considerably later. Maharashtra additionally requires the promoter to report every refund to the Authority within thirty days.',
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

  // --- Delhi's General Rules, G.S.R. 1085(E), 24 November 2016 ---
  dl_rule15_proviso:
    'Provided that in case the State Bank of India Marginal Cost of Funds based Lending Rate is not in use it would be replaced by such benchmark lending rates which the State Bank of India may fix from time to time for lending to the general public.',
};

/** From docs/sourced-facts.md, read off the live godrejproperties.com pages. */
export const PUBLISHER = {
  legalName: 'Godrej Properties Limited',
  cin: 'L74120MH1985PLC035308',
  address:
    'Unit No 5C, 5th Floor, Godrej One, Pirojshanagar, Vikhroli East, Mumbai 400 079',
  enquiryEmail: 'marketing@godrejproperties.com',
};
