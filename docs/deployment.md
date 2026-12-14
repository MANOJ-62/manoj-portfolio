# Local preview, deployment and rollback

With Node 22 run `npm ci`, `npm run build`, then `npm start` to serve the generated `out/` locally at http://127.0.0.1:4174. The Python preview server does not emulate every static host's custom 404 behavior. Run `npm run test:e2e` separately; it starts its own server on the same port.

Do not deploy without explicit approval. The original repository had Vercel and Netlify-style routing files; the actual production provider and domain binding remain unconfirmed. For a future preview, configure a static host for the `out/` directory, directory indexes, HTTPS, caching and custom 404. Verify deep links and the existing domain binding before requesting release approval. Changes to flags and content require rebuilding.

Rollback: redeploy the previous known-good production deployment in the provider dashboard, or build the original main commit `a7ee13a` using its CRA settings. Preserve the custom-domain binding; do not modify DNS without approval.
