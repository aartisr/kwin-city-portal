#!/usr/bin/env node

import { readFile } from 'node:fs/promises';
 
const routes = JSON.parse(await readFile(new URL('../seo-routes.json', import.meta.url), 'utf8'));
const decode = (value) => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
const extract = (html, pattern, label, route) => {
  const match = html.match(pattern);
  if (!match) throw new Error(`${label} missing from generated route ${route}.`);
  return decode(match[1]);
};

const generated = await Promise.all(routes.map(async (route) => {
  const directory = route.path === '/' ? new URL('../dist/', import.meta.url) : new URL(`../dist${route.path}/`, import.meta.url);
  const html = await readFile(new URL('index.html', directory), 'utf8');
  return {
    route,
    title: extract(html, /<title>([^<]+)<\/title>/, 'title', route.path),
    description: extract(html, /<meta name="description" content="([^"]+)"/, 'description', route.path),
    canonical: extract(html, /<link rel="canonical" href="([^"]+)"/, 'canonical', route.path),
    h1: extract(html, /<section id="crawlable-route-heading"[^>]*>\s*<h1>([^<]+)<\/h1>/, 'crawlable h1', route.path),
  };
}));

const duplicate = (values) => [...new Set(values.filter((value, index) => values.indexOf(value) !== index))];
const duplicateTitles = duplicate(generated.map(({ title }) => title));
const duplicateDescriptions = duplicate(generated.map(({ description }) => description));
const invalid = generated.filter(({ route, title, description, canonical }) =>
  title !== route.title || description !== route.description || !canonical.endsWith(route.path === '/' ? '/' : route.path) || description.length < 150 || description.length > 160,
);
const invalidHeadings = generated.filter(({ route, h1 }) => h1 !== route.title);

if (duplicateTitles.length || duplicateDescriptions.length || invalid.length || invalidHeadings.length) {
  throw new Error(`Generated crawlable documents invalid: duplicate titles ${duplicateTitles.length}; duplicate descriptions ${duplicateDescriptions.length}; invalid metadata ${invalid.map(({ route }) => route.path).join(', ') || 'none'}; invalid h1 ${invalidHeadings.map(({ route }) => route.path).join(', ') || 'none'}.`);
}

console.log(`Generated crawlable metadata verified for ${generated.length} unique portal documents.`);
