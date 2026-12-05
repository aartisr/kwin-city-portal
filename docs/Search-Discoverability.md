# Search and AI discoverability

This project treats discoverability as a publishing and trust problem, not a keyword-stuffing exercise.

## Public discovery surfaces

- `index.html` provides canonical metadata, Open Graph previews, robots directives, and Schema.org JSON-LD.
- `public/sitemap.xml` lists the stable research routes.
- `public/robots.txt` identifies the sitemap and permits public research resources.
- `public/llms.txt` and `public/llms-full.txt` provide concise and extended machine-readable context.
- `public/openapi.json` describes the read-only research API.
- The application publishes route-level `WebPage` and `BreadcrumbList` JSON-LD, while the homepage publishes a visible FAQ section and matching `FAQPage` schema.
- The no-JavaScript fallback in `index.html` repeats the core research orientation and common answers for basic crawlers and link previews.
- The repository README, Wiki, issues, and contribution files provide citation and provenance context for developers and answer engines.

## Editorial rules for AEO, GEO, AXO, and AIO

1. Answer the question directly before adding interpretation.
2. Attach each material claim to a source, date, and confidence or limitation.
3. Use stable headings, descriptive links, plain-language summaries, and one canonical URL per topic.
4. Keep official facts, project proposals, regional context, and portal-derived analysis visibly separate.
5. Publish durable pages for recurring questions instead of hiding all meaning behind client-side interactions.
6. Do not use hidden text, doorway pages, fake reviews, keyword stuffing, or schema that is not represented in the visible experience.

## Release checklist

- Update the relevant route description and sitemap entry.
- Check canonical, title, description, Open Graph, and JSON-LD output.
- Update `llms.txt` when facts, sources, authorship, or routes change.
- Keep visible FAQ answers and their JSON-LD synchronized; never add a question to schema that is not represented in the user-facing page.
- Run `npm run lint`, `npm run validate:seo`, and `npm run build`.
- Submit changed URLs to Search Console and IndexNow after deployment, where ownership is configured.
