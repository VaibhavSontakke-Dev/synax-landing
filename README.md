# Synax Landing

Marketing site for Synax by Senwell Group (Next.js App Router, Tailwind v4).
Routes: `/` renders the landing page (`/erp` redirects to `/`) in
[`app/erp/_components/landingpage.tsx`](app/erp/_components/landingpage.tsx).
Languages: English (`/`), French (`/fr`) and German (`/de`); see [internationalisation.md](internationalisation.md).

```bash
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Configuration

| Env var | Purpose |
|---|---|
| `DEMO_REQUEST_WEBHOOK_URL` | Where demo-form leads are POSTed as JSON (CRM / Zapier / Slack / Power Automate). If unset, the form shows an error and no lead is delivered. |

## Changelog

Rule: **every commit updates this section** (newest first) so any change can be traced
and rolled back. Entries are identified by the commit subject — find the commit with
`git log --grep "<subject>"`. Roll back one with `git revert <hash>`.

### Pending (next commit) — HRMS module map without the three link tiles

- Removed the Synax AI, Manufacturing ERP and Staffing tiles; "Works with the rest of Synax" lower on the page already covers them.
- Files: `product-pages/hrms-map.tsx`, `messages/{en,fr,de}.json`.
- Rollback: revert those changes.

### Pending (next commit) — Dashboard numbers on HR reports

- New section on /products/hrms/hr-reports listing what the ERP's HRMS Analytics Dashboard counts; the module map's Dashboard box links to it.
- Files: `hrms-reports/dashboard-numbers.tsx` (new), `hrms-reports/index.tsx`, `shared/feature-page.tsx`, `hrms-map.tsx`, `messages/{en,fr,de}.json` (fr/de are drafts).
- Rollback: revert those files and delete `dashboard-numbers.tsx`.

### Pending (next commit) — HRMS module map steps on scroll

- The module map stays in place while scrolling steps through Everyone, Employee, Manager and HR team, like the lifecycle. Tighter layout on phones; the three links sit below it there.
- Employees now see Pay and managers see Self-service in the filter.
- Files: `product-pages/use-scroll-steps.ts` (new, shared), `hrms-map.tsx`, `hrms-lifecycle.tsx`.
- Rollback: revert those files.

### Pending (next commit) — HRMS module map

- New "all of HRMS" map after the lifecycle: journey, daily use and base layers, a role filter, and links to Synax AI, Manufacturing ERP and Staffing. It replaces the "Every month" and "Standalone or integrated" sections.
- Files: `product-pages/hrms-map.tsx` (new), `hrms.tsx`, `hrms-connect.tsx` (deleted), `messages/{en,fr,de}.json` (fr/de are drafts).
- Rollback: restore `hrms-connect.tsx`, `hrms.tsx` and the `month`, `plantOffice` and `connect` strings from git.

### Pending (next commit) — HRMS lifecycle scroll stepping on narrow and short windows

- Scrolling now steps through the stages on phones and narrow panes too (the chat and links sit below the pinned block) and in short windows (the block is scaled down, to 70% at least).
- Files: `product-pages/hrms-lifecycle.tsx`.
- Rollback: revert that file's pinning changes.

### Pending (next commit) — HRMS hero cards open their pages

- The six cards in the HRMS hero picture are links, with an arrow and an orange border and line on hover or focus.
- Files: `product-pages/people-hero-visuals.tsx`, `erp-hero-visual.tsx`.
- Rollback: revert the link wrapper in those files.

### Pending (next commit) — Work management board: simpler and self-playing

- Removed the department buttons, used everyday tasks, and the board now moves one task a step by itself (waits under the mouse; still for reduced motion).
- Files: `feature-pages/hrms-work/task-board.tsx`, `messages/{en,fr,de}.json` (`FeaturePage.work`).
- Rollback: ask for the department buttons to be put back.

### Pending (next commit) — Work management board: drag and drop, Verification column

- Sample tasks can be dragged between columns (arrows stay for phones and keyboards), and the board has the ERP's fourth column, Verification.
- Files: `feature-pages/hrms-work/task-board.tsx`, `messages/{en,fr,de}.json` (`FeaturePage.work`).
- Rollback: revert those changes.

### Pending (next commit) — Work management in factory language

- The board now switches between five departments with shop-floor tasks, a new "one task, five questions" strip explains the fields, and the page's text is in plain words.
- Files: `feature-pages/hrms-work/{index,task-board,one-task}.tsx`, `messages/{en,fr,de}.json` (`FeaturePage.work`; fr/de are drafts).
- Rollback: these are uncommitted changes; ask for the earlier wording to be put back.

### Pending (next commit) — HRMS self-service in three modules

- Replaced the four text cards with the ERP's nine Self Service items grouped as My time, My records and My requests, beside a sample screen that answers one employee question each.
- Files: `product-pages/hrms-self.tsx` (new), `hrms.tsx`, `messages/{en,fr,de}.json` (`ProductPage.hrms.self`; fr/de are drafts).
- Rollback: delete the new file and restore the four cards in `hrms.tsx` with their `self.s1`–`s4` strings.

### Pending (next commit) — HRMS: suite merged into the lifecycle

- One section after the hero: the scroll-driven lifecycle with a Synax AI chat that asks a question for the current stage, and links to the four other HRMS pages. The separate suite section is removed.
- Files: `product-pages/hrms-lifecycle.tsx`, `hrms-ask.tsx` (new), `hrms-suite.tsx` (deleted), `hrms.tsx`, `messages/{en,fr,de}.json` (fr/de are drafts).
- Rollback: these are uncommitted changes; ask for the two sections to be put back.

### Pending (next commit) — HRMS lifecycle advances on scroll

- On wide screens the lifecycle stays in place while scrolling moves through its seven stages, then the page scrolls on. Phones and short windows keep the timed walk-through.
- Files: `app/erp/_components/product-pages/hrms-lifecycle.tsx`.
- Rollback: revert the scroll pinning in that file.

### Pending (next commit) — HRMS feature page: Work management

- New page /products/hrms/work-management with a sample task board, built only on the ERP's DWM board, New task and New project screens (My Day, DWM Team and Repeating Tasks opened as "Page not found", so they are not claimed). Added as the ninth suite tile and a Products menu item.
- Files: `feature-pages/hrms-work/*` (new), `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `products-menu.tsx`, `product-pages/hrms-suite.tsx`, `messages/{en,fr,de}.json` (fr/de are drafts).
- Rollback: delete the new folder and revert these files' Work management entries.

### Pending (next commit) — HRMS lifecycle: Interview stage

- The lifecycle has seven stages: Interview is its own stage after Recruitment. A line below points to Staffing for deployments, which HRMS does not have.
- Files: `product-pages/hrms-lifecycle.tsx`, `_data/features.ts`, `messages/{en,fr,de}.json` (`ProductPage.hrms.lifecycle`, `Modules`; fr/de are drafts).
- Rollback: revert these files' lifecycle changes.

### Pending (next commit) — HRMS suite: typing chat and own wording

- The Synax AI card types a question, thinks and answers, cycling through four sample questions; the section's heading and labels were rewritten.
- Files: `app/erp/_components/product-pages/hrms-suite.tsx`, `messages/{en,fr,de}.json` (`ProductPage.hrms.suite`; fr/de are drafts).
- Rollback: these files are uncommitted work; ask for the static version to be put back.

### Pending (next commit) — HRMS page: complete suite section after the hero

- New section on /products/hrms right after the hero: the eight HRMS modules as linked tiles beside a sample Synax AI conversation.
- Files: `app/erp/_components/product-pages/hrms-suite.tsx` (new), `hrms.tsx`, `messages/{en,fr,de}.json` (`ProductPage.hrms.suite`, `.jump.suite`; fr/de are drafts).
- Rollback: delete the new file and revert `hrms.tsx` and the new message keys.

### Pending (next commit) — Sales hero follows the ERP's documents

- Replaced the 100-ring order slip with one delivery walked through vendor PO, gate entry, store inward, inward inspection and debit note, using the ERP's field names, excess-approval rule and five dispositions.
- Files: `app/erp/_components/feature-pages/erp-sales/hero.tsx`, `messages/{en,fr,de}.json` (`FeaturePage.sales.desk`; fr/de are drafts).
- Rollback: the earlier heroes are uncommitted work; ask for one to be put back from the session.

### Pending (next commit) — Sales page hero made hands-on

- Replaced the dark order desk with a light order slip: 100 rings for 100 flanges, two sliders (arrived, failed inspection) and Sales, Purchase and Stores cards that highlight their pieces.
- Files: `app/erp/_components/feature-pages/erp-sales/hero.tsx`, `messages/{en,fr,de}.json` (`FeaturePage.sales.desk`; fr/de are drafts).
- Rollback: the earlier hero is uncommitted work, so `git checkout` would not restore it; ask for it to be put back from the session backup.

### Pending (next commit) — Maintenance & reports page rebuilt

- New layout for /products/manufacturing-erp/maintenance-reports: machine control-centre hero, five problems, nine-stage maintenance workflow, six capabilities with the MTTR/MTBF demo, a Report Hub explorer (8 areas, table or chart), machine-to-report connection, value by role, industries, demo and expert links.
- Features and report names were read from the ERP screens (maintenance orders, PM plans, tool life, reliability, Report Hub catalogue of 19 reports); nothing was saved and no report was run.
- Files: `app/erp/_components/feature-pages/erp-maintenance/` (index, hero, reports; kept reliability-check; removed work-order, problem-views), `messages/{en,fr,de}.json` (`FeaturePage.maintenance`; fr/de are drafts).
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-maintenance messages` and delete the new files (this also drops other uncommitted message edits).

### Pending (next commit) — Rubber compounds page rebuilt

- New layout for /products/manufacturing-erp/rubber-compounds: batch explorer hero, five problems, nine-stage compound workflow, one sample batch in four tabs, six capabilities with sample screens, the weighing and batch-size demos, industries, value by role, why Synax, demo and expert links.
- Features were read from the ERP screens and code (formulas and approval, mixing orders, connected-scale weighing, stock lots, lab release, moulds and cure recipes, process log, rubber trace); nothing was saved or tried in the portal.
- Files: `app/erp/_components/feature-pages/erp-rubber/` (index, hero, record; kept weigh-screen, batch-calculator, recipe; removed problem-views), `messages/{en,fr,de}.json` (`FeaturePage.rubber`; fr/de are drafts).
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-rubber messages` and delete the new files (this also drops other uncommitted message edits).

### Pending (next commit) — GST & Tally page rebuilt

- New layout for /products/manufacturing-erp/gst-tally: three-invoice demonstration hero, six problems, nine-stage invoice flow, the four Tally voucher types, capabilities with sample screens and the invoice check, finance view with what stays outside Synax, who it suits, why Synax, demo and expert links.
- Features were read from the ERP screens and code (ClearTax or Masters India e-invoice and e-way bill, four voucher formats, ledger mapping, posting queue); nothing was saved or tried in the portal.
- Files: `app/erp/_components/feature-pages/erp-gst-tally/` (index, hero, vouchers; kept invoice-check; removed invoice-journey, problem-views), `messages/{en,fr,de}.json` (`FeaturePage.gstTally`; fr/de are drafts).
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-gst-tally messages` and delete the new files (this also drops other uncommitted message edits).

### Pending (next commit) — Quality & audit page rebuilt

- New layout for /products/manufacturing-erp/quality-audit: demonstration traceability hero, six problems, nine-stage quality flow, a nonconformance case, capabilities with sample screens and the gauge check, audit readiness with the customer audit pack, industries, why Synax, demo and expert links.
- Features were read from the ERP screens and code (NCR with containment and separate approval, CAPA, AS9102 first article, PPAP, calibration locking, suppliers, registers, audit pack); nothing was saved or tried in the portal.
- Files: `app/erp/_components/feature-pages/erp-quality/` (index, hero, ncr-case, audit-pack; kept gauge-check; removed trace-chain, problem-views), `erp-customer-material/{problems,flow,capabilities}.tsx` (now accept a message root, output unchanged), `messages/{en,fr,de}.json` (`FeaturePage.quality`; fr/de are drafts).
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-quality messages`, delete the new files and remove the `root` props (this also drops other uncommitted message edits).

### Pending (next commit) — Customer material page rebuilt

- New layout for /products/manufacturing-erp/customer-material: demonstration material journey hero, six business problems, nine-stage lifecycle, one-material walkthrough, capabilities with sample screens, management view with the customer portal link and an ITC-04 line for India, industries, why Synax, demo and expert links.
- Features were read from the ERP screens and code (gate entry with material ID ranges, customer material statement, scrap approval, returns, ageing over 90 days, customer portal links); nothing was saved or tried in the portal.
- Files: `app/erp/_components/feature-pages/erp-customer-material/` (index, hero, problems, flow, follow, capabilities, portal; removed age-check, material-grid, problem-views), `messages/{en,fr,de}.json` (`FeaturePage.customerMaterial`; fr/de are drafts).
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-customer-material messages` and delete the new files (this also drops other uncommitted message edits).

### Pending (next commit) — Route Cards and Sales pages use the Machine Monitoring colours

- For now both pages use navy and orange; the logo-colour trial is switched off and the colour theme will be decided later. `erp-route-cards/theme.css` is kept, unused.
- Files: `app/erp/_components/feature-pages/erp-route-cards/`, `erp-sales/` (colour classes only).
- Rollback: import `theme.css` again and add `className="rc-theme"` to each page's `<main>`.

### Pending (next commit) — Sales, Purchase & Stores shortened and recoloured

- The three desk sections are now one section with tabs; the repeated "What changes for the business" block is removed; the page uses the logo colours.
- Files: `app/erp/_components/feature-pages/erp-sales/` (new `desks.tsx`; `index.tsx`, `department.tsx`), `erp-route-cards/theme.css` (shared by both pages), `messages/{en,fr,de}.json` (`FeaturePage.sales`: added `desks`, `jump.desks`; removed `gains`; fr/de are drafts).
- Rollback: the previous version of this page was not committed, so restore by undoing these edits.

### Pending (next commit) — Route Cards in the logo colours (trial)

- /products/manufacturing-erp/route-cards only: navy headings and panels, royal blue buttons, green section labels, a blue gradient in the hero, gold on the current operation. The site header, footer and other pages are unchanged.
- Files: `app/erp/_components/feature-pages/erp-route-cards/` (new `theme.css`; `index.tsx`, `hero.tsx`).
- Rollback: delete `theme.css`, its import and the `rc-theme` class in `index.tsx`; in `hero.tsx` set the headline span back to `text-brand` and the eyebrow to `text-brand`.

### Pending (next commit) — Machine monitoring page rebuilt

- New layout for /products/manufacturing-erp/machine-monitoring: demonstration control-room hero, lost-hours questions, seven-stage flow, connection-method comparison, machine screen with stop reasons, downtime and shift OEE (with the OEE calculator), capabilities, industry examples, why Synax, demo and contact close. Keeps the page's earlier navy and orange colour theme.
- Features were read from the ERP portal screens and code; no gateway is registered in the portal company, so nothing was checked against a live machine.
- Files: `app/erp/_components/feature-pages/erp-machines/` (index, hero, data, day-bar, problems, flow, connect, floor; restyled oee-check; removed shift-timeline, problem-views), `messages/{en,fr,de}.json` (`FeaturePage.machines`; fr/de are drafts). Reuses `erp-sales/section` and `erp-sales/table` unchanged.
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-machines messages` and delete the new files (this also drops other uncommitted message edits).

### Pending (next commit) — Route cards page rebuilt

- New layout for /products/manufacturing-erp/route-cards: live job-card hero (8 operations, fits one laptop screen), paper vs route card, seven-stage flow, route sheet for a sample CNC housing, operator screen, rush job, capabilities and management views.
- Features shown were checked in the ERP portal (screens and code).
- Files: `app/erp/_components/feature-pages/erp-route-cards/` (index, hero, job, problems, flow, route-sheet, visibility; restyled operator-screen and rush-job; removed shop-walk, paper-or-card), `messages/{en,fr,de}.json` (`FeaturePage.routeCards`; fr/de are drafts). Reuses `erp-sales/section` and `erp-sales/table` unchanged.
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-route-cards messages` and delete the new files (this also drops other uncommitted message edits).

### Pending (next commit) — Sales, purchase & stores page rebuilt

- New layout for /products/manufacturing-erp/sales-purchase-stores: order desk hero, five problems, three-lane flow, tabbed Sales / Purchase / Stores features (what, why, how, problem solved), five reports, operational value, FAQ. White, navy and sky blue.
- Features shown were checked in the ERP portal (screens and code). Order fulfilment left out (access denied).
- Files: `app/erp/_components/feature-pages/erp-sales/` (index, section, table, hero, problems, flow, department, reports; removed order-story, monday-calls, hand-offs, paper-desk), `messages/{en,fr,de}.json` (`FeaturePage.sales`; fr/de are drafts).
- Rollback: `git checkout -- app/erp/_components/feature-pages/erp-sales messages` and delete the new files (this also drops other uncommitted message edits).

### Pending (next commit) — Route cards: operator screen and fourth check

Hero now has the PO review check too; new 'At the machine' section from the portal's shop-floor terminal. `feature-pages/erp-route-cards/`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: our clients section

Shows the client logos (the home page block), plus quotes from `_data/client-quotes.ts` once real ones are added. `manufacturing-erp/client-quotes.tsx` (new), `index.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Sales, purchase & stores: the papers

New section with five sample papers of one order; 'What comes next' now links to the feature pages. `feature-pages/erp-sales/paper-desk.tsx` (new), `index.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: final pass

Part passport switches between a machined and a moulded part; the nine 'Also built in' cards are now a by-role board; repeated headline fixed; Excel import FAQ. `manufacturing-erp/passport.tsx`, `more.tsx`, `team-board.tsx` (new), `closing.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Project Management: Leads & meetings page

Ninth Project feature page, from the portal's lead list, lead form and meeting dashboard. `feature-pages/project-leads/`, `_data/features.ts`, sub route, `products-menu.tsx`, `project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the folder.

### Pending (next commit) — Staffing: Customers & approvals page

Ninth Staffing feature page. Rate card, approval matrix, roles and skills masters are placeholders in the portal and are not claimed. `feature-pages/staffing-customers/`, `_data/features.ts`, sub route, `products-menu.tsx`, `staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the folder.

### Pending (next commit) — Staffing: two feature pages

Performance & replacements and Dashboard & reports, with popup entries and product-page links. `feature-pages/staffing-replacements/`, `staffing-reports/`, `_data/features.ts`, sub route, `products-menu.tsx`, `staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the two folders.

### Pending (next commit) — Fix Vercel type error

`industry-icons.ts` was missing icons for `projects` and `assets`. Rollback: revert the commit.

### Pending (next commit) — HRMS: buyer questions

A jump bar and four buyer questions after the hero. `product-pages/hrms.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Asset Management: buyer questions and moving steps

Same treatment as Project Management; `project-flow.tsx` now serves both. `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Project Management: buyer questions and moving steps

Adds a jump bar and four buyer questions, makes the four steps light up in turn with a link each, and shows the feature links as buttons. Asset Management is unchanged. `product-pages/project-asset.tsx`, `project-flow.tsx` (new), `messages/*.json`. Rollback: revert the commit and delete project-flow.tsx.

### Pending (next commit) — Staffing: buyer questions and after-day-one story

Adds a jump bar and four buyer questions (rows now shared with Manufacturing in `product-pages/question-rows.tsx`), turns "After day one" into hours-to-payment steps (`staffing-after.tsx`), and shows the feature links as buttons. Also `staffing.tsx`, `manufacturing-erp/problem-board.tsx`, `messages/*.json`. Rollback: revert the commit and delete the two new files.

### Pending (next commit) — Staffing: animated hiring pipeline

A fill runs through the six funnel stages and ticks each one passed; it repeats and waits on mouse hover. `product-pages/staffing-pipeline.tsx` (new), `staffing.tsx`. Rollback: revert the commit and delete staffing-pipeline.tsx.

### Pending (next commit) — HRMS: standalone or integrated, shown as connections

A self-moving diagram of HRMS alone, with Manufacturing ERP and with Staffing, above the plant and office cards. `product-pages/hrms-connect.tsx` (new), `hrms.tsx`, `messages/*.json`. Rollback: revert the commit and delete hrms-connect.tsx.

### Pending (next commit) — HRMS: interactive employee lifecycle

Six clickable stages on one path, with a sample employee record that fills up stage by stage. `product-pages/hrms-lifecycle.tsx` (new), `hrms.tsx`, `messages/*.json`. Rollback: revert the commit and delete hrms-lifecycle.tsx.

### Pending (next commit) — Manufacturing ERP: tighter shop floor section

Shorter steps with links to Route cards and Machine monitoring, a larger picture, and a one-row connection list naming FANUC, MTConnect, I/O module and manual. `product-pages/manufacturing-erp/shop-floor*.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: "What goes wrong today" as four factory questions

Each row shows a question, what happens today and what Synax shows, with a link to the feature page. `product-pages/manufacturing-erp/problem-board.tsx`, `problem-art.tsx` (removed), `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: bigger hero picture

The picture card now matches the drawing's shape, so the empty space at its sides is gone. The text beside it is larger to match. `product-pages/manufacturing-erp/hero.tsx`, `product-pages/erp-hero-visual.tsx` (optional `viewBox` / `y`, other pictures unchanged). Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: feature links inside the module cards

The eight feature-page links moved from one line under the module directory into its six area cards. The cards are also more compact. `product-pages/manufacturing-erp/modules.tsx`. Rollback: revert the commit.

### Pending (next commit) — Route cards page rebuilt

Own layout instead of the feature template: one job walked across four stations (release checks, OK/reject/rework), a rush job saved as planned on a machine, and paper against route card side by side. `feature-pages/erp-route-cards/*` (travel-card, load-check, problem-views removed), `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Sales, purchase & stores page rebuilt

Own layout instead of the feature template: one sample order the visitor carries through, four calls answered from the registers, and what each desk does. `feature-pages/erp-sales/*` (order-lanes, problem-views and receipt-check removed), `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Assets: Returns and History pages, claims restored

Added /products/asset-management/returns and history, built on the portal's HRMS asset register (/hrms/assets), and listed them in the Products menu (7 items). Restored the overview, carousel, card and meta claims removed earlier: that module supports them. `feature-pages/assets/*`, `_data/features.ts`, `_data/products.ts`, route `page.tsx`, `products-menu.tsx`, `project-asset.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Assets: overview copy matched to the portal

Removed claims the portal does not show (return date and condition, history, lost/retired, own asset types, make/model, branch) from the Asset overview page, home carousel, products card and meta text. `messages/*.json`, `_data/products.ts`, `product-pages/project-asset.tsx`. The films are unchanged. Rollback: revert the commit.

### Pending (next commit) — Assets: five feature pages

/products/asset-management/register, asset-details, warranty, assignment, maintenance, built on the portal's asset screens. Products menu lists these five (Returns and History replaced by Maintenance). `feature-pages/assets/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `products-menu.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the folder.

### Pending (next commit) — Projects: interactive feature-page pictures

All eight Project Management hero pictures are interactive visuals built on portal fields, rules and statuses. `feature-pages/projects-*/`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Projects: Contract & schedule and Billing terms feature pages

/products/project-management/contract-schedule and /billing-terms, linked from the Products popup and the project page. Fields, choices, the 15-day renewal rule and its message follow the portal's Add Project form. `feature-pages/projects-contract/*`, `projects-terms/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the two folders.

### Pending (next commit) — Projects: Project setup feature page

/products/project-management/setup, linked from the Products popup and the project page. Fields, messages and statuses follow the portal's Add Project form. `feature-pages/projects-setup/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Projects: Signals feature page

/products/project-management/signals, linked from the Products popup and the project page. Signal names, levels and project flags follow the portal's project analytics screen. `feature-pages/projects-signals/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Projects: Analytics feature page

/products/project-management/analytics, linked from the Products popup and the project page. Earning pace, signals, the six tabs and the outlook cases follow the portal's project analytics screen. `feature-pages/projects-analytics/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Projects: Project billing feature page

/products/project-management/project-billing, linked from the Products popup and the project page. Totals, monthly invoice and received amounts and the outstanding rule follow the portal's billing tracker. `feature-pages/projects-billing/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Projects: Team & hours feature page

/products/project-management/team-hours, linked from the Products popup and the project page. Daily timesheet, leave marks, monthly columns and shift teams follow the portal's project screens; no formula is claimed for extra hours or loss revenue. `feature-pages/projects-team-hours/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Projects: Cost & margin feature page

/products/project-management/cost-margin, linked from the Products popup and the project page. Bands, what-if, thresholds and bench list follow the portal's Project dev cost review. `feature-pages/projects-cost-margin/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/project-asset.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Products popup: two more Project Management features

Added Cost & margin and Team & hours (from the portal's cost review and monthly hours screens). `products-menu.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Staffing: Invoices & payments feature page

/products/staffing-resource-management/invoices-payments, linked from the Products popup and the staffing page. Invoice calculation, payment modes and statuses, aging and revenue reports taken from the portal's screens. `feature-pages/staffing-invoices/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Staffing: Timesheets feature page

/products/staffing-resource-management/timesheets, linked from the Products popup and the staffing page. Work log and timesheet fields, statuses and invoice eligibility taken from the portal's screens. No approval step is shown: the portal has none for timesheets. `feature-pages/staffing-timesheets/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Staffing: Deployments feature page

/products/staffing-resource-management/deployments, linked from the Products popup and the staffing page. Deployment fields, allocation steps, statuses, replacements and the margin report taken from the portal's screens. `feature-pages/staffing-deployments/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Staffing: Offers & onboarding feature page

/products/staffing-resource-management/offers-onboarding, linked from the Products popup and the staffing page. Offer statuses, the two hiring checks, the joining checklist and the approvals queue taken from the portal's screens. `feature-pages/staffing-offers/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Staffing: Candidates feature page

/products/staffing-resource-management/candidates, linked from the Products popup and the staffing page. Stages, allowed moves and interview feedback fields taken from the portal's screens. `feature-pages/staffing-candidates/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Staffing: Requirements feature page

/products/staffing-resource-management/requirements, linked from the Products popup and the staffing page's funnel. Statuses, actions and roles taken from the portal's requirement screens. `feature-pages/staffing-requirements/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `product-pages/staffing.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Dark mode text on green and orange fills

White text on emerald and accent fills was hard to read in dark mode; it is dark there now. Filed documents on Joining & records are slightly darker. `feature-pages/*` (the filled buttons, badges and panels), including `hrms-joining/joining-file.tsx`. Rollback: revert the commit.

### Pending (next commit) — Maintenance & reports feature page

/products/manufacturing-erp/maintenance-reports, linked from the Products popup and the ERP page's module section. Items matched to the portal's maintenance screens and Report Hub before building. `feature-pages/erp-maintenance/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Dark panels stay dark in dark mode

The dark theme turns slate-900 white, which hid text on the Machine monitoring and Rubber weighing pictures. Fixed colours now. `erp-machines/shift-timeline.tsx`, `erp-rubber/weigh-screen.tsx`. Rollback: revert the commit.

### Pending (next commit) — Rubber compounds feature page

/products/manufacturing-erp/rubber-compounds, linked from the Products popup and the ERP page's module section. Items matched to the portal's rubber screens before building. `feature-pages/erp-rubber/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — GST & Tally feature page

/products/manufacturing-erp/gst-tally, linked from the Products popup and the ERP page's module section. Claims checked against the portal. `feature-pages/erp-gst-tally/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Trace starts only from records the portal can search

Inspection and FAIR in the Quality hero are no longer tappable. `feature-pages/erp-quality/trace-chain.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Quality & audit feature page

/products/manufacturing-erp/quality-audit, linked from the Products popup and the ERP page's module section. Claims checked in the portal. `feature-pages/erp-quality/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Payroll page matched to the portal

Four named approvals replaced by Prepared, Sent for approval, Approved, Paid; the employee-list card (experience, Excel export) replaced by the payroll register. `messages/*.json` (FeaturePage.payroll). Rollback: revert the commit.

### Pending (next commit) — ITC-04 data pack on the Customer material page

Seen in the portal under Manufacturing → Customer material. `messages/*.json` (FeaturePage.customerMaterial). Rollback: revert the commit.

### Pending (next commit) — Customer material feature page

/products/manufacturing-erp/customer-material, linked from the Products popup and the ERP page's module section. Also fixes a dead #tally-gst link on the Sales page (now #accounts). `feature-pages/erp-customer-material/*`, `feature-pages/erp-sales/index.tsx`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Own shift length and time per part in the OEE try-it

`feature-pages/erp-machines/oee-check.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Machine monitoring feature page

/products/manufacturing-erp/machine-monitoring, linked from the Products popup and the ERP page's module section. `feature-pages/erp-machines/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Route cards feature page

/products/manufacturing-erp/route-cards, linked from the Products popup and the ERP page's module section. `feature-pages/erp-route-cards/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new folder.

### Pending (next commit) — Payroll wording restored on Attendance

Payroll exists in the portal (Manufacturing → HR → Payroll), so the handover wording is back and the card links to the Payroll page. `messages/*.json`, `hrms-attendance/index.tsx`. Rollback: revert the commit.

### Pending (next commit) — Sales, purchase & stores feature page

First Manufacturing ERP feature page, /products/manufacturing-erp/sales-purchase-stores, linked from the Products popup and the ERP page's module section. `feature-pages/erp-sales/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — HR reports feature page

New page /products/hrms/hr-reports with a dashboard hero and a filterable sample report; linked from the Products popup and the HRMS page. `feature-pages/hrms-reports/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `hrms.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Shifts & policies feature page

New page /products/hrms/shifts-policies with a rule-tester hero and an overtime rule; linked from the Products popup and the HRMS page. `feature-pages/hrms-shifts/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `hrms.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Performance & exit feature page

New page /products/hrms/performance-exit with a clearance-ring hero and a review card; linked from the Products popup and the HRMS page. `feature-pages/hrms-exit/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Self-service hero phone redrawn

The hero phone is drawn as a real handset and sits on the right, with the HR desk on the left. `hrms-self-service/phone-desk.tsx`. Rollback: revert the commit.

### Pending (next commit) — Joining & records feature page

New page /products/hrms/joining-records with a joiner's-file hero and a probation clock; linked from the Products popup and the HRMS page. `feature-pages/hrms-joining/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Self-service feature page

New page /products/hrms/self-service with a phone and HR desk hero; linked from the Products popup and the HRMS page. Built from the portal's menu names: the screens need an employee-linked login to verify. `feature-pages/hrms-self-service/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `hrms.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Attendance wording matched to the portal

Removed leave balances, the week grid, employee leave applications and payroll handover claims; biometric kept at the owner's request. `messages/*.json` (`FeaturePage.attendance`), `hrms-attendance/problem-views.tsx`. Rollback: revert the commit.

### Pending (next commit) — Recruitment wording matched to the portal

No more "one list" or "released and sent"; talent pool described as searchable by skill, name, email or mobile. `messages/*.json` (`FeaturePage.recruitment`). Rollback: revert the commit.

### Pending (next commit) — Payroll feature page

New page /products/hrms/payroll with a locked salary sheet hero; linked from the Products popup and the HRMS page. Confirm the payroll screens with the developer before go-live. `feature-pages/hrms-payroll/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Feature heroes fit one screen

Tighter spacing, and above phone width the picture scales down if it would fall below the fold; Payroll sits side by side from 640px. `feature-pages/shared/fit-screen.tsx`, `spotlight-hero.tsx`, `working-day.tsx`, `before-after.tsx`. Rollback: revert the commit.

### Pending (next commit) — Each feature page has its own hero

Attendance & leave now shows a working day with a draggable clock; Recruitment keeps the before-and-after picture. `feature-pages/shared/feature-page.tsx`, `hrms-attendance/working-day.tsx`, `hrms-recruitment/before-after.tsx` (moved), `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Attendance & leave feature page

New page /products/hrms/attendance-leave on a shared feature-page template (`feature-pages/shared/`), which Recruitment now uses too. Linked from the Products popup and the HRMS page. `hrms-attendance/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Before-and-after hero for the Recruitment page

Light hero with a draggable "Hiring today / With Synax" picture; the clickable hiring board moved to "How it works". `hrms-recruitment/before-after.tsx`, `flow.tsx`, `shared/spotlight-hero.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Interactive hero for the Recruitment page

A navy hero with a hiring board the visitor can work (pick a job, click candidates forward); the steps moved to their own section. `feature-pages/shared/spotlight-hero.tsx`, `hrms-recruitment/hiring-simulator.tsx`, `flow.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Recruitment page in modules

Hero with a six-step strip, jump bar, and separate section files (problems, what is inside, what comes next). Reusable pieces in `feature-pages/shared/`. `feature-pages/hrms-recruitment/*`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Recruitment feature page

New page /products/hrms/recruitment (hiring board, four owner questions with sample screens, six steps), linked from the Products popup and the HRMS page. `feature-pages/hrms-recruitment/*`, `_data/features.ts`, `products/[slug]/[sub]/page.tsx`, `sitemap.ts`, `products-menu.tsx`, `product-pages/hrms.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Two more HRMS features in the Products popup

Shifts and policies, and HR reports; the "HR reports" chip became "Daily work board". `products-menu.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Two more Manufacturing features in the Products popup

Sales, purchase and stores (first) and maintenance and reports (last). `products-menu.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Extras box for HRMS in the Products popup

Fills the space under the HRMS features with four more items and a link to the plant workforce page. `products-menu.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Products popup follows the updated pages

Manufacturing ERP and HRMS features in the header popup now include quality and audit, job-work trace, recruitment, joining and self-service. `products-menu.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — HRMS hero matches the new sections

Hero subtitle, line and picture cards now cover joining and self-service; the "Leave and WFH" card is gone. `product-pages/people-hero-visuals.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — HRMS page: joining, offers and self-service

Lifecycle now has a Joining stage (overtime merged into attendance), wider recruitment, records and exit, and a new employee self-service section. `product-pages/hrms.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Next.js security update to 16.4.6

`next` and `eslint-config-next` 16.4.3 → 16.4.6 (`package.json`, `package-lock.json`). Stop the dev server, run `npm install`, start it again. Rollback: revert the commit and run `npm install`.

### Pending (next commit) — Product and industry page warning

`instant = false` on the product, ERP sub-page and solution routes, which are all prerendered. Files: the three `page.tsx` under `app/[locale]/products/[slug]` and `solutions/[slug]`. Rollback: revert the commit.

### Pending (next commit) — Quality steps readable in dark mode

The highlighted step had a pale background in dark mode; added dark values for the two violet tints. `app/globals.css`. Rollback: revert the commit.

### Pending (next commit) — Six more modules and an HRMS line

"What is inside" on the Manufacturing ERP page lists six more portal screens and links attendance and payroll to HRMS. `manufacturing-erp/modules.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Quality picture is now a flow

Checks to dispatch, with the rejected path to NCR and CAPA. `manufacturing-erp/quality-art.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Quality and audit section

New section between customer material and modules: a part's file beside five checks. `manufacturing-erp/quality.tsx`, `quality-board.tsx`, `quality-art.tsx` (new), `index.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Three more cards: start checks, skill matrix, AS9100D map

"Also built in" on the Manufacturing ERP page goes from six to nine cards, from screens seen in the portal. `manufacturing-erp/more.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Hero tabs without a label

The "Looking for" label is removed; the two industry tabs stay above the buttons. `manufacturing-erp/hero.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Hero tabs moved above the buttons

"Looking for" tabs sit above the demo and overview buttons; the small line above the headline is back. `manufacturing-erp/hero.tsx`. Rollback: revert the commit.

### Pending (next commit) — Hero tabs say "Looking for"

The Manufacturing ERP hero label changes from "Built for" to "Looking for". `manufacturing-erp/hero.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Built for links in the Manufacturing ERP hero

The line above the headline is now "Built for" with links to the industry pages, listed in `ERP_SUPPORTS` (`_data/products.ts`). `manufacturing-erp/hero.tsx`. Rollback: revert the commit.

### Pending (next commit) — Smaller section pictures

The four Manufacturing ERP section pictures are 480px wide at most on desktop, text gets the rest. `manufacturing-erp/*-art.tsx`, `*-board.tsx`. Rollback: revert the commit.

### Pending (next commit) — Tally and GST section: picture left, parts right

One invoice drawn going to Tally, IRN and e-way bill, beside the three parts. `manufacturing-erp/tally-gst-art.tsx`, `tally-gst-board.tsx` (new), `tally-gst.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Customer material section: steps beside a live picture

The five steps on the left, a drawing with a falling balance on the right. `manufacturing-erp/customer-material-art.tsx`, `customer-material-board.tsx` (new), `customer-material.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Shop floor section: picture left, steps right

A live drawing (load chart, operator, machine board) beside Plan, Run, Watch. `manufacturing-erp/shop-floor-art.tsx`, `shop-floor-board.tsx` (new), `shop-floor.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new files.

### Pending (next commit) — Problems section: list beside a live picture

Problems on the left, picture on the right; each problem lights up its station. `manufacturing-erp/problem-board.tsx` (new, replaces `problem-cards.tsx`), `problem-art.tsx`, `problems.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Picture for "What goes wrong today"

A drawn scene of the desk before an audit, above the four problem cards. `manufacturing-erp/problem-art.tsx` (new), `problems.tsx`, `messages/*.json`. Rollback: revert the commit and delete the new file.

### Pending (next commit) — Manufacturing ERP page more interactive

Larger hero headline with underline, a highlight that walks the part passport, tickable problem cards with a demo button, hover lift on cards. `manufacturing-erp/hero.tsx`, `passport.tsx` (new), `problems.tsx`, `problem-cards.tsx` (new), `more.tsx`, `messages/*.json`. Rollback: revert the commit and delete the two new files.

### Pending (next commit) — Faint green labels in dark mode

Step badges under customer material and the Products popup "Built for" heading were dark text on a dark tint. `manufacturing-erp/customer-material.tsx`, `products-menu.tsx`. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP hero matches the other pages

Two-colour headline, one-line promise and three ticked points, as on HRMS. `manufacturing-erp/hero.tsx`, `messages/*.json`. Rollback: revert the commit.

### Pending (next commit) — Built for stands out in the Products popup

The Manufacturing ERP "Built for" links are now solid green buttons in a tinted box. `products-menu.tsx`. Rollback: revert the commit.

### Pending (next commit) — Project Management: Watch overview film, "The Contract That Ended on Friday"

The Project Management page (`/products/project-management`) gets a Watch overview button and a 2 min 10 s 2.5D dialogue film, which also plays in its Products popup card: a team is locked out of a metro depot because its contract ended and nobody was warned; with Synax the signal comes thirty days early. Claims from the page only; demo data, no names. `project-asset.tsx` (both products now show the button), `tours.ts` (`projectFilmTour`), `products-menu.tsx` (`FILM`, `THUMB`), `tools/project-crisis-video/` (new source), `public/videos/project-ended-friday.mp4` with its poster and thumbnail, `tools/voice-kit/LICENSES.md`; `project-management-thumb.webp` is no longer used. Rollback: revert the commit.

### Pending (next commit) — Asset Management film in the Products popup

The Asset Management card plays its film muted like the other products, and a click opens the full player. `products-menu.tsx` (`FILM`, `THUMB`), new `public/videos/asset-who-has-it-thumb.webp`; `asset-management-thumb.webp` is no longer used. Rollback: revert the commit.

### Pending (next commit) — Asset Management: Watch overview film, "Who Has the Laptop?"

The Asset Management page (`/products/asset-management`) gets a Watch overview button and a 2 min 8 s 2.5D dialogue film: a laptop dies an hour before a flight, the company owns sixty and nobody can find one; the storeroom puts itself right, and one laptop passes from desk to desk with its record growing. Claims from the page only; demo data, no names. `project-asset.tsx` (button for products with `film`), `tours.ts` (`assetFilmTour`), `tools/asset-crisis-video/` (new source), `public/videos/asset-who-has-it.mp4` and its poster, `tools/voice-kit/LICENSES.md`. Rollback: revert the commit.

### Pending (next commit) — Films play inside the Products popup

Pointing at Manufacturing ERP, HRMS or Staffing plays its film muted in the card; a click on the card opens the full player. `products-menu.tsx`, `messages/*.json` (Nav.menu.sound). Rollback: revert the commit.

### Pending (next commit) — Products popup icons in dark mode

Manufacturing ERP and Project Management icon tiles keep their deeper colour in dark mode (the theme lightens emerald-600 and violet-600, hiding the white icon). `products-menu.tsx`. Rollback: revert the commit.

### Pending (next commit) — Project and Asset pictures in the Products popup

Drawn thumbnails (sample data, no play button as there is no film). New `public/videos/project-management-thumb.webp`, `asset-management-thumb.webp`; `products-menu.tsx`. Rollback: revert the commit and delete the images.

### Pending (next commit) — HRMS and Staffing film thumbnails

Frames of their own films on the Products popup video cards. New `public/videos/hrms-payday-shift-thumb.webp`, `staffing-monday-golive-thumb.webp`; `products-menu.tsx`. Rollback: revert the commit and delete the images.

### Pending (next commit) — Film thumbnail in the Products popup

The Manufacturing ERP video card now shows a frame of the film itself. New `public/videos/manufacturing-crisis-4-thumb.webp`; `products-menu.tsx`. Rollback: revert the commit and delete the image.

### Pending (next commit) — No free offer in the search description

Removed "Free for SMEs under 50 employees" from the default page description. `app/[locale]/layout.tsx`. Rollback: revert the commit.

### Pending (next commit) — Home page check

Search description lists five products; the Asset Management card is built for Plant Workforce as well as IT Services. `app/[locale]/layout.tsx`, `home-products.tsx`. Rollback: revert the commit.

### Pending (next commit) — New portal features on the site

From the portal as deployed on 25 December 2026: a "More built in" section on Manufacturing ERP (reports, maintenance, cost of poor quality, complaints and 8D, job-work ageing alerts, AI answers from live data), Google Workspace and Microsoft 365 add-ons on the home page, and the seventh Synax agent (maintenance watch) on the AI page. New `manufacturing-erp/more.tsx`; `index.tsx`, `home-integrations.tsx`, `ai-bi.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit and delete `more.tsx`.

### Pending (next commit) — Asset Management follows the HRMS screens

Page, hero drawing, Products popup, home card and product texts now describe the portal's HRMS → Asset Management: own asset types with codes, assign and return with condition, lost assignments, status, history. Project link, accessories and fixed five types removed. `project-asset.tsx`, `products-menu.tsx`, `_data/products.ts`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Asset history and return

The portal's HRMS Asset Management has asset history, return and closing a lost assignment: the Asset page's fourth card, a new FAQ and the sixth Products-popup feature now say so. `project-asset.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Project and Asset page fixes

Own onboarding answer on each page (the shared one is about plants), shorter Project heading, plain team card in the drawing, and the two products listed after Staffing in the demo form. `project-asset.tsx`, `_data/products.ts`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Dark-mode navy names and AI heading

Navy product names (HRMS, Project Management) were faint on dark backgrounds: `route-tone.ts` now uses the theme-aware `text-brand`. The /products AI band no longer says "every product". `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Why Synax and Services say five products

Workspace card and pricing button on Why Synax, the link under the Services coverage table and the /products meta description. `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Home page shows five products

Product cards now include Project Management and Asset Management (3 + 2 centred on wide screens); the hero's Projects card is now the Project Management product; hero, cards, USP, home FAQ and chat answer text say five, with AI claimed only for ERP, HRMS and Staffing. `home-products.tsx`, `home-hero.tsx`, `_data/live.ts`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — New products: Project Management and Asset Management

Pages /products/project-management and /products/asset-management (own hero drawing, four-step flow, what you see, works with, FAQ, demo band), added to the Products popup, phone menu, footer, /products and the sitemap. No overview films and no AI block on them yet. New `product-pages/project-asset.tsx`, `project-asset-visuals.tsx`; `_data/products.ts`, `products-menu.tsx`, `site-nav.tsx`, `shared.tsx`, `site-page.tsx`, the products pages, `messages/{en,fr,de}.json`. Rollback: revert the commit and delete the two new files.

### Pending (next commit) — Header: wide Services popup

Desktop Services menu matches the Products popup: services on the left; for the one pointed at, the problem, the modules to start with and to add, and its page; then See all services, Contact us and demo. Phone menu unchanged. New `solutions-menu.tsx`; `site-nav.tsx`. Rollback: revert the commit and delete `solutions-menu.tsx`.

### Pending (next commit) — Products popup: exact claims and right videos

Machine data is described as coming from connected CNC machines, e-invoicing as through your GST provider; each product's video card now opens that product's film. `products-menu.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Header: wide Products popup

Desktop Products menu is now a popup: the three products, six key features of the one pointed at, an overview video card and a bar of next steps. Phone menu unchanged. New `products-menu.tsx`; `site-nav.tsx`, `messages/{en,fr,de}.json` (`Nav.menu`). Rollback: revert the commit and delete `products-menu.tsx`.

### Pending (next commit) — Services page: four fixes

No sideways scroll on phones (coverage table wrapper is `relative`), free-plan question removed, and the repeated "service pages" cards and module directory removed. `app/[locale]/solutions/page.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Plant Workforce page: six fixes

Demo button in the hero, no stat counts, no repeated product cards, no free-plan question (onboarding added), no IT Services card, and no "HRMS compliance" module tag. `industry-heroes.tsx`, `_data/{industries,products}.ts`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — IT Services page: four fixes

Demo button in the hero, no stat counts, no repeated product cards, two more questions. `industry-heroes.tsx`, `industry-page-premium.tsx`, `_data/industries.ts` (`staffingQuestions`). Rollback: revert the commit.

### Pending (next commit) — Industrial Machinery page: four fixes

No stat counts, no repeated product cards, manufacturing-only "Other industries", and three more questions (separate MES, Tally, onboarding). `_data/industries.ts` (`hideProducts`), `industry-page-premium.tsx`. Rollback: revert the commit.

### Pending (next commit) — Oil & Gas page: four fixes

Demo button in the hero; the big "6 steps" number and the "6 Flow steps" count removed; manufacturing-only "Other industries"; two more questions. `industry-heroes.tsx`, `_data/industries.ts`. Rollback: revert the commit.

### Pending (next commit) — Aerospace page: five fixes

Demo button in the hero (also on Industrial Machinery, which shares the layout), step labels wrap instead of being cut, no "6 Flow steps" count, manufacturing-only "Other industries", and two questions (separate MES, customer material). `industry-heroes.tsx`, `industry-page-premium.tsx`, `_data/industries.ts` (`erpQuestions`). Rollback: revert the commit.

### Pending (next commit) — Products page wording

Plainer card lines, "Precision and rubber manufacturing" label, one more point on the HRMS and Staffing cards, and "Hire to payroll" / "Requirement to invoice" in the hero picture. `app/[locale]/products/page.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Staffing page: remove repetition

Removed "Approvals and an audit trail", the module list, "Where ... is used" and the free-plan question; hero subtitle now "Hire, place and bill from one record". `product-pages/staffing.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Rubber page: mixing, traceability and FAQ

Adds "Mix it right every time", "From a failed part back to its ingredients" and three questions (ITC-04, customer material, Tally). New `rubber-extras.tsx`; `industry-page-premium.tsx`, `_data/industries.ts` (`rubberExtras`), `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Precision page: machines, quality and FAQ

Adds "Will it work with your machines?" (three ways to connect), "Quality your customer can audit" (FAIR, COC, NCR/CAPA, calibration, stage buy-offs) and two questions (separate MES, Tally). New `precision-extras.tsx`; `industry-page-premium.tsx`, `_data/industries.ts` (`machiningExtras`), `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — WhatsApp in "Works with what you use"

A seventh card, "WhatsApp: Get notifications on WhatsApp", on the home page. `home-integrations.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — HRMS page: five fixes

No free-plan question; "Payroll day" ends at "Payroll approved and locked" (four steps); "Where HRMS is used" removed; hero subtitle "Attendance, leave and payroll in one place"; no "HRMS compliance" tag. `product-pages/hrms.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Rubber page: four fixes

On `/products/manufacturing-erp/rubber-manufacturing`: no "6 Flow steps" count, only the four manufacturing industries under "Other industries", shorter "Built for" line and "Mould & route card" step. `_data/industries.ts`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — no client list on the Industrial Machinery page

The "Running on Synax" company names are removed from `/solutions/industrial-machinery-equipment` (and its "Proof" tab). `_data/industries.ts`. Rollback: revert the commit.

### Pending (next commit) — trusted clients on the home page only

"Our trusted clients" is removed from the product pages and the Precision page (supersedes that part of the two entries below). `product-pages/shared.tsx`, `industry-page-premium.tsx`, `_data/industries.ts`, `home-clients.tsx`, `landingpage.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Precision page: five fixes

On `/products/manufacturing-erp/precision-components`: no "6 Flow steps" count, no free-plan question, only the four manufacturing industries under "Other industries", the "Our trusted clients" section added, and "RI unit" replaced with "reserved for the job". `_data/{industries,live}.ts` (new `otherSlugs`, `showClients`, `hideStats`), `industry-page-premium.tsx`, `industry-heroes.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — product page FAQ intro

The shared line under the FAQ title now reads "What businesses ask before they start." (was "Answers from the portal, and a few written for this product."). `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP FAQ intro

The line under the FAQ title now reads "What manufacturers ask before they start." on this page; other product pages keep the shared line. `product-pages/shared.tsx` (new `faqLead`), `manufacturing-erp/closing.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP page: five fixes

The "Is Synax free" question is removed from this page's FAQ; product pages show the same "Our trusted clients" section as the home page (new `home-clients.tsx`, replaces "Running on Synax"); plainer job-work wording; the AI box no longer repeats itself (all product pages); on phones each module list opens on a tap. `home-clients.tsx`, `landingpage.tsx`, `product-pages/shared.tsx`, `manufacturing-erp/{closing,modules}.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Home on phones: text cut off at the right edge

The Manufacturing ERP text in "Why businesses choose Synax" and the industry details in "Made for the way your business works" were wider than a phone screen and cut off; both columns are now limited to the screen width. `home-usp.tsx`, `home-sectors.tsx`. Rollback: revert the commit.

### Pending (next commit) — Home: row numbers removed from "Why businesses choose Synax"

The 1, 2, 3 circles are gone; the dashed line down the middle stays as the divider. `home-usp.tsx`. Rollback: revert the commit.

### Pending (next commit) — Home product cards: smaller

Narrower row with tighter padding, smaller icon, headings and list text. `home-products.tsx`. Rollback: revert the commit.

### Pending (next commit) — Home product cards: plainer labels and points

The three cards have new one-line summaries and five new points each, written as what the owner gets, and one matching label, "Covers: …", in place of "Production Flow / Payroll Flow / Product Focus". `messages/{en,fr,de}.json` (`Carousel.items`). Rollback: revert the commit.

### Pending (next commit) — Home page: small wording and label fixes

The AI chat is labelled "Illustration" and asks "What is still open today?"; product cards lose their mismatched corner tags, and the three jump buttons show only where the cards slide; industries lead reads "Markets we build for."; the security card says "its own separate workspace" instead of "tenant" (also on the Security page). `home-products.tsx`, `landingpage.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Home Staffing picture: clearer wording

Step 5 reads "1 of 2 deployed", the floating card "No need to start again", and the badge on the Staffing and HRMS pictures is "Illustration" (was "Sample data"). `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — How we compare: visitors tick their own problems

The jobs in "Today, with spreadsheets" can be tapped; the matching Synax row ticks and lights up (on phones the answer also shows under the job), a line counts the picks, and "Show me these in a free demo" opens the demo form with the picked jobs written in the message. Replaces the automatic step animation. `home-comparison.tsx`, `demo-provider.tsx` (`openDemo(product, note)`), `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — Home: "AI powered" tag on all three product screens

The Manufacturing ERP and Staffing screens now carry the same tag as HRMS. `home-usp.tsx`, `messages/{en,fr,de}.json` (`Usp.aiTag`). Rollback: revert the commit.

### Pending (next commit) — Home HRMS picture: "AI powered" tag and leave in the steps

The HRMS screen in "Why businesses choose Synax" now carries an "AI powered" tag in its title bar, and step 2 reads "Leave and overtime approved" (was "Overtime approved"). The row numbers 1 to 3 now sit above each row, not on top of the pictures, where they hid step text. `home-usp.tsx`, `messages/{en,fr,de}.json`. Rollback: revert the commit.

### Pending (next commit) — How we compare: Synax column ticks off like the Staffing steps

In "With Synax" each job has a numbered circle joined by a line; once the list is in view they turn into orange ticks one by one (1.1 s each), hold, and start again, the same rhythm as the step list in "Why businesses choose Synax". With reduced motion all are ticked. `home-comparison.tsx`. Rollback: revert the commit.

### Pending (next commit) — Home page shorter on phones

Below 640px only: the first section keeps the machine screen but drops its floating cards, the HRMS and Staffing pictures and the AI band's three examples; the AI section shows card titles without descriptions; comparison rows are tighter without icons; security cards sit two in a row. Tablet and desktop are unchanged. `home-usp.tsx`, `landingpage.tsx`, `home-comparison.tsx`. Rollback: revert the commit.

### Pending (next commit) — Home hero on phones: headline and demo button first

Below desktop width the headline, lead line and buttons now come before the dashboard picture, and the six cards sit two in a row on narrow phones. Desktop is unchanged. `home-hero.tsx`. Rollback: revert the commit.

### Pending (next commit) — Home page: AI section before the trusted clients

Order: hero, "Why businesses choose Synax", "How we compare", product cards, AI demo, trusted clients, industries, integrations, security, FAQ, demo call. `landingpage.tsx`. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: trusted clients after the product cards

Order: hero, "Why businesses choose Synax", "How we compare", product cards, trusted clients, industries, AI demo, integrations, security, FAQ, demo call. `landingpage.tsx`. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: "Why businesses choose Synax" and "How we compare" straight after the hero

The order now starts hero, the three products ("Why businesses choose Synax"), the spreadsheets comparison, then trusted clients, product cards and the rest as before. `landingpage.tsx`. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: sections reordered

Order is now: hero, trusted clients, spreadsheets vs Synax, the three products with the AI band, product cards, industries, AI chat demo, integrations, security, FAQ, demo call, so trust and the problem come before the product detail. `landingpage.tsx`; no section changed. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home comparison: rows level across the two panels

From tablet width the two panels share the same row heights (CSS subgrid), so each job sits level on both sides even when one line wraps. `home-comparison.tsx`. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home comparison: two tall panels with icons

The two columns are now two panels: "Today, with spreadsheets" (muted, dashed border, crosses) and "With Synax" (navy, lifted, orange ticks), each job with its own icon; stacked on phones. Same words. `home-comparison.tsx`. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home comparison: two columns, spreadsheets against Synax

"How we compare" no longer sets Synax against "legacy ERP suites" and "point tools" (implementation-time bars, five cards, footnote). It is now six daily jobs in two columns, "Today, with spreadsheets" and "With Synax", then the Senwell Group box. `home-comparison.tsx` rewritten; messages `Comparison.today`, `.withSynax`, `.rows`, `.lead` (English; fr/de hold the English, listed in `internationalisation.md`). The old `Comparison.timeline` messages are unused; `_data/benchmark.ts` stays for /why-synax. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home client list: headed "Our trusted clients"

The heading over the four logos is now "Our trusted clients" (was "We run our own businesses on it"); the line under it still says they are Senwell Group and ecosystem companies. Messages `Home.clients` (English; fr/de hold the English). Rollback: revert the commit.

### Pending (next commit) — Home "Who uses Synax": Exxon Info added back

The list shows four again, with Exxon Info (exxoninfo.com) second, as before it was removed; asked for explicitly. `landingpage.tsx`. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home product cards: calmer colours, five points and industries on every card

The coloured heads are gone: all three cards share a quiet light head with a thin coloured bar. Each card now has five points (new b5 for all three) and a "Built for" row: Precision and Rubber for Manufacturing ERP; Plant Workforce & HR and IT Services for HRMS; IT Services for Staffing (the industry pages the site has for them). `home-products.tsx`, messages `Carousel.items.<product>.b5` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: bolder product cards

The three "Our products" cards have a coloured head (green, navy, orange) with a large faded icon, the product name, one question the product answers ("Where is your customer's material right now?" and so on) and its flow; below, the four points with tick badges, the Precision and Rubber links as pills, and "Schedule a Free Demo" beside "Explore". Cards lift on hover. `home-products.tsx`, messages `Carousel.items.<product>.hook` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: section labels and headings in plainer, warmer words

Jargon headings ("What sets Synax apart (USP)", "Built in, not bolted on", "Market-Ready Platforms", "Sector & Challenge Alignment", "Market Benchmark", "Ecosystem Companies") rewritten in a buyer's words, and the AI section no longer claims to understand "your entire enterprise". Messages `Usp`, `Carousel`, `Sectors`, `Comparison`, `Home.ai`/`.clients`/`.security`/`.cta`/`.faq` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: a "works with" row

After the product tabs, six small cards: Tally, GST e-invoice and e-way bill (ClearTax or Masters India), CNC machines (OEM or open FOCAS), biometric devices, Microsoft 365 and Google Gemini; all already named on the site or in the legal pages. New `home-integrations.tsx`, `landingpage.tsx`, messages `Home.integrations` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: a short FAQ before the demo call

Five questions above the closing band (small business, time to start, Tally and GST, where data is stored, who helps), answered from wording already on the site (FAQ answers, Privacy Policy, Terms). `landingpage.tsx`, messages `Home.faq` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Plant Workforce page: clearer, warmer headings and labels

The page's own words on `/solutions/plant-workforce-hcm` rewritten in plain HR language: label "Plant Workforce & HR", headline "HRMS for factories that run in shifts", lead, "Built for", the four problems, the flow heading "From joining day to payday" and its five step cards. Section headings shared with the other service pages are unchanged. Messages `Industries.plant-workforce-hcm` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — HRMS lifecycle cards: standard HR labels and plainer text

The six lifecycle cards on `/products/hrms` are now titled Recruitment, Employee records, Attendance and leave, Overtime approval, Payroll, Performance and exit (they replaced "Welcome them", "Know them" and the like), with shorter, plainer descriptions of the same features; the section label is "Employee lifecycle". Messages `ProductPage.hrms.lifecycle` (English; fr/de hold the English). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — HRMS page: headings and labels written for the people it serves; errors fixed

- Eyebrow, hero headline ("Payday without the panic"), promise and three points, lifecycle heading and its six stage names, payroll month, and the floor/office section rewritten in plain, human wording. No new features are claimed.
- Removed the retired "Work & Delivery" from the text, the parts-and-BOMs onboarding answer (now an HRMS answer) and the second Plant Workforce link in the related cards.
- `product-pages/hrms.tsx`, messages `ProductPage.hrms` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Hero pictures: a small "Illustration" note instead of the "Sample data" pill

All drawn hero pictures now carry a small grey "Illustration" at the bottom left in place of the white "Sample data" pill (`HeroSample` in `erp-hero-visual.tsx`; the `sample` messages of those pictures). The word is the same in English and French; German is "Illustration" too. Rollback: revert the commit.

### Pending (next commit) — Staffing hero: a live video interview instead of the candidate ring

The centre of the `/products/staffing-resource-management` hero picture is now a laptop running a candidate interview: recording dot and clock, the candidate on camera, interviewer tile, sound bars, an "Offer approved" tag from the offer stage, and a six-step bar that moves through Requirement to Timesheets. Record cards unchanged. `people-hero-visuals.tsx`, messages `ProductPage.staffing.hero.call` and `.alt` (English; fr/de hold the English, listed in `internationalisation.md`). Checked as a still frame only. Rollback: revert the commit.

### Pending (next commit) — HRMS hero: a working attendance terminal instead of the ID badge

The centre of the `/products/hrms` hero picture is now a biometric attendance terminal: punch screen that steps through sample employees and times, "Present" bar, fingerprint reader with a scan line, and an ID card moving in to tap it. The six cards are unchanged. `people-hero-visuals.tsx`, `globals.css` (`synax-hr-*`, off for reduced motion), messages `ProductPage.hrms.hero.terminal` and `.alt` (English; fr/de hold the English, listed in `internationalisation.md`). Checked as a still frame only. Rollback: revert the commit.

### Pending (next commit) — Rubber Manufacturing hero: the press redrawn to match the other two machines

The moulding press on `/products/manufacturing-erp/rubber-manufacturing` now has an enamel head and base, shaded steel ram, columns and platens, a light-curtain guard, a three-lamp stack light, finished seals visible in the mould when it opens, heat rising, and a control panel with 170 °C and a cure timer counting down. Record cards unchanged. `product-pages/rubber-hero-visual.tsx`, `globals.css` (press travels 15px, new `synax-mould-heat`; off for reduced motion). Checked as a still frame only. Rollback: revert the commit.

### Pending (next commit) — Precision Components hero: a lifelike CNC turning centre

The drawn shaft on `/products/manufacturing-erp/precision-components` is now shown inside a CNC turning centre, in the same style as the Manufacturing ERP machine but a different machine: enamel cabinet, door window, chuck and jaws, shaft held by a tailstock, tool travelling with coolant, chips and spark, stack light, control panel with a live read-out, and the "Ø 24 h7 / In tolerance" plate under the window. Record cards unchanged. `product-pages/precision-hero-visual.tsx`; no new messages or CSS. Checked as a still frame only; motion not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP hero: a lifelike, working CNC machine

The drawn machine on `/products/manufacturing-erp` is redrawn as a vertical machining centre: light enamel cabinet with depth, door window with glass reflections, spindle head travelling along the cut with a turning tool, coolant, flying chips and a spark, vise and part on a slotted table, chip tray, three-lamp stack light, and a control pendant whose position, count and progress update. The six record cards are unchanged. `product-pages/erp-hero-visual.tsx`, `globals.css` (`synax-vmc-*`; all motion off for reduced motion). Checked as a rendered still frame only; motion not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: headings written from the owner's day

Eight headings and one intro line on `/products/manufacturing-erp` rewritten so a business owner recognises their own week: problems ("The audit is on Monday. Where is the file?"), shop floor, customer material, modules, demo band, Tally & GST and industries. The text under them is unchanged and no new claim is made. Four were then made clearer: "Made for factories like yours", "Your accountant keeps Tally. GST invoices come from Synax.", "Quotation to dispatch, without typing anything twice" and "Know where every customer's material is". Messages `ProductPage.precision.*.title` and `.problems.lead` (English; fr/de now hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: demo call halfway down, support question in the FAQ

After the module section there is now a short band with "Schedule a Free Demo" (new `manufacturing-erp/demo-call.tsx`). The FAQ gains "Who helps us if something goes wrong?", answered from the Terms (in-app help desk and email). Messages `ProductPage.precision.demoCall` and `.faq.q8` / `.a8` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: "What goes wrong today" section, features reordered

A new section under the hero lists four problems, reusing the Precision and Rubber pages' own words (material tracked on the side, counts keyed by hand, mix weights written by hand, dispatch paperwork at the end). Page order is now: hero, problems, shop floor, customer material, modules, Tally & GST, industries, closing; the section links follow, with "The problem" first. The module section lost its white band so two white bands don't touch. New `manufacturing-erp/problems.tsx`; messages `ProductPage.precision.problems` and `.jump.problems` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP page split into one file per section

`product-pages/manufacturing-erp.tsx` (one 324-line file) is now the folder `product-pages/manufacturing-erp/`: `index.tsx` (page order and section links), `hero.tsx`, `customer-material.tsx`, `shop-floor.tsx`, `tally-gst.tsx`, `modules.tsx`, `industries.tsx`, `closing.tsx`. Each section keeps its own icons and lists. No change on screen: the rendered `<main>` HTML is identical before and after (compared on the dev server). Rollback: revert the commit.

### Pending (next commit) — Part passport: seven steps, with inspection, and a rubber line

The passport on `/products/manufacturing-erp` went from the machine straight to the COC. It now has seven steps: an Inspection step (final check and FAIR, rejections recorded) before the COC; "Material lot" says it is checked at receipt; the last step is "Invoice and dispatch" with the challan. (A line about rubber parts was added under it and then removed as not needed.) `product-pages/manufacturing-erp.tsx`, messages `ProductPage.precision.passport` (English; fr/de hold the English for p2, p5 and p7, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP page: demo button in the hero, rubber in the wording, section links, data FAQ

- The hero now has "Schedule a Free Demo" beside "Watch overview" (`HeroCopy` gets `demoProduct`).
- Eyebrow and lead name rubber moulding too ("Precision & rubber manufacturing ERP", "Built for precision machine shops and rubber moulders…").
- A sticky row of section links under the hero: Customer material, Shop floor, Tally & GST, Modules, Industries, FAQ.
- Page title and search description: "Manufacturing ERP for Precision and Rubber Manufacturers".
- New FAQ "Where is our data stored, and who can see it?", answered from the Privacy Policy (Google Cloud, Mumbai; isolated workspace; roles; the company owns its data).
- Files: `product-pages/shared.tsx`, `product-pages/manufacturing-erp.tsx`, messages `ProductPage.precision.eyebrow`, `.lead`, `.jump`, `.faq.q7`/`.a7`, `ProductMeta.precision` (English; fr/de hold the English, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home hero: a line saying what Synax is

Under the headline: "Manufacturing ERP, HRMS and Staffing in one workspace, from the machine to the GST invoice." A "Free for SMEs" line under the buttons was added too and then removed as asked. The dashboard is drawn a little smaller on large screens (36vh cap, was 37.6vh) so the hero still fits the first screen. `home-hero.tsx`, message `Hero.lead` (English; fr/de copied, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home hero: six cards, three products and three features

The hero dashboard again has six cards, three on each side: the three products (solid border, bold) and three features, lighter with a dashed border and a "Part of …" line: Shop floor & machines (Manufacturing ERP), Projects & timesheets (Staffing), AI that proposes (all three). They use the six spots the dashboard picture was drawn for. The headline names the product of the active card (the AI card shows its own name); the screen-reader headline lists the three products only. `home-hero.tsx`, messages `Hero.features` (English; fr/de copied, listed in `internationalisation.md`). Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: three products in the hero and search text; unsupported claims removed

- The home hero showed six product cards (and named six in the screen-reader headline). It now shows the three products: Manufacturing ERP, HRMS, Staffing & Resource Management; cards repositioned (one left, two right) and in a row of three below `lg` (`home-hero.tsx`).
- Page title, search description and share image now name the three products ("Manufacturing ERP, HRMS and Staffing Software"), instead of the precision-only title and a description listing retired products (`app/[locale]/layout.tsx`, `opengraph-image.png` text redrawn, `opengraph-image.alt.txt`).
- Claims removed or reworded: "Monthly Payroll Run Speed < 60 Sec" is now "Payroll Flow: Checked to Posted"; "Why Industry Leaders Migrate to Synax" is now "How Synax Compares with the Usual Alternatives"; the AI section no longer mentions skill certifications or remaining tool life (`Carousel.items.hrms`, `Comparison.title`, `Home.ai.cards`; fr/de hold the English, listed in `internationalisation.md`).
- Checks: `check-messages` consistent; home returns 200 in en, fr, de. Hero card positions not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Industrial Machinery hero: a full drawn background with turning gears

The hero of `/solutions/industrial-machinery-equipment` (a blueprint poster image with a six-step line) is now a full-background scene like the Aerospace one, with the same layout (headline and buttons on the left over a navy fade, orange corner brackets, the glass bar of the six steps along the bottom; `FlightDeckHero` in `industry-heroes.tsx` now takes `scene="aero" | "machinery"`). The background is drawn in code (new `_components/machine-scene.tsx`): a dusk sky with a faint blueprint grid and a furnace glow, a train of three meshing gears on the right (a big blue one with 24 teeth turning clockwise, a 14-tooth orange one and an 18-tooth blue one turning the other way, each at the speed its tooth count asks for so the teeth keep meshing and every loop is seamless), a factory skyline of sawtooth-roofed sheds along the bottom with two chimneys, smoke drifting up from them, sparks rising from the glow and windows that flicker. In front of the skyline, on the right, a shop floor was added (asked for after the first look): a conveyor with crates travelling along it, a robot arm (shoulder and elbow swinging) over it, and a CNC machining centre with a moving spindle, a screen and a status light, standing on the floor. Motion in `globals.css` ("Machinery scene"), all off for reduced motion (the arm then rests in a middle pose). A card picture with two gears was built first and removed again (its component, CSS and messages are gone). `Industries.industrial-machinery-equipment.heroAlt` is the new picture description (English; fr/de copied, listed in `internationalisation.md`). The old poster image `industry-machinery.webp` is no longer used. Checks: rendered the scene and checked the gears mesh; `check-messages` 2,379 keys consistent; page returns 200. Motion not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Products page: the three Explore buttons are the same size

The third product card's button said "Explore Staffing & Resource Management", which wrapped to two lines and made the button taller and out of line with the other two. The buttons now use short names ("Explore Manufacturing ERP", "Explore HRMS", "Explore Staffing"; new `ProductsPage.shortNames`, English, fr/de copied, listed in `internationalisation.md`) and cannot wrap (`products/page.tsx`). Rollback: revert the commit.

### Pending (next commit) — Products page: a fuller hero with a drawn picture

The hero of `/products` was a centred tag, a headline, one paragraph and one button. It is now two columns like the other pages: eyebrow, "Three products." in navy over "One platform." in orange, the lead, three ticked points (the three products; one record, shared people and approvals; AI built into each, powered by Google Gemini, proposing only), and "Schedule a Free Demo" and "Watch overview" side by side, with a breadcrumb, the starry sky backdrop and the screen-high frame of the product pages. On the right a new drawn picture (`product-pages/products-hero-visual.tsx`): a hub called Synax joined to its three products (Manufacturing ERP, Staffing & Resource Management, HRMS) by lines along which orange pulses travel, inside the turning orange ring, with six cards (Manufacturing ERP "Machine to invoice", the AI "3 to approve" ticking 1 to 4, HRMS "Hire to payslip", Staffing "Need to invoice", "One record / Shared people", "Built for / Plants and teams"). Files: `products/page.tsx`, the new component, `globals.css` ("Products hero picture"), messages `ProductsPage.hero` and `ProductsPage.visual` (English; fr/de copied, listed in `internationalisation.md`). The product cards below the hero are unchanged. Checks: rendered the picture and fixed the live card text; `check-messages` 2,376 keys consistent; page returns 200. Motion not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — IT Services page: no repeated modules, no manufacturing cards

On `/solutions/it-services-staffing` the three module cards (Requirements & Candidates; Onboarding & Deployment; Time & Billing) restated the six flow steps one for one, and five of the six "Other industries" cards were manufacturing industries. Now: the six flow cards carry their modules as chips (Customer requirements, SOWs; Candidate management, Interviews; Offers & approvals, Onboarding; Deployments, Replacements; Timesheets & work logs, Development costs; Project billing tracker, Budget planner, Invoices & payments), which hides the module section by the same rule as the other service pages; and the "Other industries" section (with its jump-bar entry) is left out for this page through a new `hideOthers` flag on the page data (`_data/industries.ts`, `industry-page-premium.tsx`). New `Modules` messages for the chip names (`sows`, `offers-approvals`, `onboarding`, `deployments`, `replacements`, `development-costs`, `invoices-payments`; English, fr/de copied, listed in `internationalisation.md`). The Plant Workforce page keeps its module cards (its flow has no chips). Checks: `check-messages` 2,352 keys consistent; the IT page returns 200 with the chips and neither section; Plant Workforce, Oil & Gas and Precision still return 200. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Aerospace page: shorter hero lead

The lead of `/solutions/aerospace-defence` began "Built for aerospace, defence and automotive suppliers who machine customer-supplied material: …", the same sentence as the "Built for" line right under the hero. It now starts at the substance: "Contract review before the PO is accepted, the current drawing revision on one record, a FAIR register, calibration, NCR and CAPA, and a certificate of conformance released against a complete record behind every part." (`_data/industries.ts`, `Industries.aerospace-defence.lead`; fr/de hold the English, listed in `internationalisation.md`). Rollback: revert the commit.

### Pending (next commit) — Service pages: the module cards go where the flow cards already show the modules

The Rubber page (and the others with the same layout) listed the same 15 modules twice: as chips on the six flow cards and again in three "The modules behind it" cards. The module section is now shown only when the flow cards carry no chips: it is removed on Rubber Manufacturing, Precision Components, Aerospace & Defence, Oil, Gas & Energy and Industrial Machinery, and kept on IT Services and Plant Workforce (their flow cards have no chips). On the pages where it goes, the hero strip drops "Module groups" and "Modules" (flow steps stay) and the jump bar drops its "Modules" entry (`industry-page-premium.tsx`). The module data and messages (`ownModules`, `ProductModules.rubber`, `.oilgas`, `.machinery`) are now unused on those pages and left in place. The Rubber FAQ also drops its two answers that repeat the last flow step ("Do we have to move our accounts out of Tally?" and "Does Synax generate e-invoices and e-way bills?"), leaving the mix-lot and onboarding questions (`_data/industries.ts`). The Precision Components FAQ gets the same trim (Tally and e-invoice dropped), leaving the machines, onboarding and free-for-small-manufacturers questions. The Aerospace & Defence FAQ drops "Who is Synax built for?" (the precision-only answer repeated the "Built for" line under the hero) and the machines question, and gains "Does Synax make us AS9100D certified?" (No: Synax gives the controls and records AS9100D asks for; certification belongs to the organisation and its auditor, the same statement as the Security page), leaving that, the AI question and onboarding. The Oil, Gas & Energy FAQ drops the machines and e-invoice questions (its flow already says both) and gains the AI question, leaving trace, AI and onboarding. New `Faq.does-synax-make-us-as9100d-certified` (English; fr/de copied, listed in `internationalisation.md`). Checks: the seven service pages return 200; the module section is gone from the five and kept on the two. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Service pages: more meaningful cards (Precision first)

Same idea as the Manufacturing ERP cards, on `/products/manufacturing-erp/precision-components` and every service page that uses the same layout (`industry-page-premium.tsx`): (1) the six "Machine to invoice" step cards of the Precision page had only a title and a sentence; each now also shows the modules behind it as chips (for example Inspection & COC: Receiving & final inspection, FAIR register, Certificate of conformance), added in `_data/live.ts` (`LIVE_FLOW`) and `_data/localize.ts`; (2) the "Other industries" cards (a name and a menu line) are now cards like the ones on the ERP page: gradient top bar, icon tile, name and menu line, an orange box saying what that industry page fixes (its first challenge, for example "Fixes: Audit evidence rebuilt after the fact"), and a "See the page" link, three to a row. Messages `SolutionPage.industries.fixes` and `.cta` (English; fr/de copied, listed in `internationalisation.md`). The challenge and module cards were already polished and are unchanged. Checks: `check-messages` 2,343 keys consistent; the seven service pages return 200. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Industrial Machinery page: its own six-step flow, shorter FAQ

`/solutions/industrial-machinery-equipment` used the Precision page's "Machine to invoice" flow word for word, which did not answer its own challenges (BOMs and routings in spreadsheets, machine load on a whiteboard, status that lags, accounts re-keyed). It now has its own flow, "Part master to invoice": Part master & BOM; Orders & purchasing; Machine load; Route card & machines; Stores & inspection; Dispatch & invoice, each with its module chips from the Manufacturing ERP module list (`_data/industries.ts`, messages `Industries.industrial-machinery-equipment.flow` and the new `flowTitle` / `flowLead`; the hero strip shows the same six names). The FAQ drops "Do we have to move our accounts out of Tally?" and "Does Synax generate e-invoices and e-way bills?" (the flow and modules already say it) and keeps the machine-load and machines questions. English; fr/de hold the English, listed in `internationalisation.md`. Checks: `check-messages` 2,341 keys consistent; the page returns 200 with the new flow and two questions. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Service pages: "Delivered by" card removed when there is only one product

On the Precision Components, Rubber Manufacturing, Aerospace & Defence and Oil, Gas & Energy pages the "Delivered by / The product behind this service" section held one card (Manufacturing ERP, tagged "Start here"), which the hero strip already names and the breadcrumb leads back to. It is now shown only when two or more products deliver the page (Industrial Machinery, IT Services, Plant Workforce), and its "Products" entry in the jump bar goes with it (`industry-page-premium.tsx`). The messages `SolutionPage.products.titleOne` and `.leadOne` are now unused and left in place. Checks: the seven service pages return 200; the section is gone from the four one-product pages and kept on the three others. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Service pages: the stat numbers count up

The three numbers under every service hero (for example Flow steps 6, Module groups 3, Modules 15) now count up from 0 the first time they are on screen, about 1.2 seconds with an ease-out, each one 150 ms after the one before. New `_components/count-up.tsx` (`CountUp`); used in `HeroFoot` in `industry-heroes.tsx`, so it applies to all service pages that show the strip. The server still renders the final number (reads right without JavaScript and for search engines); with reduced motion the number is just shown. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: FAQ and related cards no longer repeat the page

Review of `/products/manufacturing-erp` found two repeats, now cleaned (`product-pages/manufacturing-erp.tsx`): (1) the FAQ had nine questions and six restated a section above (two near-identical machine questions, customer material separate, ITC-04, barcode job start, customer portal). It now has four: what the certificate of conformance carries, "Do we need a separate MES to connect our machines?" (this one covers the machines question too), onboarding time, and free for small manufacturers. (2) "Works with the rest of Synax" listed Precision Components, Rubber Manufacturing, HRMS and Aerospace & Defence, three of which are the cards of the "Made for job-work and precision manufacturing" section; it now lists HRMS and Staffing & Resource Management (new `ProductPage.precision.related.staffing`, English; fr/de copied, listed in `internationalisation.md`). The unused FAQ answers `q1`, `q2`, `q3`, `q5` and the `related.aerospace`, `related.shopfloor`, `related.ai` messages are left in place. Checks: `check-messages` 2,329 keys consistent; the page returns 200 with four questions and two related cards. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Home page: two filler sections removed, two kept; claims fixed

Removed from `/` (`landingpage.tsx`): "A phased path from discovery to optimization" (rollout phases) and "The Larger Purpose Behind the Synax Ecosystem". Two sections that were removed in a first pass are KEPT, as asked: "Three connected products, with AI built in" (the product tabs) and "Your Enterprise, Answered Instantly" (the AI chat demo), restored from the last commit; the comparison's "Explore the products" button scrolls to the tabs again. The AI section's footnote said "Synax AI is included in every enterprise plan — no extra setup, no third-party integrations", at odds with the Privacy Policy and Terms (AI is off until an admin turns it on and sends records to Google Gemini or OpenRouter); it now reads "Synax AI is powered by Google Gemini. It is off until your administrator turns it on, it only proposes, and a person approves every action." (`Home.ai.note`). The home page runs: hero, "Built in, not bolted on", the product tabs, industries, the AI chat, the comparison, the Senwell ecosystem list, security, and the closing band. The components `home-purpose.tsx` and `rollout.tsx` and their `Home` messages are now unused and left in place.

Then fixed from the same review: the ecosystem list on the home page no longer shows "EXXON INFO" (three logos remain, Senwell Exports, Stacwell and Stacem, matching the proof strip on the product pages, which never listed it; `landingpage.tsx`); the closing band now reads "See Synax on your own process." / "A short walkthrough with a Senwell Group systems engineer, using your own parts, people and processes." (it spoke only about the shop floor and promised 30 minutes); and the unverified "100+ IT professionals" is gone from all four places that said it (the comparison lead and its "Built and supported by Senwell Group" box on the home page, the Why Synax comparison lead, and the `Live.positioning` headline), replaced by wording that only states that Synax comes from Senwell Group, which runs industrial operations itself. Messages: `Home.cta`, `Home.ai.note`, `Comparison.lead`, `.ctaTitle`, `.ctaCopy`, `Live.positioning.headline`, `Why.compare.lead` (English; fr/de now hold the English, listed in `internationalisation.md`). Checks: the home page returns 200 in en, fr and de. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: clearer, better-looking cards

Cards on `/products/manufacturing-erp` made easier to read and more consistent (`product-pages/manufacturing-erp.tsx`):
- "What is inside" (the six module cards): each now has an icon tile (sales, stores, masters, production, quality, dispatch), a "N modules" count, a plain-language sentence saying what the group is for, and the module names as chips under a divider; a gradient top bar and a hover lift. The chips alone used terms like MRP, PPAP and FAIR with no explanation.
- The Tally and GST row: the three text-only cards get icon tiles (Synax, Tally, e-invoice) and a larger title.
- Shop floor: the three layer cards show their step as a numbered badge in the corner (it was a bare digit above the title); icon tiles are one size larger; hover lift on the layer, connect and accounts cards.
- The five customer-material cards: a larger icon tile, the step as a green pill in the corner, a bigger title, hover lift. The three notes under them (balance, ITC-04 pack, read-only customer portal) get icon tiles (scale, document, eye).
- The five industry cards: gradient top bar, icon tile, name and menu line, an orange box saying what the industry page fixes (its first challenge, for example "Fixes: Audit evidence rebuilt after the fact"), and a "See the page" link with an arrow.
Messages: `ProductPage.precision.modules.count`, `.g1d` to `.g6d` and `ProductPage.precision.industries.fixes` (English; fr/de copied, listed in `internationalisation.md`). Checks: `check-messages` 2,327 keys consistent; page returns 200 with the new cards. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP: "Where to start" section removed

The "Where to start / Start with what hurts most" section (what hurts, start with, then add) is removed from `/products/manufacturing-erp` (`product-pages/manufacturing-erp.tsx`: the `StartPath` call and its imports). The page still has the module directory ("What is inside"), the industries list and the rest. It is also removed from the HRMS and Staffing pages (`product-pages/hrms.tsx`, `product-pages/staffing.tsx`), so no product page shows it any more; the `StartPath` component in `shared.tsx` and its `ProductShared.startPath` messages are now unused but left in place. Checks: page returns 200 without the section. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP "What is inside": six cards, not seven

The module directory on `/products/manufacturing-erp` had seven cards; the seventh, "Rubber and polymer moulding", is folded into the other six by function, so nothing is dropped: Ingredients & formulas and Moulds & cure recipes join "Masters, formulas and tools"; Mixing & weighing, Compound lab release and Moulding & post-cure log join "Production, mixing and shop floor"; Quality planning and Rubber traceability join "Quality and traceability". Six cards fill two rows of three. Files: `product-pages/manufacturing-erp.tsx` (`MODULE_GROUPS`), `ProductPage.precision.modules` (`g3`, `g4`, `g5` renamed, `g7` removed; fr/de now hold the English titles, listed in `internationalisation.md`). Checks: `check-messages` 2,320 keys consistent; page returns 200 with the six cards. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Product pages: all card rows share the same left and right edges

On `/products/manufacturing-erp` the card rows had different widths: the hero, the customer-material ledger and the module directory ran the full width of the page, while the shop-floor layers, the accounts row, the industries list, "Where to start", "Built for" and the proof strip were narrower and centred (`max-w-5xl`, `max-w-6xl`, `max-w-4xl`), so their left and right edges did not line up. Those width limits are removed, so every card row now starts and ends on the same lines as the hero and the headings stay centred above them. Files: `product-pages/manufacturing-erp.tsx` (shop floor, accounts, industries) and `product-pages/shared.tsx` (`StartPath`, `BuiltFor`, the proof strip and the AI box in `ProductTail`), so the other product pages that use them (HRMS, Staffing and the rest) line up the same way. The FAQ column and the related-products cards keep their narrower reading width. Checks: the pages return 200. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Services page: starting-point cards, shorter, three in a row

In "Where to start" on `/solutions` the six cards (what hurts, start with, then add, link) are now shorter and laid out three in one row (two rows of three) on laptops and wide screens, two on tablets and one on phones. They sit in a plain grid; a carousel was tried first (new `card-carousel.tsx`, `SolutionsPage.carousel` messages) and removed again, with its files and messages. The cards are smaller: tighter padding, smaller icon, headings and text, a smaller pain note, and smaller "then add" chips. The hero pills and links like `/solutions#start-aerospace` still jump to their card. Files: `solutions/page.tsx`. Checks: `check-messages` 2,321 keys consistent; page returns 200. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Services page: no empty space under the hero content

On a screen about 690 CSS px tall (for example a 1080p display at 125% scaling) the Services hero showed its title, lead and scene at the top and a wide empty band below: the row of jump pills was hidden on screens under 760 px tall, and the content was top-aligned in a screen-high hero. Now the pills always show (they are one compact row), the content is centred between the breadcrumb and the pills, and `HeroFit` may scale it up to 1.2x to fill the screen (`site-page.tsx`, `PageHero` with `fit`; `solutions/page.tsx`). Only /solutions uses `fit`. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Services page: sharper hero text

The headline of `/solutions` now reads "Start with what hurts most. Add the rest at your pace." and the lead "Pick the problem in front of you. Each of the six services shows the modules to switch on first, what to add next, and how far it reaches across the platform." (it said "the full module directory" too, which sits far down the page, and did not say how many services there are). `SolutionsPage.title` and `.lead` (English; fr/de overwritten with the English, listed in `internationalisation.md`). Rollback: revert the commit.

### Pending (next commit) — Services page: hero fits the first screen, and the opening note is about all three products

On `/solutions` the hero was tall: the title, the animated scene and, under them, a grid of six jump cards (icon, title and a sentence each, in two or three rows). They are now one row of small pills (icon and service name, still jumping to the starting points below) so the hero fits the first screen; the pills are still hidden on short desktop screens. The note at the top of the "Start with what hurts most" section answered "Who is Synax built for?" with the precision-only answer; it now answers "What does Synax cover?" (three products, AI by Google Gemini built in). Files: `app/[locale]/solutions/page.tsx`. Checks: page returns 200 with the new question. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Precision and Rubber heroes: the same left side as HRMS and Staffing

The left side of the hero on `/products/manufacturing-erp/precision-components` and `/rubber-manufacturing` (`DrawnHero` in `industry-heroes.tsx`) gets the HRMS and Staffing design: eyebrow, the headline in two lines ("ERP for" in navy, the rest in orange), the page's menu line as subtitle, a one-line promise, three ticked points, and both buttons side by side ("Schedule a Free Demo" for Manufacturing ERP and "Watch overview"); smaller text (2.1rem headline, 15px subtitle, 13.5px body). Precision: customer material by challan and Material ID; route cards from the machine's counts; inspection, COC, GST invoice and e-way bill from one record. Rubber: formulas mixed on a live scale; moulds, cure recipes and the post-cure log on the route card; part-to-mix-lot trace with ITC-04 and GST dispatch (all from the pages' own flows). The long `lead` paragraph is no longer shown in these two heroes. Messages: `Industries.precision-cnc-machining.hero` and `Industries.rubber-polymer-moulding.hero` (English; fr/de copied, listed in `internationalisation.md`). Checks: `check-messages` 2,321 keys consistent; both pages return 200 with the new copy. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — HRMS and Staffing hero: smaller text on the left

The left-side copy of the HRMS and Staffing heroes is set smaller so it sits in proportion with the picture: headline 2.1rem on large screens (was 2.6rem; 1.5rem and 1.875rem on phones and tablets), subtitle 15px, promise and ticked points 13.5px. `product-pages/hrms.tsx`, `product-pages/staffing.tsx`. Rollback: revert the commit.

### Pending (next commit) — Hero buttons side by side

The two hero buttons ("Schedule a Free Demo", "Watch overview") stacked on top of each other when the column was narrow. They no longer wrap onto two lines from `sm` up (`flex-nowrap` on the HRMS and Staffing hero rows), and `DemoButton` and `TourButton` (`demo-buttons.tsx`) are a little tighter on phones (smaller padding and 13px text; text never breaks inside a button) so the pair also fits side by side on a 360 to 390 px screen. All pages using these buttons get the tighter phone size. Checks: pages return 200; not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — HRMS page: the same redesigned left side of the hero

The left side of the hero on `/products/hrms` gets the Staffing page's design: eyebrow, headline in two lines ("HRMS" in navy, "From the first day to the payslip" in orange, a phrase the Plant Workforce flow already uses), the subtitle, a one-line promise, three ticked points from the module groups (one record per person; attendance from biometric devices with leave and overtime approvals; payroll prepared and approved in the same workspace), and both buttons ("Schedule a Free Demo", "Watch overview"). Centred on phones, left-aligned from `lg`. `product-pages/hrms.tsx`; messages `ProductPage.hrms.hero` (English; fr/de copied, listed in `internationalisation.md`); the long paragraph `ProductPage.hrms.lead` is no longer shown. Checks: `check-messages` consistent; page returns 200 with the new copy. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Staffing page: redesigned left side of the hero

The left side of the hero on `/products/staffing-resource-management` was the shared `HeroCopy` block (eyebrow, one-line title, subtitle, a long paragraph, one "Watch overview" button). It is now a block of its own in `product-pages/staffing.tsx`: eyebrow, the headline in two lines ("Staffing &" in navy, "Resource Management" in orange), the subtitle, a one-line promise ("From the client's requirement to the person on site and the invoice, in one workspace."), three ticked points taken from the module groups (requirements to interviews; offers, onboarding and deployments with approvals; work logs, timesheets, invoices and payments), both buttons ("Schedule a Free Demo" and "Watch overview"), (the small AI note under the buttons was dropped again because the hero must fit one screen; its message `hero.note` is unused), with a smaller headline (2.6rem) and tighter spacing. The long paragraph `ProductPage.staffing.lead` is no longer shown. Messages: `ProductPage.staffing.hero` (English; fr/de copied, listed in `internationalisation.md`). Checks: `check-messages` 2,307 keys consistent; page returns 200 with the new copy. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Short heroes fill one screen, with no empty band above the breadcrumb

Several heroes (copy and one picture) were forced to the height of the first screen with everything, breadcrumb included, centred, which left a wide empty band above the breadcrumb. First they were made only as tall as their content; now, as asked, they fill exactly one screen again: the breadcrumb is pinned at the top and the copy and picture are centred in the space under it, and `HeroFit` gets a `grow` option (`hero-fit.tsx`) that scales the content up by at most 1.2x when it is shorter than the screen (it still scales down when it is taller). Pages: Plant Workforce, Precision Components and Rubber Manufacturing (`industry-heroes.tsx`: `DrawnHero`, `RosterHero`) and the Staffing and HRMS product pages (`HeroBand` `compact` prop in `product-pages/shared.tsx`). The Manufacturing ERP, Shop Floor, AI and Work & Delivery product heroes and the Aerospace, IT services and Oil & Gas heroes are unchanged. Checks: the pages return 200. The spacing and the 1.2x scaling were not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Staffing page: hero picture on the right

On `/products/staffing-resource-management` the drawn hero picture was on the left and the copy on the right (mirrored). It is now copy left, picture right, like the Manufacturing ERP and HRMS pages (`product-pages/staffing.tsx`; the `order-*` classes are gone). On small screens the copy still comes first. Checks: page returns 200 with the picture after the headline. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Aerospace & Defence hero: a drawn sky with jets and afterburners instead of the photo

The hero of `/solutions/aerospace-defence` was a photo of a Dassault Falcon 8X, a Rafale with a French Air Force roundel and a nEUROn drone, with no source or licence recorded in the project (and a risk of implying a link with those makers). The same hero design is kept (full-bleed sky, navy fade behind the headline on the left, orange corner brackets, glass bar of the six flow steps) but the background is now drawn in code: a dusk sky with cloud banks and a formation of three generic twin-engine fighters (no markings, no real type) climbing to the right, redrawn in more detail: shaded fuselage with panel lines and a specular line, canopy glass, intake, radome, twin canted tails with an orange stripe, swept wings with missiles on the pylons, and the afterburners lit (flickering flame with shock diamonds, a glow, and a blurred contrail), plus two tiny soft far jets for depth. The sky drifts, the jets bob, the flames flicker; all off for reduced motion. New `aero-sky.tsx`; `industry-heroes.tsx` (`FlightDeckHero` uses `AeroSky` in place of `JetTrails`); `globals.css` ("Aerospace sky"); `Industries.aerospace-defence.heroAlt` (English; fr/de copied). Unused but left in place: `jet-trails.tsx`, `aerospace.webp`, the "Aerospace jets" CSS, and the lug-fitting picture `product-pages/aerospace-hero-visual.tsx` with its `Industries.aerospace-defence.visual` messages and "Aerospace hero picture" CSS (built first, then replaced at the user's request for the jets design). Checks: rendered the sky to an image and looked at it; `check-messages` 2,300 keys consistent; page returns 200. Motion not seen in a browser. Rollback: revert the commit (the photo hero returns).

### Pending (next commit) — Rubber Manufacturing hero: our own drawn picture

The hero of `/products/manufacturing-erp/rubber-manufacturing` (full-width blueprint scene with a production line) is replaced by a drawn picture in the same style as the other product pages: a rubber compression moulding press (frame with two columns and a top head, hydraulic cylinder with hose, pressure gauge, stack light, heated platens with glowing heater bands, two-part mould with the rubber flash at the parting line, control cabinet showing 170°), inside the orange ring, with six cards around it (approved formula "NR-45 v3", live "Weighed 24.4 of 25 kg" ticking up to 25, mould M-12 with a blocked cavity, cure recipe, trace from part to mix lot, ITC-04 data pack). The upper platen and mould half press down and lift; off for reduced motion. New `product-pages/rubber-hero-visual.tsx`; `industry-heroes.tsx` (`DrawingHero` became the shared `DrawnHero`, used for precision and rubber); `globals.css` ("Rubber hero picture"). `RubberMotion` and the blueprint image are now unused for this page. Messages: `Industries.rubber-polymer-moulding.visual` (English; fr/de copied, listed in `internationalisation.md`). Checks: rendered the still frame twice and fixed two flaws (a tight card, a floating cabinet); `check-messages` 2,281 keys consistent; page returns 200. Motion not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Precision Components hero: our own drawn picture

The hero of `/products/manufacturing-erp/precision-components` (a diagonal-cut spindle photo with callouts) is replaced by a drawn picture in the same style as the Manufacturing ERP, HRMS and Staffing ones: a turned shaft with its tolerance ("Ø 24 h7", "In tolerance") inside the orange ring, and six cards around it (route card, live operation count "Op 20 · 98 of 100", customer material by challan, stage buy-off, certificate of conformance, e-way bill). It is a different subject from the ERP page's machining centre. New `product-pages/precision-hero-visual.tsx`; `industry-heroes.tsx` (`DrawingHero`: copy left, picture right; the photo panel, callouts and `CncCutting` use removed). The photo `precision.webp`, `cnc-cutting.tsx` and the `callouts` and `heroAlt` messages are now unused. Messages: `Industries.precision-cnc-machining.visual` (English; fr/de copied, listed in `internationalisation.md`). **Animated like the old spindle photo:** the shaft turns (bright bands slide down it), a cutting tool travels back and forth along the middle step with a flickering hot spot, and six chips fly off in falling arcs. `globals.css` ("Precision hero picture": `synax-lathe-glint`, `-pass`, `-hot`, `-chip`), all off for reduced motion (the tool then rests in the middle). Checks: rendered the still frame to an image and looked at it; `check-messages` 2,262 keys consistent; page returns 200. Motion not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Manufacturing ERP hero: a new drawn CNC machining centre

The Precision Components page keeps the CNC spindle photo (`precision.webp`); the Manufacturing ERP page briefly used the same photo, so its hero is now a new picture of its own: a drawn CNC machining centre (window with spindle, tool and part, control panel showing the live count, stack light) inside the orange ring, with the same six record cards around it (PO, live machine count, material ID, first article, certificate of conformance, GST invoice). It replaces the turbine disc. Files: `product-pages/erp-hero-visual.tsx` (`ErpHeroVisual`), `manufacturing-erp.tsx` (back to `ErpHeroVisual`), `ProductPage.precision.hero.alt` (English; fr/de copied), the short-lived `erp-photo-hero.tsx` deleted. Checks: rendered the SVG to an image and looked at it; `check-messages` 2,242 keys consistent; page returns 200. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — New Contact page

There was no contact page: `/contact` was a 404 and the footer's "Contact Sales" only opened the demo form. New page `/contact` (all three languages, in the sitemap): a hero with a details card (email, Pune address, website), then four ways to reach us (book a free demo, sales and general questions, support for your workspace, privacy requests and grievances), a row of links to Products, Security and Why Synax, and the closing demo band. Every detail is already published elsewhere on the site (footer, Privacy Policy, Terms); no phone number, hours or reply-time promise was invented. The footer's "Contact Sales" now links to `/contact`.
Files: `app/[locale]/contact/page.tsx` and `layout.tsx` (new), `app/sitemap.ts`, `home-footer.tsx` (unused demo hook removed), `messages/*.json` (`Contact`, `Meta.contact`; English copied into fr/de, listed in `internationalisation.md`). Checks: `check-messages` 2,242 keys consistent; `/contact`, `/fr/contact`, `/de/contact` return 200; the sitemap lists it. Not seen in a browser. The unused `contactus.tsx` is left in place. Rollback: revert the commit.

### Pending (next commit) — Security page: AI data handling

The "AI that proposes, you approve" control on `/security` gets two more "In practice" lines, both taken from the Privacy Policy (section 5): the AI is off until the administrator turns it on, and only the records a request needs go to the provider the administrator chooses, with no training of Senwell's own models on Customer Data. Files: `security/page.tsx` (shows up to four points per control; the others still show two), `messages/*.json` (`Security.pillars.ai.c` and `.d`; English copied into fr/de, listed in `internationalisation.md`). Rollback: revert the commit.

### Pending (next commit) — Why Synax FAQ: platform questions only

The Why Synax FAQ listed every portal question, so the page-specific ones added to the service pages (rubber mix lots, oil and gas trace, machine load, biometric attendance, candidates, timesheets) had landed there, and its first answer ("Who is Synax built for?") described precision manufacturers only. It now shows seven platform questions in a fixed order, starting with a new "What does Synax cover?" (three products, AI by Google Gemini built into all three), then AI, Tally, e-invoice, machines, free for SMEs and onboarding. Files: `why-synax/page.tsx` (`WHY_FAQ_ORDER`), `_data/live.ts`, `messages/*.json` (one `Faq` entry; English copied into fr/de, listed in `internationalisation.md`). Checks: page returns 200 and shows the seven questions. Rollback: revert the commit.

### Pending (next commit) — IT Services page: its own modules and FAQ

Checked `/solutions/it-services-staffing`. Its modules came from the retired Work & Delivery product (Work Tracker, Daily Meetings, Visitor Management, Team Chat) and said nothing about candidates, interviews, offers or deployments, which are most of its own flow; its FAQ had two questions, one an onboarding answer about parts, BOMs and stock. Now three module groups of its own (Requirements & Candidates; Onboarding & Deployment; Time & Billing; 15 modules, names from the Staffing and Work & Delivery module lists) and a FAQ of three: candidates to deployment in one place, timesheets feeding billing, and the AI one. The two new questions also appear in the Why Synax FAQ.
Files: `_data/industries.ts`, `_data/live.ts`, `messages/*.json` (`ProductModules.services`, two `Faq` entries; English copied into fr/de, listed in `internationalisation.md`). Rollback: revert the commit.

### Pending (next commit) — Plant Workforce page: the drawn HRMS hero picture

The hero on `/solutions/plant-workforce-hcm` (a small attendance grid on a robot-floor photo) is replaced by the same drawn picture as the HRMS product page (`HrmsHeroVisual`). Files: `industry-heroes.tsx` (`RosterHero`; the roster grid, photo and its overtime/payroll rows removed). The `Industries.plant-workforce-hcm.roster` messages are now unused. Checks: page returns 200 with the picture. Not seen in a browser. Rollback: revert the commit.

### Pending (next commit) — Plant Workforce page: FAQ fits HR

Checked `/solutions/plant-workforce-hcm`. Its modules, flow and products were right. Its FAQ onboarding answer talked about importing part, BOM and stock data, which does not fit an HR page, so that question is replaced by "Can we connect our biometric devices for attendance?" (from the Biometric device sync module and the flow). It also appears in the Why Synax FAQ.
Files: `_data/industries.ts`, `_data/live.ts`, `messages/*.json` (one `Faq` entry; English copied into fr/de, listed in `internationalisation.md`). Rollback: revert the commit.

### Pending (next commit) — Industrial Machinery page: its own modules and FAQ question

Checked `/solutions/industrial-machinery-equipment`. Same two bugs as the rubber and oil & gas pages: precision module groups (customer material, FAIR) and the precision "Who is Synax built for?" answer. Now three groups of its own (Parts, BOMs & Routings; Planning & Shop Floor; Purchase, Stores & Dispatch; 15 modules, all names already used in the Manufacturing ERP module list) and a first FAQ question "Can Synax plan machine load and show live production status?" (also in the Why Synax FAQ).
Files: `_data/industries.ts`, `_data/live.ts`, `messages/*.json` (`ProductModules.machinery`, one `Faq` entry; English copied into fr/de, listed in `internationalisation.md`). Rollback: revert the commit.

### Pending (next commit) — Oil, Gas & Energy page: its own modules and FAQ question

Checked `/solutions/oil-gas-energy`. Like the rubber page it showed the precision module groups (tagged "Precision & Job-Work", with a FAIR register and no NCR/CAPA) and opened its FAQ with the precision "Who is Synax built for?" answer. Now it has three groups of its own (Material & Traceability, Production & Machines, Inspection, NCR/CAPA & Dispatch; 15 modules, all from its flow) and opens with "Can we trace a delivered part back to its material lot and inspection?". The new question also appears in the Why Synax FAQ.
Files: `_data/industries.ts`, `_data/live.ts`, `messages/*.json` (`ProductModules.oilgas`, one `Faq` entry; English copied into fr/de, listed in `internationalisation.md`). Checks: `check-messages` 2,155 keys consistent; page returns 200. Rollback: revert the commit.

### Pending (next commit) — Aerospace and IT services pages: demo button names the right product

Checked `/solutions/aerospace-defence`. The page was sound; its demo button still named the retired products "Aerospace & Defence" and, on the IT services page, "Work & Delivery Management". They now say "Manufacturing ERP" and "Staffing & Resource Management" (`_data/industries.ts`). Rollback: revert the commit.

### Pending (next commit) — Service pages: "Delivered by" lists only real products

The "Delivered by" section and the "3 Products" stat on the service pages listed Shop Floor & Machine Monitoring, AI & Business Intelligence and the
old IT product as products. Now (`_data/industries.ts`, `industry-page-premium.tsx`):
- Precision, rubber, aerospace and oil & gas: Manufacturing ERP only. Machinery: Manufacturing ERP and HRMS. IT services: Staffing and HRMS.
  Plant workforce: HRMS and Staffing.
- With one product the heading reads "The product behind this service" (new `SolutionPage.products.titleOne` and `leadOne`, English copied into
  fr/de), the card is centred, and the "Products" stat is hidden. Two products sit in two columns.
- Checks: `check-messages` 2,130 keys consistent; the six service pages return 200. Not seen in a browser.
- Rollback: revert the commit.

### Pending (next commit) — Rubber Manufacturing page: its own modules and FAQ question

Checked `/products/manufacturing-erp/precision-components` and `/rubber-manufacturing`. The precision page was fine. The rubber page showed the
precision "Route Cards, Customer Material, Inspection & Dispatch" module groups and opened its FAQ with the precision answer ("Precision and
job-work manufacturers, aerospace..."). Now:
- The rubber page has three module groups of its own (Compound & Mixing, Moulds & Production, Quality, Traceability & Dispatch), 15 modules, all
  taken from what the flow already says (formulas, live-scale weighing, lab release, moulds and cure recipes, post-cure log, mix-lot trace, ITC-04).
- Its FAQ opens with "Can we mix our own compound and trace each part to its mix lot?" instead of "Who is Synax built for?". The new question also
  appears in the Why Synax FAQ, which lists every portal question.
- Files: `_data/industries.ts` (`ownModules`, `Q_MIX`), `_data/live.ts` (new FAQ entry), `_data/localize.ts` (key widened), `industry-page-premium.tsx`,
  `messages/*.json` (`ProductModules.rubber`, one `Faq` entry; English copied into fr/de, listed in `internationalisation.md`).
- Checks: `check-messages` 2,128 keys consistent; both pages return 200 and show the new groups and question. Not seen in a browser.
- Rollback: revert the commit; the rubber page returns to the precision module groups.

### Pending (next commit) — Work & Delivery Management: Watch overview film, "Ninety Percent Done"
Commit subject: `Work & Delivery: Ninety Percent Done, a film for Watch overview`
- **What**: the Work & Delivery Management page (`/products/work-delivery-management`) now plays a 2 min 13 s 2.5D dialogue film instead of its animated tour. Sets of its own: a hospital lobby and a project room whose wall of forty notes flies into the Work Tracker. Every Watch overview on the site is now a film.
- **Story**: a hospital's booking system goes live tomorrow and the login does not work, though the report has said ninety percent for three weeks. A blocker is in the chat, a screen was built twice, a ticket sat in an inbox. With the Work Tracker, meetings, tickets, timesheets and dashboard in one place, the count is real and the hospital opens its doors.
- **Claims**: the Work & Delivery page; demo data, a fictional hospital, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`workVideoTour`).
- **Files**: `tools/work-crisis-video/` (new: `art-d.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/work-ninety-percent.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Why Synax: Watch overview film, "Five Tools, One Order"
Commit subject: `Why Synax: Five Tools, One Order, a motion-rich film for Watch overview`
- **What**: both Watch overview buttons on `/why-synax` now play a 2 min 15 s 2.5D dialogue film instead of the animated tour. It has more motion than the other films: people walk and run in, one tracking shot down a long corridor, five tools that drop, tangle and spiral into Synax, and the same corridor again with the order gliding along one line.
- **Story**: an auditor, a customer and a banker all ask for order 41. Stores say 500, the machines 480, attendance is syncing, accounts billed 512. Five tools were added one by one; together they made a new problem. With Synax one record answers all three.
- **Claims**: `live.ts` and the Why Synax page (one workspace, customer material, machine counts, GST and the Tally bridge, AI with an approver, free under 50 employees). No competitor named, demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`whyVideoTour`).
- **Files**: `tools/why-synax-video/` (new: `art-v.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/why-synax-one-order.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — AI & Business Intelligence: Watch overview film, "The Nine O'Clock Question"
Commit subject: `AI & BI: The Nine O'Clock Question, an approval-first AI film for Watch overview`
- **What**: the AI & Business Intelligence page (`/products/ai-business-intelligence`) now plays a 2 min 22 s 2.5D dialogue film instead of its animated tour. Sets of its own: a glass boardroom, the customer's car on the highway, and the records room where the Synax agents move along the racks.
- **Story**: the customer's director is an hour away and asks which lots ship this week. Six reports disagree; two challans are past their return date, a packed lot has an open quality check and three payments are late, and nobody saw it. Synax AI then answers from live records, the agents draft reminders and follow-ups, the managing director approves, and the decision is recorded.
- **Claims**: the AI & BI page; the AI only drafts and flags, a person approves. Demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`aiVideoTour`); `tools/voice-kit/make-voice.mjs` (how "challans" is said).
- **Files**: `tools/ai-crisis-video/` (new: `art-z.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/ai-nine-oclock.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Industrial Machinery & Equipment: Watch overview film, "Four Versions of One Pump"
Commit subject: `Industrial Machinery: Four Versions of One Pump, a pump-maker film for Watch overview`
- **What**: the Industrial Machinery & Equipment page (`/solutions/industrial-machinery-equipment`) now plays a 2 min 30 s 2.5D dialogue film instead of its animated tour. Sets of its own: a town's pumping station, our pump assembly bay (an overhead crane, the impeller and shaft, the dispatch door) and the heavy machine shop (a boring mill, the machine plan whiteboard). Every industry page now has its own film.
- **Story**: a town's pump has failed and the new one must leave by ten, but the impeller (48) jams on the shaft (50). The size changed in one spreadsheet only, two jobs sit on one machine, the machine is down and the office was not told, and accounts retypes the parts. Synax then shows the part master with its BOM and routing, the route card, the machine schedule, live counts and downtime, inspection, and the GST invoice with the Tally bridge.
- **Claims**: the Industrial Machinery page and the Manufacturing ERP modules; demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`machineryVideoTour`, applied after the industry tours); `tools/voice-kit/make-voice.mjs` (how "BOM" is said).
- **Files**: `tools/machinery-crisis-video/` (new: `art-y.js`, `director.js`, `clips.json`, `check.js`, `encode.js` that stops on a missing frame, `README.md`, copies of the earlier rig and scripts), `public/videos/machinery-four-versions.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Oil, Gas & Energy: Watch overview film, "The Heat Number"
Commit subject: `Oil, Gas & Energy: The Heat Number, a valve-supplier film for Watch overview`
- **What**: the Oil, Gas & Energy page (`/solutions/oil-gas-energy`) now plays a 2 min 45 s cinematic 2.5D dialogue film instead of its animated tour. Sets of its own: the customer refinery at dusk in shutdown (columns, flare, pipe rack, our crate on HOLD), our valve test bay (CNC lathe, hydrostatic test bench with its gauge, rack of finished valves) and stores and dispatch (heat-tagged bar stock, GRN register, packing crates with the certificate). Roles: quality manager, plant head, test bay operator, stores, dispatch, the refinery inspector.
- **Story**: the refinery stops the install because the heat stamped on the valve (H-4471) does not match our certificate (H-4417); the unit restarts at six. Heats copied by hand, a failed pressure test settled by email, inspection in spreadsheets, a certificate typed after packing. Synax then shows material receipt with GRN and Material ID, the route card with machine counts, inspection with a hold, NCR and CAPA, and the certificate of conformance issued from the record before the GST invoice and the e-way bill.
- **Claims**: the Oil, Gas & Energy page; demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`oilGasVideoTour`, applied after the industry tours).
- **Files**: `tools/oilgas-crisis-video/` (new: `art-o.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/oilgas-heat-number.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Rubber Manufacturing: Watch overview film, "The Wrong Batch"
Commit subject: `Rubber: The Wrong Batch, a rubber-plant film for Watch overview`
- **What**: the Rubber Manufacturing page (`/products/manufacturing-erp/rubber-manufacturing`) now plays a 2 min 26 s cinematic 2.5D dialogue film instead of its animated tour. Sets of its own, rubber only: the compound mixing room (internal mixer, two-roll mill, weighing bench, ingredient drums, compound bin), the press shop (four compression presses with cure timers and steam, oil seal trays) and the rubber lab (rheometer, Shore A tester, cracked seal). Roles: QA chemist, plant head, mixing operator, press operator, compound store keeper, the customer.
- **Story**: the customer rejects our oil seals, cracking at fitment (78 Shore A against 70 ± 5), 8,000 seals and an answer due at 20:00; mixing weighed by hand, press 4 cured from a sticky note, the lab result on paper, three mix lots in one bin. Synax then shows compound formulas, mixing on the live scale, lab pass or reject per compound lot, moulds and cure recipes, the route card and rubber traceability: one lot of 600 seals.
- **Claims**: the portal rubber suite as written on the Rubber page; demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`rubberVideoTour`, applied after the industry tours; the re-voiced animated tour stays defined).
- **Files**: `tools/rubber-crisis-video/` (new: `art-r.js`, `director.js`, `clips.json`, `check.js`, `sound.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/rubber-wrong-batch.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Manufacturing ERP: one Watch overview button (film 4)
Commit subject: `Manufacturing ERP: Watch overview plays The Customer Audit`
- **What**: the Manufacturing ERP hero has one button again, **Watch overview**, now playing film 4 ("The Customer Audit"); the old Watch overview (film 3, "The Missing Forty") and the Watch overview 2 label are gone from the page. The closing band's Watch overview plays film 4 too. Films 1, 2 and 3 keep their files and `TOURS` entries, without a button.
- **Files**: `app/erp/_components/product-pages/manufacturing-erp.tsx` (`soleTour={4}` on `HeroCopy` and `ProductTail`; `nextTour` and `secondTourLabel` removed).
- **Rollback**: revert the commit, or set `soleTour={3}` with `nextTour={4}` and `secondTourLabel={t("second")}` again.

### Pending (next commit) — IT Services & Consulting: Watch overview film, "The Billing Day"
Commit subject: `IT Services: The Billing Day, a delivery-and-billing film with richer motion`
- **What**: the IT Services & Consulting page (`/solutions/it-services-staffing`) now plays a 2 min 16 s cinematic 2.5D dialogue film instead of its animated tour. Sets of its own (a bright delivery floor with a kanban wall, a burn-down TV and four desks; a glass war room with a video-call screen) and richer motion for this film only: walking strides, typing, scrolling code, moving kanban cards, a redrawn burn-down, the client CFO talking on screen, a tracking shot and wipes between scenes.
- **Story**: month end, the client rejects the invoice (1,240 hours billed, 1,080 approved) before a review at four; the tracker, the chat work logs, timesheets from memory, the bench and the estimate-based invoice disagree. Synax Work & Delivery then shows the Work Tracker, timesheets and work logs with development costs, the project billing tracker and budget planner, resource allocation and the bench, and PM dashboards. The hours match and the payment is released.
- **Claims**: the Work & Delivery product and the IT Services page; demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`itServicesVideoTour`, applied after the industry tours).
- **Files**: `tools/itservices-crisis-video/` (new: `art-i.js`, `director.js`, `clips.json`, `check.js`, `README.md`, the template with the `#wipe` band, copies of the earlier rig and scripts), `public/videos/itservices-billing-day.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Plant Workforce & HR: Watch overview film, "The Empty Station"
Commit subject: `Plant Workforce: The Empty Station, a night-shift film with its own sets`
- **What**: the Plant Workforce & HR page (`/solutions/plant-workforce-hcm`) now plays a 2 min 8 s cinematic 2.5D dialogue film instead of its animated tour. Sets of its own: assembly line 3 at night (conveyor, six workstations, a press with a beacon, a target-versus-actual board), the night canteen (tea counter, the break notebook) and the shift office (roster, leave approvals tray). It is about who is on the line; the HRMS film covers overtime and payroll.
- **Story**: line 3 stops at 22:30: two stations empty, a press unattended, four operators on tea at once, two on unplanned leave, 48 on the gate register but 41 on the biometric; the trucks load at six. Synax HRMS then shows biometric attendance with missing punches and late arrivals, the break pass with a limit, leave approved before the shift, overtime approved for cover and department KPIs. Every station is covered and the line is back on plan.
- **Claims**: the portal's HRMS module; demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`workforceVideoTour`, applied after the industry tours).
- **Files**: `tools/workforce-crisis-video/` (new: `art-w.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/workforce-empty-station.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Shop Floor & Machine Monitoring: Watch overview film, "The Hidden Hours"
Commit subject: `Shop Floor: The Hidden Hours, a machine-monitoring film with its own sets`
- **What**: the Shop Floor & Machine Monitoring page (`/products/shop-floor-machine-monitoring`) now plays a 2 min 9 s cinematic 2.5D dialogue film instead of its animated tour, about Shop Floor & Machine Monitoring only. Sets of its own: a production bay with five CNC machines (andon lights, status screens, a material pallet with a waiting sign, a wall board that turns from the hand-written shift report into the live machine board) and the planning room with a magnetic load chart.
- **Story**: the customer wants 2,000 flanges by Friday, confirm by five; the load chart is full and the shift report says all running. The hours were lost to waiting for material, an unlogged coolant alarm and a long setup. Synax then shows live monitoring, downtime and alarms, the shift OEE report, operator login and job cards with the machine's own count, the load chart and schedules, and maintenance and NC programs. Free hours appear on the load chart and the order is confirmed.
- **Claims**: the page's and the portal's Machines and Shop Floor menus; demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`shopFloorVideoTour`).
- **Files**: `tools/shopfloor-crisis-video/` (new: `art-m.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/shopfloor-hidden-hours.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Precision Components: Watch overview film, "Every Piece Counts"
Commit subject: `Precision Components: Every Piece Counts, a job-work film with its own sets`
- **What**: the Precision Components page (`/products/manufacturing-erp/precision-components`) now plays a 2 min 21 s cinematic 2.5D dialogue film instead of its animated tour. It has sets, machines and roles of its own so it does not repeat the factory of the other films: a VMC cell (vertical machining centres with spindle, fixture and forging, pendant, andon, chip conveyor, tool trolley), a metrology lab with a bridge CMM and the red reject bin, the job-work inward bay (forging bins, roller shutter, platform scale) and the job-work desk; new roles: job-work coordinator, VMC setter-operator, CMM inspector, inward store keeper.
- **Story**: month end, the customer holds the payment: 2,000 forgings sent on challan, 1,700 invoiced, ITC-04 closing at six, a countdown. The 300 are on the VMC cell, in the red bin and back with the customer on a paper challan, but no two counts agree. Synax then shows Material IDs per piece, machine counts confirmed by the operator, rejections against the job, returns on delivery challans, the customer material balance and ITC-04 pack, and the GST invoice, IRN, e-way bill and Tally. The payment is released.
- **Claims**: the page's and the portal's own; no CMM connection is claimed; demo data, no names, no money amounts.
- **Code**: `app/erp/_data/tours.ts` (`precisionVideoTour`, applied after the industry tours).
- **Files**: `tools/precision-crisis-video/` (new: `art-p.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/precision-every-piece.mp4` and its poster, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Aerospace & Defence page: the missing AS9100D modules
Commit subject: `Aerospace & Defence page: contract review, revisions, supplier quality and more`
- **What**: the Aerospace & Defence page (`/solutions/aerospace-defence`) now names the portal's Manufacturing modules that matter for AS9100D work (menu read 2 December 2026), in English, German and French. Same layout.
  - **Own six-step flow** "Contract to release" (it used the shared four-step Plan / Execute / Inspect / Release flow): contract and requirements (contract review), revisions and approvals (part revisions and supersessions, item and part approvals), material and suppliers (gate entry, receipt tolerance, supplier quality), route card and machining (stage buy-offs, NC programs), inspection and FAIR (quality planning and inspection lots, FAIR, calibration, NCR, reject disposition, CAPA), release and trace (COC, dispatch release, quality genealogy and the traveler timeline).
  - **Lead, menu line and SEO description** mention contract review, revisions, calibration and the COC; one challenge is now "The wrong revision on the floor".
  - **Module groups**: NC programs, live monitoring and shift OEE, contract review, part revisions and supersessions, supplier quality, quality planning and inspection lots, reject disposition, the traveler timeline and the AS9100D reference added.
  - **Solution card** (home page, /solutions, menus): the description and two capability labels.
  - **Hero**: the glass gate bar shows six steps (3 columns on tablets, 6 on desktop) and highlights "Inspection & FAIR".
- **Files**: `app/erp/_data/industries.ts`, `products.ts`, `solutions.ts`, `app/erp/_components/industry-heroes.tsx`, `messages/en.json`, `de.json`, `fr.json` (`Industries.aerospace-defence` incl. `flow`, `Solutions.aerospace`, `ProductModules.aerospace`, 4 new `Modules` labels). The shared `WORKFLOW_STAGES` flow on the home page is unchanged.
- **Rollback**: revert the commit.

### Pending (next commit) — Aerospace & Defence: Watch overview film, "The First Article"
Commit subject: `Aerospace & Defence: The First Article, a dialogue film with Indian voices`
- **What**: the Aerospace & Defence page (`/solutions/aerospace-defence`) now plays a 2 min 23 s cinematic 2.5D dialogue film (1920×1080, 30 fps, no subtitles) instead of its animated tour, in the style of the other films: an emergency first, then the solution in Synax.
- **Story**: the customer's quality representative rejects the first article (machined to revision C, the drawing is revision D) and the 16:00 shipment needs the sign-off; a countdown runs while engineering, production, stores and quality show different records. Flashback: a revision by email, an old traveler printed, a program not updated, a certificate in a box file. Synax then shows contract review, part revisions and supersessions, the route card with buy-offs and NC programs, the FAIR register, genealogy with calibration and supplier quality, and NCR, CAPA and the release with the COC. The part is signed off and the truck leaves on time.
- **Claims**: only modules in the portal's Manufacturing menu; panels are illustrations with demo data; no names, no money amounts.
- **Voices**: Kokoro via `tools/voice-kit`; narrator lewis-indian, eight Indian voices. `make-voice.mjs` now says COC as letters.
- **Code**: `app/erp/_data/tours.ts` (`aerospaceVideoTour`, applied after the industry tours so it replaces the Aerospace & Defence entry).
- **Files**: `tools/aerospace-crisis-video/` (new: `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/aerospace-first-article.mp4` and its poster, `tools/voice-kit/make-voice.mjs`, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the page plays its animated tour again.

### Pending (next commit) — Manufacturing ERP: film 4, "The Customer Audit" (Watch overview 2)
Commit subject: `Manufacturing ERP: The Customer Audit, a dialogue film for the new modules`
- **What**: a new 2 min 17 s cinematic 2.5D dialogue film (1920×1080, 30 fps, no subtitles) for the modules film 3 does not show. The Manufacturing ERP hero now has two buttons: **Watch overview** (film 3, "The Missing Forty") and **Watch overview 2** (this film). Films 1 and 2 keep their files and stay without a button.
- **Story**: a customer rejects a batch (forty pieces oversize) and their auditor arrives at eleven; maintenance, quality and the shop floor each hold part of the answer on paper. Flashback: a spindle alarm written in a notebook, a gauge past its calibration date, the batch shipped. Synax then shows quality genealogy, live monitoring with alarms and shift OEE, maintenance, calibration, NCR, CAPA and customer complaints with PPAP and FAIR, and the dispatch release and gate exit. The auditor accepts the corrective action.
- **Claims**: only items in the portal's Manufacturing menu; panels are illustrations with demo data; no names, no money amounts.
- **Voices**: Kokoro via `tools/voice-kit`; narrator lewis-indian, six Indian voices. `make-voice.mjs` now says OEE, NCR, CAPA, PPAP and FAIR the usual way.
- **Code**: `product-pages/shared.tsx` (`HeroCopy` gets an optional `nextTour` next to `soleTour`), `product-pages/manufacturing-erp.tsx` (`nextTour={4}`, label `second`), `_data/tours.ts` (`manufacturingVideoTour4`, "Tour 4").
- **Files**: `tools/mfg-crisis4-video/` (new: `art4.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `public/videos/manufacturing-crisis-4.mp4` and its poster, `tools/voice-kit/make-voice.mjs`, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit.

### Pending (next commit) — Rubber & Polymer Moulding: the portal's rubber suite
Commit subject: `Rubber page: compound, mixing, moulds and traceability from the rubber suite`
- **Why**: the site said Synax does not manage compound recipes or cure parameters, but the portal has a rubber suite (switched on for rubber-industry companies; the Senwell Group's own rubber company runs on it). Feature list read from the portal on 2 December 2026.
- **What** (same layout, six flow steps, English, German and French): the Rubber page (`/products/manufacturing-erp/rubber-manufacturing`) now shows ingredients and versioned compound formulas with approval, mixing orders weighed on the live scale within tolerance bands, lab release of the compound lot, rubber articles linked to customer parts with moulds, cure recipes and part specs, the moulding, extrusion, post-cure and finishing log on route card stages, mould cavity blocking, compound and incoming quality plans, and traceability from part to mix lot to ingredient lots, alongside the existing PO, challan, ITC-04 and GST flow. New lead, menu line, SEO description, one challenge (mix weights written by hand) and flow title "Compound to dispatch". The Rubber solution card (home page, /solutions, menus) matches.
- **Tour**: the page's Watch overview narration is re-voiced in the house voice (lewis-indian) to match the new steps; captions and scene lengths updated; new audio folder `public/audio/tours/rubber-polymer-moulding-v2/` (the old folder stays, unused).
- **Files**: `app/erp/_data/industries.ts`, `app/erp/_data/solutions.ts` (and its header note), `messages/en.json`, `de.json`, `fr.json` (`Industries.rubber-polymer-moulding`, `Solutions.rubber`, 7 new `Modules` labels), `app/erp/_data/tour-lines.json`, `tour-durations.json`, `tours.ts` (`AUDIO_DIR`), `public/audio/tours/rubber-polymer-moulding-v2/`.
- **Rollback**: revert the commit.

### Pending (next commit) — Manufacturing ERP page: missing modules from the portal added
Commit subject: `Manufacturing ERP page: add the portal modules it did not mention`
- **What**: the `/products/manufacturing-erp` page was checked against the portal's Manufacturing menu (115 items, read 2 December 2026). Every existing claim is in the portal (route cards by barcode scan, cycle counts with a variance reason, stage buy-offs, RI reservation, receipt tolerance, Material IDs, COC, OEE, IRN and e-way bill through ClearTax or Masters India, the Tally bridge, ITC-04 and read-only customer portal links), so nothing is removed. Same layout; the six chain steps gain one sentence and their missing modules as chips, in English, German and French:
  1. Leads, contract review, daily and monthly sales planning and the MRP run.
  2. Weighing station, customer returns and credit notes, challan corrections.
  3. Master price card, machine and scrap rates, tool inventory.
  4. Live monitoring with downtime and alarms, shift OEE report, load chart and schedules, NC programs and maintenance.
  5. NCR and CAPA, reject disposition, PPAP, calibration, supplier quality, quality genealogy and the traveler timeline.
  6. Quality dispatch release and dispatch gate exit; vendor payables and debit notes (also in the "In Synax" accounts card).
- **Files**: `app/erp/_components/product-pages/manufacturing-erp.tsx` (chain chips), `messages/en.json`, `de.json`, `fr.json` (`ProductPage.precision.chain.s1–s6.copy`, `accounts.inSynax.copy`, 14 new `Modules` labels).
- **Rollback**: revert the commit.

### Pending (next commit) — Staffing page: copy matched to the portal's Staffing menu
Commit subject: `Staffing page: describe what the Staffing module has`
- **What**: the `/products/staffing-resource-management` page now names what the portal's Staffing menu has (seen 2 December 2026), in English, German and French. The Staffing pages did not open for the login used, so the copy names the menu items and no longer describes how a screen works inside.
  - **Softened** (not verified): interview rounds with feedback, offers approved before they go out, every candidate linked to its requirement, replacements that keep the requirement's history, offers, onboarding and deployments passing through approvals.
  - **Renamed** to the menu's own names: resource performance → performance & risk; timesheets & project billing → work logs & timesheets, invoices & payments.
  - **Added** (in the menu, missing from the page): customers and SOW, work logs, invoices, payments, the staffing dashboard, reports and the audit trail (a fourth "after day one" card).
- **Also**: the Staffing product data and module groups (`products.ts`, `ProductData`, `ProductModules`: SOW, Audit trail, Invoices & payments added) and the Staffing solution card's capability label.
- **Files**: `messages/en.json`, `de.json`, `fr.json`, `app/erp/_components/product-pages/staffing.tsx`, `app/erp/_data/products.ts`, `app/erp/_data/solutions.ts`.
- **Rollback**: revert the commit.

### Pending (next commit) — Plant Workforce tour re-voiced without "work from home"
Commit subject: `Plant Workforce tour: new narration in the house voice`
- **What**: the Watch overview tour on the Plant Workforce industry page has new narration in the house voice (lewis-indian, Kokoro via `tools/voice-kit`), replacing the old Edge voice. Scenes 1 and 3 no longer say "work from home" (now "attendance and leave, overtime approval"); the other four scenes keep their words. The captions and the measured scene lengths are updated to match. Loudness is matched to the other tours (about -21.5 LUFS).
- **Cache**: the new MP3s live in a new folder, `public/audio/tours/plant-workforce-hcm-v2/` (the old folder is renamed), because `/audio` is cached for a long time; `tours.ts` points the tour there through a small `AUDIO_DIR` override.
- **Also**: `make-voice.mjs` now says KPI and KPIs as letters.
- **Files**: `public/audio/tours/plant-workforce-hcm-v2/scene-1.mp3` … `scene-6.mp3`, `app/erp/_data/tour-lines.json`, `app/erp/_data/tour-durations.json`, `app/erp/_data/tours.ts`, `tools/voice-kit/make-voice.mjs`.
- **Rollback**: revert the commit (the old folder and voice return).

### Pending (next commit) — HRMS claims matched to the portal across the site
Commit subject: `Site: HRMS claims match the HRMS module everywhere`
- **What**: the same corrections as the HRMS page, everywhere else HRMS is described: no work-from-home, no employee self-service, no "overtime approvals sync from biometric devices" (attendance comes from the devices; overtime is approved in Synax), and the budget planner no longer listed as an HRMS item (it stays under Work & Delivery, where it belongs). Leave policies and the holiday calendar, interviews and referrals, performance reviews, break pass limits and HRMS compliance are named instead. English, German and French.
- **Where**: the Plant Workforce industry page (lead, flow step 2), the Plant Workforce & HR solution card, the HRMS product data and module groups (`products.ts`, `ProductData`, `ProductModules`), the People row in `live.ts`, the benchmark and integration cards (`benchmark.ts`, `content.ts`), the chat assistant's HRMS answer, and the labels of the old animated HRMS tour scenes (`tours.ts`, unused since the HRMS film).
- **Not changed**: `tour-lines.json` still says "work from home" in the old HRMS tour (unused since the HRMS film), because its captions must match its recorded narration; the Plant Workforce tour is re-voiced in its own entry above. The platform-wide "audit trail on every posting" and the IT budget planner are not HRMS claims and are left as they are.
- **Files**: `messages/en.json`, `de.json`, `fr.json` (new `Modules` keys `interviews-referrals`, `break-pass-limits`), `app/erp/_data/products.ts`, `live.ts`, `industries.ts`, `solutions.ts`, `tours.ts`, `benchmark.ts`, `content.ts`.
- **Rollback**: revert the commit.

### Pending (next commit) — HRMS page: copy matched to the portal's HRMS module
Commit subject: `HRMS page: describe only what the HRMS module has`
- **What**: the `/products/hrms` page now describes only what the portal's HRMS menu has (checked 2 December 2026), in English, German and French.
  - **Removed** (not in the portal): employee self-service, work-from-home (the sample month's WFH days are now holidays), "overtime approvals sync from biometric devices", the payroll "audit trail on every posting", and the budget planner (not an HRMS item).
  - **Added** (in the portal, missing from the page): talent pool and employee referrals; the employee list with bench counts and Excel export; missing punch, late in and early out flags; leave policies and the holiday calendar; break passes with a limit; OT approval with who and when; CTC templates and the payroll verification-code lock (15 minutes); performance review cycles with score and variable pay; offboarding clearance (HR, IT, Admin, Finance), full and final settlement and the exit interview; the HRMS compliance dashboard.
- **Files**: `messages/en.json`, `de.json`, `fr.json` (`ProductPage.hrms`; new `Modules` keys `interviews-talent-pool`, `employee-referrals`, `attendance-leave`, `ctc-templates`, `performance-reviews`, `hrms-compliance`), `app/erp/_components/product-pages/hrms.tsx` (lifecycle modules), `app/erp/_data/solution-paths.ts` (workforce start path).
- **Rollback**: revert the commit.

### Pending (next commit) — Staffing: new Watch overview film, "The Monday Go-Live"
Commit subject: `Staffing: The Monday Go-Live, a dialogue film with Indian voices`
- **What**: the Staffing & Resource Management page's Watch overview now plays a new 2 min 11 s cinematic 2.5D film (1920×1080, 30 fps, no subtitles) set at an IT services firm, in the style of the manufacturing and HRMS films. The old animated staffing tour stays in `tours.ts`, unused.
- **Story**: Monday 09:30, a client goes live at eleven; two consultants have not joined, a contract ended unnoticed, and the invoice bills unapproved hours. Recruitment, onboarding, accounts and the client disagree. Flashback: an email requirement with the SOW in a folder, a chat promise, reply-all timesheets. Synax Staffing then shows requirements and SOW, the candidate pipeline, onboarding and deployments, timesheets, invoices and payments, and performance, risk and approved replacements. The go-live happens.
- **Claims**: the portal's Staffing pages did not open for this login, so the film shows only the Staffing menu items and what the site already says; panels are illustrations with demo data, no names, no money amounts.
- **Voices**: Kokoro via `tools/voice-kit`; narrator lewis-indian, seven Indian voices. `make-voice.mjs` now says SOW as letters.
- **Files**: `tools/staffing-crisis-video/` (new: `art-s.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the earlier rig and scripts), `app/erp/_data/tours.ts` (`staffingVideoTour`), `public/videos/staffing-monday-golive.mp4` and its poster, `tools/voice-kit/make-voice.mjs`, `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the Staffing page plays the animated tour again.

### Pending (next commit) — HRMS: new Watch overview film, "The Payday Shift"
Commit subject: `HRMS: The Payday Shift, a dialogue film with Indian voices`
- **What**: the HRMS page's Watch overview now plays a new 2 min 13 s cinematic 2.5D film (1920×1080, 30 fps, no subtitles) in the style of the manufacturing films. The old explainer (`hrms-explainer.mp4`, Edge voice) keeps its file but is no longer used.
- **Story**: payday, 06:50 at the plant gate. The morning shift will not start Line 2 because last month's overtime is missing from their salary; supervisor, HR, payroll and the gate register disagree. Flashback: paper overtime slips pinned to a notice board, and a register signed by hand for a friend. Synax HRMS then shows biometric attendance, overtime approval, break pass, leave and holiday policies, payroll with approval and a code lock, and the compliance dashboard. The line starts on time.
- **Claims**: only features seen in the portal's HRMS module on 2 December 2026. Panels are illustrations with demo data; no names, no money amounts.
- **Voices**: Kokoro via `tools/voice-kit` (Apache 2.0); narrator lewis-indian, seven Indian voices in all. `make-voice.mjs` now says HR and HRMS as letters.
- **Files**: `tools/hrms-crisis-video/` (new: `art-h.js`, `director.js`, `clips.json`, `check.js`, `README.md`, copies of the film 3 rig and scripts), `app/erp/_data/tours.ts` (`hrmsVideoTour` video), `public/videos/hrms-payday-shift.mp4` and its poster, `tools/voice-kit/make-voice.mjs` (SAY: HR, HRMS), `tools/voice-kit/LICENSES.md`.
- **Rollback**: revert the commit; the HRMS page plays `hrms-explainer.mp4` again.

### Pending (next commit) — Film 3: narrator re-voiced in lewis-indian
Commit subject: `Film 3: narrator in the lewis-indian house voice`
- **What**: the narrator of "The Missing Forty" (`public/videos/manufacturing-crisis-3.mp4`) now speaks in voice 14, lewis-indian (`bm_lewis:0.7+hm_omega:0.3`, speed 0.97). The plant manager, who had that voice, now uses George with Omega (`bm_george:0.65+hm_omega:0.35`, 1.06) so the two stay distinct. The story, visuals and other voices are unchanged; the timeline follows the new recordings (2:15.0).
- **Files**: `tools/mfg-crisis3-video/clips.json`, `audio/` (git-ignored), `durations.json`, `words.json`, `README.md`; `public/videos/manufacturing-crisis-3.mp4` and its poster.
- **Rollback**: revert the commit (the old video and voice files return).

### Pending (next commit) — Manufacturing ERP: one Watch overview button, film 3 only
Commit subject: `Manufacturing ERP: show only the Kokoro-voiced overview film`
- **What**: the Manufacturing ERP hero now has one **Watch overview** button, which plays film 3 ("The Missing Forty", Kokoro voices). The Watch overview 2 and Watch overview 3 buttons are gone, and the closing band's Watch overview also plays film 3. Films 1 and 2 (Edge voices, not cleared for commercial use) keep their files and `TOURS` entries but have no button.
- **Files**: `product-pages/shared.tsx` (new optional `soleTour` on `HeroCopy` and `ProductTail`), `product-pages/manufacturing-erp.tsx` (`soleTour={3}` on both). The `second` and `third` messages stay in en/de/fr, unused.
- **Rollback**: revert the commit, or put back `secondTourLabel={t("second")}` and `thirdTourLabel={t("third")}` in place of `soleTour={3}`.

### Pending (next commit) — Voice kit: sample 14 (lewis-indian) is the house voice
Commit subject: `Voice kit: make lewis-indian the default narrator`
- **What**: every Synax video from now on is narrated in voice 14, **lewis-indian** (`bm_lewis:0.7+hm_omega:0.3`, standard Indian accent, speed 0.97). `node make-voice.mjs film` with no number now uses it. Existing videos are not re-voiced.
- **Files**: `tools/voice-kit/make-voice.mjs` (`HOUSE_VOICE = 14`, usage comment).
- **Rollback**: revert the commit; `film` then asks for a voice number again.

### Pending (next commit) — Manufacturing ERP: "Watch overview 3" with film 3, "The Missing Forty", in Indian voices
Commit subject: `Manufacturing ERP: Watch overview 3, a new dialogue film with Indian voices`
- **What**: the Manufacturing ERP hero has a third button, **Watch overview 3** (German and French labels too). It plays a new 2 min 16 s cinematic 2.5D film, 1920×1080 at 30 fps, no subtitles. Watch overview and Watch overview 2 and their videos are unchanged.
- **Story**: the truck leaves in 30 minutes and 40 of the customer's 500 parts are missing. Dispatch, machine, stores, quality and accounts each have a different record. The cause is a paper rework slip that fell off a crate (flashback). Synax then keeps one record: customer challan and Material ID, machine count confirmed by the operator, inspection, material balance, Synax AI proposing the next step (the manager approves), then packing, GST invoice, IRN and e-way bill. The film ends with 500 of 500 and the truck leaving.
- **Voices**: new Indian voices for the narrator (Omega, sample 1) and seven speakers, made on this computer with Kokoro (Apache 2.0, commercial use allowed), not the unofficial Edge service. GST, PO, IRN and ERP are said as natural words.
- **Claims**: only what the site already states. The solution panels are illustrations with demo data, not portal screenshots. No names and no money amounts.
- **Code**:
  - `app/erp/_data/tours.ts`: `manufacturingVideoTour3` and its `TOURS` entry.
  - `product-pages/shared.tsx`: optional `thirdTourLabel`; `manufacturing-erp.tsx` passes it.
  - `messages/en.json`, `de.json`, `fr.json`: `ProductPage.precision.third`.
- **Files**:
  - `public/videos/manufacturing-crisis-3.mp4` (720p, about 12 MB) and `manufacturing-crisis-3-poster.webp`; the 1080p master is `video-exports/synax-manufacturing-crisis-3-1080p.mp4` (git-ignored).
  - Film source: `tools/mfg-crisis3-video/`.
  - Voice tool: `tools/voice-kit/` (the model, packages and recordings are git-ignored). Its packages and licences are listed in `tools/voice-kit/LICENSES.md`: no paid licence is needed, and the audio can be used commercially.
  - `tools/mfg-overview-film/get-clips.mjs` downloads stock clips for a separate film idea; this film does not use them.
- **Checks**: whoever speaks is in frame and visible, overlays stay on screen and clear of faces, no text overflows, and the panel numbers add up. I viewed only the poster image. **I did not watch or listen to the film**, and I did not run lint or type checks or open the page.
- **Rollback**: revert the commit (the button, the labels and the video go away).

### Pending (next commit) — HRMS and Staffing heroes: our own pictures, same style as Manufacturing ERP
Commit subject: `hrms and staffing heroes: designed pictures instead of stock photos`
- **What**: both pages now have a drawn picture in the same style as the Manufacturing ERP one (light sky panel, dot grid, orange glow, a centrepiece, six cards joined by dashed lines, a turning orange ring, gently drifting cards, a dark "live" card with a ticking count, a "Sample data" chip). **HRMS**: an employee ID badge (avatar, biometric arcs, a mini attendance strip) with Biometric (logs synced), Payroll (approval 1 to 4 of 4, ticking), Attendance (a month at a glance), Overtime approved, Leave and WFH, and the Audit trail around it. **Staffing**: a candidate with a green check inside a ring of the six hiring stages (four done, one current, one to come) with Requirement (2 CNC programmers), Deployed (on site 1 to 2 of 2, ticking), Candidates (3 matched), Offer approved, Interviews (feedback on file) and Timesheets (hours billed, invoiced) around it. Motion stops for reduced motion; the panel keeps its light palette in dark mode.
- **Replaced**: the HRMS team photo with its month-of-attendance card, and the Staffing circular interview photo with its orbiting stage chips and candidate list. The Staffing orbit styles ("Staffing hero orbit" in `globals.css`) and a few messages of the old heroes (`imgAlt`, `orbit`, the HRMS month legend) are now unused and can be deleted in a clean-up. The Usp section keeps its own copies of the attendance and candidate mocks.
- **Changed**: `product-pages/erp-hero-visual.tsx` (its parts are now exported as a small kit), new `product-pages/people-hero-visuals.tsx`, `hrms.tsx`, `staffing.tsx`, `messages/*.json` (`ProductPage.hrms.hero` and `ProductPage.staffing.hero`: about 45 messages; fr/de hold English placeholders, listed in `internationalisation.md`).
- **Checks**: see the run after this entry; not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Product pages: gaps covered (proof, module directory, built-for)
Commit subject: `product pages: proof strip on all three, module directory on Staffing, built-for cards on HRMS and Staffing`
- **Why**: from the content review: proof was thin, and HRMS and Staffing lacked sections the Manufacturing ERP page now has.
- **What**: (1) **Running on Synax** strip on Manufacturing ERP, HRMS and Staffing: Senwell Exports, Stacwell Rubber, Stacem France and Stacem Morocco, with the same words as the solution pages ("These Senwell Group companies run on Synax."). (2) **Staffing**: a "What is inside" directory of its three module groups (Requirements and candidates, Offers and onboarding, Deployments and performance). (3) **HRMS** and **Staffing**: a "Built for your teams" section with cards linking to the service pages (HRMS: Plant Workforce & HR and IT Services & Consulting; Staffing: IT Services & Consulting).
- **Not added on purpose**: a module directory on HRMS, because its lifecycle section already shows the modules as chips for every stage (it would repeat them); case studies, customer quotes and numbers, because none exist yet and nothing is invented. When you have a real reference, add it as a card in the proof strip. Pricing was set aside as agreed.
- **Changed**: `app/erp/_components/product-pages/shared.tsx` (new `ModuleDirectory`, `BuiltFor`, `ProofStrip`), `staffing.tsx`, `hrms.tsx`, `messages/*.json` (`ProductShared.modules`, `.builtFor`: 6 messages; fr/de hold English placeholders, listed in `internationalisation.md`).
- **Checks**: see the run after this entry; not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Manufacturing ERP hero: our own illustration instead of the stock photo
Commit subject: `manufacturing-erp hero: designed picture of a machined part and its record (for the Aero India show)`
- **Why**: the workshop photo was a stock image. For the Aero India show in Bengaluru (February) the page needs a picture that is ours, looks premium on a large display and speaks to aerospace and defence visitors.
- **What**: a designed picture drawn in code (SVG): a machined turbine disc (blade slots, bolt holes, bore, a turning orange ring, a tolerance mark) with six cards around it joined by dashed lines: Customer PO (PO-4471 Rev B), Material ID (customer-supplied, by challan), a live machine card whose count ticks (M-03, 46 to 50 of 50), First article approved (AS9100D controls), Certificate of conformance (carries the machining record) and the GST invoice (IRN done). All figures are sample data and the picture says so. It is sharp at any size, uses the site's navy, orange and sky colours and keeps its light palette in dark mode like the other illustrated screens. Motion: cards drift, the ring turns, the LIVE dot pulses; all off for reduced motion. The "Count from the machine" badge and the small Part passport card that sat on the photo were removed (the passport strip below the hero says the same).
- **Changed**: new `app/erp/_components/product-pages/erp-hero-visual.tsx`, `manufacturing-erp.tsx` (the hero picture block and the `next/image` import), `app/globals.css` (3 keyframes), `messages/*.json` (`ProductPage.precision.hero`: 17 messages, English copied into fr and de; the four messages of the old badge, card and image alt were removed). The photo file `public/images/products/manufacturing-erp.webp` is no longer used here.
- **Checks**: the served page contains the picture. Not seen in a browser, so please look at it on a laptop, a phone and on the biggest screen you will use at the show; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Manufacturing ERP page: shop floor, module directory and industries
Commit subject: `manufacturing-erp page: add shop floor and machines, module directory and built-for-industries sections`
- **Why**: machine monitoring now belongs to Manufacturing ERP (products menu), but the page only mentioned it in a badge and one FAQ answer; the module lists were lost when the duplicate "Machine to invoice" section was removed; and the industry pages were reachable only through a few cards.
- **What was added (page order: hero, customer material, shop floor, GST and Tally, modules, industries, start path, AI and works-with, FAQ, closing band)**: (1) **Shop floor and machines**: "The machine reports the count" with Plan, Run, Watch (the Shop Floor page's own wording) and "Connect your machines" (OEM connection, open FOCAS, no connection with operator confirmation). (2) **What is inside**: seven cards with the module names by area: Sales; Procurement and stores; Masters and tools; Production and shop floor; Quality (NCR/CAPA, PPAP, calibration, FAIR, COC and more); Dispatch and finance; Rubber and polymer moulding. All names come from the translated `Modules` list. (3) **Built for your industry**: five cards linking to the Precision, Rubber, Aerospace, Oil & gas and Machinery pages.
- **Changed**: `app/erp/_components/product-pages/manufacturing-erp.tsx`, `messages/en.json`, `fr.json`, `de.json` (`ProductPage.precision.shop`, `.modules`, `.industries`: 17 messages; French and German hold the English text as a placeholder; the Plan/Run/Watch and connection cards reuse the existing translated Shop Floor messages).
- **Checks**: the served page shows the three new sections in order. Not seen in a browser; no type check or lint, as agreed. The page is now about two screens longer.
- **Rollback**: revert the commit.

### Pending (next commit) — Manufacturing ERP page: more FAQ questions
Commit subject: `manufacturing-erp page: six product-specific FAQ questions`
- **What**: the FAQ went from 2 to 9 questions. Six are written for this product and come first: keeping customer-supplied material separate from own stock; ITC-04 for job work; starting a job by barcode; what the certificate of conformance carries; whether customers can see their own material; whether a separate MES is needed. Two portal questions follow (which machines can connect, how long onboarding takes) and "Is Synax free for small manufacturers?" was added. Every answer restates something the page, the product data or the portal FAQ already says; nothing new is promised.
- **Changed**: `app/erp/_components/product-pages/manufacturing-erp.tsx`, `messages/en.json`, `fr.json`, `de.json` (`ProductPage.precision.faq`, 12 messages). French and German hold the English text as a placeholder until translated (listed in `internationalisation.md`).
- **Checks**: the served page shows 9 questions. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Manufacturing ERP page: duplicated sections merged
Commit subject: `manufacturing-erp page: merge the AI and works-with sections, drop FAQ answers that repeat the Tally/GST section`
- **Analysis (sections in order)**: hero with the Part passport strip; "Your customer's material, accounted to the last piece"; "GST invoices with IRN. Books stay in Tally."; "Start with what hurts most"; "AI powered by Google Gemini, inside Manufacturing ERP"; "Works with the rest of Synax"; the FAQ; the closing band.
- **Duplications found and merged**: (1) the separate **AI section** and **"Works with the rest of Synax"** section both said "this product is part of one workspace"; they are now **one section**: an AI card first (title, one line, three points, link) followed by the related cards. (2) The FAQ's "Do we have to move our accounts out of Tally?" and "Does Synax generate e-invoices and e-way bills?" repeated, almost word for word, the "In Tally" and "E-invoice and e-way bill" cards of the GST section above, so they were removed from this page's FAQ (it keeps the machines and onboarding questions). The Part passport strip, the customer-material ledger and the GST section cover different ground and were kept; "Start with what hurts most" is a module order, not a repeat.
- **Also applies to**: HRMS and Staffing & Resource Management, because the merged section lives in the shared closing part of the product pages (their FAQs are unchanged).
- **Changed**: `app/erp/_components/product-pages/shared.tsx`, `product-pages/manufacturing-erp.tsx` (FAQ list), `messages/en.json`, `fr.json`, `de.json` (`ProductShared.ai.tag` removed).
- **Checks**: the served page has one "works-with" section and no separate AI section; the Tally and e-invoice questions are gone from its FAQ. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Product pages: the "Getting live" section removed
Commit subject: `product pages: remove the generic Getting live rollout section`
- **What**: the "Getting live: Phased, module by module" block (four phases: Discovery & mapping, Configuration & data setup, Pilot launch, Full rollout) is removed from Manufacturing ERP, HRMS and Staffing & Resource Management. It was the same text on every product page, said nothing about the product, and repeated the home page's "Rollout blueprint". Onboarding is still covered by the FAQ question "How long does onboarding take?" on each page and by the home page section.
- **Changed**: `app/erp/_components/product-pages/shared.tsx` (the block, its data and an unused import), `messages/en.json`, `fr.json`, `de.json` (the `ProductShared.rollout` group, about 20 messages each).
- **Checks**: the served product pages no longer contain the block. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — "Schedule a Demo" becomes "Schedule a Free Demo"
Commit subject: `copy: Schedule a Free Demo`
- **What**: every "Schedule a Demo" button now reads "Schedule a Free Demo" in English: the header button, the shared buttons used on the pages (`Nav.scheduleDemo`, `Buttons.scheduleDemo`), the closing band on the solution pages (`SolutionPage.cta.demo`) and the button at the end of the tour player.
- **Not changed**: French and German still say "Planifier une démo" / "Demo vereinbaren" (those languages are switched off and wait for translation; add "gratuite" / "kostenlose"), other demo wording ("Book a demo" in the chat, "Request Executive Demo" in the form, "Contact Sales"), and the code comments that mention the old label.
- **Changed**: `messages/en.json` (3 messages), `app/erp/_components/tour-player.tsx` (1 button).
- **Checks**: the served English home page shows the new label. Not seen in a browser; no type check or lint, as agreed. The longer label is about 5 characters wider, so check the header button on a narrow laptop.
- **Rollback**: revert the commit.

### Pending (next commit) — Home: "Manufacturing Pedigree" section removed
Commit subject: `home: remove the Manufacturing Pedigree (Industrial Heritage) section`
- **What**: the section with the label "Manufacturing Pedigree", the heading "Industrial Heritage. Purpose-Built Software.", the paragraph about Senwell Group's precision aerospace heritage and the four group-company tiles on its right is removed from the home page. The "Running on Synax" logos section and the security section stay.
- **Not removed**: the same wording is still used by the "Industrial heritage" block on /why-synax (it reads the same `Home.heritage` messages), so those messages stay.
- **Changed**: `app/erp/_components/landingpage.tsx` (the section and an unused import).
- **Checks**: the served home page no longer contains it. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Home "Market-Ready Platforms": the "AI built into every product" strip removed
Commit subject: `home products: remove the AI built into every product strip`
- **What**: the orange strip under the three product cards ("AI built into every product / Powered by Google Gemini, across Manufacturing ERP, HRMS and Staffing" with a link to the AI page) is gone. The same text still appears in the Products menu hover (`Nav.aiFeatureTitle`, `Nav.aiFeatureText`), and the AI is covered by the band at the end of "What sets Synax apart".
- **Changed**: `app/erp/_components/home-products.tsx` (the strip and its unused imports).
- **Checks**: the served home page no longer contains the strip. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Fix: the HRMS and Staffing tabs in "Market-Ready Platforms" did nothing
Commit subject: `home products: make the tabs work now that there are three products`
- **Cause**: the tabs (Manufacturing ERP, HRMS, Staffing) only scrolled the card row sideways. When the carousel had six products that worked. With three products, the three cards fit side by side on a desktop (each is a third of the width), so the row has nothing to scroll and the click had no visible effect. The old slider controls (position counter, progress bar and the two arrows) were just as useless there.
- **What changed**: a tab click now also marks that card as picked (an orange outline), moves keyboard focus to it and scrolls it into view if it is off screen; on phones and tablets, where the cards still slide, it scrolls the row as before. On desktop (`lg` and up) the slider controls are hidden and the row no longer has its own scroll or snap, since all three cards are visible. The outline shows for keyboard focus too.
- **Changed**: `app/erp/_components/home-products.tsx` only.
- **Checks**: the served home page carries the new classes and returns 200. Not seen in a browser, so please click each tab on a wide screen and on a phone width. No type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Home "What sets Synax apart": one row per product, AI as a band
Commit subject: `home USP: rows for Manufacturing ERP, HRMS and Staffing, AI band powered by Google Gemini`
- **Why**: the section showed AI, live machines and Tally/GST, while the site now sells three products (Manufacturing ERP, HRMS, Staffing & Resource Management). HRMS and Staffing were missing and everything read as manufacturing.
- **What it is now**: the headline is "Built in, not bolted on: manufacturing, people and staffing in one workspace" with a new lead and chips (Three products, one workspace; Works with Tally; Built in India; Audit trail on every posting; Agents only propose). Three numbered rows, **Manufacturing ERP first**: (1) Manufacturing ERP: "From the machine to the GST invoice, on one record" (the machine-board screen with its live cards, text about machine counts, customer material, COC / GST invoice / IRN / e-way bill, Tally bridge); (2) HRMS: "Attendance, overtime and payroll, approved before they are paid" (a sample month of attendance with weekday names in the visitor's language, and a four-step payroll approval that ticks off); (3) Staffing & Resource Management: "From the client's requirement to the person on site, and the invoice" (a sample requirement with three candidates and a six-step pipeline). Each row links to its product page. The old navy "machine to ledger" band is replaced by an **AI band**: "AI that proposes. You approve." with the working Approve card, three example questions (one per product) and a link to the AI page; it says AI is powered by Google Gemini and works inside all three products.
- **Removed**: the AI row with the dashboard picture and magnifier, the Tally/GST invoice row and the machine-to-ledger band (code and 8 groups of messages). The picture files `usp-ai-dashboard*.webp` are no longer used and can be deleted from `public/images`.
- **Changed**: `app/erp/_components/home-usp.tsx` (rewritten), `messages/en.json`, `fr.json`, `de.json` (`Usp` group: 2,038 keys in all).
- **French and German**: not translated yet. The new texts were copied in English into `fr.json` and `de.json` so the message check passes and nothing breaks when those languages are switched on; the list of those keys is in `internationalisation.md` ("Waiting for translation").
- **Checks**: message check passes; the served English home page contains the three rows and the AI band and no missing-message errors. Not seen in a browser; no type check or lint, as agreed. Please look at the two new mock screens (sample data) and the AI band on mobile and in dark mode.
- **Rollback**: revert the commit.

### Pending (next commit) — Manufacturing ERP page: duplicate "Machine to invoice" section removed
Commit subject: `manufacturing-erp page: remove the Machine to invoice chain that repeats the Part passport`
- **What**: on /products/manufacturing-erp the section "Machine to invoice: Each document carries the one before it" (six numbered steps with module chips) repeated the "Part passport: one part, one record" strip in the hero (the same six steps: customer PO, material lot, route card, machine and operator, COC, invoice). It is removed; the page now goes from the hero straight to "Job-work native" (customer material).
- **Lost with it**: the module chips under each step (the Sales & Procurement, Stores & Logistics, Masters and Tools, Production, Shop Floor and Machines, Quality and Finance lists read from the portal menu on 2 December 2026) are no longer shown on this page. They are still in `ProductModules` and the Modules directory on /solutions. If you want them kept, they could be added to the Part passport strip as a short list or as a collapsible "Modules behind each step".
- **Changed**: `app/erp/_components/product-pages/manufacturing-erp.tsx` (section, `CHAIN` data and the imports only it used), `messages/en.json`, `fr.json`, `de.json` (the `ProductPage.precision.chain` group removed).
- **Checks**: see the message check run after this change; the served page no longer has the section. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Footer: "See Synax on your own operation" band removed
Commit subject: `footer: remove the See Synax on your own operation demo band`
- **What**: the band at the top of the footer ("See Synax on your own operation", "A 30-minute walkthrough with your products, people and plants.", the "Schedule a Demo" and "Contact Sales" buttons) is gone. The footer now starts with its link columns. The "Contact Sales" link in the Company column and the other demo entry points (header button, page bands, chat) are unchanged.
- **Changed**: `app/erp/_components/home-footer.tsx` (the band and the unused `ArrowRight` import), `messages/en.json`, `fr.json`, `de.json` (the two messages only the band used, `Footer.ctaTitle` and `Footer.ctaBody`; 2,012 keys in all).
- **Checks**: message check should pass (see below); the served footer no longer contains the band. Not seen in a browser; the footer is laid out to fill the screen height, so look at how the remaining content is centred. No type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Language menu: French and German switched off for now
Commit subject: `i18n: offer only English in the language menu until production`
- **Why**: the content is being written and changed in English first (Services, Google Gemini, new headlines...), so the French and German texts are out of date.
- **What**: the header's language menu now offers only English; with one choice it is hidden altogether (desktop and mobile). A visitor who opens /fr or /de by address still sees the menu with their current language and English, so nobody is stranded. The routes, the message files and the sitemap are unchanged, so /fr and /de still work and are still listed for search engines.
- **Switch back on**: set `SWITCHER_LOCALES` in `i18n/routing.ts` to `["en", "fr", "de"]` (steps for bringing the translations up to date are in `internationalisation.md`, "Turning French and German back on").
- **Changed**: `i18n/routing.ts` (new `SWITCHER_LOCALES`), `app/erp/_components/language-switcher.tsx`, `internationalisation.md`.
- **Checks**: the served English home page no longer has the language button; /fr and /de still show it. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — "Solutions" renamed to "Services" across the site (texts)
Commit subject: `copy: rename Solutions to Services (Leistungen in German) everywhere`
- **What**: the header tab, the mobile menu, the footer column and "All services" link, the /solutions page (browser title and description, social title, label, intro, "How far each service reaches", the table caption and legend, "Service pages", "One workflow behind every service", the closing banner "Tell us the problem. We will show you the service."), the animated overview description, the home "View services by / Explore this service / See every service in detail" controls, the breadcrumbs on the solution pages and the 404 page, "The products behind this service" and the HRMS related card now say Service(s) in English, Services in French and **Leistung(en)** in German (instead of Lösung(en)). French wording was re-phrased where gender changes (ce service, il s'étend).
- **Not changed, on purpose**: the web addresses (`/solutions`, `/solutions/<slug>`), the sitemap paths and file/folder names. Renaming them would need new URLs plus permanent redirects from the old ones (and would drop the existing search ranking until redirects are picked up). The message group names (`Solutions`, `SolutionsPage`) and the words "solution" in some marketing sentences that are not about this section (for example "Product Solution" tags on the home carousel, "Industry-Focused Solutions", the sentence under the comparison heading) were left as they are.
- **Changed**: `messages/en.json`, `fr.json`, `de.json` (27 messages each), plus the two English labels in `app/erp/_components/industry-page.tsx` (legacy template) and `app/erp/_data/content.ts` (a data label).
- **Checks**: message check passes (2,014 keys); the served /solutions page titles are Services / Services / Leistungen in English, French and German. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — Fix: "our own LLM" replaced by "Google Gemini" everywhere
Commit subject: `copy: Synax AI is powered by Google Gemini, not our own LLM`
- **Why**: the products menu hover text said "Powered by our own LLM, across Manufacturing ERP, HRMS and Staffing", and the same claim appeared in eight more places, but Synax AI is built on Google Gemini. A false technology claim on a public site is a trust and legal risk.
- **What changed (English, French and German, 9 messages each)**: "Powered by Google Gemini, across Manufacturing ERP, HRMS and Staffing" (products menu, `Nav.aiFeatureText`); the products page lead and meta description; the home AI feature text; the /why-synax reason "AI powered by Google Gemini, with an approver" and its comparison row ("Built in, powered by Google Gemini, approval-first"); the product-page AI band ("AI powered by Google Gemini, inside {name}" and its lead); and the chat assistant's product answer. French uses "propulsée par Google Gemini", German "auf Basis von Google Gemini" / "Angetrieben von Google Gemini". The word "LLM" no longer appears in any message file. Three code comments (`site-nav.tsx`, `product-pages/shared.tsx`, `_data/products.ts`) were updated too.
- **Not changed**: the privacy policy text in `app/erp/_data/legal.ts`, which already names Google Gemini and OpenRouter as AI providers the administrator can switch on. If Gemini is the only provider that is actually used, that wording may need a lawyer's review.
- **Checks**: message check passes (1,980 keys); the served home page shows the new text in English and French. Not seen in a browser; no type check or lint, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — /why-synax hero: pillar cards no longer overlap, "Synax at a glance" fits the first screen
Commit subject: `why-synax hero: stack the pillar cards without overlap and tighten the hero so the glance row is in view`
- **Why**: in the fan on the right of the hero the cards covered each other (card 2 hid the heading of card 1), and the "Synax at a glance" row sat below the first screen.
- **What changed**: the three cards now sit one under the other in reading order (1, 2, 3) with a 16 px gap and are 24 rem wide; each keeps a small sideways nudge (0, 40 and 16 px) and a tilt of about 1 degree, so the fanned look stays but nothing overlaps at rest. The cards are in normal flow (no absolute positions, no fixed 26 rem column), so they can never collide whatever the text length is in another language. The bob was reduced to 4, 5 and 3 px so neighbours never touch while moving; a hovered card still comes forward over the others. To make the glance row fit, the hero's top and bottom padding on desktop and the gap above the glance row were reduced (the existing `HeroFit` still scales the hero down on short screens as before).
- **Changed**: `app/erp/_components/why-hero.tsx` only.
- **Checks**: /why-synax and /fr/why-synax return 200 with the new classes. Not seen in a browser; no type check or lint, as agreed. Please look at a 1366x768 laptop and a 1920x1080 screen: if the glance row is still below the fold, say which screen and I will cut the card text or the card height further.
- **Rollback**: revert the commit.

### Pending (next commit) — /why-synax hero: new headline in all three languages
Commit subject: `why-synax hero: headline Built by manufacturers and corporates, in en/fr/de`
- **What**: the hero headline of /why-synax is now "Built by manufacturers and corporates, for manufacturers and corporates" (the English text was edited by the owner). The French and German headlines still had the old text ("Pourquoi les leaders de l'industrie choisissent Synax" / "Warum Branchenführer Synax wählen"), so they were brought in line: "Conçu par des industriels et des grands groupes, pour des industriels et des grands groupes" and "Von Fertigern und Konzernen gebaut, für Fertiger und Konzerne". The first half is the coloured part. The extra slogan line ("Shop-floor experience. Corporate-grade control. One ERP.") that was tried above the paragraph was removed again, as asked, together with its message; the hero is back to tag, headline, positioning paragraph, tour button and three ticks.
- **Changed**: `app/erp/_components/why-hero.tsx` (slogan line removed), `messages/en.json`, `fr.json`, `de.json` (`Why.hero.title` in fr and de; `Why.hero.slogan` removed; 1,980 keys in all). Note: Meta title and description of the page (`Meta.why`) were not changed and still use the old wording.
- **Checks**: message check passes; the served /why-synax, /fr/why-synax and /de/why-synax show the new headline and no slogan. Not seen in a browser. No type check or lint run, as agreed.
- **Rollback**: revert the commit.

### Pending (next commit) — /why-synax: the three pillar cards bob gently in place
Commit subject: `why-synax hero: slow in-place bob on the three pillar cards`
- **What**: the three cards on the right of the /why-synax hero (Job-work native, Machine to invoice, AI that acts) now float slowly up and down on the spot, like something resting on water. Each card has its own speed, start offset and height (6.5 s / 6 px, 7.5 s / 8 px, 5.5 s / 5 px, plus a 1 px sideways drift), so they never move together. Hovering a card pauses it so the text can be read, and brings that card forward above the other two: it is raised a layer (`hover:z-20`) and, with a 0.5 s soft ease, lifts 8 px, grows 4%, straightens its tilt and gets a deeper shadow and border (the `translate`, `scale` and `rotate` properties, which add to the bob); when the pointer leaves it eases back to its own place and layer and keeps bobbing. (A layer change itself cannot be animated, so the lift and growth are what make it feel smooth.) The same happens on keyboard focus inside a card. It is off for `prefers-reduced-motion`.
- **How**: a `synax-why-bob` keyframe in `app/globals.css` that animates `transform` (so it adds to the cards' own tilt, which uses the separate `rotate` property); the per-card numbers are the `BOB` constant in `app/erp/_components/why-hero.tsx` (`--bob-t` duration, `--bob-d` offset, `--bob-y` height, `--bob-x` drift).
- **Checks**: typecheck and lint pass; the CSS parses; /why-synax in `/`, `/fr` and `/de` returns 200 and carries the class. Not seen in a browser, so the amplitude and speed are a first guess.
- **Rollback**: revert the commit.

### Pending (next commit) — Header colours now match the hero exactly
Commit subject: `header tint: paint the header with the hero's own colours and glow`
- **Why**: in a screenshot of /security the header (a paler, greyer blue with its own middle dip) did not match the hero below it (`#B9E8FF` at the glow, `#DFF2FE` to the sides): a visible step at the seam, plus a 1 px light line along the header's bottom edge (the header gradient repeated into its transparent border).
- **What changed**: instead of hand-picked colours, the header is painted with the hero's own recipe: the same theme tokens (`--color-sky-100`, `--color-sky-300`, `--color-slate-50`, `--color-slate-100`, `--color-orange-200`) and, where the hero has a glow, the same glow continued upward. For /security, /why-synax and /solutions that is `sky-100` plus a `sky-300` 40% circle centred at 30% of the width + 192 px and 96 px below the hero's top edge (the hero's `absolute -top-24 left-[30%] size-96 bg-sky-300/40 blur-3xl`). Checked in numbers: the recipe gives `#B4E6FE` at the glow centre and `#DFF2FE` away from it, against `#B9E8FF` and `#DEF2FF` measured in the screenshot. The seam line is fixed (`background-origin: border-box`, `no-repeat`).
- **Tones now (6)**: `cream` (home, product pages: page colour plus the hero's faint orange glow, estimated, not measured), `skyglow` (/security, /why-synax, /solutions), `sky` (/products, legal pages, IT Services page: flat `sky-100`), `paper` (Precision page: `slate-50`), `grey` (Workforce page: `slate-100`), `none` (white: the four dark photo heroes and the 404 page). Dark mode unchanged. The earlier "deeper middle, very light sides" look is replaced by matching the hero, so the header is no longer lighter at the sides than the hero.
- **Changed**: `app/globals.css` (the "Header tint" block was rewritten), `app/erp/_components/site-nav.tsx` (`headerTone` returns the six tones).
- **Checks**: typecheck and lint pass; the CSS block parses; the served `data-tone` is right on 10 routes. Not seen: the dev server was slow to send the new stylesheet; restart it once and compare the seam on /security, /why-synax and home at the top of the page and after scrolling. If the home page's cream does not match, send a screenshot of the top of the home page and the value can be measured like the sky one.
- **Rollback**: revert the commit.

### Pending (next commit) — Header logo: transparent background on the tinted header
Commit subject: `header logo: transparent copy so the header tint shows around it`
- **What**: on the new tinted header the colour logo showed as a white rectangle, because `public/images/synax-pro.webp` has an opaque white background (RGB, no alpha). A transparent copy was made with a "colour to alpha" pass (each pixel's opacity is its distance from white, and the white is removed from its colour, so the anti-aliased edges stay smooth): new file `public/images/synax-pro-clear.webp` (480 x 160, with alpha, 22 KB). The header's light-theme logo now uses it. A test render on the cream and sky header colours showed clean edges.
- **Side effect**: the inside of the white "PRO" pill now shows the header colour instead of white (it is part of the old white background). It reads as a cut-out; say so if you want the pill filled white again.
- **Changed**: `app/erp/_components/site-nav.tsx` (one `src`), new `public/images/synax-pro-clear.webp`. The original `synax-pro.webp` stays in `public/images` (new file name because images are cached for 30 days). The dark-theme logo (`synax-pro-light.webp`, already transparent) is untouched.
- **Checks**: typecheck passes; the served home page references the new file. Not looked at in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Header takes the tint of the hero (light mode) and the missing Security title
Commit subject: `header: hero-matching tint with a centre dip; fix missing Security.process.audit.title`
- **What it does (light mode)**: the header no longer cuts across the hero as a white bar. It copies the hero's shading: a slightly deeper colour behind the menu in the middle and a very light colour at both sides, with no bottom line while the page is at the top, so header and hero read as one surface. After a scroll it gets a hairline, a faint shadow and a little more transparency (the blur stays). Tones: **cream** (middle `#FFEACF`, sides `#FFFCF8`) on the home page and the six product pages; **sky** (`#CDE6FA` / `#F5FBFF`) on /products, /solutions, /why-synax, /security, the legal pages and the IT Services solution page; **grey** (`#E5EAF1` / `#F8FAFC`) on the Precision and Workforce solution pages; the four solution pages with a dark photo hero (aerospace, oil and gas, machinery, rubber) and the 404 page keep the plain white header. Dark mode is unchanged. The language and theme buttons got a solid fill so they stay clear on the tint.
- **Fix**: the English, French and German Security page showed the raw text `Security.process.audit.title` as the fourth card's title (the message was missing). Added: "Audit history" / "Historique d’audit" / "Prüfhistorie" (the same words as the portal's audit statement).
- **Changed**: `app/erp/_components/site-nav.tsx` (`headerTone(path)`, a scroll flag, `data-tone` / `data-scrolled` on the header), `app/globals.css` ("Header tint" block: the colours are the `--hdr-mid` / `--hdr-edge` variables per tone), `language-switcher.tsx`, `theme-toggle.tsx` (one class each), `messages/en.json`, `fr.json`, `de.json` (one message each).
- **Tuning**: to make the middle deeper or the sides lighter, change `--hdr-mid` / `--hdr-edge` of a tone; `--hdr-a` (88%) is the opacity after scrolling; the width of the dip is the `55%` in the `radial-gradient`. To add a page to a tone, edit `headerTone`.
- **Checks**: typecheck and lint pass; `node tools/check-messages.mjs` passes (1,879 keys); the new CSS block parses cleanly; the served HTML has the right `data-tone` on 12 routes in `/`, `/fr`, `/de` (cream, sky, grey, none as listed) and the Security page shows "Audit history". **Not seen**: the dev server kept serving the old stylesheet when I checked, so the colours themselves are unviewed. Restart the dev server once, then look at the header on home, /security and an aerospace page, at the top and after scrolling.
- **Rollback**: revert the commit.

### Pending (next commit) — Chat support widget (dummy answers, ready for an API)
Commit subject: `chat support: floating chat widget with a dummy transport, en/fr/de`
- **What it does**: a round chat button in the bottom-right corner of every page opens a chat panel (modelled on the Keka support chat): header with the assistant's name and an expand / close button, a conversation with typing dots and message times, quick-reply chips (Book a demo, Which product fits me?, Pricing and free plan, Talk to a person), a message box, and an email box ("Don't have time to wait? Leave your email address..."). After the email is left the chat ends ("Your chat has ended. To start a new chat, click here."). The first greeting appears the first time it is opened; an orange dot marks the unread greeting.
- **Dummy for now**: answers are canned and translated (English, French, German). It matches keywords (demo, price, Tally, GST, machines, HR, security, products, person) and otherwise asks for an email. **Nothing is sent anywhere and no address is stored**; the email only appears in the on-screen "thanks" line. The panel says it is an automated assistant, so visitors are not told a person is typing. Answers only restate things the site already says (free for SMEs under 50 employees, Tally bridge, GST/IRN/e-way bill, FOCAS, HRMS, tenants and audit history).
- **Later (the API)**: everything the widget needs from a backend is the small `ChatTransport` interface in `chat-transport.ts` (`send(text, intent)` and `sendEmail(email)`, both returning agent replies). Write a transport that calls your support API and the lead webhook, and pass it as `<ChatWidget transport={...} />` in `erp-shell.tsx`; the widget does not change.
- **Details**: the conversation is kept for the browser tab (sessionStorage, key `synax.chat`), so it survives moving between pages and reloads; it is hidden while the demo or tour window is open; on small screens the button sits above the home page's sticky "Schedule a Demo" bar; Escape closes the panel and returns focus to the button; the panel is a non-modal dialog and the messages are a live region for screen readers; motion is off for `prefers-reduced-motion`; dark mode follows the site tokens; the email note links to the privacy page.
- **New files**: `app/erp/_components/chat-support/chat-widget.tsx`, `chat-support/chat-transport.ts`. **Changed**: `erp-shell.tsx` (mounts `<ChatWidget />`), `globals.css` (two small keyframes), `messages/*.json` (new namespace `Chat`, 49 messages per language).
- **Checks**: typecheck and lint pass; `node tools/check-messages.mjs` passes (1,878 keys); the served `/`, `/fr`, `/de`, product and solution pages contain the translated launcher; the dummy transport was run in Node with sample questions in all three languages and picked the right answer (two keyword gaps found that way were fixed: German "kostet", and "Lohnabrechnung" being read as an invoice). Not tried in a browser, so layout on phones and the panel size are unchecked.
- **Rollback**: revert the commit, or remove `<ChatWidget />` from `erp-shell.tsx` to hide it.

### Pending (next commit) — Footer: "Senwell Group" links to the Senwell Exports site
Commit subject: `footer: make Senwell Group in the intro a link to senwellexports.com`
- **What**: in the footer intro ("Synax is a unified business suite by Senwell Group: ...", in English, French and German) the words "Senwell Group" are now a link to https://senwellexports.com/ (the same address as the "Senwell Exports" link in the footer's Senwell Group column). It opens in a new tab with `rel="noopener noreferrer"`, has a screen-reader note "opens in a new tab", a hover colour and a visible focus outline. Before, it was only bold text.
- **Changed**: `messages/en.json`, `fr.json`, `de.json` (`Footer.intro`: `<strong>` became `<link>`), `app/erp/_components/home-footer.tsx` (the `link` renderer). The footer is on every page, so the link is everywhere.
- **Checks**: typecheck and lint pass; `node tools/check-messages.mjs` passes (1,829 keys); the served `/`, `/fr` and `/de` footers contain the link. Not looked at in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Fix: French headline showed <b> tags as text
Commit subject: `fix fr Usp.title apostrophe before a bold tag; check-messages flags it`
- **What**: on `/fr` the USP headline read "l<b>IA</b>, ... <b>Tally</b>" with the tags visible. In ICU message format a straight apostrophe next to `<` or `{` starts a quoted (literal) section, so `l'<b>IA</b>` swallowed the tag. The message now uses the typographic apostrophe: `l’<b>IA</b>`.
- **Changed**: `messages/fr.json` (`Usp.title`), `tools/check-messages.mjs` (new check: a straight apostrophe next to `<`, `>`, `{` or `}` is reported, with the fix). A scan of all three message files found no other case.
- **Checks**: `node tools/check-messages.mjs` passes (1,829 keys) and, tested on the old text, the new check fails as intended; the served `/fr` page now renders the bold span. Not looked at in a browser.
- **Rule for new French text**: write `’`, not `'`, directly before a tag or placeholder (or double the straight one: `''`).
- **Rollback**: revert the commit.

### Pending (next commit) — Fix: German product cards in the home hero overflowed
Commit subject: `fix hero product cards: hyphenate long German words`
- **What**: in `/de` the six product cards around the hero dashboard let long words ("Maschinenüberwachung", "Ressourcenmanagement", "Mitarbeiterlebenszyklus") run past the card edge and leave a lone "&" on its own line. The text block of each card now has `hyphens-auto break-words` (the page already declares `lang="de"`, so the browser hyphenates: "Maschinen-überwachung").
- **Site-wide**: a rule in `app/globals.css` ("German hyphenation", `@layer base`) now applies `hyphens: auto` and `overflow-wrap: break-word` to headings, paragraphs, list items, links, buttons, labels and table cells on every page where `<html lang="de">`, so long compounds break with a hyphen instead of overflowing. Words are split only when they would not fit, never in `whitespace-nowrap` or truncated text, and never shorter than 7 letters. French and English are unchanged. Remove the block to undo it.
- **Changed**: `app/erp/_components/home-hero.tsx` (one class list). No messages changed.
- **Checks**: typecheck passes; the served `/de` HTML carries the classes. Not looked at in a browser; other German pages may have similar long-word spots.
- **Rollback**: revert the commit.

### Pending (next commit) — Home page: smooth scroll reveals, hero entrance and parallax glows
Commit subject: `home page motion: expo-out scroll reveals, staggered hero entrance, parallax glows`
- **Why**: studied keka.com's home page. It runs on GSAP + ScrollTrigger + Lenis: long "expo out" entrances (1.4 to 2 s), headings, paragraphs and cards fading and rising in as they reach the viewport (cards with a small stagger), a staggered hero (headline, then copy, then buttons), and scroll-scrubbed parallax. Most of our home sections had no scroll motion at all (only the Rollout section used `Reveal`).
- **What it does**: (1) the hero headline, buttons and ticks now enter one after another on load, and the hero visual rises with the same soft easing; (2) every home section reveals as it scrolls in: section headers (tag, title, lead, chips) one after another, card grids with a 70 ms stagger (Purpose pillars, security cards, client logos, comparison cards, heritage cards, AI capability cards), large blocks (product carousel, solutions panel, USP rows, the navy band, the chat mock) rising further; (3) the two orange glows behind the Synax AI section drift slowly with the scroll. Everything is off for `prefers-reduced-motion`.
- **How**: no new library. `app/globals.css` ("Home page motion"): keyframe animations that only define the `from` state, so after playing, the element returns to its own styles and its hover effects are untouched; only opacity and transform are animated. Markup opts in with `data-anim="rise|rise-lg|scale|fade"`, `data-anim-stagger="..."` (its direct children reveal in turn) and `data-parallax="0.14"`. New `app/erp/_components/home-motion.tsx` (renders nothing) marks elements `data-in` once with an IntersectionObserver and moves parallax layers on scroll through one `requestAnimationFrame`. `erp-shell.tsx`'s `<noscript>` rule keeps everything visible without JavaScript.
- **Changed**: `globals.css`, `home-motion.tsx` (new), `landingpage.tsx`, `home-hero.tsx`, `home-products.tsx`, `home-sectors.tsx`, `home-usp.tsx`, `home-comparison.tsx`, `home-purpose.tsx`, `erp-shell.tsx`.
- **Not copied from keka.com, on purpose**: Lenis smooth-scroll (it takes over the wheel; risky next to our sticky jump bars, modals and anchor links), count-up numbers (the home page has no headline statistics, and we do not add numbers), horizontal pinned sliders.
- **Checks**: typecheck passes; lint has no errors in the changed files; the served `/`, `/fr` and `/de` HTML carries the new attributes (11 `data-anim`, 16 `data-anim-stagger`, 2 `data-parallax`). The three hero classes (`synax-enter`) are in the compiled code but the running dev server kept serving the old hero markup, so restart the dev server once. Timings confirmed by the owner after viewing the tightened version (earlier pass 1.15 s reveals / 90 ms stagger / 1.4 s hero; now 0.9 s / 70 ms / 1 s, hero delays 80, 260 and 400 ms, reveal starts when an element is 10% inside the screen).
- **Tuning**: the three numbers that set the feel are variables at the top of the "Home page motion" block in `globals.css`: `--synax-enter-dur` (hero text on load), `--synax-reveal-dur` (one scroll reveal) and `--synax-stagger` (gap between siblings); the hero delays are the `[--enter-d:...]` classes in `home-hero.tsx`, and the rise distance is `--anim-y` (28 px, 44 px for `rise-lg`).
- **Rollback**: revert the commit. To switch the scroll reveals off only, remove `<HomeMotion />` from `landingpage.tsx` and delete the `[data-anim]` hidden-state rule in `globals.css`.

### Pending (next commit) — Legacy Manufacturing ERP address redirects
Commit subject: `redirect /cloud-erp-software/manufacturing-management to /products/manufacturing-erp`
- **What it does**: `/cloud-erp-software/manufacturing-management`, `/fr/...` and `/de/...` now answer with a permanent redirect (308) to `/products/manufacturing-erp` in the same language. Before, this old address showed the generic English product page, which duplicated the real Manufacturing ERP page.
- **Changed**: `next.config.ts` (two redirect rules: one for English, one for `/fr` and `/de`, because redirects run before the language proxy). Nothing else; the old route folder, `product-page.tsx` and the English product fields in `products.ts` are now unreachable and can be deleted in a clean-up.
- **Checks**: typecheck passes; on the dev server the three old URLs return 308 with the right `Location`, and the target pages return 200. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 3 (part 6): sitemap.xml and a translated 404 page
Commit subject: `i18n phase 3f: add sitemap.xml with hreflang alternates and a localised 404 page`
- **What it does**: `/sitemap.xml` now exists and lists every page in English, French and German (60 URLs), each with its other-language versions and `x-default`. Unknown addresses (`/nope`, `/fr/nope`, `/products/unknown`, `/de/solutions/unknown`) show a translated 404 page inside the normal header and footer (`noindex`), still answering with HTTP 404. Before, they showed Next.js's plain English 404.
- **New files**: `app/sitemap.ts`, `app/[locale]/not-found.tsx`, `app/[locale]/[...rest]/page.tsx` (catch-all that calls `notFound()`), `i18n/site.ts` (`SITE_URL`, now shared with `app/[locale]/layout.tsx`). Messages: new namespace `NotFound` (1,829 messages per language).
- **Deployment note**: set `NEXT_PUBLIC_SITE_URL` in production, otherwise the sitemap lists `http://localhost:3000`. `robots.txt` is not added.
- **Known**: the legacy `/cloud-erp-software/manufacturing-management` page (not in the sitemap) is redirected in the entry above. In the dev server the 404 page's HTML is wrapped in Next's own error shell (no `lang` attribute in the first HTML); this was the same before and should be checked on a production build.
- **Checks**: typecheck passes; `node tools/check-messages.mjs` passes (1,829 keys); lint has no errors in the new files; on the dev server `/sitemap.xml` returns 200 `application/xml` with 60 `<url>` entries, and the five unknown-address cases return 404 with the page title in the right language. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 3 (part 5): the six product pages in French and German
Commit subject: `i18n phase 3e: translate the six product pages, their shared sections and the AI chat board (en/fr/de)`
- **What it does**: `/products/<slug>` follows the language (`/fr`, `/de`) for Manufacturing ERP, Work & Delivery Management, HRMS, Staffing & Resource Management, Shop Floor & Machine Monitoring and AI & Business Intelligence: heroes, every body section, "Start with what hurts most", the rollout phases, "Works with the rest of Synax", the FAQ (portal and product-specific entries), the closing band, the animated "Ask Synax AI" board, and the browser titles and descriptions. English is unchanged. French and German are drafts that need native review.
- **Messages**: new namespaces `ProductShared`, `ProductPage.<key>` (one group per product), `AiBoard`, `ProductMeta`; eight HR module names added to `Modules`. 1,820 messages per language.
- **Changed**: `product-pages/shared.tsx` (`StartPath` now takes a `solution` prop for the translated pain line; `ProductTail` translates product names and the portal FAQ), `manufacturing-erp.tsx`, `work-delivery.tsx`, `hrms.tsx`, `staffing.tsx`, `shop-floor.tsx`, `ai-bi.tsx`, `ai-ask-board.tsx`, `app/[locale]/products/[slug]/page.tsx` (translated metadata). `products.ts` is unchanged.
- **Kept English on purpose**: tour names (tours are looked up by title), the product name sent with the demo form, tour captions/audio (phase 4).
- **Checks**: typecheck passes; `node tools/check-messages.mjs` passes (1,820 keys); lint has no errors in the changed files; all six pages in `/`, `/fr` and `/de` return 200 on the dev server with translated titles and no raw message keys or English sentences left in the French/German HTML. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 3 (part 4): the seven solution pages in French and German
Commit subject: `i18n phase 3d: translate the solution pages and the module groups (en/fr/de)`
- **What it does**: `/solutions/<slug>` follows the language (`/fr`, `/de`) for aerospace-defence, oil-gas-energy, precision-cnc-machining, it-services-staffing, industrial-machinery-equipment, plant-workforce-hcm and rubber-polymer-moulding: hero (all five compositions), the "at a glance" band, jump bar, challenges, flow, module groups, product cards, FAQ, other industries, closing band, and the browser title and description. English is unchanged. French and German are drafts that need native review.
- **Messages**: new namespaces `SolutionPage` (template and hero words) and `ProductModules` (the three module groups of all seven products, reused later by the product pages); `Industries.<slug>` extended with the page text; one new module name (`Modules.itc-04-data-pack`). 1,328 messages per language.
- **Changed**: new `app/erp/_data/localize.ts` (`localizeIndustry`, `localizeModules`); `industry-page-premium.tsx`, `industry-heroes.tsx`, `industries.ts` (optional `titleHead`/`titleTail`, `tourTitleOf()`), `app/[locale]/solutions/[slug]/page.tsx` (translated metadata). `products.ts` is unchanged.
- **Kept English on purpose**: the tour name (tours are looked up by it), the demo form's product value, and tour captions/audio (phase 4).
- **Checks**: typecheck passes; `node tools/check-messages.mjs` passes (1,328 keys); lint has no errors in the changed files; all 7 pages in `/`, `/fr` and `/de` return 200 on the dev server with translated titles, headings and section text, no raw message keys, English unchanged. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 3 (part 3): Why Synax and Security & Trust in French and German
Commit subject: `i18n phase 3c: translate /why-synax, /security, the portal's own statements and the page titles (en/fr/de)`
- **What it does**: `/why-synax` and `/security` now follow the language (`/fr`, `/de`): heroes, the three pillars, the flow, the five reasons, the animated "one part, two ways" scene, the comparison table, pricing, FAQ, heritage, the six controls, the posting checks, compliance, shared responsibility, privacy and terms, and the closing bands. Their browser titles and descriptions are translated. The four security cards on the home page and the footer tagline are translated too. 945 messages per language; French and German are drafts that need native review.
- **Messages**: new namespaces `Live` (the portal's positioning line, the 3 pillars, the 6 flow steps, the 4 security statements, pricing and the 4 compliance statements), `Benefits` (the 5 platform benefits), `Why`, `WhyRace`, `ReasonTabs`, `Security`; `Meta.why` and `Meta.security`. `Live.flow` and `Live.pillars` will be reused by the solution pages.
- **Changed**: `app/[locale]/why-synax/page.tsx` and `app/[locale]/security/page.tsx` (rewritten around messages), `why-hero.tsx`, `why-race.tsx`, `reason-tabs.tsx`, `security-hero.tsx`, `home-footer.tsx` (tagline), `landingpage.tsx` (security cards). The data files (`live.ts`, `content.ts`, `benchmark.ts`) are unchanged.
- **Still English**: the six product pages, the eight solution pages, their titles, tours, legal pages.
- **Checks**: typecheck passes; `node tools/check-messages.mjs` passes (945 keys); lint has no errors; `/why-synax`, `/security` and their `/fr` and `/de` versions return 200 on the dev server with the translated texts present, English unchanged. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 3 (part 2): the Products and Solutions pages in French and German
Commit subject: `i18n phase 3b: translate the /products and /solutions pages, their shared words and their page titles (en/fr/de)`
- **What it does**: `/products` and `/solutions` now follow the language (`/fr`, `/de`): heroes, the six product cards, the eight "where to start" paths, the animated scene, the coverage table, the module directory, the solution-page list, the shared workflow, the FAQ and the closing bands. Their browser titles and descriptions are translated too. 715 messages per language; French and German are drafts that need native review.
- **Shared words, translated once** (the new namespaces `Modules`, `Areas`, `AreasShort`, `Workflow`, `Faq`, `SolutionPaths`, `Industries`, `ProductData`): 52 module names, the 8 module areas, the 4 workflow stages, the 7 FAQ questions and answers, the 7 solution pages' names and menu lines, and each product's badge, subtitle and highlights. The solution pages, `/why-synax` and the product pages will reuse them.
- **New helper**: `i18n/slug.ts` (`slug("Gate entry, GRN & store inward")` gives `gate-entry-grn-store-inward`) so every page finds a shared phrase the same way.
- **Changed**: `app/[locale]/products/page.tsx`, `app/[locale]/solutions/page.tsx` (rewritten around messages), `app/erp/_components/solutions-scene.tsx` (its labels, headings and the short solution names now come from messages; it takes a new `areaLabels` prop), `messages/*.json`. The data files are unchanged.
- **Still English**: `/why-synax`, `/security`, the six product pages, the eight solution pages, their titles and descriptions, tours, legal pages.
- **Checks**: typecheck passes; `node tools/check-messages.mjs` passes (715 keys); lint has no errors; `/products`, `/solutions` and their `/fr` and `/de` versions return 200 on the dev server with the translated texts present, English unchanged. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 3 (part 1): Solutions and product menu lines in French and German
Commit subject: `i18n phase 3a: translate the Solutions data (header menu, footer, home block) and the product menu lines (en/fr/de)`
- **What it does**: the 8 solutions (title, one-line summary, tag, description, challenge, solution, four capabilities, a shorter footer name for three) and the 3 group names ("Industries we serve", "How you manufacture", "Business needs") are translated into French and German. They now show in the header's Solutions menu (desktop and mobile), the footer's Solutions column and the home "Sector & Challenge Alignment" block. The six product one-line descriptions show translated in the header's Products menu and in the footer's product cards. 505 messages per language; the French and German are drafts that need native review.
- **Messages**: new namespaces `SolutionGroups`, `Solutions` (keyed by the solution key), `Sectors` (the block's own labels). `Products.<key>.heroDesc` was renamed `Products.<key>.menu` (same text, now used by the hero, header and footer).
- **Changed components**: `site-nav.tsx`, `home-footer.tsx`, `home-sectors.tsx`, `home-hero.tsx` (key rename). `_data/solutions.ts` is unchanged: it keeps the structure and the English text, which the `/solutions` page and the solution pages still read directly (they stay English until converted).
- **Still English**: the `/solutions`, `/products`, `/why-synax`, `/security` pages, the product pages, the solution pages, page titles and descriptions, tours, legal pages; see the roadmap in [internationalisation.md](internationalisation.md).
- **Checks**: typecheck passes; `node tools/check-messages.mjs` passes (505 keys); lint has no errors; `/`, `/fr`, `/de` return 200 on the dev server and the translated solution and group names are present in French and German, English unchanged. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 2 (part 2): the rest of the home page in French and German
Commit subject: `i18n phase 2b: translate the home carousel, purpose, USP, comparison and rollout sections (en/fr/de)`
- **What it does**: the home product carousel, the "purpose" section, the USP section (three story rows, the sample invoice and the flow band), the comparison section and the rollout blueprint now follow the language (`/fr`, `/de`). The messages grew from 147 to 401 per language; the French and German are drafts that need native review.
- **Messages**: new namespaces `Carousel`, `Purpose`, `Usp`, `Benchmark` (the five comparison rows, to be reused by `/why-synax`), `Comparison`, `Rollout`. Product names in the carousel come from `Products.<key>.name`, the same as the hero and footer.
- **Changed components**: `home-products.tsx`, `home-purpose.tsx`, `home-usp.tsx`, `home-comparison.tsx`, `rollout.tsx`. Data files (`benchmark.ts`, `content.ts`) are unchanged; the components now show the words from the message files and keep only structure (icons, order, ids) in code. Sample numbers (quantities, amounts) stay numbers (`{count} nos` becomes `{count} pcs` / `{count} Stk.`).
- **Still English on the home page**: the "Sector & Challenge Alignment" block (`home-sectors.tsx`) and the four security cards. They read the solutions data, which also feeds the header menu, the footer and `/solutions`; it is the first step of phase 3 (a `Solutions` namespace).
- **Checks**: typecheck passes; `node tools/check-messages.mjs` passes (401 keys); lint has 0 errors; `/`, `/fr`, `/de` return 200 on the dev server with the translated section titles present in French and German and the English unchanged. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 2 (part 1): footer, demo form, home hero and home body in French and German
Commit subject: `i18n phase 2: translate footer, demo form, shared parts, home hero and home body (en/fr/de)`
- **What it does**: the footer, the demo-request form and tour modal, the shared buttons / breadcrumb / theme toggle labels, the home hero and most of the home page body now follow the language (`/fr`, `/de`). 147 messages per language, drafted in French and German; they need native review before launch.
- **Messages**: `messages/en.json`, `fr.json`, `de.json` gained the namespaces `Buttons`, `Theme`, `Shared`, `Footer`, `DemoForm`, `TourModal`, `Products`, `Hero`, `Home`. Product names and one-line descriptions live once under `Products.<key>` (used by the hero and the footer).
- **Demo form / API** (`app/api/demo-request/route.ts`): every error now also returns a stable `code`; the form translates the code. The form sends the visitor's `locale` and the route forwards it as `language` (`en`/`fr`/`de`) in the webhook payload, so the sales team can answer in that language (**tell whoever owns the webhook: new `language` field**). Option values sent to the CRM stay English.
- **Changed components**: `home-footer.tsx`, `demo-provider.tsx`, `demo-buttons.tsx`, `theme-toggle.tsx`, `site-page.tsx` (breadcrumb, CTA band), `jump-bar.tsx`, `home-hero.tsx`, `landingpage.tsx`.
- **Tools** (new): `tools/check-messages.mjs` (same keys, placeholders and tags in the three files; run before a release) and `tools/add-messages.mjs` (merge new `[en, fr, de]` triples).
- **Still English**: the home product carousel, "purpose" and "USP" sections (`home-products.tsx`, `home-purpose.tsx`, `home-usp.tsx`), the data-driven sections (solutions, comparison, rollout, security cards), all product/solution pages, legal pages and tours; see the roadmap in [internationalisation.md](internationalisation.md).
- **Checks**: typecheck passes; message check passes (147 keys); lint clean for the new files; `/`, `/fr`, `/de` and sub-pages return 200 on the dev server with the translated text present; the API returns `{ code }` for a bad request. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Internationalisation, phase 1: English, French and German routing
Commit subject: `i18n phase 1: /fr and /de routes, language switcher, hreflang, translated header`
- **What it does**: the site now has three languages. English keeps its URLs (`/`, `/products`); French lives under `/fr/...` and German under `/de/...`. A first visit to `/` is sent to `/fr` or `/de` when the browser prefers them; the choice is remembered in a `NEXT_LOCALE` cookie. `<html lang>`, canonical and hreflang links are set per page.
- **Library**: `next-intl` 4.15 (new dependency). Full explanation of every concept and technology: [internationalisation.md](internationalisation.md).
- **New files**: `proxy.ts` (language detection/rewrite), `i18n/routing.ts`, `i18n/navigation.ts`, `i18n/request.ts`, `i18n/seo.ts`, `messages/en.json`, `fr.json`, `de.json`, `app/erp/_components/language-switcher.tsx`, `internationalisation.md`.
- **Changed**:
  - All pages moved from `app/` into `app/[locale]/` (home, products, solutions, security, why-synax, legal, cloud-erp-software); imports fixed. The root layout is now `app/[locale]/layout.tsx` (the old `app/layout.tsx` is gone); `app/api` and `app/erp/_components`/`_data` stay where they are.
  - `next.config.ts` is wrapped with the next-intl plugin.
  - All 21 `next/link` imports became `Link` from `@/i18n/navigation` (keeps the language in every link); the header's `usePathname` too.
  - Every page's metadata now adds a canonical link and hreflang alternates (`generateMetadata`).
  - Header (`site-nav.tsx`) and the skip link are translated; the language switcher sits next to the theme toggle.
- **Not translated yet**: everything else (footer, home sections, product/solution pages, forms, legal, tours). It still shows English in all three languages; see the roadmap in the document.
- **Setup needed**: set `NEXT_PUBLIC_SITE_URL` (for example `https://synax.senwellgroup.com`) in production so canonical/hreflang links are absolute and correct. **Restart `npm run dev`** after pulling (new `proxy.ts`, new config).
- **Bug found on the way**: the proxy matcher lost a backslash and only matched `/`, so `/products` returned 404; fixed (see the troubleshooting table in the document).
- **Checks**: typecheck and lint pass; probed `/`, `/fr`, `/de`, `/products`, `/fr/products`, `/de/solutions/...`, `/xx/products` (404) and `/erp` (redirect) on the dev server: all as expected. Not tried in a browser.
- **Rollback**: revert the commit, then `npm uninstall next-intl`.

### Pending (next commit) — Rubber & Polymer Moulding gets its own solution page
Commit subject: `Solutions: add the Rubber & Polymer Moulding page (/solutions/rubber-polymer-moulding)`
- **Problem**: in the Solutions menu, Rubber & Polymer Moulding was the only item without a page of its own; it jumped to a card on /solutions.
- **Change**:
  - `app/erp/_data/industries.ts`: a new entry, `rubber-polymer-moulding` (group "How you manufacture"), with its challenges, a six-step flow (Customer PO, Material receipt, Route card, Inspection, Job-work records, Dispatch & GST), FAQ and the "Manufacturing ERP" demo. It uses the existing page layout and the "Poster" hero; the tour scenes are generated from it, but each tour also needs narration (see below).
  - Tour narration (needed, or **every page fails to render** with `tour rubber-polymer-moulding: 0 captions for 6 scenes`): six captions in `app/erp/_data/tour-lines.json`, six timings in `tour-durations.json`, and six clips in `public/audio/tours/rubber-polymer-moulding/scene-1.mp3` to `scene-6.mp3` (same Microsoft Edge voice, `en-IN-NeerjaNeural`, as the other tours; the text sent to it is the public caption copy, with "PO" and "GST" spelled out as letters for the voice).
  - **Rule for any new solution page**: add its captions, durations and audio in the same commit.
  - `app/erp/_data/solutions.ts`: the Rubber entry now links to the new page (menu, footer, /solutions cards); the unused `startHref` helper is removed.
  - `public/images/industry-rubber.webp`: new blueprint-style hero illustration (an O-ring with a section detail, a two-plate mould and a lip-seal profile).
- **Wording**: every statement comes from existing site copy (Manufacturing ERP flow, ITC-04 data pack, GST documents). Nothing about compound recipes or press cure parameters is claimed, as the data file's note requires; no customer proof is shown.
- **Checks**: typecheck and lint pass. Not tried in a browser. A dev server restart may be needed to pick up the new static page.
- **Rollback**: revert the commit.

### Pending (next commit) — Demo form: Full Name is focused when the modal opens
Commit subject: `Demo modal: focus the Full Name field as soon as it opens`
- **Change** (`app/erp/_components/demo-provider.tsx`): the Full Name input has `autoFocus`, so the cursor is already in it with the "e.g. Marcus Vance" hint showing, and the visitor can start typing straight away. The form is only rendered while the modal is open, so it happens on every open (not after the "Request Received" screen).
- **Note**: the browser's own saved-details dropdown (Chrome's autofill) may appear under the field; that is the browser's, not ours.
- **Checks**: typecheck and lint pass. Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Home page lives at / (no more /erp)
Commit subject: `Home page at / only: /erp redirects to /`
- **Problem**: the logo, the Overview link, the footer and the breadcrumbs all pointed at `/erp`, so the address bar showed `/erp` instead of the bare site address.
- **Fix**:
  - Every home link now points at `/` (`site-nav.tsx`, `home-footer.tsx` including `/#senwell`, and the breadcrumbs in `industry-heroes.tsx`, `product-page.tsx`, `site-page.tsx`).
  - `next.config.ts` redirects `/erp` to `/` (permanent), so old links and bookmarks still work.
  - The now-unused `app/erp/page.tsx` and `app/erp/layout.tsx` are deleted; the `app/erp/_components` and `_data` folders stay as they are.
- **Checks**: typecheck passes. **Restart `npm run dev`** (the config changed). Not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Header logo scrolls to the top on the home page
Commit subject: `Header: logo and Overview link scroll to the top when already on the home page`
- **Problem**: clicking the logo while on the home page did nothing, because a same-page Next.js `<Link>` click does not scroll.
- **Fix** (`app/erp/_components/site-nav.tsx`): on the home page the logo and the desktop "Overview" link now call `window.scrollTo({ top: 0, behavior: "smooth" })` (and still close the mobile menu). On other pages they navigate to the home page as before.
- **Checks**: typecheck and lint pass; not tried in a browser.
- **Rollback**: revert the commit.

### Pending (next commit) — Footer fits the screen again after the Solutions column
Commit subject: `Footer: tighter layout so it fits one screen with the Solutions column`
- **Problem**: the footer is built to fill exactly one screen below the header. With the new Solutions column it was about 90 px too tall on a laptop-height window (about 680 px of viewport), so the logo and the Products heading slid under the sticky header. The right-hand column was the tallest part:
  - "Rubber & Polymer Moulding" wrapped onto two lines.
  - The HRMS and Staffing product cards wrapped onto two lines.
  - "All solutions" took a row of its own.
- **Fix** (`app/erp/_components/home-footer.tsx`):
  - "All solutions →" sits beside the Solutions heading.
  - Rubber is "Rubber Moulding" in the footer.
  - Product-card descriptions stay on one line (the full text shows on hover), and the card padding and gaps are slightly smaller.
  - The address takes two lines instead of four.
  - Spacing is a little tighter: the top padding, the gap above the link columns, the Solutions group spacing, and the legal bar.
  - By my estimate, the tallest column is now about 100 px shorter.
- **Checks**:
  - Typecheck and lint pass.
  - **Not measured in a browser**: the heights above are estimates from your screenshot.
- **Rollback**: revert the commit.

### Pending (next commit) — "Running on Synax" logos readable in dark mode
Commit subject: `Running on Synax: white logo plates in dark mode`
- **What**: on the home page's "Senwell Group & Ecosystem Companies" section, the four company logos are made for light backgrounds. In dark mode, Exxon's navy "EXXON" lettering, Stacwell's grey "ST" and Stacem's dark letters disappeared into the dark cards.
- **Fix**: in dark mode only, each logo sits on a small white rounded plate with a soft shadow. Light mode is unchanged.
- **Code**: `app/erp/_components/landingpage.tsx`: a wrapper around the Senwell, Stacwell and Stacem images, and plate classes on the Exxon logo row (`dark:bg-white dark:px-4 dark:py-2.5`). The unused `client-marquee.tsx` was not changed.
- **Checks**: typecheck and lint pass; lint shows only the existing `<img>` warnings. **Not viewed in a browser.**
- **Rollback**: revert the commit.

### Pending (next commit) — USP "Live machine monitoring": illustrated machine board, light and dark
Commit subject: `USP machine row: illustrated live machine board in the hero style (light and dark)`
- **What**: the second row of "What sets Synax apart" showed `usp-machines-v3.webp`, a PCB-line screen (light only). It now shows an illustrated **machine board** in the same style as the overview hero and the AI row:
  - **Frame**: the same sidebar, frame and theme colours.
  - **Sharp**: the navy "Machine board" header with Live and FOCAS · OEM pills, and a **Live machine board** of six drawn CNC machines (VMC, lathe, HMC). Each has a stack light, status, a cycle count such as "50 / 50 pcs", a progress bar and its job.
  - **Machine states**: M-03 has a tool-life alarm with an orange outline, and M-05 is idle, waiting for material.
  - **Frosted**: the other menus, the KPI strip, the OEE, line-events and operators cards, and the downtime timeline.
  - **Matching data**: the machines and counts match the floating "Machine board" card.
- **Light and dark**: `usp-machines-v4.webp` and `usp-machines-v4-dark.webp` (1748 × 1045) switch with the theme. The `-master` 2× files are rendered for a future zoom lens; they are not used yet.
- **Motion**:
  - Light sweeps across the frosted cards, and live dots pulse on the KPI tiles and the OEE card. There is no airplane: `DashboardMotion`'s `banner` is now optional, and the hero and AI row are unchanged.
  - A pulsing orange ring sits on M-03 (`motion-safe`, so it is off for reduced motion).
  - The "FOCAS connected" chip and the floating machine board stay where they were.
- **Code**:
  - `home-usp.tsx`: `MachinesRow`, `MACHINES_HAZE`, `MACHINES_ALARM`.
  - `dashboard-motion.tsx`: `banner` is optional.
  - `tools/hero-dashboard/`: new `machines.html` and `regions-usp-machines.json`. `render.js` takes the page as a 5th argument. The README has a section for this variant.
- **Files**: `usp-machines-v3.webp` stays in `public/images`, unused.
- **Checks**:
  - Typecheck and lint pass.
  - I viewed both rendered images. **I did not view the page in a browser.**
- **Rollback**: revert the commit (the row goes back to the PCB-line screen).

### Pending (next commit) — Solutions restructure, phase 3: Oil, Gas & Energy page and new hero art
Commit subject: `Solutions: Oil, Gas & Energy page; illustrated heroes for Oil & Gas and Machinery`
- **New page `/solutions/oil-gas-energy`**:
  - Who it's for: suppliers of machined and moulded parts (valve bodies, fittings, flanges, seals) to oil, gas, power and energy customers.
  - Four challenges: material trace rebuilt after shipping, inspection kept apart from the job, failed checks handled by email, certificates assembled at the end.
  - A six-step "Material to certificate" flow: material receipt, route card, machine-confirmed operations, inspection and buy-offs, NCR and CAPA, certificate and dispatch.
  - Products: Manufacturing ERP, Shop Floor and Synax AI.
  - Copy uses only features the site already claims; no industry certifications are named.
- **Where it appears**: it is in the Solutions menu, the footer and `/solutions` (all read `INDUSTRY_PAGES` / `SOLUTIONS`). The home section's and the menu's Oil & Gas entry now link to it instead of the `/solutions` starting-path card.
- **Tour** (Watch overview on the page):
  - Six narrated scenes in the same voice as the other industry tours (`en-IN-NeerjaNeural`).
  - Scenes 1, 2, 3 and 6 are new recordings. Scenes 4 and 5 reuse the Precision and Aerospace clips that have exactly the same words (checked by the script).
  - Files: `public/audio/tours/oil-gas-energy/`, `tour-lines.json` and `tour-durations.json`.
- **Hero art** (original illustrations, no photos), from the new script `tools/industry-hero-art/generate.mjs` (SVG rasterised with sharp, 1920×1080):
  - `public/images/industry-oil-gas.webp` (43 KB): a refinery at dusk with a flare, wind turbines and a pylon, and a flanged pipeline with an orange gate valve.
  - `public/images/industry-machinery.webp` (58 KB): a blueprint of a centrifugal pump driving two meshing gears, with an orange routing path. The Machinery page now uses it instead of the shared robot photo.
- **Poster hero**: the line beside the step count now reads from the page's flow title ("6 steps, material to certificate" / "machine to invoice"). Before, "machine to invoice" was fixed in the code.
- **Code**:
  - `industries.ts`: the new entry, the Machinery `heroImage`, and a new icon option `energy` (Fuel) in `industry-icons.ts`.
  - `solutions.ts`: Oil & Gas's `href`.
  - `industry-heroes.tsx`: the flow-title line.
- **Checks**:
  - Typecheck and lint pass.
  - The tours module loads, and the Oil & Gas tour has 6 scenes, 6 captions and 6 clips.
  - I viewed both illustrations as images. **I did not view the pages in a browser.**
- **Rollback**: revert the commit. Oil & Gas goes back to its `/solutions` starting-path card, and Machinery to the robot photo.

### Pending (next commit) — Solutions restructure, phase 2: menu, footer, Machinery page and redirect
Commit subject: `Solutions menu and footer in three lenses; Automotive page becomes Industrial Machinery`
- **Header**:
  - The "Industries" dropdown is now **Solutions**: the eight entries under the same three headings as the home section, in two columns (Industries we serve on the left; How you manufacture and Business needs on the right), ending with "See all solutions".
  - The separate "Solutions" bar link is gone, because the dropdown now leads to `/solutions`.
  - The trigger is marked on `/solutions` and on every `/solutions/<slug>` page. The mobile menu lists the same groups.
- **Footer**: the "Industries" column is now **Solutions**, with the three group headings and "All solutions →", and "Solutions" left the Platform column. To keep the footer within one screen, the column is split in two like the header menu: industries on the left, How you manufacture and Business needs on the right. It is wider than Platform and Senwell Group, and two names are shortened ("Industrial Machinery", "Precision CNC & Job Work"). On tablets it takes its own full-width row under the other two columns.
- **Automotive & Heavy Industrial → Industrial Machinery & Equipment** (`/solutions/industrial-machinery-equipment`):
  - New copy: BOMs and routings, machine load, live counts, accounts re-keyed. It keeps the Senwell Group customer proof.
  - Hero: the "Poster" layout now takes the photo from the page's `heroImage` field. Machinery uses `robot-floor.webp` (shared with the Plant Workforce card) instead of the car-body photo. `assembly-line.webp` stays in `public/images`, unused.
  - **Tour**: scenes 1 and 2 have new narration (same voice, `en-IN-NeerjaNeural`). Scenes 3–6 reuse the old recordings, which say nothing automotive-specific. Audio is in `public/audio/tours/industrial-machinery-equipment/`; the old `automotive-heavy-industrial` folder was removed; `tour-lines.json` and `tour-durations.json` are re-keyed.
  - **Redirect**: `next.config.ts` sends `/solutions/automotive-heavy-industrial` permanently to the new page.
- **Renames, same URLs**:
  - "IT Services & Talent Staffing" → **IT Services & Consulting**. Its tour narration is unchanged; it still says "IT services and staffing", which the page covers.
  - "Precision CNC Machining & Tooling" → **Precision CNC Machining & Job Work**.
  - "Plant Workforce & Multi-Facility HCM" → **Plant Workforce & HR**.
- **Data**: each industry page now has a `group` (industry / process / need). In `solutions.ts`, Machinery's Explore link goes to its page, and Oil & Gas and Rubber go to their starting-path cards on `/solutions` (`#start-energy`, `#start-rubber`). There, those cards link to Manufacturing ERP.
- **`/solutions`**: the page list is now "A dedicated page for your industry, process or need", ordered by group, with each card's group label.
- **Wording**: "automotive" removed from the Aerospace product description and SEO text in `products.ts`. The portal's own FAQ answer in `live.ts` is unchanged.
- **Cross-links**:
  - Shop Floor's related list links Industrial Machinery instead of a second Aerospace link.
  - HRMS's related link reads "Plant Workforce & HR".
- **Checks**:
  - Typecheck and lint pass.
  - The tours module loads, and the Machinery tour has 6 scenes, 6 captions and 6 clips.
  - **Not viewed in a browser.** The dev server restarts itself when `next.config.ts` changes; the redirect works after that restart.
- **Next (phase 3)**: the Oil, Gas & Energy page, with its own hero, narrated tour and image, plus Machinery's own hero picture.
- **Rollback**: revert the commit. The old Automotive page, its audio and the menu come back.

### Pending (next commit) — Solutions restructure, phase 1: industries, manufacturing types and business needs
Commit subject: `Home solutions: three lenses (industries, how you manufacture, business needs)`
- **What**: the home page's "Sector & Challenge Alignment" section mixed an industry (Aerospace), a manufacturing type (Precision) and two products (HRMS, Staffing) under "By industry / By business need". It now has a switch with three lenses and eight entries:
  - **Industries we serve**: Aerospace & Defence, **Oil, Gas & Energy** (new), **Industrial Machinery & Equipment** (new), IT Services & Consulting.
  - **How you manufacture**: Precision CNC Machining & Job Work, **Rubber & Polymer Moulding** (new).
  - **Business needs**: Plant Workforce & HR, Staffing & Contract Talent.
- **Section**: new heading "Built for your industry, your process and your people" and sub-line. The list shows the chosen lens, and the detail panel gains a **Works with** row: chips that jump to related entries in the other lenses (for example, Oil, Gas & Energy → Precision, Rubber, Plant Workforce). "Powered by" now names the delivering product (Manufacturing ERP for the manufacturing entries).
- **Copy**: only features the site already describes. No certifications or numbers are added. Rubber is described only by the Manufacturing ERP flow (POs, challans, route cards, inspection, ITC-04 job-work records, dispatch), not compound recipes or cure data. The Aerospace description no longer says "automotive".
- **Links**: Explore goes to the industry page where one exists (Aerospace, IT services, Precision, Plant workforce). Oil & Gas, Machinery and Rubber go to Manufacturing ERP, and Staffing goes to the Staffing product, until phase 3 adds the new industry pages.
- **/solutions page**: reads the same eight entries: "Eight starting points", the coverage table, the hero scene and the "Core to" notes. Each card links to its industry or product page.
- **Code**:
  - `app/erp/_data/solutions.ts`: new keys (`aerospace | energy | machinery | services | precision | rubber | workforce | staffing`), groups (`industry | process | need`, with `SOLUTION_GROUPS`), and per entry `product`, `tone`, `href`, `related`.
  - `app/erp/_data/solution-paths.ts`: starting paths for the four new entries; `hrms` is now `workforce`, and `product-pages/hrms.tsx` uses the new key.
  - New `app/erp/_components/solution-icons.ts` (icon and short name per entry), used by the home section, `/solutions` and `solutions-scene.tsx`.
  - `app/erp/_components/home-sectors.tsx`: the lens switch and the Works with row.
  - Typecheck and lint pass. **Not viewed in a browser.**
- **Next**:
  - Phase 2: group the nav, footer and `/solutions` industry list the same way, rename the "Industries" menu to "Solutions", and redirect `/solutions/automotive-heavy-industrial` to the Machinery page.
  - Phase 3: the Oil, Gas & Energy and Industrial Machinery pages, with heroes and narrated tours.
- **Rollback**: revert the commit.

### Pending (next commit) — Home page Watch overview: "Running Out of Hands" crisis film (v2)
Commit subject: `Overview video: founder crisis film "Running Out of Hands" replaces the bird video`
- **What**: the home page's **Watch overview** ("Synax Platform Overview") now plays a 2 min 27 s cinematic 2.5D film, made the same way as the Manufacturing films: layered sets, a parallax camera, red alarm and cool grades turning into clean blue-white light, characters speaking their own lines, and a narrator. It is 1920×1080 at 30 fps, with **no subtitles** and **no birds**. The Pip & Sage video (`synax-overview.mp4`) stays in `public/videos`, unused.
- **Story**: a founder's bad morning. The phone buzzes and notifications stack up, then seven department heads call in turn: Projects (margin unknown), Staffing (three Java developers by Monday), HR (attendance and leave wrong), Production (machine 4 stopped), Quality (the lot can't be traced), Finance (can't bill) and IT & Admin (who has the laptop?). The founder is overwhelmed ("Every team is working hard. So why are we always behind?"), five sheets show five numbers for the same order, and quick cutaways follow. The real cause is six disconnected departments. Then the Synax hub with nine modules. Each problem is solved in turn: a red "before" flash, then the person, relaxed, beside a "With Synax" panel for Projects, Staffing, HRMS, Manufacturing, Quality, and Finance & Assets. Synax AI flags overdue challans and an agent proposes reminders, which the founder approves. The film closes on the calm office and the end card "FROM DISCONNECTED TEAMS TO ONE CONNECTED BUSINESS."
- **v2 (after your review)**:
  - **Voices:** a more energetic mixed cast with Indian, UK and US accents, each role with its own voice. The narrator is UK male (Ryan); the founder Prabhat (IN), the Project Manager Ava (US), Staffing Thomas (UK), HR Neerja (IN), Production Guy (US), Quality Sonia (UK), Finance Emma (US) and IT Brian (US).
  - **Pacing:** punchier, at 2:27 instead of 2:59, with whip-pan cuts in the crisis.
  - **Role tags:** raised higher and bolder.
  - **Title cards:** four kinetic titles at the big moments.
  - **Solution panels:** counters, filling bars, flowing data dots and a "Solved" stamp with a ring burst.
  - **Score:** a driving tension pulse that speeds up under the calls, then an upbeat 120 BPM theme.
- **Claims**: only what the earlier overview video and the portal's own wording cover. Agents only propose, and a person approves. All names and numbers are fictional and international, and no money amounts are shown.
- **Code**: `app/erp/_data/tours.ts`: `overviewVideoTour.video` points to `synax-overview-crisis-v2.mp4` (a new name, so the cached first version isn't shown). Typecheck passes.
- **Files**: `public/videos/synax-overview-crisis-v2.mp4` (720p, 10.2 MB) and `synax-overview-crisis-v2-poster.webp`; the 1080p master is `video-exports/synax-overview-crisis-v2-1080p.mp4` (27 MB, git-ignored). The first version (`synax-overview-crisis.mp4`) was removed. Source: `tools/overview-crisis-video/` (see its README).
- **Checks done (no screenshots; frame previews are blocked by the environment's safety rules)**:
  - Whoever speaks in a shot has their face in frame, and every caller is on screen for most of their line.
  - The overlays, title cards and role tags stay on screen, and the titles stay clear of the islands, hub and notifications.
  - No text overflows, and no panel covers the person beside it.
  - All 4,396 frames rendered without page errors, and the video plays the full 2:26.4.
  - The mix measures -16.7 LUFS with a -2.5 dBFS peak.

  **I did not watch the film**: please review it with sound.
- **Licence note**: voices use the unofficial Edge speech client; regenerate with a licensed voice service before launch.
- **Rollback**: revert the commit (Watch overview goes back to the Pip & Sage video).
### Pending (next commit) — USP "AI that acts": illustrated dashboard, only Overview sharp
Commit subject: `USP AI row: illustrated dashboard with only the Overview card sharp, animated like the hero`
- **What**: the screen in the first row of "What sets Synax apart" (AI that acts) is no longer the old portal screenshot. It is the hero's illustrated dashboard in the theme colours, with **only the Overview card sharp**, because that is where Synax AI lives. Every other menu, KPI tile and card is frosted, with unreadable words, and animated: light sweeps, live dots and the airplane gliding over the banner (all off for `prefers-reduced-motion`). It has light and dark versions; the old screenshot was light only.
- **Kept**: the orange ring on the Synax AI chip, the zoom lens on the Overview card (now cropped from a 2× master, in both themes), and the floating "Synax AI · Ask anything about your ERP data" and "Synax AI proposes … Approve" cards. Their positions are re-measured on the new picture.
- **Code**: new `app/erp/_components/dashboard-motion.tsx` (`DashboardMotion`: airplane, light sweeps, live dots), now used by both the hero and the USP row. In `home-hero.tsx` the inline motion layers are replaced by it, with no visual change. In `home-usp.tsx` the AI row uses `usp-ai-dashboard*.webp`, `AI_BANNER` / `AI_HAZE`, and the new ring and lens numbers. The old `hero-dashboard-overview*.webp` files are no longer used anywhere and are left in place. Typecheck and lint pass.
- **Files**: `public/images/usp-ai-dashboard.webp` (48 KB), `usp-ai-dashboard-master.webp` (88 KB), `usp-ai-dashboard-dark.webp` (45 KB) and `usp-ai-dashboard-dark-master.webp` (81 KB). Source: `tools/hero-dashboard/` (`render.js` with a variant argument, `regions-usp-ai.json`).
- **Checks**: I rendered and inspected the image (only Overview is sharp, and the frosted words can't be read), and the dev server serves the images and both sections' animation layers on /erp. I did not check the tilted frame, ring and lens in a browser: please look at the USP section in light and dark mode.
- **Rollback**: revert the commit.

### Pending (next commit) — Home hero: new illustrated dashboard with frosted, animated cards and a flying airplane
Commit subject: `Home hero: illustrated dashboard, frosted non-product areas, animated cards and airplane`
- **What**: the dashboard picture in the home-page hero (/ and /erp) is no longer a portal screenshot. It is a new illustrated dashboard in the site's theme colours: navy, orange accent, slate and white in light mode, and deep navy, milky white, steel blue and orange-300 in dark mode. Its layout is new: a sidebar, a sunset banner, a KPI strip, a 3 × 3 grid of module cards, a throughput chart, "My work", "Machine status" and "Today".
- **Frosted vs sharp**: only what the six product cards point at stays sharp. That is the **Projects** and **Staffing** menus and the **Overview** (AI & BI), **Planning & Production** (Shop Floor), **Purchase & SCM** (Manufacturing ERP) and **People** (HRMS) cards. In every other menu, KPI tile and card the words are blurred until they can't be read, and the cards are slightly blurred and faded. Their icons, sparklines, bars, donut and chart keep their shape, so they still look like a dashboard.
- **Animation**: a soft band of light sweeps across each frosted card in turn (a 9 s cycle, staggered); the four KPI tiles and the machine-status card have pulsing orange live dots; and a small navy-and-orange airliner glides back and forth over the banner with a gentle rise, bank and trail. It is all CSS, drawn as layers over the image, and all of it stops for `prefers-reduced-motion`. The sharp product cards stay still, so the pointer outline and the zoom lens line up.
- **Code**: `app/erp/_components/home-hero.tsx` has the new image names, the master size for the zoom lens (3496 × 2090), the measured `region` and lens `crop` for all six products (dark mode uses the same layout, so the same numbers), the airplane layer clipped to the banner (`BANNER`), and the light sweeps and live dots over the frosted cards (`HAZE`). `app/globals.css` adds the `synax-hero-plane`, `synax-hero-trail`, `synax-hero-sweep` and `synax-hero-live` animations, which are off for reduced motion. Typecheck and lint pass.
- **Files**: `public/images/hero-dashboard-v3.webp` (63 KB), `hero-dashboard-v3-master.webp` (118 KB), `hero-dashboard-v3-dark.webp` (60 KB) and `hero-dashboard-v3-dark-master.webp` (112 KB). Source: `tools/hero-dashboard/` (`dashboard.html`, `render.js`, `regions.json`, README). The old screenshots (`hero-dashboard-overview*.webp`) are no longer used and are left in place.
- **Checks**: I rendered and inspected both images. The six sharp areas are crisp and readable, the frosted words can't be read, and the charts are still recognisable. The pointer outlines, zoom crops, sweeps and dots come from the measured element boxes, and the dev server serves the images and the animation layers on /erp. I did not check the motion in a browser: please look at it in light and dark mode.
- **Rollback**: revert the commit (the hero goes back to the portal screenshots).
### Pending (next commit) — Manufacturing ERP: "Watch overview 2" with film 2 (dialogue version)
Commit subject: `Manufacturing ERP: Watch overview 2 button with the dialogue crisis film`
- **What**: the Manufacturing ERP hero now has two buttons. **Watch overview** plays film 1, "One Small Mistake". **Watch overview 2** plays film 2: 2 min 26 s, 1920×1080, 30 fps, sound design and score, **no subtitles**. In film 2 six characters speak the brief's dialogue, with their mouths following the words, and a narrator explains the root cause and Synax ERP. The style is the same cinematic 2.5D as film 1 (layered sets, parallax camera, red alarm light, sepia flashback, blue-white Synax resolution), not photoreal 3D.
- **Story**: the failure on machine M02 (sound only for the first 12 s); the walkie-talkie, the supervisor, the inspector with rejected parts, and the manager taking calls. Then the losses (idle machines, rejected parts and goods on hold, raw material consumed, orders delayed; no financial figures) and "nobody has the answer", with close-ups of each person, job cards, the clock and repeated calls. Next comes the flashback ("Earlier that day": the clerk writes 24.50 instead of 25.40 on the paper job card, it is passed to the operator, and the machine cuts the wrong size). After that, the manual ways of working (spreadsheets, paper, manual communication) give way to a blue ripple, the Synax logo and seven connected areas. Six panels follow (manufacturing overview, order fulfilment, production management, dashboards, reports hub, connected information), with the manager reviewing on his tablet, then the clean floor, the inspector's OK measurement and the brand reveal.
- **Cast and voices**: Production Manager (main, male), Production Supervisor, Machine Operator, Quality Inspector, Inventory Employee and Production Planner, plus a clerk in the flashback. The outfits stay the same throughout, and a role tag appears the first time each person speaks. Edge has only three Indian-English voices (Prabhat, Neerja, Neerja Expressive), so the six roles and the narrator are cast from them with different pitch and pace.
- **Length**: the brief asks for 120 s, but its dialogue alone runs about 70 s at an urgent pace (the brief allows 48 s for those scenes), so the film is 2 min 26 s. Cutting it to 2 minutes means shortening the dialogue.
- **Code**: `app/erp/_components/product-pages/shared.tsx`: `HeroCopy` takes an optional `secondTourLabel`, which renders a second `TourButton` that opens the tour titled "<product> Tour 2"; the button row is now `flex-wrap gap-3`, which doesn't change the pages that have one button. `manufacturing-erp.tsx` passes `secondTourLabel="Watch overview 2"`. `app/erp/_data/tours.ts`: new `manufacturingVideoTour2` and its `TOURS` entry. Typecheck and lint pass.
- **Files**: `public/videos/manufacturing-crisis-2-full.mp4` (720p, 13.3 MB) and `manufacturing-crisis-2-full-poster.webp` (the "-full" name is deliberate: a first, cut-short encode had been served as `manufacturing-crisis-2.mp4` and `/videos/*` is cached for a week, so the complete film needs a new name); the 1080p master is `video-exports/synax-manufacturing-crisis-2-1080p.mp4` (41 MB, git-ignored). Source: `tools/mfg-crisis2-video/` (see its README).
- **Checks done (no screenshots)**: whoever speaks in a shot has their face fully in frame and visible at the start, middle and end of the shot (the loss montage and the manager's cutaways are deliberate voice-overs). Every speaker is on screen for a good part of their line. The call cards, loss tags, manual-work cards, Synax areas and the six panels stay on screen, don't overlap and don't cover the manager's face. No text overflows. All 4,379 frames rendered without page errors (one first pass stopped on a screenshot timeout under load; the missing frames were re-rendered and the video checked at its full 2:25.9); the mix measures -16.8 LUFS with a -2.0 dBFS peak. **I did not watch the film**: please review it with sound.
- **Licence note**: voices use the unofficial Edge speech client; regenerate with a licensed voice service before launch.
- **Rollback**: revert the commit (the page goes back to one Watch overview button).

### Pending (next commit) — Manufacturing ERP: cinematic crisis film
Commit subject: `Manufacturing ERP: cinematic crisis film "One Small Mistake" (2 min 08 s)`
- **What**: the Watch overview on the Manufacturing ERP page now plays "One Small Mistake. An Entire Production Line at Risk.", a 2 min 08 s film, 1920×1080, 30 fps, with a mature male Indian-English neural voice (en-IN-Prabhat), sound design and score, and **no subtitles**. **Style: cinematic 2.5D, not real 3D.** This pipeline can't produce photoreal 3D, so the film uses a layered factory with parallax camera moves, depth of field, red alarm lighting, sparks and smoke, a sepia flashback, and a blue-white Synax resolution.
- **Story**: it opens on the emergency with no logo. Machine 4 chatters, sparks fly, the alarm sounds, the operator hits the E-stop, and the line stops ("Stop the line!"). QC measures 24.50 against Ø 25.40 ± 0.02 and the batch is rejected. A flashback shows the Production Employee hand-copying the PO onto a paper job card and writing 24.50, which the operator then keys in. Then come the consequences (machine hours, material, schedule, delivery due in 3 days) and the investigation across disconnected departments. At the turning point a blue ripple connects the plant and Synax ERP is introduced. The feature panels show the production order released against the part master and BOM ("One approved record"), the live route card and inspections, the manufacturing overview and order fulfilment, and the part passport. The same floor then runs in clean light, and the film closes on "FROM MANUAL CHAOS TO MANUFACTURING CONTROL." The narration does not claim that the ERP removes human error. It says problems are found sooner and traced in minutes.
- **Characters**: Production Manager (the main character), Machine Operator, Quality Inspector and Production Employee keep the same outfits and safety gear in every scene. All names are fictional and international; the operator is "D. Weber" on the part passport.
- **Claims**: only the manufacturing features this website already describes (production orders and route cards against the part master and BOM, machine-confirmed operations, stage buy-offs and inspection, order fulfilment, dashboards, the part passport). The numbers are demo data.
- **Files**: `public/videos/manufacturing-crisis.mp4` (720p, 12.2 MB) and `manufacturing-crisis-poster.webp`; the 1080p master is `video-exports/synax-manufacturing-crisis-1080p.mp4` (37 MB, git-ignored). `app/erp/_data/tours.ts`: `manufacturingVideoTour.video` now points to the crisis film. The earlier `manufacturing-erp-tour.mp4` (Pip and Sage, from `tools/video-kit/`) stays in `public/videos`, unused. Source: `tools/mfg-crisis-video/` (see its README).
- **Checks done (no screenshots)**: every one of the 33 shots frames its subject (fully in frame and large enough, checked at the start, middle and end of each shot); the chips, departments, Synax areas, feature panels and part passport stay on screen and don't overlap; no text overflows. All 3,855 frames rendered without page errors; the mix measures -17.3 LUFS with a -2.3 dBFS peak. **I did not watch the film**: everything was drawn without looking at it, so please review it with sound.
- **Licence note**: narration uses the unofficial Edge speech client; regenerate with a licensed voice service before launch. The effects and music are synthesised.
- **Rollback**: revert the commit (the page goes back to `manufacturing-erp-tour.mp4`).

### Pending (next commit) — Overview hero: dark screenshot in dark mode
Commit subject: `Overview hero: show the dark portal screenshot in dark mode`
- **What**: in dark mode the Overview hero (/erp) shows a dark screenshot of the portal home screen instead of the light one; light mode is unchanged. The screenshot was cleaned first: the user's name, tenant, e-mail and the old tiny logo are replaced by the neutral "Good evening, Synax", "Synax Workspace / Demo tenant", "Synax Demo / Super Admin / Demo workspace" wording and the Synax "S" mark, like the light screenshot. The picture is wider than the hero frame (2.1:1 vs 1.67:1), so it is padded at the bottom with more of its own night-sky star field (the user card is moved to the bottom of the sidebar) rather than squeezed.
- **Spotlights and zoom lenses**: each of the six products has its own position on the dark screenshot (`dark` field in `HERO_PRODUCTS`): Manufacturing ERP -> Manufacturing menu row, Work & Delivery -> Projects menu row, HRMS -> People & HR module, Staffing -> Staffing menu row, Shop Floor -> Assets module, AI & BI -> the Analytics tile. This tenant's screen has no Shop Floor or AI module, so those two are the closest fits; change them in `HERO_PRODUCTS` (fractions of the 1918x1147 image).
- **Files**: new `public/images/hero-dashboard-overview-dark-fit.webp` (1748x1045, shown) and `hero-dashboard-overview-dark-master.webp` (1918x1147, the lens source); `app/erp/_components/home-hero.tsx` (theme-aware image, region, lens and master size; a small `useIsDark` hook). The "AI that acts" section further down still uses the light screenshot in both themes.
- **Rollback**: revert the commit.

### Pending (next commit) — Dark mode: hairline borders, outlines, underlines and soft shadows
Commit subject: `Dark mode: very thin, light borders, outlines and active underlines; soft shadows`
- **What** (dark mode only; light mode unchanged): borders are 1px and faint (white at 9-14% for grey borders, light-blue / orange at low opacity for tinted ones); the thick 2px and 4px borders, the accent bars on top of cards and the 2px rings (e.g. the hero spotlight and lens outlines) become 1px hairlines; the bright orange accent borders turn into a faint orange hairline; the nav's active underline is 1px and softer; text underlines and the short accent dashes are 1px; shadows (the standard sizes and the custom coloured ones) are replaced by one soft, faint shadow. Keyboard focus outlines keep their 2px on purpose, so they stay visible.
- **Files**: `app/globals.css` (dark border colours in the dark palette block, plus a block at the end).
- **Rollback**: revert the commit.

### Pending (next commit) — Dark mode (all pages) with a light / dark switch in the header
Commit subject: `Dark mode: theme tokens, header switch, no-flash script, dark palette for every page`
- **What**: the whole site now has a dark theme, switched with a sun / moon button in the header (desktop bar and the mobile bar). **Default** = follow the browser / OS setting; clicking the button saves the choice (localStorage key `synax.theme` = `light` | `dark`, the same key the live portal uses) and it is kept across pages and tabs. A tiny script in `<head>` sets the theme before the first paint, so there is no light flash on reload. The header logo switches to the white version on dark. Light mode is unchanged.
- **Dark look** (checked against the live portal and the dark reference screenshot): navy-black page `#0b0f1a`, cards `#121826`, soft blue-grey borders, light text, **steel-blue** solid buttons, number circles and pills (`#5b81ae`, hover `#4e78ad`, white text; colour sampled from the reference Sign in button the owner supplied; first tried `#3b82f6`, then light sky blue `#7dd3fc`) and light sky blue (`#7dd3fc`) only for borders, rings and outlines (new `brand-line` token; brand text, links and the hero's changing product name are not blue in dark mode). A final rule in `globals.css` also turns every light-blue text utility (`text-sky-100..700`, `text-blue-100..600`) milky white in dark mode, including inside the always-dark regions, so no text or icon colour is blue in dark mode. **Titles are milky white** (`#f6f3ec`): every h1-h6 in dark mode (including the ones that are blue in light mode) and the strong slate-900 / 800 text; always-dark regions keep their own heading colours, orange accents kept, the portal's success / danger greens and reds, a faint night-sky glow and star dots on the hero backdrops.
- **How** (so few files had to change): Tailwind v4 colours are CSS variables, so in dark mode the palette steps the site uses (slate, sky, orange tints, emerald…) are re-pointed to dark values in `globals.css`. What a palette swap cannot express uses small semantic tokens: `bg-white` -> `bg-surface`, `from/via/to-white` -> `-page`, `text|border-blue-900` -> `brand`, `bg-blue-900` -> `bg-brand-solid`, `text-orange-600|700` -> `text-accent` / `-strong` (a one-time script over the 58 files the pages actually use; legacy unused components were not touched). Regions that are dark in both themes (footer, tour modal and video player, the Synax AI section, AI ask board, navy bands, industry hero photos, navy cards) carry the class `keep-light-palette`, which puts every colour back to its light-theme value inside that element, so they look exactly as before. Grid / dot patterns and the SVG colours of the animated scenes now use CSS variables.
- **Files**: new `app/erp/_components/theme-toggle.tsx`; `app/globals.css` (dark block, tokens, scope class, stars, scrollbars, scene variables); `app/layout.tsx` (script, `suppressHydrationWarning`, viewport theme colours); `site-nav.tsx` (toggle + logo swap); colour-class swaps in `site-page.tsx`, `demo-provider.tsx`, home / product / industry / Solutions / Why Synax / Security / legal components; scene SVGs in `solutions-scene.tsx`, `why-race.tsx`.
- **Not done / not verified**: nothing was opened in a browser (code-only). Expect a few spots that need a visual pass in dark: the white-UI screenshots (Overview hero, machines picture) stay light inside their frames, photos are not dimmed, and any element whose colour is set outside the classes above. Report them and they are one-line fixes. To change a dark colour, edit the value in the `:root[data-theme="dark"]` block in `globals.css`.
- **Rollback**: revert the commit.

### Pending (next commit) — Footer redesigned to use the whole screen
Commit subject: `Footer: redesign so the screen-high footer is filled with useful content`
- **What**: the screen-high footer had a large empty band between the link columns and the compliance row. New layout (lg and up): **left (4 of 12 columns)** the Synax PRO logo, positioning line, address and website, then the **Compliance alignment** chips (moved here from their own full-width row; the footer has no demo / overview buttons, the page above already ends with them). **Right (8 of 12)** the six products as small cards (icon, name and the one-line description from the header menu), and under them three link columns: **Platform**, **Industries** (new: the five industry pages, which the footer did not link before) and **Senwell Group** (About Senwell, Exports, Stacwell, Stacem, Contact Sales). Only the **legal bar** (copyright, Privacy, Terms, Security, Back to top) stays as a bottom row. The content block is centred between the top and the legal bar, so spare height is split above and below instead of leaving one hole. On phones everything stacks in one column.
- **No new wording**: every label and description already existed on the site (product menu lines, industry names, compliance chips).
- **Files**: `app/erp/_components/home-footer.tsx` (whole component).
- **Rollback**: revert the commit.

### Pending (next commit) — Footer: fills the screen when you reach the bottom
Commit subject: `Footer: as tall as the screen under the header, so nothing above it peeks in at the bottom`
- **What**: scrolling to the bottom of a page left the end of the page above (the Schedule a Demo / Watch overview buttons) half-visible at the top edge, above a footer that was shorter than the screen. The footer now has a minimum height of the full screen under the sticky header (`100svh - 4.1rem`). At the bottom of any page the footer is all you see: the link columns at the top, the compliance row and the legal bar pushed to the bottom of the screen. On very short screens and on phones the footer is simply as tall as its content.
- **Also (answering "what did you change")**: the Products list in the footer is now two flowing columns (3 + 3, even gaps), so it reads down the left column (Manufacturing ERP, Work & Delivery, HRMS) and then the right (Staffing, Shop Floor, AI & BI); before, it read across in pairs with uneven gaps. The extra 24px strip above the footer (`pb-6` on every page's `<main>`) was removed, and the closing band has less padding.
- **Files**: `app/erp/_components/home-footer.tsx`.
- **Rollback**: revert the commit.

### Pending (next commit) — Closing "Get started" band: less white space under the buttons
Commit subject: `Closing band: less white space under the Schedule a Demo / Watch overview buttons`
- **What**: under the Schedule a Demo / Watch overview buttons at the end of the pages there was about 80px of near-white space before the footer: the card's bottom padding (40px) plus the section's bottom padding (40px), and the light card's gradient faded to almost white at the bottom right, so its edge could not be seen and the space looked empty. The card now ends in the same sky blue it starts in (slightly stronger border), its vertical padding is 32px (was 40px) and the space between the card and the footer is 24px (was 40px).
- **Files**: `app/erp/_components/site-page.tsx` (`CtaBand`; used on the product pages, Solutions, Why Synax, Security and the old industry page).
- **Rollback**: revert the commit.

### Pending (next commit) — Footer: even product list, same gap above it on every page
Commit subject: `Footer: even spacing in the Products list; no extra strip above the footer on any page`
- **What (1)**: the Products list in the footer used a grid whose rows took the height of their tallest cell, so a one-line name (HRMS) beside a three-line one (Staffing & Resource Management) left an uneven gap, and the two columns did not line up. It is now two flowing columns (3 + 3): every product keeps the same gap below it however many lines its name takes.
- **What (2)**: the footer itself is one component on every page (`ErpShell` > `home-footer.tsx`), but the pages met it differently: all pages except Home had `pb-6` on `<main>`, a 24px strip of page background between the last section (e.g. the closing Schedule a Demo / Watch overview band) and the footer. That padding is removed from every page's `<main>` (products, product pages, industry pages, Solutions, Why Synax, Security, legal), so the footer starts straight after the last section everywhere; each page's last section has its own bottom padding.
- **Files**: `app/erp/_components/home-footer.tsx`; `<main className="pb-6">` -> `<main>` in `product-page.tsx`, `product-pages/*.tsx`, `industry-page.tsx`, `industry-page-premium.tsx`, `legal-page.tsx`, `app/products/page.tsx`, `app/solutions/page.tsx`, `app/why-synax/page.tsx`, `app/security/page.tsx`.
- **Rollback**: revert the commit.

### Pending (next commit) — Home USP: GST as visible as Tally
Commit subject: `Home USP: give GST equal weight in the Tally and GST block`
- **What**: the third USP block ("Tally and GST") talked only about Tally in its heading and description. Title "Keep your books in Tally. Invoices carry their IRN." → "GST invoices carry their IRN. Your books stay in Tally." Body now adds "GST invoices, IRN and e-way bills come from the same flow" before the Tally voucher line. Bullets lead with GST: "GST tax invoice, IRN and e-way bill in one flow", "IRN through ClearTax or Masters India, on approval" (was "ClearTax or Masters India connects the IRN on approval"), "ITC-04 data pack for job work", "Tally bridge for vouchers" (moved last). Label, link, invoice illustration and floating cards unchanged.
- **Accuracy**: only capabilities already stated on the site (GST invoice, IRN via ClearTax / Masters India, e-way bill, ITC-04, Tally bridge); no GST return filing or reconciliation claims.
- **Same change on the Manufacturing ERP page** ("Accounts and GST" section, where the USP's link leads): heading "Keep your books in Tally" → "GST invoices with IRN. Books stay in Tally."; text now matches the USP body. The three cards below it are unchanged.
- **Files**: `app/erp/_components/home-usp.tsx`, `app/erp/_components/product-pages/manufacturing-erp.tsx` (text only).
- **Rollback**: revert the commit.

### Pending (next commit) — Market Benchmark: 100+ IT professionals behind Synax
Commit subject: `Market Benchmark: highlight the 100+ IT professionals behind Synax`
- **What**: the home Market Benchmark section now makes two points: modern manufacturing software, and the technology team behind it. Subtitle "Compare modern purpose-built manufacturing software against legacy monoliths and disjointed point solutions." → "Modern, purpose-built manufacturing software, backed by a technology team of 100+ IT professionals. See how it compares with legacy monoliths and disjointed point solutions." The navy card in the sixth slot: heading "See how Synax compares on your own process" → "Technology backed by 100+ IT professionals"; body "Bring your current tools and workflows to a 30-minute walkthrough." → "More than a software vendor: an experienced in-house team that understands technology and business, helps with your technical needs, and supports you as you grow, well beyond go-live." Tag "Market Benchmark", heading "Why Industry Leaders Migrate to Synax", comparison cards, button and footnote unchanged.
- **Wording limits**: the team is not described as dedicated to each customer; no 24/7 support, response times or account teams are promised.
- **Same message on /why-synax**: the "Market benchmark" block's intro adds "Synax is purpose-built software backed by 100+ IT professionals." between its two existing sentences.
- **Files**: `app/erp/_components/home-comparison.tsx`, `app/why-synax/page.tsx` (text only).
- **Rollback**: revert the commit.

### Pending (next commit) — Rollout blueprint: phases without fixed week durations
Commit subject: `Rollout blueprint: drop fixed weeks, tailor the timeline to each organization`
- **What**: the home "Rollout blueprint" section no longer promises Week 1 / Week 2 / Week 3 / Week 4+. The four phases are labelled Phase 1–4 (the existing "· Go-live" and "· Ongoing" suffixes still apply), with copy that explains what happens in each phase. The pacing note ("expand in 1–2 week waves") is now the disclaimer: "Implementation timelines are tailored to your organization's size, operational complexity, and requirements. A detailed rollout plan will be established during the discovery phase." The checklist drops "the first 14 days of hypercare" in favour of "a support period after each go-live". Role descriptions are reworded. Phase 1 is renamed "Discovery & Mapping" → "Discovery & Planning". The nav description "Pilot to full scale in three phases" (wrong, there are four) → "Four phases, planned around your organization."
- **Why**: rollout time depends on company size, departments, modules, data readiness, integrations, training and sites. A fixed four-week path set the wrong expectation for medium and large customers (Option B: phases without fixed durations).
- **Same change elsewhere**: product pages' "Getting live" guide (`LIVE_ROLLOUT` in `live.ts`) shows Phase 1–4 instead of Week 1–4+, and its note (`LIVE_ROLLOUT_NOTE`) now reads "Start with your highest-impact team, then expand in planned waves. Timelines are tailored to your organization's size, complexity and requirements." FAQ "How long does onboarding take?" (`live.ts`, used on product, industry and /solutions pages) no longer says "within a few weeks": it depends on size, modules and data readiness, on a plan agreed during discovery. `/solutions` "Where to start": "at a pace set by their size and data readiness". Home comparison (`home-comparison.tsx`): "Live module by module, on a tailored plan" (bar lengths unchanged; they were already marked illustrative).
- **Files**: `app/erp/_data/content.ts` (`ROLLOUT`, `ROLLOUT_CHECKLIST`, `ROLLOUT_ROLES`, nav description), `app/erp/_components/rollout.tsx` (lead and pacing-note text only), `app/erp/_data/live.ts`, `app/solutions/page.tsx`, `app/erp/_components/home-comparison.tsx`. Same structure: 4 phases, 5 checklist items, 4 roles.
- **Not changed**: the testimonial "productive within days, not months" in `content.ts` (a quote, and `testimonials.tsx` is not rendered on any page); code comments that still mention the old wording.
- **Rollback**: revert the commit.

### Pending (next commit) — Copy: machines in general, not only CNC / VMC
Commit subject: `Copy: talk about machines in general instead of CNC / VMC only`
- **What**: content-only audit for CNC, VMC, HMC, VTL, spindle, lathe, milling and similar terms. Generic wording now replaces it where the machine type did not matter: "From the machine spindle to the GST invoice" → "From the machine to the GST invoice" (site and `/erp` metadata, hero subtitles), "Spindle to invoice" → "Machine to invoice", "The spindle reports the count" → "The machine reports the count", "Connect CNC machines and let…" → "Connect your machines and let…", "Use CNC cycle counts" → "Use machine cycle counts", "CNC Machine Data (OEM / FOCAS)" chip → "Machine Data (OEM / FOCAS)", industry menu "CNC machine data, route cards…" → "Machine data, route cards…". Illustration machine names: "CNC 01…08" → "Machine 01…08", "Manual lathe" → "Manual machine", plan board "VMC-01 / VMC-02 / CNC-07 / GRND-02" → "M-01 / M-02 / M-07 / M-12".
- **Kept on purpose**: "CNC machines" where it describes the real integration (OEM connection or open FOCAS, a Fanuc CNC protocol): `home-purpose.tsx` body, `shop-floor.tsx` "OEM connection" card, `products.ts` and `live.ts` FAQ. The industry name "Precision CNC Machining & Tooling" and its SEO title (a real industry segment). Alt text that describes the actual photos (a CNC spindle; CNC machines in a workshop). "Machining" (a process, not a machine type). Slugs, keys and code comments.
- **Not changed**: `tour-lines.json` (captions are the words of the recorded audio in `public/audio`, so they still say "spindle" / "CNC"), `tools/video-kit` narration and scenes (already rendered), `legal.ts` (no matches), README history.
- **Files**: `app/layout.tsx`, `app/erp/layout.tsx`, `app/why-synax/page.tsx`, `app/erp/_components/{dashboard,home-products,home-purpose,home-usp,industry-heroes}.tsx`, `app/erp/_components/product-pages/{manufacturing-erp,shop-floor}.tsx`, `app/erp/_data/{industries,live,products,tours}.ts`. Text only; the `shop-floor.tsx` hero filter lists the renamed illustration names so it still picks the same three cards.
- **Rollback**: revert the commit.

### Pending (next commit) — Nav: top banner removed, home hero height adjusted
Commit subject: `Nav: remove the top banner (Senwell Pedigree) and fit the home hero to the header`
- **What**: the dark strip above the header ("Enterprise Ecosystem · A product of Senwell Group · AS9100D QMS controls · Senwell Pedigree") is removed; only the sticky white header remains. The home hero used to reserve room for that strip, so its minimum height is now the viewport minus the header alone (`100svh - 4.1rem`, was `6.25rem`); the hero fills the first screen again with no empty gap under it.
- **Files**: `app/erp/_components/site-nav.tsx` (banner removed, unused `ShieldCheck` import and comment cleaned), `app/erp/_components/home-hero.tsx` (`HERO_MIN_HEIGHT`).
- **Note**: the home section `#senwell` and the footer link "About Senwell" are unchanged. The other heroes (product, industry, Security, Why Synax, Solutions) size by their content, so they needed no change.
- **Rollback**: revert the commit.

### Pending (next commit) — Manufacturing ERP: Watch overview video (problem, solution, AI bot; 2:58)
Commit subject: `Manufacturing ERP: animated Watch overview video (problem first, AI bot finale)`
- **What**: the Watch overview button on `/products/manufacturing-erp` ("Manufacturing ERP Tour") now plays a 2 min 58 s animated MP4 instead of the animated scenes, with the same birds, Pip and Sage, as the platform overview. 1920×1080 master, 1280×720 web file, 30 fps, two AI voices, synthesised music and sound, **no subtitles**.
- **Story**: first the problem, "A normal day at a machine shop" (customer material in a spreadsheet, route cards on paper and someone walking over to ask if a machine runs, inspection records and the COC put together by hand, the same invoice line typed into the invoice, the e-way bill and Tally); then the solution, "One part, one passport" (Customer PO and open quantity, gate entry with the Material ID range and the customer-material ledger, route card against the BOM with reserved material, scan to start, machine-proposed counts confirmed by the operator, buy-offs, FAIR and COC, packing, GST invoice, IRN, e-way bill, vouchers to Tally, Quality Genealogy); last, a friendly Synax agent bot that watches for overdue challans, dispatch readiness and quality compliance, proposes a fix and waits for the stores manager's approval.
- **Accuracy**: statements come from the Manufacturing ERP page and `live.ts`; menu names from the portal sidebar; all data fictional; no portal screen shown.
- **Files**: `public/videos/manufacturing-erp-tour.mp4` and `manufacturing-erp-tour-poster.webp`; master `video-exports/synax-manufacturing-erp-1080p.mp4` (git-ignored). `app/erp/_data/tours.ts`: new `manufacturingVideoTour`. Source and story: `tools/video-kit/videos/manufacturing-erp/README.md`.
- **Licence note**: placeholder Edge voices; regenerate with licensed voices before launch.
- **Rollback**: revert the commit (the button goes back to the animated scenes).

### Pending (next commit) — Watch overview: "Pip & Sage" platform overview video (two birds, 4:59)
Commit subject: `Watch overview: animated platform overview with two Synax birds (4:59)`
- **What**: the "Synax Platform Overview" tour (the Watch overview button on the home page and every page that opens that title) now plays a 4 min 59 s animated MP4 instead of the 84-second animated scenes: two fictional birds, Pip (curious, sky blue) and Sage (the guide, navy with glasses), talk their way through the whole platform. 1920×1080 master, 1280×720 web file, 30 fps, two Indian-English AI voices (Neerja for Pip, Prabhat for Sage), synthesised music and sound design, **no subtitles or captions**.
- **Story**: a busy company where every team is an island → "Meet Synax ERP" (ten modules on a ring) → Projects (Work Tracker, Cost Mapper, Billing, Dev Cost Review, Analytics) → Staffing (requirement to payment, all 20 menu items) → HRMS (Maya from manpower request to exit interview) → Manufacturing, the longest part (one customer order: Customer PO and Contract Review, MRP Run, Purchase Requisition and Vendor PO, Gate Control and GRN, Material Ledger and Customer Material, Route Card, Load Chart, Live Monitoring with an alarm, Final Inspection & COC, NCR and CAPA, Quality Genealogy, Packing & Dispatch, Delivery Challan with e-way bill, Route Cards to Invoice) → Finance, Assets and Access Control → Synax AI and Agents (the agent proposes, a stores manager approves) → close with every module connected and the end card (Book a demo, synax.senwellgroup.com).
- **Accuracy**: module and menu names are the portal's own (route JSON, 229 routes); the app windows show the real sidebar of each section with the item being described lit. Claims follow `live.ts`, the portal's own statements (agents only propose, every connected machine, documents trace back). No automatic hand-off between modules is claimed. All people, companies, documents and amounts are fictional. No portal screen is shown or copied.
- **Files**: `public/videos/synax-overview.mp4` (720p) and `synax-overview-poster.webp` (the module ring); the 1080p master is `video-exports/synax-overview-birds-1080p.mp4` (git-ignored). `app/erp/_data/tours.ts`: new `overviewVideoTour` (the old animated `overview` scenes and their audio stay in place, unused while the `video` field is set). Source, script, storyboard, coverage matrix and character notes: `tools/video-kit/videos/overview/README.md`.
- **Licence note**: the voices use the unofficial Edge speech client; regenerate them with licensed or recorded voices before launch (the animation re-times itself to the new word timings). Music and effects are synthesised, no third-party licence.
- **Rollback**: revert the commit (the Watch overview goes back to the animated scenes).

### Pending (next commit) — Link previews show the Synax logo (Teams, WhatsApp, LinkedIn)
Commit subject: `SEO: Open Graph share image and Vercel site-URL fallback`
- **Problem**: a link shared in Teams showed a grey placeholder instead of an image. No page had an `og:image`, and without `NEXT_PUBLIC_SITE_URL` the absolute URLs pointed at `http://localhost:3000`.
- **Change**:
  - `app/[locale]/opengraph-image.png` (new, 1200×630): the Synax Pro logo with the headline on white, orange and navy edge bars. File-based, so it applies to every page in every language, including pages that set their own `openGraph`. Alt text in `opengraph-image.alt.txt`. Built from the logo inside `public/images/SYNAX_PRO.svg` with sharp.
  - `i18n/site.ts`: when `NEXT_PUBLIC_SITE_URL` is unset, a Vercel build falls back to `https://$VERCEL_PROJECT_PRODUCTION_URL` instead of localhost.
- **Checks**: not built or viewed. Teams caches previews, so test with a fresh URL (for example add `?v=2`). Setting `NEXT_PUBLIC_SITE_URL` on Vercel is still the recommended setup.
- **Rollback**: delete the two `opengraph-image.*` files and revert `i18n/site.ts`.

### Pending (next commit) — Footer: professional redesign
Commit subject: `Footer: redesign with demo band, four link columns and compliance strip`
- **What**: the footer is reorganised like a standard B2B software footer, keeping the navy background, orange accents and the faint "SYNAX" watermark:
  - a **demo band** at the top ("See Synax on your own operation", Schedule a demo, Contact sales);
  - a **brand column** (logo, the tagline "One platform for every operation.", a short intro, address, website);
  - **four even link columns**: Products (the six products as plain links, not cards), Industries (the four industry solutions and "All solutions"), Operations (precision CNC, rubber moulding, plant workforce, staffing) and Company (Why Synax, Security & Trust, Compare products, Contact sales). The thin "Senwell Group" column is gone;
  - the four **compliance badges** in one row above the legal bar; the legal bar is unchanged.
  The footer now sizes to its content instead of filling the whole screen, and the dot-grid background is dropped.
- **Text**: new `Footer` messages in English, German and French: `ctaTitle`, `ctaBody`, `tagline`, `introShort`, `industries`, `operations`, `company`, `compareProducts`. `Footer.intro` (still used by the Security page) and the other existing messages are unchanged.
- **Files**: `app/erp/_components/home-footer.tsx` (rewritten), `messages/en.json`, `messages/de.json`, `messages/fr.json`.
- **Rollback**: revert the commit (the previous footer with product cards comes back).

### Pending (next commit) — Footer: Senwell links removed
Commit subject: `Footer: remove the About Senwell, Senwell Exports, Stacwell and Stacem links`
- **What**: the footer's Senwell Group column no longer lists "About Senwell", "Senwell Exports", "Stacwell" or "Stacem"; only "Contact sales" stays under the heading. The "Senwell Group" link in the footer's positioning line, the home page's Senwell section and the client logo strip are unchanged. The `Footer.aboutSenwell` message is left in `messages/*.json`, unused.
- **Files**: `app/erp/_components/home-footer.tsx` (links, `GROUP_LINKS` and the unused `ArrowUpRight` import removed).
- **Rollback**: revert the commit (the four links come back).

### Pending (next commit) — Ecosystem Purpose: "Scattered spreadsheets → One connected system"
Commit subject: `Ecosystem Purpose: "Scattered spreadsheets → One connected system"`
- **What**: in the home page's Ecosystem Purpose section, the before/after pills now read "Scattered spreadsheets" → "One connected system" (was "Fragmented spreadsheets" → "One cohesive continuum"), and the paragraph above them ends the same way ("…survive on scattered spreadsheets … into one connected system."). German: "Ein vernetztes System" (the "Verstreute Tabellen" pill already fitted); French: "Tableurs éparpillés" → "Un seul système connecté". The hero's tick lines are unchanged.
- **Files**: `messages/en.json`, `messages/de.json`, `messages/fr.json` (`Purpose.lead`, `Purpose.from`, `Purpose.to`).
- **Rollback**: revert the commit (the old wording comes back).

### Pending (next commit) — Navbar: Products menu in two columns like Solutions
Commit subject: `Navbar: Products menu in two columns like Solutions`
- **What**: the desktop Products dropdown now uses the same layout as the Solutions dropdown: a 640px panel centred under its trigger, with two columns side by side (Core products on the left, Add-on products on the right) and "Compare products" across the bottom. It was a single narrow column. The mobile menu is unchanged.
- **Files**: `app/erp/_components/site-nav.tsx` (Products panel markup and width).
- **Rollback**: revert the commit (the Products menu goes back to one column).

### Pending (next commit) — Landing pages: page scrollbar hidden
Commit subject: `Landing pages: hide the page scrollbar`
- **What**: the browser's page scrollbar is no longer drawn on the landing pages (every route that renders `.erp-root`). Scrolling still works with the mouse wheel, trackpad, touch and keyboard; inner scrolling panels (such as the demo-request modal's thin scrollbar) are unchanged.
- **Files**: `app/globals.css` (`scrollbar-width: none` and `::-webkit-scrollbar { display: none }` on `:root:has(.erp-root)`).
- **Rollback**: revert the commit (the page scrollbar comes back).

### Pending (next commit) — Overview hero: product cards scattered into the side space
Commit subject: `Overview hero: scatter the product cards into the empty side space`
- **What**: on wide desktop screens the six product cards beside the hero dashboard no longer sit in two straight columns. Each card drifts from its place by its own amount (scattered, not mirrored), up to 280px sideways and about 170px down, into the empty space left and right of the stage; the two bottom cards (AI & Business Intelligence, HRMS) sit beside the headline. The dashboard image keeps its size and position; the spotlight, zoom lens and dashed connector work as before (the connector is also redrawn on window resize). The drift shrinks to zero when there is no free space beside the stage, so nothing is cut off on narrower desktops; the mobile and tablet grid is unchanged.
- **Cloud look**: the cards (all screen sizes) get a soft light sky-blue shadow underneath and a faint sky-blue border instead of the grey border and small grey shadow, so they read as floating; the active card keeps its orange outline on top.
- **Files**: `app/erp/_components/home-hero.tsx` (`shift` per product, applied as a translate on the card from `lg`; card shadow and border classes), `app/globals.css` (`--sp` / `--spy` on `.synax-hero-visual`: the allowed sideways / vertical drift, from the free margin beside the stage; the vertical one is also limited by the viewport height).
- **Rollback**: revert the commit (the cards go back to two straight columns).

### Pending (next commit) — Assets module: new animated explainer video
Commit subject: `Assets module: animated explainer video (cartoon opening, Synax reveal, demo)`
- **What**: the Assets tour video is replaced by an animated explainer, about 2 min 20 s, 1920×1080, 30 fps, Indian-English neural voice (en-IN-Neerja), sound design, **no subtitles or captions**. **No portal screen is shown or copied**: the screenshots were used only as a reference for which fields, labels, steps and data exist; every scene is an original illustration drawn in HTML/SVG (light floating cards on a navy backdrop).
- **Story**: (1) a 10 s 2D corporate cartoon in an office: an Employee asks where the laptop assigned to them is, the Asset Manager searches spreadsheets (papers fly, a sheet of #N/A), the Operations Manager asks when a machine was last maintained, a second Employee arrives with a damaged laptop and no history; problem chips (Missing records, Unclear ownership, No maintenance history, Damage goes unrecorded). (2) Zoom-blur into "Meet Synax ERP / Smarter Asset Management, Complete Control.": scattered asset cards snap into order around an "Assets at a glance" card (counts and a bar chart by type), Register → Assign → Track. (3) Module overview: Assets with List, Add and Assign tiles. (4) Adding an asset as a six-step wizard with a live preview card: pick the type (Laptop, Desktop, Tablet, Mobile, Headphone, More), type the company and vendor, then the serial number and asset number (ASTLTPLON001) simply appear as "Auto-generated" (shown as a concept, without explaining how the number is built), charger number and configuration chips, purchase and warranty dates with a warranty bar and "Covered until 16 Nov 2027", notes, Save Asset, a success burst. (5) The asset flies into an illustrated list: type pills with live counts, search filters to the new asset, sort by purchase date, edit and delete hover, warranty dates in green. (6) Assign Asset: the asset flies to an employee card (Emma Clarke), the Assigned assets count goes from 2 to 3, the Assigned view shows who has each asset. (7) Benefits (Full visibility, Clear ownership, Warranty in view), end card.
- **Kept to the screenshots**: the fields and steps follow the portal (asset type, company, vendor, auto-generated serial and asset number, charger, configuration, purchase and warranty dates, notes, Save; list with type tabs, search, sort, edit, delete, Assign Asset, Assigned Assets). Sample data is fictional and international for a global audience: people Emma Clarke, Lucas Martin and Sofia Rossi; company "ABC Ltd"; location code LON (London) in the asset numbers (ASTLTPLON001, ASTDSKLON001, ASTMOBLON001). No Indian names are shown. The video shows no money amounts (no salaries or prices), so there was nothing to convert to euros. The employee card and the "Assigned to" column illustrate assigning; there is no screenshot of the assign form, so its real fields are not shown. Maintenance appears only in the problem story; no maintenance feature is shown.
- **Sound**: office room tone and bubble pops, alert blips, paper rustle and footsteps in the cartoon; whoosh, sub, sweep and chime for the reveal; tile pops, soft typing ticks, clicks, step swishes, pings, a success chime, a whoosh as the asset flies to the employee; a soft technology ambience from the reveal on, ducked under the voice; mix normalised to -16 LUFS.
- **Files**: `public/videos/assets-tour-v5.mp4` (720p, 6.5 MB) and `assets-tour-v5-poster.webp` (the reveal title frame). New names because `/videos/*` is cached for a week (v3 and v4 were earlier drafts and were removed). The old `assets-tour-v2.mp4` and poster are no longer used (left in place; delete them if you like). The 1080p master is `video-exports/synax-assets-explainer-1080p.mp4` (17 MB, git-ignored). `app/erp/_data/tours.ts`: `assetsTour.video` points to v5. Source: `tools/assets-tour-video/` (new `cartoon.js`, `check.js`; rewritten director and template; updated narration, sound, encode, README).
- **Checks done (no screenshots)**: speech bubbles stay on screen and clear of faces and chips; characters stay in frame; reveal cards clear the title, pills and overview card; no text overflows its box and nothing is off screen in any scene; no elements overlap inside each wizard step or the preview; list cells fit their columns (also in the Assigned view); all 33 cursor stops land on their intended element; typing finishes before the next field is clicked; all 4,196 frames rendered without page errors; mix measured at -16.4 LUFS with a -2.7 dBFS peak. **I did not watch the video**: everything was drawn without looking at it, so please review it with sound.
- **Licence note**: narration uses the unofficial Edge speech client; regenerate with a licensed voice service before launch.
- **Rollback**: revert the commit (the site goes back to `assets-tour-v2.mp4`; the v5 files go with the commit).

### Pending (next commit) — HRMS module: animated explainer video (problem, then solution)
Commit subject: `HRMS module: animated explainer video (problem then solution, 2 min 18 s)`
- **What**: the HRMS page's Watch overview now plays a 2 min 18 s animated explainer in the same style as the new Assets video: 1920×1080, 30 fps, Indian-English neural voice (en-IN-Neerja), sound design, **no subtitles or captions**. **No portal screen is shown or copied**: the screenshots were only a reference for which areas, fields and steps exist; every scene is an original illustration (HTML/SVG).
- **Problem then solution**: (1) an 11 s opening cartoon, "HR desk chaos": an Employee asks how many leaves are left, the Hiring Manager when the interview is, a leaving Employee (carrying a box) whether the settlement is done, while the HR Manager searches spreadsheets; problem chips Leave confusion, Missed interviews, Late settlements, Scattered records. (2) Synax reveal: "Meet Synax ERP / Smarter HR, Happier People.", Hire → Manage → Support, HR facts snap into order around a "People at a glance" card. (3) The employee journey: eight area tiles and a path from Recruitment to Offboarding. (4) Eight areas, each opening with a 2.5–3 s cartoon problem moment with the same characters ("The problem" tag and a speech bubble, for example "The candidate is still waiting!" or "How many leaves do I have left?"), then a circular wipe into the Synax solution, shown as a concept: Employee Management, Recruitment & Interviews, Attendance & Breaks, Daily Work Management, Referrals, Leave & Holidays, Performance Reviews, Offboarding & Settlement. (5) Benefits (One record, Faster hiring, Smooth exits) and the end card.
- **Global data**: international names only (Sophie Laurent, Noah Becker, Lucas Moreau, Chloe Martin and others), European cities and holidays (New Year's Day, Labour Day, Christmas Day). **Salaries in euros at ten times the sample figures**, as you asked: CTC € 8,400,000 a year on the profile, offered CTC € 12,000,000 in recruitment, a full and final settlement of € 1,865,000.
- **Replaced**: the 9-minute screen-by-screen tour is no longer on the site. Its draft video files were never committed and are removed from `public/videos`; its old 1080p master stays in `video-exports/synax-hrms-tour-1080p.mp4` (git-ignored; that file still has the earlier Indian names and rupee amounts, so do not share it) and its source in `tools/hrms-tour-video/` (now with the same international names and euro amounts, for reference).
- **Files**: `public/videos/hrms-explainer.mp4` (720p, 8.1 MB) and `hrms-explainer-poster.webp` (the reveal title frame); the 1080p master is `video-exports/synax-hrms-explainer-1080p.mp4` (23 MB, git-ignored). `app/erp/_data/tours.ts`: `hrmsVideoTour.video` points to the explainer (the animated `hrms` scenes, `tour-lines.json` and the audio are untouched). Source: `tools/hrms-explainer-video/` (see its README).
- **Checks done (no screenshots)**: opening and vignette bubbles stay on screen and clear of faces, chips and tags; each vignette's bubble is fully typed before the wipe; reveal cards clear the title, pills and overview card; overview tiles fit; in every solution nothing is off screen, no text overflows its box or card, and no cards or notes overlap; all 10 cursor stops land on their target; all 4,147 frames rendered without page errors; mix measured at -16.4 LUFS with a -2.9 dBFS peak. **I did not watch the video**: everything was drawn without looking at it, so please review it with sound.
- **Licence note**: narration uses the unofficial Edge speech client; regenerate with a licensed voice service before launch. Sound effects are synthesised.
- **Rollback**: revert the commit (the site goes back to the animated HRMS scenes; the explainer files and source go with it).

### Pending (next commit) — IT Services page: "client" instead of "customer"
Commit subject: `IT Services & Staffing page: say "client" instead of "customer"`
- **What**: on /solutions/it-services-staffing the word "customer" is now "client": the "Built for" line and meta description, the multi-vendor challenge ("vendors and clients"), the flow title ("From the client's requirement to the invoice") and the first flow step ("Client requirement: Capture what the client needs…", which the hero's pipeline cards and the tour also show). Changed in the `it-services-staffing` entry of `app/erp/_data/industries.ts` only; other industries and the Work & Delivery and Staffing product pages keep their own wording.
- **Tour video**: the page's Watch overview narration said "customer" twice, so scenes 3 and 6 of the `it-services-staffing` tour were reworded in `tour-lines.json` and its six narration clips were regenerated (`public/audio/tours/it-services-staffing/`, `tour-durations.json`).
- **Not changed**: the shared product data used for the page's module cards (Work & Delivery) has no "customer" in what this page shows. If you want "client" on the Work & Delivery and Staffing product pages too, say so.
- **Rollback**: revert the commit.

### Pending (next commit) — Footer address
Commit subject: `Footer: show the Pune office address`
- **What**: in `app/erp/_components/home-footer.tsx` the placeholder "Senwell Industrial Park" is replaced by the address you gave (Gera's Imperium Alpha, Near EON IT Park, Kharadi, Pune, Maharashtra, India-411014), in an `<address>` element under the website link, with the pin icon aligned to the first line. The address is shown as text only (no map link).
- **Rollback**: revert the commit.

### Pending (next commit) — Home: "See Synax in Action" section removed
Commit subject: `Home: remove the Live Platform Preview ("See Synax in Action") section`
- **What**: the whole "Live Platform Preview / See Synax in Action" section is gone from the home page (the window bar with the fake URL, the four product tabs and the dashboard viewport). It showed sample figures (OEE, scrap rate, tool life, job counts, gauge and requirement IDs) that are not real data, so it is removed rather than redesigned.
- **Code**: removed from `app/erp/_components/landingpage.tsx` (the section, the `PreviewTab` type, the `previewTab` state and props, the import) and deleted `app/erp/_components/console-viewport.tsx` (it held the sample data). The photos it used (`precision.webp`, `aerospace.webp`, `assembly-line.webp`, `robot-floor.webp`) stay: the industry pages use them.
- **Page order now**: hero, USP section, comparison, then "Running on Synax". Nothing else on the page changed. A tour gallery, flow explorer or annotated-screenshot section can be added later if wanted.
- **Rollback**: revert the commit.

### Pending (next commit) — Assets module tour video (MP4 with an AI voice and sound design)
Commit subject: `Assets module: premium product tour video with sound design`
- **What**: a 1 min 43 s product demo of the Assets module (Add Asset, then the Asset Management list), 1080p, 30 fps, with an Indian-English neural voice (en-IN-Neerja) and sound design. **No subtitles or on-screen captions** are drawn, embedded or shipped (the captions track and `assets-tour.vtt` were removed; the site player no longer has a captions track).
- **Premium intro (3 s)**: dark navy backdrop with a faint grid and glow, the Synax logo fading in with a light sweep, "SYNAX ERP" tracking in, "Assets Management Module" rising into place with an accent line, then a soft blur-and-push dissolve into the portal.
- **Sound design** (synthesised in ffmpeg, no sample files): a short launch sound over the intro (sub hit, rising sweep, bright chime, whoosh), a very low ambient pad for the whole video that ducks under the voice, soft UI ticks on each click, a light swish on screen changes, a success chime when the "Asset created" alert appears, and a gentle chime on the closing card. Final mix normalised to about -16 LUFS with the voice on top; the ambience sits roughly 20 dB or more under speech (an estimate from the synthesis levels, not a stem measurement).
- **Polish**: every action is timed from the word timings of the narration (the dropdown highlight follows each spoken type, rings appear as each field is named, the alert appears as the voice says "confirms"); the cursor moves faster (about 0.3 to 0.6 s per move) and straight to its target; keys are typed with natural uneven timing and pauses; clicks have a pointer press, a ripple and a button press; the sidebar pills, page changes and alert ease in; the camera uses smoother zooms, stays inside the picture, and merges consecutive zooms. The portal UI, values and layout are unchanged.
- **Files**: `public/videos/assets-tour-v2.mp4` (720p, 4.7 MB, used by the site) and `assets-tour-v2-poster.webp` (the intro title frame; the "v2" name is deliberate: `/videos/*` is cached for a week, so a changed video needs a new file name, otherwise browsers keep showing the old one); the 1080p master is `video-exports/synax-assets-module-tour-1080p.mp4` (11.3 MB, git-ignored, for sharing). Source: `tools/assets-tour-video/` (see its README).
- **On the site**: unchanged placement: `TOURS["Assets Module Tour"]` in `app/erp/_data/tours.ts`, `VideoTour` in `tour-player.tsx` (video, "AI-generated voice" note, Book a demo), the "Watch the Assets tour" button under "Around the work" on the Work & Delivery page. The other tour videos (the animated overviews) keep their own on-screen captions; only this video was changed.
- **Assumptions to confirm**: the Asset Number is built from the category code, location code and running number; the list starts with one existing row (HP); the order after sorting. Everything not in the four screenshots (Assign Asset, edit, delete, other tabs) is not shown. The user name and email were replaced by "Demo User" and "demo@company.com".
- **Licence note**: the narration uses the unofficial Edge speech client; regenerate with Azure AI Speech before launch. The sound effects are synthesised here, so they carry no third-party licence.
- **Not checked**: I did not watch or listen to the finished video. I checked frames at many moments and measured the loudness (about -16 LUFS integrated, ambience far below the voice). Review it with sound before publishing.
- **Rollback**: revert the commit (the video files and tool source go with it).

### Pending (next commit) — Image performance
Commit subject: `Performance: lighter images, image config and cache headers`
- **Biggest cause**: the header logo was `SYNAX_PRO.svg`, a 1.5 MB file (a PNG embedded in an SVG) downloaded on every page. It is now `public/images/synax-pro.webp` (480x160, 9 KB, same 3:1 box so the layout is unchanged) through `next/image` with `priority` in `site-nav.tsx`. The footer and tour-player logo is `synax-pro-light.webp` (14 KB, was a 56 KB PNG).
- **Sources converted to resized WebP** (Next optimises them again per request, but a small source makes the first request after a deploy much faster): `aerospace.png` 125 KB -> `aerospace.webp` 37 KB, `precision.png` 140 -> `precision.webp` 79, `hrms.jpg` 395 -> `assembly-line.webp` 228, `IT-staffing.jpg` 286 -> `robot-floor.webp` 211, `modern-ui.png` 1752 -> `modern-ui.webp` 73 KB. References updated in `industry-heroes.tsx` and `console-viewport.tsx`. The old files and the unused `synax-dashboard.png` (1.4 MB), `hero-factory.webp`, `usp-billing.webp` and `synax_logo.png` were deleted.
- **`next.config.ts`**: `images.minimumCacheTTL` 30 days (the default is 4 hours, so optimised images were re-encoded constantly), WebP output, fewer widths (`deviceSizes` 640 to 1920, `imageSizes` to 384) and `qualities` 70 and 75 (the values the code uses; Next 16 only allows listed ones). Files served straight from `/public` (`/images/*`, `/audio/*`) now send `Cache-Control: public, max-age=604800, stale-while-revalidate=2592000` (they were `max-age=0`, so every visit re-checked them). Because of that cache: give a changed image a NEW file name.
- **Preloads**: removed `priority` from the two photos that sit inside `hidden lg:block` panels (Precision CNC hero, Shop Floor hero); `priority` preloads even when the element is hidden, so phones were downloading images they never showed. Visible hero images keep `priority`.
- **Left as is**: `public/images/SYNAX_PRO.svg` (your original, 1.5 MB, no longer loaded; delete it or keep it outside `public/`), the four client logos (loaded from their own sites, already lazy), `hero-dashboard-overview.webp` (129 KB, also used as a CSS background for the magnifier lens, loaded only when the lens shows on large screens). AVIF output was not enabled: it is smaller but slower to generate on the first request after a deploy; consider it if the host has spare CPU or an image CDN.
- **Verified**: `tsc`, `eslint` (no errors) and `next build` pass. Not measured in a browser: compare Lighthouse or the network tab before and after on the deployed site.
- **Rollback**: revert the commit (the deleted images come back).

### Pending (next commit) — Home hero: gap under the headline
Commit subject: `Home hero: add a gap between the headline and the product name`
- **What**: in `home-hero.tsx`, the rotating product name (`ActiveProductName`) sat 2 px under "One Platform for Every Operation", right against the orange underline. It now has a 16 px gap (`mt-4`), and on large screens `clamp(0.625rem, 1.8vh, 1.25rem)`, so it still scales with the viewport height the hero is sized to.
- **Rollback**: revert the commit.

### Pending (next commit) — Fix: /why-synax and /security opened scrolled past the hero
Commit subject: `Fix: jump bar no longer scrolls the page past the hero on load`
- **Cause**: `jump-bar.tsx` called `scrollIntoView` on the active chip on load. When a tall hero pushed the bar below the fold, the browser scrolled the page down to the bar, so the page opened below its hero.
- **Fix**: the active chip is now centred by scrolling only the chip row sideways (`scrollTo` on the list); the page itself is never scrolled. This also fixes /security (same component).
- **Also**: on /why-synax the jump bar now sits right under the hero, with the new "One part, two ways to run it" band after it (listed as "The difference" in the bar).
- **Rollback**: revert the commit.

### Pending (next commit) — /why-synax: "One part, two ways to run it" animation
Commit subject: `Why Synax: animated one-part-two-ways comparison under the hero`
- **What**: a new band under the /why-synax hero ("See the difference": "One part, two ways to run it"), `app/erp/_components/why-race.tsx` (`WhyRace`, client component). The same part travels through five stations (Material in, Route card and machine, Inspection and COC, Invoice and GST, Books) in two lanes. "Typical alternatives": it stalls at "Needs a separate MES or integrator", "Manual paperwork entry & reassembly" and "Re-keying invoices into Tally" (the comparison table's own wording from `_data/benchmark.ts`); "Still waiting…" shows after the lane's last stall. "Synax": it flows end to end, the three pillars light up as badges (`LIVE_PILLARS` kickers), a "Synax AI proposes" card (2 challans past their return date: draft reminders) is approved at inspection, a Tally bridge badge appears at the end, and "Done ✓" shows first. About 13.5 s loop.
- **Honesty**: it is labelled "Illustration"; no times, speeds or percentages are claimed (the speeds are for effect). The wording is the page's and the benchmark's. Keep the "typical alternatives" copy reviewed, as `benchmark.ts` says.
- **Behaviour**: drawn on a fixed 680 x 410 stage scaled to fit (max 150 %); runs only while on screen; with reduced motion it shows the finished picture; below 640 px a plain two-card comparison replaces it. The animated stage is aria-hidden with a screen-reader summary.
- **Other changes**: `app/why-synax/page.tsx` adds the band (a `Block`, id `difference`) right under `WhyHero`. Nothing else on the page changed.
- **Rollback**: revert the commit.

### Pending (next commit) — /solutions: animated hero scene
Commit subject: `Solutions: animated "switch-on" scene in the hero`
- **What**: the card on the right of the /solutions hero is now an animated scene, `app/erp/_components/solutions-scene.tsx` (`SolutionsScene`, client component), from medium screens up. A ring of the eight module areas surrounds a hub. For each solution in turn (Precision, Aerospace, HRMS, Staffing; about 9.5 s each) the "what hurts" note appears, the start modules tick off in order, the "then add" modules slide in, the areas switch on around the ring (solid = core, dashed = optional, faded = not usually part of it) and the reach ring fills to the core count; an orange dot orbits the outer ring. Clicking a solution button jumps to it; hovering pauses; a link under the scene goes to that solution's full path (`#start-<key>`). On phones the original "Pick your starting point" list is still shown.
- **Data**: nothing is written for the scene; pains, start and then modules and coverage come from `SOLUTION_PATHS` and `SOLUTIONS`, so editing `_data/solution-paths.ts` changes the scene. Which module lights which area is not in the data: the scene lights core areas first, then optional ones, in ring order.
- **Behaviour**: drawn on a fixed 640 x 440 stage scaled to fit (never above 115 %). With reduced motion it shows each solution fully switched on, no orbit, no auto-advance. The stage is decorative (aria-hidden) with a screen-reader summary; the solution buttons and the link are real controls.
- **Other pages**: untouched. The rest of /solutions is unchanged.
- **Rollback**: revert the commit (the hero card goes back to the picker list).

### Pending (next commit) — Why Synax: new hero
Commit subject: `Why Synax: new hero with the three pillars fanned out`
- **What**: `/why-synax` has a new hero, `app/erp/_components/why-hero.tsx` (`WhyHero`), replacing the shared `PageHero` + "Synax at a glance" card on that page only. Same family as the Security & Trust hero (sky-blue gradient, blue glow, dots, navy base line with a light-blue segment). Left: headline ("Why industry leaders" navy, "choose Synax" black), the positioning line, Watch overview (opens the "Why Synax" video), three ticks (Built in India, Audit trail on every posting, Works with Tally). Right: the three pillars from the portal (`LIVE_PILLARS`) as overlapping, slightly tilted cards (stacked on small screens), each with its number, kicker, title and first point, under a soft orange "Free for SMEs under 50 employees" chip. Below: "Synax at a glance", four tiles (the page's `PROOF`: Free, Tally, GST, AS9100D with a soft orange outline).
- **Wording**: unchanged; it is the page's existing copy and portal data. No motion.
- **Rollback**: revert the commit (the page goes back to `PageHero`).

### Pending (next commit) — Security & Trust: new hero
Commit subject: `Security: new hero with tenant rings and the four checks`
- **What**: `/security` has a new hero, `app/erp/_components/security-hero.tsx` (`SecurityHero`), replacing the shared `PageHero` + "Security at a glance" card on that page only. Bluish background (sky gradient, blue glow, navy base line with a light-blue segment; no orange glow). Left: the headline (first part navy), the same lead, Watch overview ("Synax Security Overview" tour), three tick points in a row. Right: a shield inside concentric rings (the outer dashed ring turns very slowly, the shield has a soft halo) with four chips (One tenant per company, Two-step sign-in, Checked on the server, Audit history in soft orange). Below: "What happens to every posting", four cards in a row joined by dashed connectors (Role check, Server check, Approval, Audit history; the last one outlined in soft orange).
- **Wording**: unchanged; the chips and ticks reuse the old "at a glance" facts and the page's existing statements. The strip uses a short line per check (`HERO_GATE_COPY` in `app/security/page.tsx`); the full wording stays in the "How it works" section.
- **Other changes**: `FACTS` removed from the page (now chips); `globals.css` adds `synax-sec-spin` and `synax-sec-halo` (off for reduced motion).
- **Rollback**: revert the commit (the page goes back to `PageHero`).

### Pending (next commit) — Legal, copyright and security clean-up
Commit subject: `Site review: consent on the demo form, API hardening, security headers, remove risky leftovers`
- **Demo form (DPDP Act, 2023)**: `demo-provider.tsx` now has a required consent tick with a link to the Privacy Policy (https://synax.senwellgroup.com/privacy); it is sent as `consent` and `app/api/demo-request/route.ts` rejects a request without it and forwards `consent: true` to the webhook. Confirm the privacy page really covers this form.
- **API hardening** (`route.ts`): same-origin check, 10 KB body limit, 5 requests per IP per 10 minutes (in memory, per server instance, so best-effort on serverless hosts; put a WAF or bot check in front for real traffic), and cleaning of text before it is forwarded (control characters, leading =, +, - or @ for spreadsheets, < and > for chat tools). The honeypot stays.
- **Security headers** (`next.config.ts`): X-Content-Type-Options, X-Frame-Options DENY and `frame-ancestors 'none'` (no framing, so no clickjacking of the form), Referrer-Policy, Permissions-Policy (camera, microphone, geolocation, payment off), Strict-Transport-Security (1 year, no includeSubDomains), and `poweredByHeader: false`. A full script/style Content-Security-Policy is not added (needs nonces here); do it as a separate tested change.
- **Deleted (unused)**: `why-choose.tsx` (hot-linked a competitor's images), `site-header.tsx` and `site-footer.tsx` (old remote logo), `dashboard-showcase.tsx`, `customer-stories.tsx`, `industry-cards.tsx`, `purpose-built.tsx`, `image-test.html`, `public/ai-hiring-card.html` (was publicly reachable), and the old screenshots `public/images/home.png`, `home.webp`, `hero-dashboard-light.webp`, `hero-dashboard-fit.webp` (they showed a user name and email). They stay in git history; if that email is real, consider rewriting history.
- **Content**: removed the hidden fake testimonials (named people, five stars, "OEE up 32%") and the `SHOW_TESTIMONIALS` flag from `landingpage.tsx`; replaced the unsupported claims in `home-purpose.tsx` ("<60s automated payroll", "sources and validates certified engineers", "predictive capacity dispatch", "heat-lot certifications") with wording the product pages support; added a visible "Illustration" label on the AI-made machine-monitoring picture (`home-usp.tsx`); the tour player now says "AI-generated voice"; client logos load with `referrerPolicy="no-referrer"` so the other sites do not see where visitors come from.
- **Still for the owner (cannot be fixed in code)**: licences for `aerospace.png`, `hrms.jpg`, `IT-staffing.jpg`, `precision.png` (replace or document); real screenshots instead of the AI-made `modern-ui.png` (decorative on the IT Services hero) and `usp-machines.webp`; written permission to show the four logos and the "Running on Synax" claim (especially Exxon Info) and ideally self-hosted copies; the comparison and "Free for SMEs" claims and the generic "typical alternatives" copy; the licence for the AI voice (regenerate with Azure AI Speech); a trademark check on "Synax"; provenance of `hero-dashboard-overview.webp`.
- **Demo modal scrollbar**: the modal now uses a thin 6 px scrollbar (`.synax-thin-scroll` in `globals.css`: no arrow buttons, rounded slate thumb, track kept 10 px clear of the corners; the modal itself uses normal 12 px corners (`rounded-xl`) instead of the large `rounded-3xl`; `scrollbar-width: thin` in Firefox).
- **Rollback**: revert the commit (deleted files come back).

### Pending (next commit) — "Why Synax" narrated video
Commit subject: `Watch overview: narrated "Why Synax" video on /why-synax`
- **What**: the Watch overview buttons on /why-synax (hero and closing band) now open a dedicated 8-scene "Why Synax" video (about 2.5 minutes) instead of the platform overview. `app/why-synax/page.tsx` passes `tourTitle="Why Synax"` (two places); the video is registered under that title in `TOURS` (`app/erp/_data/tours.ts`).
- **Story**: 1 the problem (a separate MES, evidence rebuilt by hand, re-keying into Tally) and "Why Synax"; 2 to 4 the three pillars from the portal (job-work native, machine to invoice, AI that acts) with their four points each; 5 how Synax compares with typical alternatives (the `BENCHMARK` rows); 6 built in India (free for SMEs under 50 employees, Tally, GST, AS9100D); 7 audit-ready by design (the four security points); 8 call to action. Pictures and wording come from `live.ts` and `benchmark.ts`, so they follow those files; captions are in `tour-lines.json` under `why-synax`, audio in `public/audio/tours/why-synax/`.
- **Player upgrades (all videos)**: new scene kinds `feature`, `compare` and `stats`; the Synax logo (white knockout) top left of every video, an optional tag top right (`Tour.tag`, "Why Synax" here), and a slowly drifting orange glow (`synax-ov-glow` in `globals.css`, off for reduced motion).
- **Wording**: the "typical alternatives" column repeats the generic competitor copy already on the site (no vendor names); keep it reviewed as the `benchmark.ts` header says. Same voice and licence note as the other videos.
- **Rollback**: revert the commit; the buttons go back to the platform overview.

### Pending (next commit) — Narrated tour videos for the five industry pages
Commit subject: `Watch overview: narrated tour video for each industry page`
- **What**: the Watch overview button on each industry page ("<industry name> Tour": Aerospace & Defence, Precision CNC Machining & Tooling, IT Services & Talent Staffing, Automotive & Heavy Industrial, Plant Workforce & Multi-Facility HCM) plays a 6-scene narrated video: the industry, what gets in the way today, how Synax answers it (the page's own flow), the modules behind it, the products that deliver it, and a call to action with a Schedule a Demo button.
- **How**: `industryTour()` in `app/erp/_data/tours.ts` builds the scenes from `_data/industries.ts` and the product module groups, so the pictures follow the industry page's data. The five captions (the spoken words) are in `tour-lines.json` under each industry slug; audio is `public/audio/tours/<industry slug>/scene-1…6.mp3` (about 2.3 MB more), durations in `tour-durations.json`. Same player, voice (`en-IN-NeerjaNeural`) and licence note as the product tours. If an industry's challenges, flow or products change in `industries.ts`, update its captions, regenerate the audio and durations, and keep the scene count at 6.
- **Wording**: captions restate the industry data (challenges, flow, products, start path for Precision and Aerospace); nothing new about certifications or numbers. The closing line of Automotive & Heavy Industrial names the Senwell Group companies the page already lists.
- **Rollback**: revert the commit (the audio folders go with it); the buttons go back to "being prepared".

### Pending (next commit) — Narrated product tour videos (six products)
Commit subject: `Watch overview: narrated tour video for each of the six products`
- **What**: the Watch overview button on each product page (title "<product name> Tour": Manufacturing ERP, Work & Delivery Management, HRMS, Staffing & Resource Management, Shop Floor & Machine Monitoring, AI & Business Intelligence) now plays its own 5 to 6 scene narrated video in the modal, like the platform overview. Industry and security tours still show "being prepared".
- **How it is built**: `overview-player.tsx` became the generic `app/erp/_components/tour-player.tsx` (`TourPlayer`, plays any `Tour`); new `app/erp/_data/tours.ts` describes each video's scenes (kinds: intro, tiles, steps, bars, flow, cta) and maps the tour title to its video in `TOURS`; `demo-provider.tsx` looks the title up in `TOURS`. Captions (the spoken words) are in `app/erp/_data/tour-lines.json`, the measured audio length of each scene in `app/erp/_data/tour-durations.json` (fallback timer). The platform overview now uses the same system.
- **Audio**: `public/audio/tours/<slug>/scene-N.mp3` (about 2.4 MB in total; slugs manufacturing-erp, work-delivery, hrms, staffing, shop-floor, ai-bi), voice `en-IN-NeerjaNeural`. Wording comes from the product pages (stages, modules, roles, agents, connection options); the "start with" lines follow the portal's start paths. Machine states and sample candidates are illustrations and are labelled.
- **Change a video**: edit the caption in `tour-lines.json`, regenerate that tour's MP3s (a small Node script using `msedge-tts`, kept outside the project; spoken forms spell acronyms out, e.g. "G S T"), update `tour-durations.json`, and adjust the scene pictures in `tours.ts`. The scene count in `tours.ts` must equal the number of captions (checked when the module loads).
- **Licence note**: same as the overview: `msedge-tts` is an unofficial client; regenerate with Azure AI Speech (same voice) before launch. Drop files in under the same names.
- **Rollback**: revert the commit (the `public/audio/tours` files go with it).

### Pending (next commit) — Watch overview: narrated explainer video
Commit subject: `Watch overview: narrated platform explainer in the video modal`
- **What**: the "Synax Platform Overview" tour (the Watch overview button on the home page, /solutions and others that use that title) now plays a 7-scene animated explainer with an AI voice instead of "The recorded tour is being prepared". New `overview-player.tsx` (now `tour-player.tsx` / `TourPlayer`); `demo-provider.tsx` renders it when the tour title is "Synax Platform Overview" (other tours keep the placeholder until their own videos exist). Controls: play / pause / replay, seven clickable scene segments with progress, mute. Captions show the spoken words; the last scene has a Schedule a Demo button (closes the tour and opens the demo form).
- **Scenes**: 1 the problem and "Meet Synax"; 2 six products, one platform; 3 spindle to invoice (six steps); 4 machines report the count; 5 accounts stay in Tally, GST invoice, IRN and e-way bill; 6 AI proposes, you approve; 7 call to action. About 84 seconds in total.
- **Voice**: seven MP3s in `public/audio/overview/scene-1.mp3 … scene-7.mp3` (about 450 KB), voice `en-IN-NeerjaNeural`, rate -4 %. Generated once with the `msedge-tts` Node package (installed in a scratch folder, not in the project), which calls Microsoft Edge's online text-to-speech. The spoken text is the `LINES` array used for generation (acronyms spaced out for the voice: "E R P", "G S T"); the on-screen captions in `SCENES` are the same words with normal spelling. To change the wording: edit the captions, regenerate the matching MP3, and update that scene's `dur` fallback.
- **Licence note**: `msedge-tts` is an unofficial client for Edge's read-aloud service, so its terms for commercial use are unclear. Before launch, regenerate the seven files with the official Azure AI Speech service (same Neerja voice) or another licensed TTS and drop them in over the same file names; no code change needed.
- **Behaviour**: each scene ends when its audio ends; if audio is blocked or missing, scenes advance on a timer (`dur`). The stage is drawn at 880 x 495 and scaled to fit the modal. Animations use `synax-ov-in` / `synax-ov-bar` in `globals.css` (off for reduced motion). Machine states and figures in scene 4 are illustrations.
- **Rollback**: revert the commit (the `public/audio/overview` files go with it).

### Pending (next commit) — Product pages: photo-led heroes (Unsplash)
Commit subject: `Products: photo-led hero for each of the six product pages`
- **What**: each product page's hero now has its own composition around a photo, still on the home hero background (`HeroBand` / `HeroBackdrop`, unchanged) with navy headings and soft orange accents. Only the hero blocks in `app/erp/_components/product-pages/*.tsx` changed (plus `next/image` imports); everything below the heroes is untouched.
  - **Manufacturing ERP**: copy left, rounded workshop photo with a navy offset block, a "Part passport" card on its corner and a "Count from the machine" chip; the full six-step part passport stays below.
  - **Work & Delivery**: copy left, team-at-the-board photo with three lane cards over its left edge and an "Hours to billing" chip (cards sit under the photo on small screens).
  - **HRMS**: centred copy, a wide panoramic team photo, and the sample attendance month overlapping its bottom edge.
  - **Staffing** (mirrored): interview photo cropped to a circle inside a dashed ring, stage chips around it, the sample candidates card below; copy right.
  - **Shop Floor**: the robot-arm photo runs off the right edge of the page and fades out to the left (CSS mask); three sample machine cards sit on it. Small screens get a photo banner under the copy.
  - **AI & BI**: centred headline over a gray browser frame (same look as "See Synax in Action") holding a Synax-style dashboard drawn in code (three KPI tiles, a bar chart, a needs-attention list; sample data, no photo), with a "Synax AI proposes" card on its corner; the four approval steps are a chip row below.
- **Photos** (all from Unsplash, free to use without attribution under the Unsplash licence; resized to 1600 px wide WebP in `public/images/products/`): `manufacturing-erp.webp` (CNC machines in a workshop, unsplash.com/photos/O6YIDLs4AZE), `work-delivery.webp` (team at a whiteboard, MLWk6FFWURU), `hrms.webp` (meeting-room table, faEfWCdOKIg), `staffing.webp` (job interview, pg2eJwNVpvY), `shop-floor.webp` (blue robot arm, sz1CHL7Pky0). Re-check each photo's licence on its Unsplash page before launch. The workshop photo shows incidental tool brand names; swap it if that matters. The AI & BI hero uses no photo (an earlier analytics-screen photo showed a third-party UI and was dropped).
- **Samples**: names, counts and statuses in the floating cards are illustrations and are labelled "sample" where they show numbers.
- **Rollback**: revert the commit; the previous heroes (part passport, tilted card stack, attendance grid, match board, floor-plan board, approval-gate row) come back with it.

### Pending (next commit) — Industry pages (/solutions/<industry>): premium layout and photo hero
Commit subject: `Solutions: a different photo hero for each of the five industry pages`
- **What**: the five industry pages (`/solutions/aerospace-defence`, `precision-cnc-machining`, `it-services-staffing`, `automotive-heavy-industrial`, `plant-workforce-hcm`) use the new `app/erp/_components/industry-page-premium.tsx` (`IndustryPagePremium`; `PREMIUM_INDUSTRIES` lists the slugs it applies to, now all of them). `/solutions` itself is untouched. `app/solutions/[slug]/page.tsx` renders it for those slugs and `IndustryPageView` (still in the repo) for any other. All copy comes from `_data/industries.ts` and the product data; nothing was reworded.
- **Heroes (a different one per industry, all different from the product pages)**: new `app/erp/_components/industry-heroes.tsx`; `IndustryHero` picks by slug and `HeroFoot` is the "Built for / Delivered by (with product icons) / four counts" band under every hero (three zones with dividers on large screens). Copy and flow steps come from `_data/industries.ts`; the small figures inside the mock cards are samples and say so. Heroes carry only "Watch overview" (no "Schedule a Demo" button); the demo stays in the header and the closing band.
  - **Aerospace & Defence — "Flight deck"**: full-bleed jets photo (`aerospace.png`), corner brackets, headline top-left, a glass bar of the four quality gates along the bottom with Inspect lit in soft orange.
  - **Precision CNC — "Drawing"**: light split screen on a faint engineering grid; the spindle photo (`precision.png`) is cut on a diagonal and carries four callouts with leader lines to a focus dot (small screens: photo below the copy, callouts as chips).
  - **IT Services & Staffing — "Pipeline"**: centred headline on light sky with the device photo (`modern-ui.png`) faded in on the right edge, and the six-step requirement-to-billing board beneath (last step in navy).
  - **Automotive & Heavy Industrial — "Poster"**: oversized type over the assembly-line photo (`hrms.jpg`) with an orange bar, a big step count, and a production line of six nodes with a moving dashed line and a pulsing active node.
  - **Plant Workforce & HCM — "Roster"**: copy beside one card whose header is the plant-floor photo (`IT-staffing.jpg`), with a sample attendance roster, overtime approvals and payroll rows.
  - Photos and crops are set inside each hero component in `industry-heroes.tsx` (`src`, `object-[x_y]`); swap a file there. An unknown industry slug falls back to the Poster hero.
- **Layout below the hero**: sticky jump bar; challenges as numbered cards beside a sticky heading; the four stages joined by a moving dashed line; three module cards with counts; product cards with the first one filled navy and marked "Start here"; FAQ; other-industry tiles; a closing band on a dotted navy backdrop. Cards lift on hover and reveal on scroll (`Reveal`).
- **Colours**: navy, sky and soft orange only; no deep orange, green or red (industry tiles use one navy style instead of the per-industry green/orange).
- **Other changes**: `globals.css` adds `synax-ind-tick` (off for reduced motion). The timeline steps are an illustration (module names from the portal).
- **Rollback**: revert the commit, or remove the premium branch in `app/solutions/[slug]/page.tsx` to use `IndustryPageView` again.

### Pending (next commit) — Six product pages, each with its own layout and hero
Commit subject: `Products: give each of the six product pages its own hero and layout`
- **What**: `/products/<slug>` no longer uses one shared template. Each product has its own page in `app/erp/_components/product-pages/`, with a different hero and more detailed copy (what each stage or module does, not only its name):
  - **Manufacturing ERP**: copy over a full-width "part passport" (six steps, animated dashed line), a vertical spindle-to-invoice chain with modules per stage, a customer-material ledger strip, a Tally / GST band.
  - **Work & Delivery**: copy beside a tilted stack of three cards, three connected lanes (day's work, projects, hours to billing), role cards, collaboration tiles.
  - **HRMS**: centred copy over a sample month of attendance, a six-stage lifecycle, a monthly payroll strip, plant / office split.
  - **Staffing**: mirrored hero with a requirement-to-candidates match board, a narrowing hiring funnel, after-placement cards, customer / candidate sides.
  - **Shop Floor**: a dotted floor plan with the copy card on top and a live machine board (alarm dot pulses), plan / run / watch layers, the three ways to connect a machine.
  - **AI & BI**: centred headline over the four-step approval gate, why approval comes first, six agents, ask-and-answer, analytics tiles, link to Security.
- **Hero background**: `HeroBand` uses the home page hero backdrop (`HeroBackdrop`, now exported from `home-hero.tsx`: navy dot grid, soft orange glow, navy base line with an orange segment) instead of the sky-blue gradient. Rollback: restore the gradient classes in `product-pages/shared.tsx`.
- **Hero colours**: progress bars, rings and connector lines are a muted navy tint (blue-900 at about 40%) and gray; no bright sky or cyan blue in the heroes. Heroes use only navy, sky-blue, slate and soft orange (orange-300, like the site's buttons). No green background and no deep orange, green or red; machine states on the Shop Floor board are told apart by label and by navy / slate / soft orange. The Shop Floor hero is a two-column grid (copy card, board) so the card is never cropped.
- **Shared** (`product-pages/shared.tsx`): hero band + breadcrumb, hero copy, module chips, the portal's "start with what hurts most" path (Manufacturing ERP, HRMS, Staffing), and a common tail: rollout guide (from the portal's `/rollout`, new `LIVE_ROLLOUT` in `live.ts`), "works with" cards, FAQ, light call-to-action band.
- **Other changes**: `app/products/[slug]/page.tsx` picks the page by product; `globals.css` adds `synax-prod-dash-x/-y` and `synax-prod-pulse` (off for reduced motion). `product-page.tsx` is still used by the industry page (`/solutions/aerospace-defence`).
- **Content sources**: module names, flow, FAQ answers, rollout and the AI approval model are from the portal. The one-line explanations of what a module does, the role / agent / candidate-side cards, the sample attendance month, machine names and candidate names are written for the site or are illustrations; confirm them with the owner.
- **Rollback**: revert the commit; the old shared template is `app/erp/_components/product-page.tsx` and `app/products/[slug]/page.tsx` can render `<ProductPage productKey={route.key} />` again.

### Pending (next commit) — Why Synax and Security & Trust: same layout as Solutions
Commit subject: `Why Synax, Security: rebuild on the Solutions page layout`
- **What**: `/why-synax` and `/security` now follow `/solutions`: `PageHero` with a white "at a glance" card on the right (icon-tile rows, like "Pick your starting point"), a sky-50 band of cards with a coloured top border, then centred `Block` sections alternating plain/white, a `Faq`, and the light `CtaBand`. The sticky jump bar stays on both.
- **Why Synax**: custom hero replaced by `PageHero` (facts moved into the card); pillars are Solutions-style cards (icon tile, orange callout, "What you get" checks); the flow rail became six numbered cards; comparison table header and icon tiles match the Solutions table; pricing is a centred sky band; FAQ and heritage are standard blocks. Copy unchanged.
- **Security**: facts card in the hero; the six controls are Solutions-style cards ("What it does" callout, "In practice" checks); the four-step posting flow is numbered cards; compliance, shared responsibility and privacy & terms are separate centred blocks. Copy unchanged.
- **Files**: `app/why-synax/page.tsx`, `app/security/page.tsx`.
- **Rollback**: revert the commit (or `git checkout <previous-hash> -- app/why-synax/page.tsx app/security/page.tsx`).

### Pending (next commit) — Hero: magnifier (zoom lens) for the spotlighted module
Commit subject: `Hero: add a magnifier pop-out so the spotlighted module is readable`
- **Problem**: the screenshot is shown at ~700px wide, so the text of the highlighted module was too small to read, and the image cannot simply be made bigger.
- **Fix** (`home-hero.tsx`, lg+ only): next to the spotlight, a **lens** shows the same module enlarged from the full-size master `hero-dashboard-overview.webp` (2000px, so it stays sharp). **Every lens has the same width** (`LENS_W` = 43% of the displayed image, less if there is no room), so all six look alike; the zoom (about 1.7-1.9x) follows from the crop. It has an orange border and shadow, and a small round zoom badge on its top-left corner instead of a text tag (the tag used to cover the module's own title, e.g. "People" over "People"). It grows out of the spotlight each time the active product changes (`synax-hero-lens` in `globals.css`; off for reduced motion). Hidden below lg, where the product cards carry the information.
- **Placement** (per product, `lens` in `HERO_PRODUCTS`: `crop`, `at`): right of the spotlight for Manufacturing ERP, Shop Floor, IT Services and Staffing; above it for HRMS; below it for AI & BI. It may poke up to 14px past the image edge. Its size and position are computed from the displayed image in the same measurement code as the connector (`ResizeObserver`).
- **Connector**: right-hand cards (Manufacturing ERP, Shop Floor, HRMS) now end on the lens edge instead of the small spotlight, so the dashed line no longer crosses other modules. Left-hand cards still end on the spotlight.
- Verified: `tsc`, `next build`. **Not checked in a browser** - please look at each of the six products (lens position, overlap with neighbouring modules, connector end) and tell me what to nudge (`LENS_W`, `at`, or `crop`).
- Rollback: `git revert` the commit.

### Pending (next commit) — Site-wide spacing: less white space
Commit subject: `Tighten vertical spacing across every page`
- **Rule of thumb (desktop)**: standard section padding 80-112px -> 40-48px, hero padding 56px -> 40px, heading-to-content gap 40px -> 28px, breadcrumb gap 32px -> 20px, closing band 64px -> 40px; mobile sections 32-40px. Compact sections (/security) 32-40px.
- **Shared**: `Block`, `PageHero`, `CtaBand`, `Breadcrumb` in `site-page.tsx` (affects /solutions, /why-synax, /security and the industry pages); product pages (`product-page.tsx`); industry pages; `/products`, `/solutions`, `/why-synax`, `/security` custom sections; footer (top padding 56px -> 40px, bars 48/32px -> 32/24px).
- **Home**: USP section, Market-Ready Platforms, Sectors, Benchmark, Purpose, Synax AI, the live preview, security, Senwell and the closing section now use ~40-48px; Rollout (`Section compact` in `ui.tsx`) 112px -> 48px. The earlier smaller pass in the USP entry is superseded by these numbers.
- If a section now feels tight, raise its `py-*` one step (e.g. `py-10` -> `py-12`); the new values are listed in this entry only as a range because they differ per section.
- Verified: `tsc`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Pending (next commit) — Home: USP section after the hero (AI, live machines, Tally and GST)
Commit subject: `Home: add the USP section after the hero and use the USPs in the hero and comparison`
- **New section** `_components/home-usp.tsx` (`<Usp/>`, placed right after `<Hero/>` in `landingpage.tsx`): tag "What sets Synax apart", headline "Built in, not bolted on: AI, live machines, Tally and GST", chips, then three numbered story rows with a dashed rail: **1 AI that acts** (home screenshot with a pulsing ring on the Synax AI tile; a floating "Synax AI proposes" card with a working Approve button), **2 Live machine monitoring** (scan line over the machine view; floating machine board with ticking counters and a tool-life alarm; "FOCAS connected"), **3 Tally and GST** (Finance & Billing crop; floating invoice card whose chips light up: Approved, IRN generated, E-way bill, Tally voucher; "Voucher sent to Tally"). Frames tilt on desktop and level on hover; floating cards stack under the frame on phones. Ends with a navy machine-to-ledger flow band with a travelling dot. Copy is the portal wording (`_data/live.ts`); no demo button (links to the AI, Shop Floor and Manufacturing pages). Animations (`synax-usp-*` in `globals.css`) and the timers stop for reduced motion.
- **AI row magnifier** (`AiLens` in `home-usp.tsx`): the pulsing ring on the tiny Synax AI tile now has a lens below it showing the Overview card (Dashboard, Order fulfilment, Reports hub, Synax AI) about 2.3x larger, with the tile ringed again, a pointer up to the ring and the same round zoom badge as the hero lenses. It is sized in percentages of the image (40% wide at left 14.6% / top 48%), so it scales with the frame, and it uses the 2000px master as a CSS background so it stays sharp.
- **Softer colours** (`home-usp.tsx`, `globals.css`): no deep orange or green in this section. Live dots, machine bars and the scan line are a muted navy tint; the three row tiles are the same navy-on-gray tile; the browser-frame dots are gray; "Approved" and the alarm text are navy / slate; the ring, lens borders, check icons and and the link outlines orange-300 (the pulse in `synax-usp-ring` is orange-400 too). Rollback: restore the previous classes in `home-usp.tsx` and the rgba values in `synax-usp-ring`.
- **Headline** (`home-usp.tsx`): the section title is smaller (text-2xl, 3xl from sm, 4xl from lg instead of 3xl, 4xl, 5xl) and stays dark (slate-900); "AI" and "Tally" are navy (blue-900).
- **Row gap** (`home-usp.tsx`): more space between the three image rows (bottom margin 40px to 56px, 80px from lg) and between the text and its image (gap 40px to 48px from lg), so the floating cards no longer crowd the next row. The last row has more space before the navy band too (32px to 48px, 56px from lg).
- **Tally and GST row redesigned** (`InvoiceMock` in `home-usp.tsx`): the blurry Finance & Billing crop and the floating invoice card that covered it are replaced by a crisp built-in picture: a sample tax invoice (lines, GST, total, IRN block that lights up once the IRN is generated) beside a four-step flow (approved, IRN, e-way bill, voucher to Tally) that cycles for visitors and shows all done for reduced motion. The "ClearTax or Masters India connected" chip now floats at the top-right corner and "Voucher sent to Tally" at the bottom-left; the frame has extra left padding so the number badge no longer sits on the content. All figures are sample data. `public/images/usp-billing.webp` is no longer used. Rollback: restore the previous `InvoiceCard` / `BillingRow`.
- **Browser title bar** (`Frame` in `home-usp.tsx`): all three USP frames now use the "See Synax in Action" title bar layout (red / amber / green dots, mono URL) on a medium gray bar (slate-200), not black. Rollback: restore the gray bar classes.
- **Logo** (`site-nav.tsx`, `home-footer.tsx`): the header and footer logo are now `public/images/SYNAX_PRO.svg` (the Synax PRO brand logo) instead of `synax_logo.png`. The SVG is a 2048x682 picture embedded in an SVG wrapper (about 1.5 MB), with built-in white margins, so it is shown at a larger height (h-11, h-12 from sm) with a negative vertical margin to keep the header height; the footer keeps its white pill. `site-header.tsx` and `site-footer.tsx` are not used by any page and still point at the old logo. Rollback: point the two `src` values back to `/images/synax_logo.png` and restore the old classes.
- **Footer: dark, enhanced** (`home-footer.tsx`): the footer stays dark (now navy `bg-blue-950` instead of near-black). The logo is `public/images/synax-pro-light.png`, a white knockout of the Synax PRO logo made from `SYNAX_PRO.svg` (navy parts turned white, the green arrow and gold star kept, transparent background, 900px wide, about 55 KB, shown 32px tall), so it sits straight on the dark surface with a soft blue glow behind it and no white box. Also: the portal's positioning line under the logo, icon circles for the web address and HQ, column headings with a short orange underline, links that nudge right on hover, products as glass icon tiles that turn orange on hover (no green tiles), glass compliance chips, an orange-outlined Back to top, a faint oversized SYNAX watermark and a top accent line fading from orange. Copy and links unchanged. Rollback: restore the white logo pill with `/images/SYNAX_PRO.svg` and `bg-slate-950`.
- **USP background and tags** (`home-usp.tsx`): the section uses the home hero backdrop (`HeroBackdrop`: navy dot grid, soft orange glow, navy base line with an orange segment) instead of the sky gradient and blobs, and the row tags ("AI that acts", "Live machine monitoring", "Tally and GST") are navy blue (blue-900) instead of gray.
- **See Synax in Action bar** (`landingpage.tsx`): the viewport control bar is medium gray (slate-200) with a slate-300 border, a gray tab tray and gray inactive tab text, instead of the black bar. Active tab colours are unchanged.
- **Images**: `usp-machines.webp` (from `synax-dashboard.png`, an AI-generated **illustration** with garbled small text; replace with a real machine-board capture) and `usp-billing.webp` (crop of the Finance & Billing card from the cleaned home screenshot; replace with a real invoice / e-invoice capture). The AI row uses `hero-dashboard-overview.webp`.
- **Spacing pass** (home page): vertical padding trimmed so sections no longer leave large white gaps: the USP section (py 80px -> 56px on desktop, row gaps 64px -> 48px), Market-Ready Platforms, Sector & Challenge Alignment, Market Benchmark, Ecosystem Purpose, Synax AI and the closing section (py 80px -> 56 / 64px), headings gaps 48px -> 32px in Benchmark and Purpose, and the Rollout blueprint via a new `compact` option on the shared `Section` (`ui.tsx`: 112px -> 64px on desktop). Change the numbers back if any section now feels tight.
- **Hero**: the three tick lines under the buttons are now the USPs (AI that proposes, you approve; live machine monitoring via OEM or FOCAS; Tally and GST built in).
- **Comparison** (home and /why-synax): the staffing row is replaced by "AI Assistant That Acts" and the machine row is titled "Live Machine Monitoring (IoT)" (keeps the bento at five cards).
- Not done: the Watch overview video (needs a recording). Card figures (counts, M-01 etc., INV-2201) are sample data. "Most plants stitch these together from separate tools" is positioning copy, not a measured claim.
- Verified: `tsc`, `eslint`, `next build`. Not checked in a browser (tilt, floating card positions and the AI highlight position in particular). Rollback: `git revert` the commit.

### Pending (next commit) — Product renamed: Work & Delivery Management
Commit subject: `Rename IT Services & Project ERP to Work & Delivery Management`
- **Why**: it is not a project-ERP; it is the services side of the workspace (work tracker, projects, timesheets, billing, team and support tools) next to Manufacturing ERP. The old name made it read like a project-management add-on.
- **New name and copy**: *Work & Delivery Management* (short: Work & Delivery). Tagline "Plan the work, track the hours, bill what you deliver"; menu line "Work tracker, projects, timesheets & billing"; stat "Work to Billing"; four highlights; three module groups (Work & Projects, Time & Billing, Teams & Support) in `PRODUCT_DATA.it` and `PRODUCT_ROUTES` (`_data/products.ts`).
- **URL**: `/products/work-delivery-management`. The old `/products/it-services-project-erp` is a permanent redirect (`redirects()` in `next.config.ts`).
- **Updated**: home product carousel card, hero card, footer product list and brand blurb, demo-form option and industry-page demo name (both derive from the route name), products index and site metadata descriptions. The header/footer group label "Primary Business ERPs" is now "Core Business Products" and the card tag "Core ERP" is now "Core Product".
- **Not changed**: the "IT Services & Talent Staffing" **industry** page (it is an industry, not a product) and old README history entries. Please confirm that timesheets and billing are live in the product; they are on the earlier module list but not on the portal's current landing page.
- Verified: `tsc`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Pending (next commit) — New home hero image (no personal info)
Commit subject: `Home hero: new dashboard screenshot with personal details replaced`
- New screenshot of the Synax home screen (the Senwell Exports workspace) cleaned of personal and customer details with a script: "Anoop" -> "Synax" in the greeting, the company/tenant line "Senwell Exports / SERouteCards" -> "Synax Workspace / Demo tenant" (top-left and under the greeting), the signed-in user "Anoop Mishra" and email -> "Synax Demo" / "Demo workspace" ("Super Admin" kept), the customer name "Celsior" in Today -> "Team", and both Senwell logo tiles -> the Synax logo. Nothing else was changed (the "Precision People Performance" banner text is part of the photo and was left).
- Files: `public/images/hero-dashboard-overview.webp` (2000x1045 master) and `hero-dashboard-overview-fit.webp` (1748x1045, the full image squeezed ~12.6% in width so the stage keeps its 1.67:1 shape; this is what the page shows). `home-hero.tsx` now uses it, and the product -> module spotlight regions were re-measured for the new layout: Manufacturing ERP -> Purchase & SCM, Shop Floor -> Planning & Production, HRMS -> People, AI & BI -> Overview, IT Services -> sidebar Projects, Staffing -> sidebar Staffing (cards: left = IT, Staffing, AI; right = Shop Floor, Manufacturing, HRMS).
- The older screenshots (`hero-dashboard-light.webp`, `hero-dashboard-fit.webp`, `home.webp`/`home.png`) are no longer used by the app and still contain the old names; they remain in git history.
- Verified: `tsc`, `eslint`. Not checked in a browser. Rollback: `git revert` the commit.

### Pending (next commit) — /solutions: new sections instead of repeating the home page
Commit subject: `Solutions page: where to start, coverage matrix, module directory and go-live FAQ`
- **Why**: the "Solutions in detail" cards (challenge -> answer -> capabilities per solution) said the same thing as the home page's Sector & Challenge Alignment. They are gone.
- **New, from the live portal** ("Start with what hurts most. Add the rest when you are ready."): (1) **Four starting points**: for each solution the pain, the modules to **start with** (numbered) and what to **add next** (dashed chips), plus the portal's "Who is Synax built for?" answer and "module by module within a few weeks"; (2) a **coverage matrix** (solutions x the portal's eight module areas: core / optional / not typical); (3) the portal's own **module directory** by area, each card saying which solutions it is core to; (4) a **getting-started FAQ** (onboarding, Tally, GST, machines, pricing) from the portal. The rollout block was dropped because it duplicated the home page's Rollout blueprint; the industry pages block and the Plan-Execute-Inspect-Release workflow stay.
- The hero now says "Start with what hurts most..." and its side card jumps to the four starting points. New data: `_data/solution-paths.ts` (module names come from `LIVE_MODULES` and the staffing product highlights; **coverage is typical use, my judgement - please review**).
- Verified: `tsc`, `eslint`. Not checked in a browser. Rollback: `git revert` the commit.

### Pending (next commit) — /security and /solutions follow the /why-synax type and colours
Commit subject: `Security and solutions pages: same fonts and colours as /why-synax; tighter spacing`
- **Same look as /why-synax**: bold navy hero headline, extrabold slate-900 section headings, bold slate-900 card titles, slate-600 / slate-700 body copy, navy fact values, orange tags and outlines, sky-blue bands and sky closing band (`CtaBand tone="light"`, now also on /solutions). The softer dusky-gray type tried earlier on /security was replaced by this; `PageHero calm` and `Block calm` still exist in `site-page.tsx` but are not used.
- **Kept on /security**: the tighter spacing (`Block compact`), compliance and responsibility side by side, the slim privacy strip, the jump bar, hero fact icons and the "What happens to every posting" rail.
- Verified: `tsc`, `eslint`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Pending (next commit) — /why-synax jump bar shows the current section
Commit subject: `Jump bar on /why-synax: active chip is navy and follows the scroll`
- New `_components/jump-bar.tsx` (client) replaces the static chips: the chip for the section being read is navy with white text (the first, "Pillars", is active from the top of the page), the others stay outlined. It follows the scroll (the last section whose top has passed ~150px under the sticky header + bar; the last chip at the very bottom), activates on click right away (scroll updates paused ~0.9s so the smooth scroll does not flicker), keeps the active chip visible in the sideways-scrolling row on phones, and sets `aria-current`.
- Reusable: `<JumpBar items={[{ id, label }]} />`; the section ids must exist on the page.
- Verified: `tsc`, `eslint`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Pending (next commit) — Sky-blue hero background on every page except the home page
Commit subject: `Use the /why-synax hero background on all other page heroes`
- The `/why-synax` hero look (`border-b border-sky-200 bg-gradient-to-b from-sky-100 via-sky-50 to-white`, navy headline, slate-700 lead) now also applies to the heroes of /products, product pages, /solutions, industry pages and /security (`PageHero` in `site-page.tsx`, `product-page.tsx`, `products/page.tsx`). The home page hero is unchanged. The hero side cards (solutions jump list, security facts, industry at-a-glance, product highlights) are white with a sky border to match.
- Verified: `tsc`, `eslint`. Not checked in a browser. Rollback: `git revert` the commit.

### Pending (next commit) — Button policy: Watch overview kept, Schedule a Demo not repeated
Commit subject: `Keep Watch overview in hero and closing band; stop repeating Schedule a Demo`
- **Policy (agreed)**: *Watch overview* stays in the **hero and the closing band of every page** (home hero and closing section, product, industry, /products, /solutions, /why-synax, /security). *Schedule a Demo* appears only in the always-visible **header**, the **hero** and **one closing block**; no demo buttons inside cards or sections.
- **Update**: the heroes of every page except the home page now carry only *Watch overview*; *Schedule a Demo* stays in the header, the home hero and the closing band of each page. (`PageHero` no longer takes `product`; /products, product pages, /why-synax, /solutions, industry pages and /security changed.)
- **Header**: one "Schedule a Demo" (desktop and mobile); the duplicate "Contact Sales" button is gone (it stays as a footer link). The mobile sticky bar on the home page stays, because the header button is hidden on phones.
- **Footer**: the separate closing card is gone, because every page now ends with its own closing band (demo + Watch overview).
- **Removed demo buttons** (each opened the same form): the six per-card Demo buttons in Market-Ready Platforms, Book Demo in the sector panel, the rollout and comparison buttons, the "Talk to us about your process" button (now a link to /solutions), the four Book a demo buttons on /solutions, and the Ecosystem Purpose button (now a link to /why-synax). The Synax AI section button is now a link to the AI product page.
- **Code**: `PageHero` and `CtaBand` (`site-page.tsx`) take `tourTitle` again and show both buttons; `Products`, `Sectors`, `Rollout` and `Comparison` lose their demo props; industry pages use Watch overview in the hero (no extra Explore link).
- Verified: `tsc`, `eslint`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — /why-synax redesigned (light blue, less white space)
Commit subject: `Redesign /why-synax: sky-blue hero, jump bar, flow rail, tabbed reasons, pricing beside FAQ`
- `app/why-synax/page.tsx` rewritten to the approved concept, in **light sky blue instead of near-black**: sky-blue gradient hero (headline with an orange stroke under "Synax", the two buttons, and a 2x2 proof board: Free for SMEs under 50, Tally, GST, AS9100D); a sticky jump bar (Pillars, Flow, Reasons, Compare, Pricing, FAQ); three pillar cards with coloured top edges; the six-step spindle-to-invoice flow as one connected rail on a sky-50 band; the five reasons as **tabs** (`_components/reason-tabs.tsx`, arrow-key navigation) instead of five tall rows; the comparison table (cards on phones); a sky-blue pricing card (sticky on desktop) beside the full 7-question FAQ; a heritage strip of group companies; and a light-blue closing call to action.
- `site-page.tsx`: `CtaBand` gets `tone="light"` (used here; the other pages keep the navy band), and `Block` anchors use `scroll-mt-32` so headings clear the header and the jump bar.
- **Removed from this page** (as in the approved concept): the "fits your stack" block (integration points and tech highlights) and the rollout phases; the rollout is still on /solutions and the tech highlights on /security.
- Verified: `tsc`, `eslint`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — Live Platform Preview: new viewport (photo panel + dashboard)
Commit subject: `Live Platform Preview: photo panel beside a dashboard with flow timeline and AI proposal`
- **The window bar and the four product tabs above the viewport are unchanged** (dots, URL, Manufacturing ERP / Aerospace & Defence / HRMS / Staffing).
- New `_components/console-viewport.tsx` replaces the old viewport in `landingpage.tsx`. Left: a clear photo panel (`next/image`, 300px on desktop, a banner on phones) with a live chip and a dark caption bar. Right, on a light panel: kicker + title + an orange-outline simulate button + "Full page" link; four stat tiles with sparklines; a flow timeline (done = navy tick, current = light orange, upcoming = dashed, progress line); a "needs attention" list with Late / Review / Ready chips; and a "Synax AI proposes" card whose **Approve** button turns it green ("Recorded in the event history"). Per-tab data is the `DATA` object at the top of the file; photos: `precision.png`, `aerospace.png`, `hrms.jpg`, `IT-staffing.jpg`.
- All figures are sample data and labelled so. Removed with the old viewport: the CNC / FAIR / punch / match simulators and their state in `Landingpage` / `HomeView`, the "< 52 Sec" payroll tile, and `console-extras.tsx` (from the previous step, never committed).
- Verified: `tsc`, `eslint`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — /solutions: redesigned solution cards
Commit subject: `Vary the solution card layouts on /solutions`
- `app/solutions/page.tsx`: the section under the hero has its own heading ("Solutions in detail") and the four solutions no longer repeat one card. Layout: the first is a **wide card** (story panel on the left: tinted, big number, icon, title, description, delivered-by and buttons; problem -> arrow -> answer and 2x2 capability tiles on the right), the middle two are **compact cards** side by side (header band, then everything stacked, footer bar), and the last is a **wide card mirrored** (story panel on the right). Cards fade in on scroll (staggered for the pair) and lift their shadow on hover. Card parts are small components in the same file (`Challenge`, `Answer`, `Capabilities`, `WideCard`, `CompactCard`), so another layout is a few lines.
- Content is unchanged (`_data/solutions.ts`). Cards are now `h3` under a new `h2`. Jump links from the hero still work.
- Verified: `tsc`, `eslint`. Not checked in a browser. Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — Header active state + five industry pages
Commit subject: `Header shows the current page; add dedicated industry pages`
- **Header active state** (`_components/site-nav.tsx`, rewritten): the page you are on is bold navy with an orange underline in the bar
  (Overview, Solutions, Why Synax, Security & Trust), has `aria-current="page"`, and gets a tinted row with a "Here" tag inside the Products
  and Industries dropdowns. The Products / Industries triggers are marked too when you are on one of their pages (`/products*`,
  `/solutions/<slug>`). The mobile menu uses an orange left bar + bold. "Compare all products" is marked on `/products`. Trailing
  slashes are ignored.
- **Marker colour and motion**: the orange is light (a `#fdba74` to `#fed7aa` underline, light-orange "Here" tag, orange-300 mobile bar), and it
  animates: the underline draws in from the left whenever a link becomes current, the tag pops in, the mobile row slides in. Keyframes
  `synax-nav-draw / -pop / -slide` and classes `.synax-nav-active / -here / -slide` are at the end of `app/globals.css`; all off for
  `prefers-reduced-motion`. To change the colour or speed, edit that block.
- **Industry pages**: `/solutions/<slug>` for every item in the Industries menu, from `_data/industries.ts` (`INDUSTRY_PAGES`):
  `aerospace-defence` (same URL as before), `precision-cnc-machining`, `it-services-staffing`, `automotive-heavy-industrial`,
  `plant-workforce-hcm`. Before, only aerospace had a page (a generic product template) and the others pointed at a product page or a
  home anchor. Statically generated, unknown slugs 404, each with its own title, description and canonical.
- **Template** (`_components/industry-page.tsx`): hero with an "At a glance" card (built for, delivered by), the challenges, the flow that
  answers them (6-step spindle-to-invoice, Plan-Execute-Inspect-Release, or an industry-specific flow with module chips), the modules
  behind it, the products (first = "Start here"), proof where it exists (Senwell group companies on the automotive page), the matching
  FAQ questions from the portal, the other industries, and a CTA. Icons come from `industry-icons.ts`.
- **Content**: flows, FAQ and module groups come from the portal data and product data. The "challenge" cards are written in plain
  language from the earlier solution copy and the portal's wording; **please review them**. Nothing about certifications or numbers was
  added. The automotive menu line "Multi-plant polymers, stamping & Senwell heritage" and the IT line "AI matching" were dropped (the
  portal does not say them).
- `/solutions` has a new "A dedicated page for your industry" block linking all five. `app/solutions/aerospace-defence/page.tsx` was
  removed (the dynamic route serves the same URL).
- Verified: `tsc`, `eslint` (0 errors), `next build` (24 pages). The current page is already marked (`aria-current`) in the prerendered HTML of the menu items; the colours were not checked in a browser. Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — Align the home page and product data with the live portal
Commit subject: `Align home page, nav, footer and product copy with the live portal`
- **Why**: the live portal (`_data/live.ts`) does not claim a 99.99% SLA, 256-bit AES, an ITAR vault, NADCAP, ISO 9001, CMMC, "Quality
  Certified" badges, Zeiss/Hexagon CMM sync, or a "4 to 8 weeks vs 12 to 18 months" timeline. Those were removed or replaced with what it
  does say. AS9100D QMS controls (in the portal's own metadata), FAIR register, COC, Tally, GST e-invoice/e-way bill, FOCAS and
  approval-first AI are kept.
- **Home page** (`landingpage.tsx`): Security section is now the portal's "Security & control" (4 controls + link to /security);
  Senwell section tiles show group companies running on Synax instead of AS9100D/ITAR/ISO/99.99% badges; closing CTA is "See your own
  shop floor in Synax"; Synax AI card no longer mentions ITAR logs; console preview labels (ITAR/NADCAP/Cryptographic/3.5x/Zeiss/ZKTeco)
  reworded (the preview numbers are still sample data).
- **Purpose section**, **footer** (chips: AS9100D QMS controls, GST e-invoice & e-way bill, Works with Tally, DPDP Act 2023 privacy
  policy), **header banner/menu**, and **site metadata** (`app/layout.tsx`, `app/erp/layout.tsx`: "The ERP for precision and job-work
  manufacturers", free for SMEs under 50).
- **Comparison** (home + /why-synax): "Legacy ERPs (SAP/Oracle)" → "Legacy ERP suites"; the timeline bar now says "Live module by module
  in a few weeks" (portal wording) vs "A long, consultant-led project"; rows rewritten to portal-backed capabilities (OEM/FOCAS, FAIR
  register & COC, Tally & GST); the ITAR vault row is gone.
- **Product data**: Aerospace, HRMS and Staffing entries rewritten (their unverified metrics — "100% first article accuracy", "3.8 days
  to placement", "4.9/5 employee rating", "99.9% punch accuracy" — and capability lists are gone). **Fixed a copy-paste bug**: the HRMS
  and Staffing pages were showing the *IT Services* module groups (Project Delivery etc.); they now have their own groups.
  `solutions.ts` aerospace/HRMS/staffing rewritten the same way. `content.ts`: "99.9% platform availability" tiles replaced by Tally.
- **Left alone (hidden or unchanged)**: the home testimonial (hidden by `SHOW_TESTIMONIALS = false`; it still says "AS9100D and ITAR
  compliance…"), `TESTIMONIALS` in `content.ts`, the HRMS/Staffing home-card stats ("< 60 Sec" payroll run), and the ~20 unused legacy
  components. Re-add any removed claim only after the owner confirms it.
- Verified: `tsc`, `eslint` (0 errors), `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — Portal data pass: new pages use the live Synax portal's own content
Commit subject: `Use live portal copy on /security, /why-synax and the Shop Floor and AI pages`
- **Source**: `https://synax.senwellgroup.com/landing` is an Angular app (the HTML is just "Loading Synax"), so the copy was read from
  its published bundle (`9004.*.js`, the landing chunk) and the page metadata on 2026-11-11. It is stored in `app/erp/_data/live.ts`
  (positioning, trust chips, three pillars, spindle-to-invoice flow, security controls, pricing, FAQ, module directory, clients,
  compliance statements). Update that file when the portal changes.
- **What the portal says** (and the old Next.js pages did not): "The ERP for precision and job-work manufacturers", GST e-invoice /
  e-way bill, works with Tally (vouchers bridge), ITC-04 pack, FOCAS/OEM machine connection, AI agents only propose / maker-checker,
  **free for SMEs under 50 employees** (per-seat plans above that, module add-ons), onboarding "a few weeks" with Excel import.
- **/security rewritten** from the portal's "Security & control" section (isolated workspaces, server-checked postings, audit history,
  role-based access with two-step sign-in), the AI-approval FAQ answer, and the privacy/terms pages (Senwell Group Private Limited,
  DPDP Act 2023). **Removed because the portal does not say it**: 99.9% availability, "encryption in transit and at rest", "monitored
  24/7", ISO 9001, CMMC, ITAR/EAR vault. Compliance block = AS9100D QMS controls, GST e-invoice/e-way bill, ITC-04, DPDP.
- **/why-synax**: hero uses the portal's headline and trust chips (replacing the 99.9% tile set); new sections "Built around how a
  machine shop actually works" (3 pillars), "Spindle to invoice" (6-step flow), Pricing and FAQ (7 questions, native `<details>`).
- **Shop Floor & Machine Monitoring** and **AI & Business Intelligence** pages: descriptions and module groups now use the portal's
  wording (OEM/FOCAS connection, barcode job start, OEE per job; agents only propose, maker-checker, event history).
- **Not changed (needs a decision)** — home page claims the live portal does not make: "99.99% SLA", "256-bit AES", "ITAR Vault",
  "NADCAP", "AS9100D Quality Certified", "ISO 9001 / ITAR Ready" badges, "99.9%" in `content.ts` (`IMPACT_STATS`, `HERO_PROOF`), the
  "4 to 8 weeks vs 12 to 18 months" bars, SAP/Oracle names, and positioning ("Aerospace, HRMS & IT Staffing" vs the portal's "precision
  and job-work manufacturers"). Note the portal's own route metadata still says "ERP for Aerospace, Defense & IT Services" while its
  landing page and SEO tags say "Smart ERP for SMEs in IT & Manufacturing" — the portal is not consistent either.
- Files: new `_data/live.ts`; changed `security/page.tsx`, `why-synax/page.tsx`, `_components/site-page.tsx` (`Faq`), `_data/products.ts`.
- Verified: `tsc`, `eslint`, `next build`. Not checked in a browser. Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — Solutions, Why Synax and Security & Trust pages
Commit subject: `Add /solutions, /why-synax and /security pages`
- **/solutions** (`app/solutions/page.tsx`): one deep-dive card per solution (Precision Manufacturing, Aerospace & Defence, HRMS,
  IT Staffing): challenge → how Synax solves it → capabilities → the product that delivers it, with demo / explore buttons; then the
  Plan-Execute-Inspect-Release workflow and the four-phase rollout + "before onboarding" checklist. `/solutions/aerospace-defence`
  is unchanged.
- **/why-synax** (`app/why-synax/page.tsx`): key facts, the five reasons (from `PLATFORM_BENEFITS`), a comparison table
  (cards on phones) from `_data/benchmark.ts`, "fits your stack" (integration points + tech highlights), the rollout, and the
  Senwell heritage. **Left out on purpose**: the "4 to 8 weeks vs 12 to 18 months" timeline and the SAP/Oracle names (the table says
  "Legacy ERP suites" / "Disconnected point tools"); the home page section still has them.
- **/security** (`app/security/page.tsx`): six controls in plain language (tenant isolation, access control, audit trails, data
  protection, availability, integrations), compliance alignment (AS9100D, ITAR/EAR, ISO 9001:2015, CMMC 2.0, worded as "supports", not
  "certified"), a shared-responsibility split, and a "bring your security questionnaire" CTA (demo form option "Security & Trust
  Review"). **Review before launch** — every line comes from existing site copy, but these were removed because nothing in the repo
  backs them: "256-bit AES", "tamper-proof keys", "99.99% guaranteed SLA", "air-gapped" (the published figure is 99.9%). The home page
  security and Senwell sections still say 99.99%; the CMMC sentence is a plain-language gloss of "CMMC 2.0 practice support".
- **Shared data** so the home page and the new pages cannot drift: `_data/solutions.ts` (read by `home-sectors.tsx` and
  `/solutions`), `_data/benchmark.ts` (read by `home-comparison.tsx` and `/why-synax`). The sector panel's "Powered by" label now shows
  the current product name (e.g. "Staffing & Resource Management" instead of "IT Staffing VMS"). Demo-form product names fixed so
  "HRMS" and the sector buttons pre-select correctly.
- **Navigation**: header (desktop + mobile) and footer now link to `/solutions`, `/why-synax`, `/security` instead of home-page anchors.
  Shared page parts: `_components/site-page.tsx` (hero, section block, CTA band); layouts `app/why-synax/layout.tsx`,
  `app/security/layout.tsx` (same shell as the other routes).
- Verified: `tsc`, `eslint` (0 errors), `next build` (all routes prerendered). Not checked in a browser.
- Rollback: `git revert` the commit.

### Committed (`Add product, industry and content routes; shared page frame; portal-aligned copy`) — Real routes per product + shared page frame
Commit subject: `Routes: /products/<slug> per product, /solutions, shared shell, deep-link fixes`
- **New URLs** (registry: `app/erp/_data/products.ts` → `PRODUCT_ROUTES`; change a slug there and every link follows):
  `/products` (overview), `/products/manufacturing-erp`, `/products/it-services-project-erp`, `/products/hrms`,
  `/products/staffing-resource-management`, `/products/shop-floor-machine-monitoring`,
  `/products/ai-business-intelligence`, and `/solutions/aerospace-defence`. They are statically generated
  (`app/products/[slug]/page.tsx` uses `generateStaticParams`; unknown slugs 404), each with its own title,
  description and canonical URL.
- **Before**: Manufacturing, HRMS, Staffing and Aerospace were in-page views switched by `useState` (no URL, no back
  button, not indexable); IT Services, Shop Floor and AI only scrolled to home sections. All of that state is gone.
- **Content**: `PRODUCT_DATA` moved unchanged from `landingpage.tsx` to `_data/products.ts`; `it`, `shopfloor`, `ai` are
  new, drafted from the home product cards and module stacks (**please review the wording**). The old per-capability metrics
  ("98.4% match accuracy" etc.) are not shown on the new pages (unverified numbers).
- **One page template**: `_components/product-page.tsx` (server component) in the navy/orange system with `SectionTag`,
  green/navy/orange product tones (`route-tone.ts`), `DemoButton` / `TourButton` (`demo-buttons.tsx`).
- **Shared frame**: `_components/erp-shell.tsx` = `.erp-root` + fonts + banner/header (`site-nav.tsx`) + footer
  (`home-footer.tsx`) + demo/tour modals (`demo-provider.tsx`, `useDemo()`). Used by the layouts of `/erp`, `/products`,
  `/solutions`, `/cloud-erp-software` and by `app/page.tsx`, so `/` now matches `/erp` (it used to render without the
  Synax fonts/scope). Header/footer/cards/"Full Page" buttons are real `<Link>`s. The product dropdown now says
  "Compare all products" → `/products`.
- **`/erp#comparison` fix**: `landingpage.tsx` scrolled to the top on mount (a `[currentPage]` effect), which overrode any
  `#hash`; that effect is gone with the state. Home sections (`comparison`, `products`, `solutions`, `purpose`, `synax-ai`,
  `security`, `senwell`) got `scroll-mt-20` so the sticky header no longer covers their headings.
- **`/cloud-erp-software/manufacturing-management`**: was a copy of another vendor's page (their brochure/video hotlinks, "Why
  Acumatica", "Coming soon" blocks, old blue). Now renders the Synax Manufacturing ERP page with canonical
  `/products/manufacturing-erp`.
- **Other changes**: demo form product list = the six products + aerospace + full suite; the tour modal's fake player (status
  bar, "1080p 60FPS", progress bar) is replaced by an honest "recorded tour is being prepared – book a live walkthrough";
  footer year is a constant (`COPYRIGHT_YEAR`) because `new Date()` fails prerendering under Cache Components.
- Files: new `_data/products.ts`, `erp-shell.tsx`, `site-nav.tsx`, `demo-provider.tsx`, `demo-buttons.tsx`, `product-page.tsx`,
  `route-tone.ts`, `app/products/{layout,page,[slug]/page}.tsx`, `app/solutions/{layout,aerospace-defence/page}.tsx`,
  `app/cloud-erp-software/layout.tsx`; changed `landingpage.tsx` (1.1k lines → header/footer/modals/detail views removed),
  `home-footer.tsx`, `home-products.tsx`, `home-sectors.tsx`, `home-comparison.tsx`, `home-purpose.tsx`, `erp/layout.tsx`,
  `app/page.tsx`, `cloud-erp-software/manufacturing-management/page.tsx`. `site-header.tsx` / `site-footer.tsx` are now unused.
- Verified: `tsc`, `eslint` (0 errors) and `next build` (all 8 routes prerendered). Not checked in a browser.
- Rollback: `git revert` the commit. After pulling it, delete `.next` once (route and CSS-token caches).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Landing audit fixes
Commit subject: `Landing audit fixes: lead intake, a11y, honest proof, hero perf`
- **Demo form now delivers leads**: new route `app/api/demo-request/route.ts` (validation,
  honeypot, forwards to `DEMO_REQUEST_WEBHOOK_URL`). Success copy changed from
  "Consultation Scheduled" to "Request Received"; shows an error when delivery fails.
- **Proof/claims**: testimonials hidden via `SHOW_TESTIMONIALS = false`
  (flip to `true` once real, permissioned quotes replace the placeholders);
  "Trusted By Industry Leaders" → "Running on Synax / Senwell Group & Ecosystem Companies";
  certification wording softened to "supports / aligned" (banner, hero badge, footer).
- **Accessibility**: hero headline `h4` → `h1`; logos are buttons; form labels linked to
  inputs; demo modal has dialog roles, Escape and backdrop close; menu button `aria-expanded`;
  dropdown opens on keyboard focus; larger small-text and better footer contrast.
- **Conversion/perf**: secondary hero CTA ("Explore the 4 Suites"); sticky mobile
  "Schedule a Demo" bar; hero image `home.png` (426KB) → `public/images/home.webp` (51KB)
  with width/height; logo served from `/images/synax_logo.png`; footer Privacy/Terms link to
  the live site pages.
- **Metadata**: Open Graph tags added in `app/layout.tsx`.
- Files: `app/erp/_components/landingpage.tsx`, `app/layout.tsx`,
  `app/api/demo-request/route.ts` (new), `public/images/home.webp` (new), `README.md`.
- Rollback: `git revert` the commit; `home.png` is untouched, so reverting restores the old hero.

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Hero v5: image-first spotlight hero
Commit subject: `Hero v5: dashboard first and largest, product pills beneath, smaller text, no eyebrow tag`
- Rewrites `app/erp/_components/home-hero.tsx` (same `<Hero …/>` props). Supersedes every earlier hero entry — none of
  those versions were committed.
- **Order flipped**: the dashboard stage comes first and is the focus; the intro (headline, product name, paragraph,
  CTAs, tick lines) comes underneath. The intro stays **first in the DOM** (reading order / SEO) and is moved below with
  `order-2` / `order-1`; on phones the image is also first.
- **Paragraph removed** ("Streamline operations, empower your workforce…"); the freed space went to a roomier intro, a larger
  dashboard (stage max width `calc(47vh*2.1 + 2*var(--g) + 3rem)` (was 53vh, trimmed back a little)) and a larger tagline (`text-[2rem]` / `sm:text-5xl` /
  `lg:clamp(2rem,5vh,3rem)`, `font-black`) with a hand-drawn orange underline under "Every Operation" (inline SVG, `aria-hidden`).
- **Card heights fit their content**: on lg+ each card is `self-center` in its grid row instead of stretching to a third of
  the dashboard height (the connector still aims at the card centre).
- **Narrower dashboard (−20%, same height, nothing cropped)**: stage max width factor `47vh` → `37.6vh`; the page now uses
  a new image `public/images/hero-dashboard-fit.webp` (1534×917 = the original squeezed to 80% width with sharp, `fit:
  'fill'`), shown at `aspect-[1534/917]`, `FRAME_RATIO = NATIVE_RATIO` (no crop). Text/icons are ~20% narrower. Side cards
  unchanged. To undo: `47vh`, src `hero-dashboard-light.webp` 1918×917, `aspect-[1918/917]`.
- **Dashboard shape**: a 19:10 crop (taller) cut the sidebar and "My Work" edges and looked broken, so the screenshot is
  back to its full native ratio (`aspect-[1918/917]`, nothing cropped). `FRAME_RATIO` in `home-hero.tsx` is the one knob:
  a smaller number is taller but crops the sides; `mapX()` keeps the spotlight/connector aligned either way.
- **Compact side cards**: product cards use `p-2`, `gap-2`, `rounded-lg`, a `size-7` icon tile and an 11.5px label; the side
  columns are `9.5rem` (lg) / `11.5rem` (xl) wide with `gap-y-2`, which gives the dashboard more room.
- **Eyebrow tag removed** ("Unified Business Suite Founded & Developed by Senwell Group").
- **Smaller text, headline slightly larger and bolder**: H1 `text-[1.75rem]` / `sm:text-4xl` / `lg:clamp(1.75rem,4vh,2.5rem)`
  in `font-black` on one line; the gradient product name under it is set at `0.78em` of the headline so the longest name
  ("Shop Floor & Machine Monitoring") stays on one line and reads as the secondary line, paragraph `text-xs` / `sm:text-sm`, buttons `0.8125rem`, ticks 11.5px.
- **Stage**: the real dashboard (`hero-dashboard-light.webp`, `next/image` `priority`) in a white glass frame on two tinted
  "platform" plates with the six product cards **on the sides** (3 + 3 from lg; a 2 / 3-column grid under the image on
  smaller screens). A row of pills *under* the image was tried and dropped — it pushed the CTAs out of the first viewport.
  The stage's max width is `calc(46vh*2.1 + 2*var(--g) + 3rem)` on lg+, so the stage and the CTAs below it fit the first
  screen; card descriptions show at xl+.
- **Behaviour**: one product active at a time — card highlighted, an orange outline glides to its module on the screenshot,
  and from lg a dashed line is drawn from the card to that module (measured from the DOM with a `ResizeObserver`); the
  headline's gradient name follows. Auto-steps every 2.8s until hover / focus / tap; never for reduced motion. Cards are
  buttons with `aria-pressed`.
- **Module mapping** is the `region` field per product in `HERO_PRODUCTS` (fractions of the screenshot): IT → Projects card,
  HRMS → People & HR, Staffing → Staffing sidebar row, AI → My Work, Manufacturing → Assets, Shop Floor → More pages —
  illustrative; confirm the real mapping and re-measure if the screenshot changes.
- CSS: uses `synax-hero-visual` and `synax-hero-fade` from `app/globals.css` (unchanged). Unused assets in
  `public/images`: `hero-factory.webp`, `home.webp`.
- Files: `home-hero.tsx`, `README.md`. Rollback: `git revert` (earlier hero versions were never committed).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Market-Ready Platforms redesign (`home-products.tsx`)
Commit subject: `Products: menu-coloured icons, navy Explore / orange-outline Demo buttons, quick picks`
- New component `app/erp/_components/home-products.tsx`, rendered as `<Products setCurrentPage=…
  scrollToSection=… openModal=… />` in place of the inline `<section id="products">` (same id,
  same carousel container id `product-cards`, same Explore/Demo behaviour per product).
- Icon/accent colours now match the Products menu: Manufacturing ERP + Shop Floor green, IT Services
  + HRMS navy, Staffing + AI orange — used for the icon tile, a 3px card top bar, the tag and the
  check marks. **Buttons**: Explore = solid navy (`bg-blue-900`), Demo = 2px orange outline (the
  hero's two styles); previously each card had its own coloured buttons.
- New: quick-pick chips (jump to a product, active one outlined) and a "n of 6" counter; carousel
  (progress bar, prev/next, arrow keys, snap) kept, with `aria-roledescription="slide"` per card and
  reduced-motion-aware scrolling.
- The carousel state/handlers moved out of `HomeView` (they re-rendered the whole home page on every
  scroll tick). Copy is the original; small tweaks: the focus box is slightly lighter/neutral and
  the hero stat strings are unchanged (`< 60 Sec` for HRMS comes from the old data — verify it).
- Files: new `home-products.tsx`; `landingpage.tsx` (section replaced, carousel state removed,
  unused `useRef`/`ChevronRight` imports removed); `README.md`. Rollback: `git revert` (pre-change copy
  in the system temp folder as `landingpage.before-products.tsx`).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — One section tag everywhere (`section-tag.tsx`)
Commit subject: `Consistency: single SectionTag component for every section kicker`
- Section kickers had drifted into four styles (blue-on-grey pills of three sizes, a plain blue label, a
  white dotted pill in the hero, the orange rule-flanked tag). New `app/erp/_components/section-tag.tsx`
  is now the only definition: `text-xs font-bold tracking-widest uppercase`, orange (`orange-600`) with
  short rules — `lines="both"` for centred headings, `lines="start"` for left-aligned headings/cards,
  `tone="dark"` (`orange-300`) on dark surfaces.
- Applied to: hero ("Unified Business Suite…"), Market-Ready Platforms, Sector & Challenge Alignment, Market
  Benchmark, The Ecosystem Purpose (+ its closing banner kicker), Rollout blueprint (the `eyebrow` prop of
  `SectionHeading` is no longer used there), Synax AI ("Always On", dark), Live Platform Preview, Operational
  Proof (hidden), Running on Synax, Zero-Trust Architecture, Manufacturing Pedigree, Senwell Group Enterprise
  Software, the footer call-to-action ("Get started", dark) and the demo-modal tag.
- Not changed on purpose: in-card labels and badges (e.g. "Live Telemetry • CNC Machine IoT Feed", card tags,
  menu group labels, footer column headings) — they are not section kickers.
- The hero tag lost its small dot and the Synax AI tag lost its pulsing dot (all tags now look identical).
- Files: new `section-tag.tsx`; `landingpage.tsx`, `home-hero.tsx`, `home-products.tsx`, `home-sectors.tsx`,
  `home-comparison.tsx`, `home-purpose.tsx`, `home-footer.tsx`, `rollout.tsx`, `README.md`. Rollback:
  `git revert` (pre-change copies of the eight edited files are in the system temp folder under `before-tags`).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Market Benchmark comparison redesign v2 — bento (`home-comparison.tsx`)
Commit subject: `Comparison: timeline bars, Synax-first dimension cards, navy CTA card`
- New component `app/erp/_components/home-comparison.tsx`, rendered as
  `<Comparison onBookDemo=… onSeeProducts=… />` in place of the inline `<section id="comparison">` (same id,
  so the header "Why Synax" link still works). This replaces an interim table version that was never committed.
- **Old section**: a flat 4-column table that scrolled sideways on phones, green ✓ glyphs (off palette), no
  emphasis on Synax, no call to action.
- **New (bento)**: an **Implementation Timeline** card draws the claim as three bars (Synax 4 to 8 weeks, Legacy
  ERPs 12 to 18 months, point tools "endless patchworks" with a dashed bar and arrow) that grow in when
  scrolled into view (`IntersectionObserver`, no animation under reduced motion); then one card per other
  dimension (CNC telemetry, AS9102 FAIR builder, biometric & shift passes, IT staffing VMS & bench, ITAR/EAR
  vault) with the **Synax advantage first** in a navy-outlined box with an orange check and the two alternatives
  beneath (`dl`); the sixth grid slot is a navy call-to-action card with **Book Demo** (opens the demo form) and
  **Explore the products** (orange outline, scrolls to `#products`). Single column on phones, 2 / 3 columns up.
  Eyebrow, heading, paragraph and every row/column text are the original; the Implementation Timeline row moved
  into the bars card.
- Footnote added by us ("Comparison reflects typical deployments and Synax's own assessment; results vary with
  scope and data readiness") and "Illustrative scale" on the bars — confirm or edit.
- **Flagged, not changed**: the competitor claims and named vendors (SAP/Oracle; e.g. "12 to 18 Months of
  consulting", "Severe compliance breach risk") are the original text — get them reviewed (legal /
  substantiation) before launch and drop the bars if the figures can't be backed; keep "4 to 8 Weeks"
  consistent with the Rollout section; the intro still says "manufacturing software".
- Files: `home-comparison.tsx` (new), `landingpage.tsx` (section replaced), `README.md`. Rollback: `git revert`
  (pre-change copy in the system temp folder as `landingpage.before-comparison.tsx`).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Sector & Challenge Alignment redesign (`home-sectors.tsx`)
Commit subject: `Sectors: grouped sector list with one challenge-to-solution panel`
- New component `app/erp/_components/home-sectors.tsx`, rendered as `<Sectors setCurrentPage=… openModal=… />`
  in place of the inline `<section id="solutions">` (same id and header copy; same Explore/Demo
  destinations per sector, same default selection = Precision Manufacturing).
- **Analysis of the old section**: four tall stacked cards (~2,500px) behind filter pills that hid cards and
  made the page jump; mixed grouping (industries vs business functions under "All Industries"); the same
  dense 12px layout four times; red-pink challenge boxes, four accent colours and buttons outside the new
  button system; filter pills without `aria-pressed`; the filter state lived in `HomeView` (re-rendering the
  whole page on every click).
- **New**: a master-detail layout — a sector list grouped **By industry** (Precision Manufacturing,
  Aerospace & Defence) / **By business need** (Human Resource Management, IT Staffing & Workforce
  Management) with the menu-coloured icons (horizontal scroller below lg), and one detail panel: tag,
  "Powered by", title, description, **The Business Challenge → How Synax Solves It** (neutral card with an
  orange alert vs a navy-outlined card), the four key capabilities, **Book Demo** (solid navy) and
  **Explore this solution** (2px orange outline), plus a "Your sector is not listed? Talk to us" link.
- Accessibility: proper `tablist`/`tab`/`tabpanel`, roving tabindex, arrow/Home/End keys; selected sector
  state moved into the component (the filter state was removed from `HomeView`).
- **Copy**: all original text kept (descriptions, challenge, solution, the four capability lines). **Removed**
  the numeric "Measurable ROI" chips ("10x Faster FAIR Release", "99.9% Punch Accuracy", "+28% Bench
  Profitability", "100% SOW Billing Accuracy", "3.8 Days", …) because they cannot be substantiated — re-add
  as a results strip only with real data. Industry-specific wording (AS9100, ITAR, NADCAP, CNC) is unchanged.
- Files: new `home-sectors.tsx`; `landingpage.tsx` (section replaced, `solutionFilter` state and the unused
  `AlertCircle` import removed); `README.md`. Rollback: `git revert` (pre-change copy in the system temp
  folder as `landingpage.before-sectors.tsx`).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Products buttons flipped
- In the Market-Ready Platforms cards (`home-products.tsx`) the button styles were flipped:
  **Demo** is now the solid navy button (`bg-blue-900`, white text) and **Explore** is the 2px orange
  outline. Sizes/order are unchanged (Explore stays the wide one). This supersedes the button colours in
  the "Market-Ready Platforms redesign" entry below.

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Synax AI section: softer chat colours
Commit subject: `Synax AI: soften chat colours, replace off-palette purple CTA`
- In the "Your Enterprise, Answered Instantly" section (`landingpage.tsx`, `#synax-ai`) the solid
  orange chat colours were too bold. Now: user bubbles `bg-orange-400/15` + `border-orange-300/25`
  with `text-orange-50` (was solid `bg-orange-700`); the four AI avatars (header + three in the
  thread) are tinted tiles with an `orange-300` icon instead of the bright orange→amber gradient;
  the send button is a tinted `orange-400/15` button with an `aria-label`.
- The "See Synax AI in Your Demo" button was still `bg-purple-600` (missed by the earlier palette
  change); it is now a light button (`bg-white text-blue-900`, `hover:bg-orange-50`).
- Copy unchanged. Files: `landingpage.tsx`, `README.md`. Rollback: `git revert`.

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Ecosystem Purpose redesign (`home-purpose.tsx`)
Commit subject: `Purpose: chequerboard pillars with central hub, read-more toggle, lighter closing banner`
- Implements the approved mock-up as a new component, `app/erp/_components/home-purpose.tsx`,
  rendered as `<Purpose onExplore={() => openModal("Architecture Consultation")} />` in place of the
  inline `<section id="purpose">` in `landingpage.tsx` (same id, same CTA behaviour).
- Layout: 2×2 chequerboard of the four pillars (navy / light / light / navy) with a central orange
  "One continuum" hub (md+); icon, large faint number, tag, title, one-line summary, description,
  two feature chips per tile. Header gains a "Fragmented spreadsheets → One cohesive continuum"
  pair; the dark slab banner became a light strip with a single navy button. Navy + orange only
  (the green/blue accents are gone).
- **Copy is the original, unmodified** (the "1.–4." prefixes were dropped from titles because the
  big numbers replace them). Each long pillar paragraph is clamped to 3 lines with a **Read more /
  Show less** toggle (`aria-expanded`), so nothing is lost.
- Still industry-specific wording inside the pillars (AS9100, ITAR, CNC, ingot receipt…) — kept
  verbatim; reword in the `PILLARS` array if the section should be industry-neutral like the hero.
- Files: new `home-purpose.tsx`; `landingpage.tsx` (section replaced, unused `Cpu`/`TrendingUp`
  imports removed); `README.md`. Rollback: `git revert` (a pre-change copy was kept in the system
  temp folder as `landingpage.before-purpose.tsx`).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Rollout blueprint redesign (`rollout.tsx`)
Commit subject: `Rollout: connected timeline, go-live emphasis, checklist and owner tiles`
- Implements the approved mock-up. **Copy and data are unchanged** (`ROLLOUT`, `ROLLOUT_CHECKLIST`,
  `ROLLOUT_ROLES` in `_data/content.ts`); only presentation changed.
- Timeline (lg+): one connected track through four numbered nodes — solid navy to the pilot, dashed
  orange afterwards with an arrow for the open-ended phase. Below lg the cards stack, node beside
  each. Week 3 pilot is the go-live milestone (orange outline + "Week 3 · Go-live" tag); Week 4+ is
  dashed/"Ongoing". One icon per phase (`PHASE_ICONS`).
- Pacing note + CTA in one strip. The CTA is now a real button wired to the demo form via a new
  optional `onTalk` prop (`<Rollout onTalk={() => openModal()} />` in `landingpage.tsx`); without
  the prop it falls back to the old `#demo` link (the old link had no target on this page).
- "Before onboarding" is a checklist with check icons and a step count; "Rollout ownership" is four
  icon tiles (`ROLE_ICONS`). Navy (`erp-brand`) + orange only, same as the rest of the site.
- Files: `app/erp/_components/rollout.tsx` (rewritten), `landingpage.tsx` (one-line prop),
  `README.md`. Rollback: `git revert`.

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — New footer (`home-footer.tsx`)
Commit subject: `Footer: new component with CTA card, six-product nav, compliance chips, legal bar`
- Old footer (inline in `landingpage.tsx`): flat 5-column text lists, copy still describing "CNC
  manufacturing, aerospace & defense… IT staffing VMS", an "Enterprise Suites (4)" list that no
  longer matched the six products, compliance items that were plain text, no CTA, no back-to-top,
  `text-xs` throughout, unlabelled link groups.
- New `app/erp/_components/home-footer.tsx`, rendered as `<Footer …/>`:
  1. closing CTA card (navy gradient): "See all six Synax products working together" with
     **Schedule a Demo** (opens the demo form) and **Watch overview** (tour modal);
  2. 12-column link grid: brand (logo on a white tile for contrast, neutral description, web + HQ),
     **Products** (the six products with the same icon tiles/destinations as the header menu),
     **Platform** (Solutions, Why Synax, Synax AI, Security & Trust), **Senwell Group**
     (About, Senwell Exports, Stacwell, Stacem, Contact Sales);
  3. "Compliance alignment" chips (same supportive wording as before);
  4. legal bar: © (current year), Privacy, Terms, Security, **Back to top**.
- Accessibility: each link group is a labelled `<nav>`, visible orange focus outlines, external
  links announce "(opens in a new tab)", footer text is `text-sm`+ on `slate-950`.
- Dark navy/slate-950 surface with an orange accent line, soft glows and a faint dot grid; orange
  is the accent, matching the rest of the site. Mobile: grid stacks, bottom padding replaces the old
  spacer so the sticky mobile CTA never covers the last line.
- No new contact details, social links or newsletter were invented; add them to the Brand/Company
  columns when you have real ones.
- Files: new `home-footer.tsx`; `landingpage.tsx` (footer block replaced, unused `Award` import
  removed); `README.md`. Rollback: `git revert` (pre-change copy also kept in the system temp folder
  as `landingpage.before-footer.tsx`).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Hero structure refactor (`home-hero.tsx`)
Diagnosed and fixed in the same commit as the hero work below:
- **Whole home page re-rendered every 2.8s**: the rotating product name's state lived in
  `HomeView` (~2,600 lines), so each rotation re-rendered all of it twice. Now isolated in
  `RotatingProduct` inside the new `app/erp/_components/home-hero.tsx`.
- **Two coordinate systems**: copy was a % of a centred 1280px container while the dashboard was
  `absolute` as a % of the viewport, so they could collide and the panel never aligned with the
  copy. Now one CSS grid (`5fr / 4fr`, dashboard bleeds to the edge with a negative margin).
- **Clipped product names**: the label sat in a fixed `h-[1.2em] overflow-hidden` box, so a name
  that wrapped (e.g. "Shop Floor & Machine Monitoring") was cut off. Names now share one grid cell
  (cross-fade, block height = tallest name, nothing clipped, gradient fits each name).
- **Headline accessibility**: the `<h1>` text changed every 2.8s for assistive tech. The rotating
  names are `aria-hidden` and the full list is announced once (`sr-only`); rotation is skipped
  for `prefers-reduced-motion`; the old inner `setTimeout` was never cleaned up (now one interval).
- **Duplicate visual markup**: separate desktop and mobile dashboard blocks (two `<img>` of the
  same file) are now one `HeroVisual`; DOM order is intro → visual → details, so on phones the
  dashboard follows the CTAs instead of sitting under every product row.
- **Stacking**: decorative `-z-10` layers had no stacking context; the hero is now `isolate`d with
  a single `HeroBackdrop`. Dead `animate-in …` classes removed; the magic `6.25rem` offset is a
  named constant (`HERO_MIN_HEIGHT`); images use `next/image` (`priority` on the dashboard).
- CSS: `.synax-hero-enter`/`-enter-up` merged into `.synax-hero-visual` (rise on phones, slide-in
  from lg). Content, copy, colours and icons are unchanged.
- Bigger dashboard (follow-up): hero grid `5fr / 4fr` → `1fr / 1fr` and panel `scale-[1.03]` →
  `scale-[1.08]` (≈15–20% larger on lg+). If the text column feels tight, go back to
  `minmax(0,5fr)_minmax(0,4fr)`/`1.03`, or use e.g. `9fr/8fr` for a smaller step.
- Right-edge gap (follow-up): the dashboard no longer touches the viewport edge — its bleed is now
  `lg:-mr-[max(0rem,calc((100vw-80rem)/2-4rem))]` (≈4rem from the edge on wide screens, the normal
  container padding on narrower ones). Increase the `4rem` for more space, use `0rem` to bleed again.
- Files: new `app/erp/_components/home-hero.tsx`; `landingpage.tsx` (hero block replaced by
  `<Hero …/>`, rotating state/constants removed, unused `Sparkles` import dropped);
  `app/globals.css`; `README.md`.
- Rollback: `git revert` the commit (copies of the pre-refactor files were also kept in the
  system temp folder as `landingpage.before-hero-refactor.tsx` / `globals.before-hero-refactor.css`).

### Committed (`latest ommit` 14997fd / `latest` 42619bc) — Hero redesign (reference-style, industry-neutral)
Commit subject: `Hero: reference-style redesign, industry-neutral copy, tilted floating dashboard`
- **Left column** (restyled to the reference): accent-bar eyebrow ("Unified Business Suite
  Founded & Developed by Senwell Group"); headline "One Platform for Every Operation" with the
  rotating line cycling the six products (Manufacturing ERP, IT Services & Project ERP, HRMS,
  Staffing & Resource Management, Shop Floor & Machine Monitoring, AI & Business Intelligence);
  short subtitle; icon-bubble row for the six products (`HERO_PRODUCTS`); pill CTAs
  ("Schedule Free 30-Min Consultation" keeps its modal behaviour, "Explore the 6 Products");
  trust row with dividers (Secure by design / Real-time / AI-assisted). The old per-industry
  compliance badges (AS9100 / ITAR / ISO / CNC IoT) are gone.
- **Right column** (lg+): the existing dashboard screenshot (`home.webp`, aspect ratio kept, no
  crop) in a navy frame, perspective-tilted (see follow-up tweaks below),
  floating with a contact shadow, glass sheen; behind it a soft light arc, faint blueprint grid,
  sky-blue glow and navy/sky corner bands at the bottom-right. **No orange** (the reference's
  orange CTA/accents were deliberately swapped for blue) and no factory photo (hero is not
  manufacturing-only). The earlier floating chips, orbit rings and aerospace backdrop were removed.
- Follow-up tweaks: dashboard panel position `top-[46%]` (was raised to 37%, then nudged back down a little), rounder corners
  (`rounded-[1.75rem]`/`[2.25rem]`) and stronger tilt (`perspective(1500px) rotateY(-16deg)
  rotateX(5deg) rotateZ(2deg)`); the two CTAs now sit directly under the subtitle (above the
  product row) so they stay visible; the mobile sticky "Schedule a Demo" bar only appears after
  scrolling past ~720px so it never covers the hero buttons.
- Above-the-fold fit: hero left column compacted on desktop so the six-product row and the
  trust row are visible without scrolling (section padding `lg:py-8 xl:py-10`, `space-y-4`,
  H1 `xl:text-[2.75rem]`, subtitle `text-base`, product bubbles `size-9`, trust icons `size-6`).
- Full-height hero (lg+): section is `min-h-[calc(100svh-6.25rem)]` (viewport minus the ~34px
  announcement banner and 64px header) with the copy vertically centred, so the hero fills the
  screen below the header. The left container got `w-full` so flex centring doesn't shrink it.
- Top whitespace fix: hero top padding cut to `lg:pt-4` with extra bottom padding
  (`lg:pb-[7vh]`) so the centred copy sits slightly above middle; spacing, H1 and subtitle now
  scale with viewport height via `clamp(…vh…)` so tall screens fill out instead of leaving
  empty bands.
- **Final layout (reverted from a card/strip experiment):** structure is the icon-bubble row of
  the six products, then the inline Secure / Real-time / AI-assisted row; no bottom strip, no
  floating chips; right visual back to `w-[40%] xl:w-[42%] 2xl:w-[44%]`, `top-[46%]`.
  Even small top/bottom distance: `lg:py-6` with content centred in the full-height hero, and
  content scaled by viewport height (`clamp(…vh…)` on spacing, H1, subtitle, bubble size and
  label) so the hero reads occupied without large empty bands.
- **Platform highlights restyled** (Secure by design / Real-time / AI-assisted are shared
  platform traits, not products): separated from the product row by a divider, labelled
  "PLATFORM HIGHLIGHTS · across the Synax platform", and shown as orange-tinted chips. This is
  the one place orange is used in the hero (everything else stays navy/blue).
- **Hero buttons**: now "Schedule a Demo" (opens the demo form; original `bg-blue-900`) and
  "Watch overview" (orange `bg-orange-200`, grey play icon; opens the existing tour modal
  via `openTourModal("Synax Platform Overview")`). Both use square-ish corners (`rounded-md`).
  The old "Explore the 6 Products" scroll link was replaced. The six product icon circles now
  have a grey background (`bg-slate-200`).
- **Rotating product name gradient**: the label's gradient (blue → indigo → teal) was painted
  across the full column width, so short names (HRMS) showed only the blue end while long ones
  (…Management) showed the teal end. The label is now `inline-block`, so the gradient spans each
  name's own width and every product shows the full gradient.
- **Bigger, more upfront dashboard**: right column widened to `w-[42%] xl:w-[47%] 2xl:w-[48%]`
  (side padding `pr-[2%]`), panel `scale-[1.03]` with a deeper shadow, and the tilt eased to
  `perspective(1500px) rotateY(-12deg) rotateX(4deg) rotateZ(1.5deg)` so it faces the viewer more.
  If it crowds the left text on some width, lower the `xl:`/`2xl:` widths.
- **Taller dashboard (lg+)**: the screenshot (native 1917×907, ≈2.11:1) is shown at
  `aspect-[19/10] object-cover object-left`, ≈11% taller; this crops ≈10% off the right edge
  (the "My Work"/"Today" column). Raise the second number (e.g. `19/11`) for more height, or
  restore `h-auto` for the uncropped image. Mobile/tablet image is unchanged.
- **Narrower and taller (latest, supersedes the two dashboard size bullets above)**: column
  `w-[40%] xl:w-[43%] 2xl:w-[44%]`, image `aspect-[7/4] object-cover object-left` (≈1.75:1 vs
  native 2.11:1), which crops ≈17% off the right edge of the screenshot. Tune the aspect value
  for height (smaller second number ratio = wider; `7/5` = taller) and the column widths for width.
- **Product-name gradient without blue**: the rotating label now runs
  `from-violet-600 via-indigo-500 to-teal-500` (was `blue-600 → indigo-600 → teal-500`).
- **Site-wide colour change — vivid blue retired** (primary = "Schedule a Demo" navy
  `blue-900`/`blue-800`; secondary = "Watch overview" orange): every Tailwind `blue-*` shade up to
  `blue-700` in `landingpage.tsx` was remapped — text/buttons/borders/rings → `blue-900`, hover →
  `blue-800`, soft tints (`blue-50/100`) → `slate-100/200`, soft borders → `slate-200/300`,
  light-on-dark accents (footer, banner, "Synax AI" section) → `orange-300`/`orange-700`/
  `orange-500` tints; hero glow/corner band use slate/orange. `app/globals.css` `--color-erp-brand*`
  tokens (used by Rollout and focus rings) moved from `#0b6cff` to navy `#1e3a8a`, `--color-erp-sky`
  to orange-300. Not changed: sky, indigo, teal, emerald, amber and violet category accents, and
  the client-logo mimic `text-[#0b6cff]` for "EXXON INFO". Unused components under `_components`
  (hero, dashboard, …) still carry old colours.
- **Sky / indigo / teal accents recoloured to the same two-colour system**: `sky-*` → navy
  (`blue-900`) with slate tints (`slate-100/200/300`); `indigo-*` → orange (`orange-50/100/200`
  tints, `orange-700` text/solid); teal glows → orange, the teal button → navy; light-on-dark
  accents → `orange-300` / `slate-300`. The rotating product label keeps its approved
  violet → indigo → teal gradient on purpose. Emerald, amber, red, violet (status/other accents)
  are unchanged. Supersedes the "sky, indigo, teal… not changed" note above.
- **Product icon consistency**: the hero's six product icons (`HERO_PRODUCTS`) now match the
  Products menu and product cards — Manufacturing ERP `Factory`, IT Services & Project ERP
  `Briefcase`, HRMS `Building2`, Staffing & Resource Management `Users`, Shop Floor & Machine
  Monitoring `Activity`, AI & Business Intelligence `Bot` (was Users / Layers / Cpu / BarChart3).
- **Product icon tiles match the Products menu**: `HERO_PRODUCTS` now carries a `tile` class per
  product (same colours the menu uses — emerald for Manufacturing ERP and Shop Floor, navy/slate
  for IT Services & Project ERP and HRMS, orange for Staffing and AI) and the hero icons use the
  same rounded-square tile with a border instead of grey circles.
- **"Watch overview" is now an outline button**: `border-2 border-orange-500`, transparent
  fill (`hover:bg-orange-50`), grey play icon kept; `py-2.5` plus the 2px border keeps its height
  equal to "Schedule a Demo".
- **Right side rebuilt to match the supplied reference (left column untouched)**:
  - New assets: `public/images/hero-dashboard-light.webp` (the light-theme app screenshot,
    1918×917, 55KB) replaces `home.webp` in the hero (desktop + mobile; `home.webp` is now unused
    by the hero but still in the repo), and `public/images/hero-factory.webp` (a 582×285 strip
    cropped from the reference mock-up) is the faded backdrop photo.
  - Composition (lg+): factory photo at the top-right, masked into the page with a curved fade;
    soft white arc over it; navy + orange corner bands bottom-right (larger, `h-32 w-[38%]`);
    the light dashboard sits lower (`top-[57%]`) in a white glass frame, perspective-tilted
    (`rotateY(-12deg) rotateX(4deg) rotateZ(1.5deg)`), still `aspect-[7/4] object-cover
    object-left`. The blueprint grid was removed. Mobile/tablet uses the same light image in a
    white frame, no tilt.
  - Note: the factory photo is manufacturing imagery, used because the reference design has it;
    swap `hero-factory.webp` for a neutral picture if the hero should stay industry-neutral.
- Mobile/tablet: image stacks below the copy, full width, same navy frame (no tilt).
- Motion: CSS only (`synax-hero-enter`, `-enter-up`, `-float`, `-sheen` in `app/globals.css`);
  all disabled under `prefers-reduced-motion`. The old `animate-in …` classes did nothing (no
  animation plugin is installed).
- Files: `app/erp/_components/landingpage.tsx` (hero only), `app/globals.css` (appended block),
  `README.md`.
- Rollback: `git revert` this commit.
- Tuning knobs: tilt is the `[transform:perspective(…)…]` class on the dashboard frame; remove it
  for a flat panel.

### Earlier history (backfilled from `git log`)
| Hash | Date | Subject |
|---|---|---|
| `75533fd` | 2026-11-06 | module, dashboard and landing page changes |
| `d30eebe` | 2026-11-05 | Fixed viewport card design |
| `4c7c7e5` | 2026-11-03 | landing page changes |
| `617573a` | 2026-11-03 | latest commit |
| `e25b4af` | 2026-11-02 | latest |
| `81abadb` | 2026-11-02 | latest change |
| `8be36ee` | 2026-10-30 | UI changes |
| `32c15a9` | 2026-10-30 | UI fixes |
| `c4c9155` | 2026-10-30 | UI changes |
| `0203352` | 2026-10-30 | fix design |
| `96ed300` | 2026-10-29 | Update home page |
| `e32f0ab` | 2026-10-29 | Initial commit |
