# Content management

`PLACEHOLDERS.md` is the single inventory of optional owner substitutions, including exact project, credential, logo and service fields. Put approved files under `public/` and use root-relative paths. Optional project links and image arrays are omitted from the UI when empty. Project IDs and related references are validated during `npm run validate`.

Edit project metadata in `src/content/projects.ts`; add long-form MDX under `src/content/case-studies/` and register its component in `src/lib/content/provider.ts`. Images accept `src`, descriptive `alt`, and optional `caption`. Experience and skills are in `src/content/profile.ts`; credentials and awards are in `src/content/credentials.ts`. Site identity, résumé, flags and homepage section order are in `src/config/site.ts`.

For an approved article, add an MDX file, import it into `src/features/articles/content.ts`, and register a validated entry with a unique slug, title, description, date, category, tags, publication flag and related slugs. Enable articles in site configuration and rebuild. Code blocks use `rehype-highlight`. The `tests/fixtures` article and images are for the explicitly enabled test build only; do not use test variables in a release.

Review service content and optional `visible` flag in `src/features/services/content.ts`, then enable services and project enquiries separately only on owner request. The project form opens the user's email app with a draft; it does not deliver mail. All changes require a new static export. Do not add confidential information or fabricated links.
