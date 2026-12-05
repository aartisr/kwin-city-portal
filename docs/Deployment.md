# Public deployment

This repository is configured for a public Vercel deployment. Vercel does not need restricted repository access, an authenticated package registry, or developer credentials.

## Vercel contract

- Framework: Vite
- Install command: `NPM_CONFIG_REGISTRY=https://registry.npmjs.org/ npm install --include=dev --no-audit --no-fund`
- Build command: `npm run build`
- Output directory: `dist`
- Runtime configuration: only the environment variables required by an enabled integration

Vercel uses the public npm registry and reconciles the committed `package-lock.json` with the current `package.json` during installation. Bun remains available for local development and CI, but Vercel does not depend on a Bun lockfile version. Do not add authenticated package URLs, tokens, or local filesystem paths to `vercel.json`, `.npmrc`, source code, or GitHub Actions.

## Local verification

```bash
NPM_CONFIG_REGISTRY=https://registry.npmjs.org/ npm install --include=dev --no-audit --no-fund
bun run lint
bun run validate:seo
bun run validate:publication
bun run validate:deployment
bun run validate:research
bun run validate:contrast
npm run build
```

## Deployment checklist

1. Connect the public GitHub repository to Vercel.
2. Use the repository’s existing Vercel settings; do not add an authenticated registry override.
3. Configure only production secrets in Vercel’s project settings.
4. Confirm the deployment serves `/`, `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/openapi.json`, and the API health route.
5. Verify a preview and production build before promoting the deployment.

For local-only credentials, use an ignored user-level environment file or user-level npm configuration. Never commit them.
