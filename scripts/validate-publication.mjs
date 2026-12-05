#!/usr/bin/env node

import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = new URL('..', import.meta.url);
const docsDir = new URL('../docs/', import.meta.url);
const wikiDir = new URL('../kwin-city-portal.wiki/', import.meta.url);
const author = 'Aarti S Ravikumar';
const pages = (await readdir(docsDir)).filter((file) => file.endsWith('.html'));
const missingPageSignals = [];

for (const page of pages) {
  const source = await readFile(new URL(page, docsDir), 'utf8');
  for (const signal of ['<title>', 'name="description"', `name="author" content="${author}"`, 'rel="canonical"', 'application/ld+json', 'github.com/aartisr/kwin-city-portal', 'kwin-city.com']) {
    if (!source.includes(signal)) missingPageSignals.push(`${page}: ${signal}`);
  }
}

const wikiPages = (await readdir(wikiDir)).filter((file) => file.endsWith('.md'));
const missingWikiSignals = [];
for (const page of wikiPages) {
  const source = await readFile(new URL(page, wikiDir), 'utf8');
  for (const signal of [author, 'kwin-city.com', 'aartisr.github.io/kwin-city-portal', 'github.com/aartisr/kwin-city-portal']) {
    if (!source.includes(signal)) missingWikiSignals.push(`${page}: ${signal}`);
  }
}

const sitemap = await readFile(new URL('../docs/sitemap.xml', import.meta.url), 'utf8');
const sitemapPages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const expectedPages = pages.map((page) => `https://aartisr.github.io/kwin-city-portal/${page === 'index.html' ? '' : page}`);
const missingSitemapPages = expectedPages.filter((url) => !sitemapPages.includes(url));

if (missingPageSignals.length || missingWikiSignals.length || missingSitemapPages.length) {
  throw new Error([
    missingPageSignals.length ? `Pages: ${missingPageSignals.join(', ')}` : '',
    missingWikiSignals.length ? `Wiki: ${missingWikiSignals.join(', ')}` : '',
    missingSitemapPages.length ? `Sitemap: ${missingSitemapPages.join(', ')}` : '',
  ].filter(Boolean).join('; '));
}

console.log(`Publication quality verified for ${pages.length} GitHub Pages documents and ${wikiPages.length} Wiki pages.`);
