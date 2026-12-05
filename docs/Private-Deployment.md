# Private Vercel deployment

This repository intentionally does not use the public npm registry. Vercel installs dependencies with Bun from the committed `bun.lock` file and authenticates to the private Artifactory npm proxy using `NPM_TOKEN`.

## Vercel project setup

Add this environment variable in the Vercel project for both **Preview** and **Production**:

```text
NPM_TOKEN=<private Artifactory access token>
```

Use a read-only token scoped to package download access. Do not put the token in `vercel.json`, `.npmrc`, source code, or GitHub Actions logs.

## Verify before deployment

```bash
export NPM_TOKEN='…'
bun install --frozen-lockfile
bun run lint
bun run validate:seo
bun run validate:research
bun run build
```

The Vercel configuration uses the same commands and private registry path. If installation returns `401`, the token is missing, expired, or lacks read access to the Artifactory virtual repository; code changes cannot fix that server-side permission.
