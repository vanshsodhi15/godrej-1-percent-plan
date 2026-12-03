# /transparency/if-we-are-late — Editorial Review and Ethinos Handoff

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

## Evidence ledger

Every legal statement on the page is traceable to one of three primary documents,
each read in full on 3 December 2026, not summarised from memory or from
commentary sites.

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
| Extensions are granted by the Authority, capped at one year in aggregate | RERA Act 2016 | s.6, first proviso |
| Force majeure is war, flood, drought, fire, cyclone, earthquake or other natural calamity | RERA Act 2016 | s.6, explanation |
| Any aggrieved person may complain; an allottees' association counts | RERA Act 2016 | s.31(1) + explanation |
| Compensation adjudged by an officer who is or has been a District Judge | RERA Act 2016 | s.71(1) |
| Rate = SBI highest MCLR + 2% | Maharashtra Rules 2017 | Rule 18 |
| Refund within thirty days; reported to the Authority within thirty days | Maharashtra Rules 2017 | Rule 19 |
| Contractual monthly-delay interest | MahaRERA Model AFS | clause 4.1 |
| Reasonable extension for war, civil commotion, act of God, government order | MahaRERA Model AFS | clause 6 |
| Three months to take possession after the written offer | MahaRERA Model AFS | clause 7.1 |
| Publisher identity, CIN, address, enquiry email | `docs/sourced-facts.md` | live site, 18 April 2026 |

Source URLs and their "checked" dates are printed on the page itself and stored in
`SOURCES` in the content module.

**Maharashtra is quoted as a worked example, and the page says so.** Rules 18 and 19
bind Maharashtra projects. Other states prescribe their own rate and refund
timeline, and the page tells the reader to check theirs. Do not generalise the MCLR
+ 2% figure into a national claim.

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
expanded. The gate fails if any `<script src>` survives. Verified by serving the
package locally at the extensionless path with and without JavaScript.

**Schema.** One `@graph` block with `Organization`, `WebSite`, `WebPage`,
`FAQPage` and `BreadcrumbList`. The visible FAQs and the `FAQPage` entries are
rendered from the same `FAQS` array, and the gate re-parses the built HTML to
confirm every schema answer also appears as visible text after entity
normalisation. It also checks that every `@id` referenced in the graph exists in
it. Valid FAQ schema does not guarantee FAQ rich results or AI citations.

## Open questions for the business

1. Is `/transparency/if-we-are-late` the approved final URL, and will a
   `/transparency` hub exist alongside it?
2. Who signs off the legal restatements — GPL legal, or external counsel?
3. Should the page name project-specific grievance addresses, or keep routing
   through a single brand address? `docs/sourced-facts.md` records three
   project-specific grievance emails observed live; none is used on the page.
4. Should the state table be expanded beyond Maharashtra with each state's own
   prescribed rate? That is accurate and more useful, but multiplies the
   verification burden and the refresh cadence.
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
| Evidence | RERA Act 2016; Maharashtra Rules 2017; MahaRERA model AFS — see table above |
| Legal approval | **Outstanding** |
| Approved wording | **Outstanding** |
| Destination | `https://www.godrejproperties.com/transparency/if-we-are-late` |
| Owner | *to be assigned* |
