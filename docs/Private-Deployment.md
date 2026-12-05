# Private Vercel deployment

Vercel and CI use the public npm registry. Private Artifactory access is a local-development option only and is not required or expected in the Vercel build environment.

## Local-only private registry setup

Configure the private registry in your user-level npm configuration or shell:

```text
registry=https://centraluhg.jfrog.io/artifactory/api/npm/tenant-compass-npm-vir/
always-auth=true
//centraluhg.jfrog.io/artifactory/api/npm/tenant-compass-npm-vir/:_authToken=<private Artifactory access token>
```

Use a read-only token scoped to package download access. Do not put the token in this repository, `vercel.json`, source code, or GitHub Actions logs.

## Verify before deployment

```bash
NPM_CONFIG_REGISTRY=https://centraluhg.jfrog.io/artifactory/api/npm/tenant-compass-npm-vir/ bun install --frozen-lockfile
bun run lint
bun run validate:seo
bun run validate:research
bun run build
```

Vercel uses the same Bun lockfile and install command, but resolves packages from public npm without private credentials. If local installation returns `401`, the private token is missing, expired, or lacks read access to the Artifactory virtual repository.
