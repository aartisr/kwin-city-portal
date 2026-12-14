#!/usr/bin/env node

import { readFile } from 'node:fs/promises';

const files = {
  vercel: await readFile(new URL('../vercel.json', import.meta.url), 'utf8'),
  packageJson: await readFile(new URL('../package.json', import.meta.url), 'utf8'),
  npmrc: await readFile(new URL('../.npmrc', import.meta.url), 'utf8'),
  guide: await readFile(new URL('../docs/Deployment.md', import.meta.url), 'utf8'),
};

const vercel = JSON.parse(files.vercel);
const packageJson = JSON.parse(files.packageJson);
const restrictedDeploymentMarkers = /(?:jfrog|artifactory|_authToken)/i;
const forbiddenFiles = Object.entries(files).filter(([, source]) => restrictedDeploymentMarkers.test(source)).map(([name]) => name);

if (vercel.installCommand !== 'NPM_CONFIG_REGISTRY=https://registry.npmjs.org/ npm install --include=dev --no-audit --no-fund') {
  throw new Error('Vercel must install with the public npm registry and reconcile the npm lockfile.');
}
if (vercel.buildCommand !== 'npm run build' || vercel.outputDirectory !== 'dist') {
  throw new Error('Vercel build/output settings are not the expected Vite configuration.');
}
const redirectSources = new Set((vercel.redirects ?? []).map(({ source }) => source));
for (const source of ['/about', '/data-insights', '/map', '/region-map', '/land-valuation', '/land-feasibility', '/news-intelligence', '/updates/:path*', '/satellite-tracker', '/open-graph-image']) {
  if (!redirectSources.has(source)) throw new Error(`Legacy route ${source} must have a permanent canonical redirect.`);
}
if (packageJson.private !== false || !packageJson.repository?.url?.includes('github.com/aartisr/kwin-city-portal')) {
  throw new Error('Package metadata must describe the public repository.');
}
if (forbiddenFiles.length) {
  throw new Error(`Restricted deployment references found in: ${forbiddenFiles.join(', ')}`);
}

console.log('Public Vercel deployment contract verified.');
