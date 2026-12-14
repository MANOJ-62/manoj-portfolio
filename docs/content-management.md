# Content and asset substitutions

Project content is maintained in `src/content/projects.ts`. Set each matching record's `links.source`, `links.demo`, `links.documentation`, and `images` (array of `{ src, alt }`) to approved values. The DevStart, expense tracker, and commerce records already contain optional empty fields. Place approved screenshots in `public/`; paths begin with `/`. Empty URLs/arrays render no buttons or gallery. DevStart's supplied screenshot is already listed. Set `related` to existing project IDs and run validation; unknown or self-references fail.

- DevStart repository: record `id: 'devstart'`, `links.source`; project/demo: `links.documentation` or `links.demo`; screenshots: `images`.
- Expense Tracker: record `id: 'expense'`, same link and image fields. Verify its correct public repository before adding a URL.
- E-commerce: record `id: 'commerce'`, same link and image fields, only after client approval.
- Credentials and awards: `src/content/credentials.ts`; existing `image` points to verified matching local image where available. Add a verified image/link field and ensure the presentation supports it before publication; do not insert placeholder URLs.
- Résumé and portrait: `src/config/site.ts` (`resume`, `resumeDrive`, `portrait`). The current résumé PDF contains a personal phone number, even though the site pages do not display one; owner should approve that disclosure or supply a redacted PDF. View the PDF by opening its URL; download is also offered.
- Services: edit `src/features/services/content.ts`. To activate only after authorization, set `site.features.services` to true in `src/config/site.ts`, rebuild and test routes, navigation and sitemap. Set `projectEnquiries` separately to show a form that opens the visitor's email application; it does not send or confirm delivery. Review usability and enabled-state tests before activation.
- Articles: `src/features/articles/content.ts` is an empty registry for metadata and MDX components. The full authoring, highlighting, related-content and enabled-state workflow still needs completion; do not enable until tested with approved content.

Content changes require rebuilding the static export. Experience and skills are in `src/content/profile.ts`; CSS theme variables are in `src/app/globals.css`. Do not publish unapproved client information or create fake URLs.
