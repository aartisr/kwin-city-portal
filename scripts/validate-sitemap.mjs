#!/usr/bin/env node

import { readFile } from 'node:fs/promises';

const origin = 'https://kwin-city.com';
const routeSource = await readFile(new URL('../src/hooks/useKwinPortal.ts', import.meta.url), 'utf8');
const appSource = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8');
const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const routeComponentFiles = ['Hero.tsx', 'ContactView.tsx', 'DiscourseLab.tsx'];
const routeComponentSources = await Promise.all(
  routeComponentFiles.map((file) => readFile(new URL(`../src/components/${file}`, import.meta.url), 'utf8')),
);
const routeMap = routeSource.match(/const tabPaths:[\s\S]*?= \{([\s\S]*?)\n\};/)?.[1];
const titleMap = appSource.match(/const pageMetadata: Record<PortalTab, string> = \{([\s\S]*?)\n\};/)?.[1];
const descriptionMap = appSource.match(/const pageDescriptions: Record<PortalTab, string> = \{([\s\S]*?)\n\};/)?.[1];

if (!routeMap || !titleMap || !descriptionMap) throw new Error('Could not read the portal route, title map, or description map.');

const routes = [...routeMap.matchAll(/^\s*(\w+): '([^']+)',/gm)].map((match) => ({ tab: match[1], path: match[2] }));
const titles = new Map([...titleMap.matchAll(/^\s*(\w+): '([^']+)',?$/gm)].map((match) => [match[1], match[2]]));
const descriptions = new Map([...descriptionMap.matchAll(/^\s*(\w+): '([^']+)',?$/gm)].map((match) => [match[1], match[2]]));
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]));
const missing = routes.filter(({ path }) => !sitemapUrls.has(`${origin}${path}`)).map(({ path }) => path);
const invalidTitles = routes
  .map(({ tab }) => ({ tab, title: titles.get(tab) }))
  .filter(({ title }) => !title || title.length >= 70)
  .map(({ tab, title }) => `${tab} (${title?.length ?? 'missing'})`);
const invalidDescriptions = routes
  .map(({ tab }) => ({ tab, description: descriptions.get(tab) }))
  .filter(({ description }) => !description || description.length < 120)
  .map(({ tab, description }) => `${tab} (${description?.length ?? 'missing'})`);
const staticTitle = html.match(/<title>([^<]+)<\/title>/)?.[1];
const staticHeadingCount = (html.match(/<h1\b/g) ?? []).length;
const componentHeadingCount = routeComponentSources.reduce((count, source) => count + (source.match(/<h1\b/g) ?? []).length, 0);
const requiredDiscoveryResources = ['/llms.txt', '/llms-full.txt', '/openapi.json', '/ai.txt'];
const missingDiscoveryResources = requiredDiscoveryResources.filter((path) => !sitemapUrls.has(`${origin}${path}`));
const requiredHtmlSignals = ['application/ld+json', 'FAQPage', 'Aarti S Ravikumar', 'citation_author', 'og:image:width', 'rel="author"', 'rel="alternate" type="text/plain"', 'hreflang="en-IN"', 'name="bingbot"'];
const missingHtmlSignals = requiredHtmlSignals.filter((signal) => !html.includes(signal));

if (missing.length) {
  throw new Error(`Indexable route(s) missing from public/sitemap.xml: ${missing.join(', ')}`);
}
if (invalidTitles.length || invalidDescriptions.length || !staticTitle || staticTitle.length >= 70) {
  throw new Error(`Title coverage error: titles ${invalidTitles.join(', ') || 'none'}; descriptions ${invalidDescriptions.join(', ') || 'none'}; static title (${staticTitle?.length ?? 'missing'}).`);
}
if (staticHeadingCount !== 1 || componentHeadingCount < 1) {
  throw new Error(`Heading coverage error: static fallback has ${staticHeadingCount} H1(s); route components have ${componentHeadingCount}.`);
}
if (missingDiscoveryResources.length || missingHtmlSignals.length) {
  throw new Error(`Discovery coverage error: sitemap ${missingDiscoveryResources.join(', ') || 'complete'}; HTML ${missingHtmlSignals.join(', ') || 'complete'}.`);
}

console.log(`Sitemap, title, and H1 coverage verified for ${routes.length} portal routes.`);
