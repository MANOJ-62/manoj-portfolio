# ADR 001: Static export

Use Next.js App Router static export for the content-focused portfolio. This supports static hosting, minimizes runtime infrastructure, and keeps routes shareable. Content and flags are resolved at build time; updates require a rebuild. Server-backed forms and dynamic server routes are excluded. An email link provides real contact without introducing a backend.
