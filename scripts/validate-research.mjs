#!/usr/bin/env node

import { access, readFile } from 'node:fs/promises';

const requiredFiles = [
  'LICENSE',
  'CITATION.cff',
  'REPRODUCIBILITY.md',
  'RESEARCH_INTEGRITY.md',
  'docs/Peer-Review.md',
  'wiki/Research-Charter.md',
  'wiki/Evidence-Standard.md',
];

for (const file of requiredFiles) {
  await access(new URL(`../${file}`, import.meta.url));
}

const [readme, charter, integrity] = await Promise.all([
  readFile(new URL('../README.md', import.meta.url), 'utf8'),
  readFile(new URL('../wiki/Research-Charter.md', import.meta.url), 'utf8'),
  readFile(new URL('../RESEARCH_INTEGRITY.md', import.meta.url), 'utf8'),
]);

const requiredTerms = [
  ['README.md', readme, 'Evidence before narrative'],
  ['Research-Charter.md', charter, 'Corrections standard'],
  ['RESEARCH_INTEGRITY.md', integrity, 'AI and automation'],
];

const missing = requiredTerms
  .filter(([, source, term]) => !source.includes(term))
  .map(([file, , term]) => `${file}: ${term}`);

if (missing.length) throw new Error(`Research-governance coverage missing: ${missing.join('; ')}`);

console.log(`Research-grade governance verified across ${requiredFiles.length} required files.`);
