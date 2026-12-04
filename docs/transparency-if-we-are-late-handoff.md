# /transparency/if-we-are-late: Editorial Review and Ethinos Handoff

Status: **draft, not approved for publication.** Written 3 December 2026.

Canonical: `https://www.godrejproperties.com/transparency/if-we-are-late`

This is a brand-site page, not a campaign or project page. It restates what a buyer
is owed when possession is late, so that the position is on the public record in
plain language and can be retrieved and quoted accurately.

## What was built

| Artefact | Path |
| --- | --- |
| Content source of truth | `nextjs-app/src/data/transparency-delay-content.ts` |
| Page | `nextjs-app/src/pages/transparency/if-we-are-late.tsx` |
| Packager | `nextjs-app/scripts/package-transparency-page.mjs` |
| Release gate | `nextjs-app/scripts/validate-transparency-page.mjs` |
| Deliverable (generated, gitignored) | `nextjs-app/Deliverables_Transparency/` |

Both scripts run from `postbuild`, so a defect fails the build. `npm run
validate:transparency` runs the gate alone.

The deliverable folder is self-contained and is the unit to forward to Ethinos.
It holds the page, every asset the page references (stylesheet, logo, favicon
and the webfont, which is reachable only through an `@font-face` url and so was
missing until 4 December 2026), `cms-head.html`, this review record, the full
citation list, and a manifest of SHA-256 checksums. The gate fails the build if
any reference in the page or its stylesheet has no matching file in the folder,
or points outside it. Opening `index.html` directly from the filesystem shows no
logo and a fallback font: the asset paths are root-absolute by design, so the
folder has to be served, not double-clicked.

## Evidence ledger

**The full citation list is
[`transparency-if-we-are-late-citations.md`](transparency-if-we-are-late-citations.md).**
It names every document, its official gazette reference, where it was obtained,
the date it was read, the amendment notifications checked against it, what could
not be read, and what was read and deliberately not used. The table below is the
short form: claim to locator.

Every legal statement on the page is traceable to one of the primary documents
listed in that file: the Act, eight state or union territory rule sets, five
amendment notifications and two prescribed agreements. Each was
obtained from an official portal and its text extracted locally; the sections and
clauses below were then read in that extracted text. Nothing here is summarised
from memory or from commentary sites. The documents were not read cover to cover,
so a provision elsewhere in them that qualifies one of these could have been
missed, which is part of what legal review is for.

| Claim on the page | Source | Locator |
| --- | --- | --- |
| Late means late against the Agreement for Sale date | RERA Act 2016 | s.18(1)(a) |
| Withdraw → return of amount with interest and compensation | RERA Act 2016 | s.18(1) |
| Stay → interest for every month of delay until possession | RERA Act 2016 | s.18(1) proviso |
| Buyer-side statement of the same right | RERA Act 2016 | s.19(4) |
| Failure of any other obligation also carries compensation | RERA Act 2016 | s.18(3) |
| Promoter and allottee pay the same rate | RERA Act 2016 | s.2(za), explanation |
| Interest runs from receipt of money to repayment | RERA Act 2016 | s.2(za), explanation (ii) |
| 70% of realisations in a separate scheduled-bank account | RERA Act 2016 | s.4(2)(l)(D) |
| Registration may be extended by the Authority for force majeure | RERA Act 2016 | s.6, main limb |
| A separate discretionary ground, capped at one year in aggregate | RERA Act 2016 | s.6, first proviso |
| Force majeure is war, flood, drought, fire, cyclone, earthquake or other natural calamity | RERA Act 2016 | s.6, explanation |
| Project page on the Authority's website with quarterly status | RERA Act 2016 | s.11(1), incl. (e) |
| Advertising must carry the registration number | RERA Act 2016 | s.11(2) |
| Any aggrieved person may complain; an allottees' association counts | RERA Act 2016 | s.31(1) + explanation |
| Compensation adjudged by an officer who is or has been a District Judge | RERA Act 2016 | s.71(1) |
| Per-state rates and refund deadlines | Eight state rule sets | see the state table below |
| Contractual monthly-delay interest | MahaRERA Model AFS | clause 4.1 |
| Reasonable extension for war, civil commotion, act of God, government order | MahaRERA Model AFS | clause 6 |
| Offer of possession within 7 days of receiving the OC | MahaRERA Model AFS | clause 7.1 |
| Conflicting periods to take possession (3 months vs 15 days) | MahaRERA Model AFS | clauses 7.1 and 7.2 |
| Allottee who does not take possession stays liable for maintenance | MahaRERA Model AFS | clause 7.3 |
| Publisher identity, CIN, address, enquiry email | `docs/sourced-facts.md` | live site, 18 April 2026 |

Source URLs and their "checked" dates are printed on the page itself and stored in
`SOURCES` and `STATE_RULES` in the content module. The citation file is the
reviewer's copy of the same thing, with the documents that are not cited on the
page added.

**Currency of the sources.** The Act text is the Gazette of India version as
originally enacted (its s.1 still excludes Jammu and Kashmir); later central
amendments were not checked. The Maharashtra Amendment Rules notified on 6 June
2019 were extracted and checked: they amend Annexure A's conveyance, brokerage,
fee and development-cost provisions and leave rules 18 and 19 untouched.
Amendments after June 2019 were not checked, and the model agreement on the
MahaRERA site may not reflect every later amendment. Confirm all of this during
legal review.

**Section 6 has two limbs, and the page keeps them apart.** The main limb allows
extension for force majeure as defined in that section; the first proviso is a
separate discretionary ground ("in reasonable circumstances, without default on
the part of the promoter") and it is that ground which carries the one-year
aggregate cap. A Section 6 extension extends the *registration*; it does not by
itself move the contractual date that Section 18 is measured against. Do not
collapse these back together in editing.

## State rules table

The page carries a per-state table of the prescribed interest rate and refund
deadline, covering the eight states where Godrej Properties projects on the 1%
Plan page are registered. Each entry was extracted from that state's own rules
document on 3 December 2026, and the Karnataka and Delhi rows on 4 December 2026.
Seven of the eight are verified against the rules document; the eighth, Uttar
Pradesh, prescribes no rate at all, which is a finding rather than a gap.

| State | Rate | Refund deadline | Source |
| --- | --- | --- | --- |
| Maharashtra | Rule 18: SBI highest MCLR + 2% | Rule 19: 30 days from due | Gazette, April 2017 |
| Tamil Nadu | Rule 18: SBI highest MCLR + 2% | Rule 19(1): 90 days from due | G.O.(Ms.)No.112, 22 Jun 2017 |
| Telangana | Rule 15: highest MCLR of SBI + 2% | Rule 16: 90 days from due | G.O.Ms.No.202, 31 Jul 2017 |
| Haryana | Rule 15: SBI highest MCLR +2% | Rule 16(1): 90 days **from the Authority's order** | Haryana Gazette, 12 Sep 2019 |
| West Bengal | Rule 17: SBI **prime lending rate** + 2% | Rule 18: 45 days from due | Kolkata Gazette, 27 Jul 2021 |
| Uttar Pradesh | **Not stated in the rules**, see below | Rule 16: 45 days from due | Notification 1438, 27 Oct 2016 |
| Karnataka | Rule 16: SBI highest MCLR + 2% | Rule 17: **60 days** from due | Karnataka Gazette IVA No. 662, 11 Jul 2017 |
| Delhi | Rule 15: SBI highest **Marginal Cost of Funds based** Lending Rate + 2% | Rule 16: 45 days from due | G.S.R. 1085(E), 24 Nov 2016 |

Findings worth carrying into legal review:

1. **West Bengal is a genuine outlier.** Its Rule 17 uses the State Bank of India
   *prime lending rate* plus two per cent, not the Marginal Cost of Lending Rate
   that the other verified states use. Do not "correct" it to MCLR.
2. **Haryana's clock starts differently.** Rule 16(1) runs its ninety days from the
   date the Authority *orders* the refund, not from the date the money fell due.
   Every other verified state runs from the due date.
3. **The published UP English text has a defect.** In the English translation on
   `up-rera.in/pdf/rera.pdf` (page 12), the text printed under the Rule 15 heading
   "Rate of interest payable by the promoter and the allottee" repeats the
   preceding rule about website back-ups verbatim, so that document prescribes no
   rate. This was confirmed by extracting the page's text with per-item
   coordinates, not inferred from a layout glitch: the body text sits in the rule
   column at the Rule 15 position. Rule 16's forty-five day refund window is
   stated normally.

   UP's separate model agreement does name a rate. The UP Real Estate
   (Regulation and Development) (Agreement for Sale/Lease) Rules, 2018
   (`up-rera.in/pdf/UPRERA_ATS_2018.pdf`, notification dated 17 August 2018),
   clause 9.2, requires refund on termination with "interest at the rate equal to
   MCLR (Marginal Cost of Lending Rate) on home loan of State Bank of India +1%
   unless provided otherwise under the Rules" within forty-five days, and for an
   allottee who does not withdraw defers to "the rate prescribed in the Rules",
   payable within forty-five days of becoming due. Note the **+1%**, against +2%
   in the six verified marginal-cost states, and note that the clause defers back to
   the Rules, which is where the gap is.

   **This paragraph is a developer publicly identifying a defect in its
   regulator's published document.** It is accurate and anyone can check it, but
   whether Godrej wants to say it is a legal and relations question, not a
   drafting one. A neutral alternative is to drop the diagnosis and say only that
   the rate prescribed for Uttar Pradesh should be confirmed with UP-RERA.

4. **Telangana may have moved.** G.O.Ms.No.60 of 2025, dated 4 March 2025, is
   listed on the TGRERA rules page but is published as a scanned image with no
   extractable text, so whether it touches rules 15 or 16 is unconfirmed. The page
   says so.

5. **Haryana sets a payment rhythm, not just a deadline.** Rule 16(2) provides
   that for an allottee who stays in the project, arrears of delay interest
   accrued at the date of the Authority's order are payable within ninety days of
   the order, and ongoing monthly delay interest is payable before the tenth day
   of the following month.

6. **Karnataka's refund window is sixty days.** Rule 17 of the Karnataka Rules,
   2017 uses a figure no other state in this table uses: thirty days in
   Maharashtra, forty-five in West Bengal, Uttar Pradesh and Delhi, ninety in
   Tamil Nadu, Telangana and Haryana. Anyone writing national copy from one
   state's rules will get this wrong.

**Delhi is now verified, from the Centre's own gazette.** Delhi's rules are made
by the Central Government, not by a state government, and the Delhi RERA portal
never answered. The text came instead from the Ministry of Housing and Urban
Affairs RERA portal, which hosts the gazette notification at
`rera.mohua.gov.in/images/rules-under-rera-pdf/Delhi RERA Rules.pdf`: G.S.R.
1085(E) of 24 November 2016, rules 15 and 16. Two points for review. Rule 15 names
the benchmark as the "Marginal Cost of **Funds** based Lending Rate", where the
other verified states say "Marginal Cost of Lending Rate", and it adds a proviso
naming a replacement benchmark if the State Bank of India stops using that one,
which the page now quotes. The Amendment Rules of 1 July 2026 (G.S.R. 553(E)) were
read in full: they omit one row from the penalty table in rule 32 and leave rules
15 and 16 untouched. The same gazette also prescribes Delhi's own Agreement for
Sale (G.S.R. 1086(E)), which this page does not yet use.

**Karnataka is now verified, from the Karnataka Gazette.** The only English rules
PDF on the K-RERA portal is over the fetch size cap in this session, and the
Kannada copy is the authoritative-language text, which does not yield extractable
English. The text used instead is the English copy published by the Karnataka
Department of Parliamentary Affairs and Legislation, which is the gazette
notification itself: Karnataka Gazette, Part IVA, No. 662, Bengaluru,
11 July 2017, carrying Housing Secretariat Notification No. DOH 109 KHB 2017 dated
10 July 2017. Rule 16 sets the rate at the State Bank of India highest marginal
cost of lending rate plus two percent. Rule 17 gives **sixty days** from the date
the refund becomes due, which is a window no other state here uses.

The three amendment notifications the legislation department lists were read in
full, and none touches rule 16 or rule 17:

| Amendment | Gazette | What it changes |
| --- | --- | --- |
| First Amendment Rules, 2020 | Notification dated 12 June 2020, gazetted 15 June 2020 | Inserts rule 8A and Annexure A, the agreement for sale |
| Amendment Rules, 2021 | No. DOH 25 RERA 2020, dated 13 May 2021, Gazette No. 530 | Adds a registration-fee exemption for PMAY affordable housing to rule 3(3) |
| Amendment Rules, 2022 | No. DOH 02 RERA 2019 (P-2), dated 17 May 2022, Gazette No. 284 | Substitutes clause (b) of rule 19(1), on the pay of Members |

The department publishes two files for the 2022 amendment. They are byte-different
but the same notification, confirmed by reading both rather than by trusting the
file names. No search was made for anything notified after 2022.

Reading the documents rather than the summaries of them earned its keep: at least
one published summary states the Tamil Nadu rate as the *prime lending rate* plus
two per cent, and the gazette text shows it is the *Marginal Cost of Lending Rate*
plus two per cent. Secondary sources are not good enough for this table, and the
Karnataka row sat empty for a day rather than carry one.

The release gate enforces the discipline: a row marked verified must carry a rule
number, quoted rule text, a quoted refund timeline and a source URL ending in
`.pdf`, and its text must appear in the rendered HTML. A row not marked verified
must not state a rate and must carry a note explaining why. A row marked
`rateNotPrescribed`, which is Uttar Pradesh, must also cite the document the
finding was read in, and the gate checks that the page renders it as "Not stated in
these rules" rather than as a row nobody has read yet.

## Deliberate omissions

Nothing below is on the page, and none of it may be added without the written
approval recorded in the table at the end of this document:

- Any Godrej-specific delay compensation formula, grace period or goodwill payment.
- Any possession date, project name, price or RERA registration number.
- Any delivery track record ("50+ projects delivered"), credit rating or
  balance-sheet characterisation. `docs/sourced-facts.md` flags the track-record and
  SEBI-ticker claims as unverified, and `the-1-percent-plan/is-it-safe` already
  carries unsourced CRISIL/ICRA and "clean balance sheet" lines that were
  deliberately not copied here.
- Any phone number. The page routes to the project grievance address and the
  general enquiry email only.
- Any assurance that a payment plan does not affect delay rights. That reads as a
  Godrej statement about its own products and had no source, so it was cut from
  the FAQ set.
- A `datePublished` in the JSON-LD. The page is a draft; it gets one when approved.

## Draft safeguards

`PUBLICATION.status = 'draft'` in the content module drives two things: a
`noindex, nofollow` robots meta and a visible editorial-review banner. The release
gate fails the build if either is missing while the status is `draft`, and fails
if the status is `approved` while `approvedOn` or `approvedBy` is empty.

To publish: obtain legal sign-off, record it below, set `status` to `approved` with
`approvedOn` and `approvedBy`, rebuild, and re-run the gate.

## Technical notes

**Breadcrumb.** `https://www.godrejproperties.com/transparency` currently returns
404, so the breadcrumb is Home → this page rather than inventing a hub level that
would point at a missing route. If a `/transparency` hub is created, add it to the
`BreadcrumbList` and give it a real inbound link.

**Asset paths.** The packaged HTML uses root-absolute, route-scoped asset paths
(`/transparency/if-we-are-late/assets/...`). The legacy campaign packagers emit
relative `./imgs/...`, which resolves against `/transparency/` and 404s at a
canonical with no trailing slash. `globals.css` is additionally inlined, so the page
renders before the asset folder is wired up. The gate rejects any relative `./`
reference and any asset reference with no matching file in the package.

**No JavaScript.** The Next.js runtime is stripped. The FAQ accordion is a native
`<details>`/`<summary>`, and every answer is in the raw HTML whether or not it is
expanded. The gate fails if any `<script src>` survives. The package was served
locally at the extensionless path `/transparency/if-we-are-late` and rendered
correctly; because the package contains no script at all, disabling JavaScript
cannot change it. The trailing-slash and `index.html` URL forms were not
separately exercised in a browser. Do that against staging.

**Social image.** `og:image` is deliberately absent: the only brand asset
available is the GPL wordmark SVG, which 404s at
`https://www.godrejproperties.com/assets/godrej_properties_logo.svg` and is not a
usable social image anyway. `SEO.tsx` now omits the tag when `ogImage` is `''`,
and the gate fails if an `og:image` appears that is empty or not a raster file.
Supply an approved 1200x630 image during review.

**House style: no em dashes.** The page contains none at all, in the body, the head
or the schema. They read as machine-written, and the dash was doing work that a full
stop, a colon or a comma does more plainly, so every one was rewritten rather than
swapped for a substitute character. A hyphen inside the MahaRERA clause 6 quote
("delayed on account of - (i) war...") is the quoted document's own punctuation and
stays.

Verbatim quotes are exempt from the rule, because a quote is quoted as written.
Section 18(1) of the Act reads "apartment, plot or building,—" with an em dash, so
if that quote is ever rendered in full the dash stays. The page currently paraphrases
18(1) rather than quoting it whole, so the exemption is latent, not in use.

The gate enforces the rule across the whole document rather than the visible prose
only, because the meta description, the `og:*` values and the JSON-LD are what search
and social surfaces quote. It removes every string in the `QUOTES` module from the
normalised text and fails if an em dash survives, in the exported HTML, in the
packaged HTML and in `cms-head.html`, which becomes page source once the CMS pastes it
in. The packager also strips comments from the inlined `globals.css`, which carries em
dashes in its own comments; only comments are removed, and all 152 selectors, the
custom properties, the `@font-face` and all five media queries were confirmed intact.
Three negative tests and one positive were run: a dash in a sentence fails, a dash in
the meta description fails, a dash in `cms-head.html` fails, and a verbatim quote
carrying one still passes.

**Schema.** One `@graph` block with `Organization`, `WebSite`, `WebPage`,
`FAQPage` and `BreadcrumbList`. The visible FAQs and the `FAQPage` entries are
rendered from the same `FAQS` array, and the gate re-parses the built HTML to
confirm every schema answer also appears as visible text after entity
normalisation. It also checks that every `@id` referenced in the graph exists in
it. Valid FAQ schema does not guarantee FAQ rich results or AI citations.

## Open questions for the business

1. Is `/transparency/if-we-are-late` the approved final URL, and will a
   `/transparency` hub exist alongside it?
2. Who signs off the legal restatements: GPL legal, or external counsel?
3. Should the page name project-specific grievance addresses, or keep routing
   through a single brand address? `docs/sourced-facts.md` records three
   project-specific grievance emails observed live; none is used on the page.
4. The state table covers the eight states behind the projects listed on the 1%
   Plan page. Godrej builds elsewhere, and the Diwali handoff lists an Ahmedabad
   project, so decide whether to extend the table to every state Godrej operates
   in, and who owns re-checking it when a state amends its rules.
5. Is there an approved brand photograph or illustration for the hero? The page
   currently uses type and the GPL wordmark only.

## Reuse for other pages

The same three files generalise: a content module holding the evidence, a page that
renders visible HTML and JSON-LD from it, and a packager plus gate per route. The
route name is the only thing hard-coded in `package-transparency-page.mjs`
(`ROUTE`) and `validate-transparency-page.mjs` (`ROUTE`, `CANONICAL`, paths).

## Approval record

| Field | Value |
| --- | --- |
| Entity | Godrej Properties Limited, CIN L74120MH1985PLC035308 |
| Claim set | General buyer rights on delayed possession under RERA 2016 |
| Evidence | RERA Act 2016; Maharashtra Rules 2017; MahaRERA model AFS; see table above |
| Legal approval | **Outstanding** |
| Approved wording | **Outstanding** |
| Destination | `https://www.godrejproperties.com/transparency/if-we-are-late` |
| Owner | *to be assigned* |
