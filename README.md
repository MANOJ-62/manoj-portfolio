# Manoj R — engineering portfolio

A static-first engineering portfolio built with Next.js App Router, TypeScript, Zod and Tailwind CSS. Professional, academic and client project records generate the work pages. Services and project enquiries are disabled by default; technical articles have no published content.

## Run locally

Use Node 22 and Python 3. Run `npm ci`, then `npm run dev` for development. For the production export run `npm run build` and `npm start`; open http://127.0.0.1:4174. The build uses webpack and writes `out/`. No environment variables or backend are required.

Run `npm run format:check`, `npm run lint`, `npm run typecheck`, `npm run validate`, `npm test`, `npm run build`, `npm run budget` and `npm run test:e2e`. Playwright requires `npx playwright install chromium`. Browser tests serve the static export, so build first and do not run the separate preview server simultaneously.

Read [architecture](docs/architecture.md), [content and asset substitutions](docs/content-management.md), [local preview and release boundaries](docs/deployment.md), [content verification](CONTENT_VERIFICATION.md), and [implementation report](IMPLEMENTATION_REPORT.md). Preserve owner approval and confidentiality rules. The résumé contains a personal phone number; verify consent before publication. No production deployment is authorized by this repository.
