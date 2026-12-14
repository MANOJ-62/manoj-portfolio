# Portable project memory

Last updated: 2026-12-14. This file is intended to travel with the repository and does not depend on a particular Codex account.

## Objective

Rebuild mrmanoj.in as a premium, accessible engineering portfolio for Manoj R, Senior Software Engineer and Java backend specialist. Preserve Git history and domain configuration; work on `portfolio-v2`. Never deploy or push to main without explicit approval. Freelance services and project enquiries must remain disabled until explicitly enabled.

## Repository context

Original repository: https://github.com/MANOJ-62/manoj-portfolio.git. Original main at audit: `a7ee13a` (Hyperlink and Image change). Original implementation was CRA/React 18, styled-components, MUI, React Router, React Scroll, EmailJS and typewriter-effect. It contained old resume/social references and certificate images. The repository had a Vercel SPA rewrite and a Netlify-style `_redirects`; no CNAME or deployment workflow was found. Actual hosting and domain attachment should be confirmed in provider settings before deployment. No DNS changes were made.

## Content guardrails

No invented performance figures, client identities, source links or deployment URLs. Enterprise diagrams are illustrative and generalized. Confirm public disclosure of client names and enterprise details before publishing. DevStart is in development; AI is a learning direction, not established professional expertise. E-commerce is developed with launch pending; Expense Tracker is an MCA mini project. Their detailed stacks and functionality remain unverified. Certifications and award dates supplied in the brief should be checked against approved records. Personal phone number is omitted.

## Current implementation

Next.js App Router static export with TypeScript, typed Zod-validated project content, reusable components, theme preference, responsive navigation, project routes, sitemap and CI. Site and feature configuration: `src/config/site.ts`; project content: `src/content/projects.ts`; profile: `src/content/profile.ts`; styling: `src/app/globals.css`. See docs for editing, build and deployment.

## Open work / handoff

- Obtain the latest approved resume PDF; set `site.resume` only after adding it to `public/`.
- Confirm permission to publish employer/client names and details; verify certifications and award dates.
- Confirm production host and domain attachment. Do not change DNS or deploy without approval.
- Verify e-commerce and Expense Tracker source before adding technical detail.
- Review the requested feature extensions against the actual implementation and test results; disabled services, enquiries and articles need full implementation before enabling. Long-form MDX and a CMS adapter are not yet implemented.
- Run all checks and real-browser/Lighthouse tests in an environment with dependencies and browser binaries. Record measured results; do not claim targets without measurement.

## Verification on 2026-12-14

`npm run lint`, `npm run typecheck`, `npm run validate`, `npm test` (3 tests), `npm run build` (17 static pages) and `npm run test:e2e` (4 desktop/mobile Chromium tests, including automated serious/critical accessibility scan on home) passed. The browser tests ran with an escalated local server. No Lighthouse scores, full viewport matrix, screenshots, manual accessibility audit or security audit were completed. The work remains uncommitted on `portfolio-v2`.

## Engineering audit — 2026-12-14

Read `AUDIT_REPORT.md` for the full requirement matrix, severity-ranked findings, line references, measurements and prioritized plan. Audit artifacts: `audit/screenshots/` (52 full-page desktop/mobile, light/dark captures of 13 implemented pages), `audit/browser-results.json`, `audit/lighthouse/`, and `audit/npm-audit.json`. No application feature was changed, pushed, merged or deployed during this audit.

Release blockers and high priorities: confirm or anonymize enterprise/client disclosures and verify credentials; resolve Lighthouse's serious wordmark visible-label/accessibility-name mismatch; triage npm's 2 critical, 2 high and 2 moderate dependency entries (critical advisories are in the Vitest/tinypool development chain; production exploitability is not established); implement missing services/enquiry functionality before enabling the inert flags; and strengthen CI and production-export testing. Work-page heading order, route-specific Open Graph metadata, favicon registration, incomplete theme/system handling, lack of MDX/content-provider boundary, hardcoded homepage ordering and résumé asset remain open.

Audit rerun: lint, typecheck, content validation, 3 unit tests and static production build passed; formatting failed on 29 files. Existing E2E tests passed 4/4 in an isolated rerun after 2 timeouts during concurrent work. Local Lighthouse 13.8 home mobile: performance/accessibility/best-practices/SEO 100/100/96/100, LCP 0.9 s, CLS 0; work mobile accessibility 98 due to heading order. These local scores do not establish WCAG compliance or field INP. Screenshots/width sweep found no document-level horizontal overflow at 320–1920 px; custom 404 host behavior and production hosting remain unverified.

## Remediation and redesign — 2026-12-14

See `IMPLEMENTATION_REPORT.md` for current results and outstanding work; it supersedes earlier statements about absent assets. The user supplied `public/profile.png`, `public/Manoj_R_Java_Backend_Resume.pdf`, and `public/devStart/` with a README and screenshot. The site uses a 51 KB WebP derivative of the portrait, the local résumé and its supplied Drive alternative in config, and the actual DevStart screenshot. **The résumé PDF contains a personal phone number:** seek confirmation or a redacted résumé before any publication. The local pages do not otherwise display the phone number. Three original matching certificate images are used; other credential/award URLs were not verified. SRM client names in profile/case study are anonymized. The Expense Tracker repository remains unverified.

Next.js 16, Zod 4 and Vitest 5 replaced audited vulnerable versions; `npm audit` reported zero advisories on 2026-12-14. Webpack is used for builds because Turbopack could not bind a sandbox worker socket. A typed service catalog and catch-all static routes exist, with services and email-draft enquiries disabled by default; a temporary enabled build produced six service pages and an enquiry form, then the default-off export was restored. Article metadata/MDX registry is an incomplete scaffold with no content; keep articles disabled. The provider boundary, homepage ordering, MDX, gallery, diagrams and several quality gates are still incomplete; do not claim definition of done. `CONTENT_VERIFICATION.md` records owner decisions.

Fresh local Lighthouse results (home mobile and desktop, work mobile) scored 100 in performance/accessibility/best practices/SEO in single lab runs; mobile home LCP 1.1 s, desktop home LCP 0.7 s and CLS 0. These are not field data or WCAG certification. `implementation/lighthouse/` and `implementation/screenshots/` contain results. Lint, typecheck, format, content validation, 3 unit tests, static build, JS artifact budget and a six-test desktop/mobile export suite passed; enabled services were build-checked but not fully interaction-tested. No hosting, DNS, deploy, merge or remote push was performed.

## Owner approvals — final implementation request

The owner explicitly approved the supplied résumé including the phone number; employer names, roles and dates; generalized enterprise descriptions and UnifiedOps name; SRM client anonymization; listed education, certifications and awards; and the stated project summaries. Do not request those approvals again. This does not permit confidential employer information or private client data. All optional owner replacements are inventoried in `PLACEHOLDERS.md`; they are not blockers.

## Final implementation continuation — 2026-12-14

Owner approvals above remain in force and must not be requested again. `PLACEHOLDERS.md` is the single source of truth for owner-replaceable optional assets. Changes include project-specific illustrations, generalized SVG diagrams with textual descriptions, a native modal screenshot gallery with keyboard navigation and focus restoration, configurable homepage section ordering, a structured service catalog, a validated email-draft model, related work on the experience page, footer navigation, icon theme controls, MDX case study and article registry with syntax highlighting, and test-only article/gallery fixtures. Services, project enquiries and articles remain disabled in default builds.

The all-enabled fixture build and browser tests were exercised; the final default export is rebuilt with flags off. Tests and actual limitations are documented in `IMPLEMENTATION_REPORT.md`; local Lighthouse is a lab check, not WCAG or field-performance certification. Hosting, DNS and deployment remain out of scope.

## E-commerce preview — owner approval

The owner supplied and explicitly approved public display of the branded e-commerce screenshot and development URL `https://ecom-demo-fe.vercel.app/`. The project remains launch pending; the link is a development preview, not a production launch. The image is in `public/projects/ecommerce/development-preview.png`; project content and link label are in `src/content/projects.ts`. No technology stack, client metrics or unverified functionality was added.

## Targeted visual refinements — 2026-12-14

Mobile hero spacing and portrait framing were refined without changing the desktop layout. Experience contributions retain their original wording, with clearer hierarchy, accent markers and project technology tags. Optional employer logos render beneath location with a broken-image fallback; approved assets for Cognizant, SRM Technologies and Infosys remain missing (see LOGO-01 in PLACEHOLDERS.md). Feature flags and hosting configuration remain unchanged.

Validation: formatting, lint, TypeScript, content validation, six unit tests and production build passed; the default browser suite passed 12 tests with four fixture-only tests skipped. Captured 56 full-page screenshots in `visual-refinements/screenshots/` across 320, 375, 390, 414, 768, 1024 and 1440 px in light, dark and system light/dark settings. Automated checks found no document-level horizontal overflow or theme mismatches; some below-the-fold lazy images were still unloaded during the sweep, so those checks do not establish image failures. The build required local worker permissions after a sandbox subprocess error.

## Employer logos — 2026-12-14

The owner supplied logo images for Cognizant, SRM Technologies and Infosys. They are configured in `src/content/profile.ts` and stored under `public/logos/`; the existing broken-image fallback remains. The supplied Cognizant image is cropped at its right edge, so a complete replacement would improve it.

## Experience visual polish — 2026-12-14

Experience logos use transparent original assets: Cognizant's official media package (light and reversed), SRM Tech's official site (light and white), and the unmodified Infosys wordmark sourced from Wikimedia Commons' Infosys PDF extraction. The prior white-background images are no longer configured. List markers explicitly override the global reset. Logo variants follow the existing theme attribute; no brand recoloring is applied.

Validation: formatting, lint, type checking, six unit tests and the production build passed. The existing production browser suite passed 12 tests, with four fixture-only tests skipped. Rendered experience captures at 375, 768 and 1440 px in light and dark themes are in `visual-refinements/experience-final/`; checks confirmed loaded theme-appropriate logos, disc markers and no document-level horizontal overflow. Official Cognizant assets: https://www.cognizant.com/us/en/about-cognizant/media-files; SRM Tech assets: https://www.srmtech.com/; Infosys source: https://commons.wikimedia.org/wiki/File:Infosys_logo.svg.
