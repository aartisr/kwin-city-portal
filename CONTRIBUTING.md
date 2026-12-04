# Contributing to KWIN City Research Portal

Thank you for improving an evidence-first public research tool.

## Start here

1. Read the [research charter](wiki/Research-Charter.md) and [evidence standard](wiki/Evidence-Standard.md).
2. Create a focused branch and make the smallest change that solves the issue.
3. Run `npm run lint`, `npm run validate:seo`, and `npm run build`.
4. Open a pull request that explains the evidence, assumptions, and user impact.

## Research and content rules

- Link to the strongest available primary source.
- Label claims as verified record, project proposal, regional context, or derived analysis.
- Include publication dates and access dates for time-sensitive sources.
- Never publish personal data, confidential land records, or unsupported investment claims.
- Treat machine-readable files (`public/llms.txt`, `public/openapi.json`, and sitemap files) as public interfaces: update them when routes or claims change.

## Pull requests

Use a descriptive title, include screenshots for UI changes, and note any accessibility, SEO, or schema changes. Reviewers may request a source, a limitation statement, or a test before merging.
