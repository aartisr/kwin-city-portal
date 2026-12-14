#!/usr/bin/env node

import { readFile } from 'node:fs/promises';

const origin = 'https://kwin-city.com';
const routeMetadata = JSON.parse(await readFile(new URL('../seo-routes.json', import.meta.url), 'utf8'));
const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const routeComponentFiles = ['Hero.tsx', 'ContactView.tsx', 'DiscourseLab.tsx'];
const routeComponentSources = await Promise.all(
  routeComponentFiles.map((file) => readFile(new URL(`../src/components/${file}`, import.meta.url), 'utf8')),
);
const routes = routeMetadata;
const titles = new Map(routes.map(({ tab, title }) => [tab, title]));
const descriptions = new Map(routes.map(({ tab, description }) => [tab, description]));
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
const duplicateTitles = [...new Set(routes.map(({ title }) => title).filter((title, index, values) => values.indexOf(title) !== index))];
const duplicateDescriptions = [...new Set(routes.map(({ description }) => description).filter((description, index, values) => values.indexOf(description) !== index))];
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
if (invalidTitles.length || invalidDescriptions.length || duplicateTitles.length || duplicateDescriptions.length || !staticTitle || staticTitle.length >= 70) {
  throw new Error(`Title coverage error: titles ${invalidTitles.join(', ') || 'none'}; descriptions ${invalidDescriptions.join(', ') || 'none'}; duplicate titles ${duplicateTitles.length}; duplicate descriptions ${duplicateDescriptions.length}; static title (${staticTitle?.length ?? 'missing'}).`);
}
if (staticHeadingCount !== 1 || componentHeadingCount < 1) {
  throw new Error(`Heading coverage error: static fallback has ${staticHeadingCount} H1(s); route components have ${componentHeadingCount}.`);
}
if (missingDiscoveryResources.length || missingHtmlSignals.length) {
  throw new Error(`Discovery coverage error: sitemap ${missingDiscoveryResources.join(', ') || 'complete'}; HTML ${missingHtmlSignals.join(', ') || 'complete'}.`);
}

console.log(`Sitemap, title, and H1 coverage verified for ${routes.length} portal routes.`);
