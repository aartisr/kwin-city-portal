#!/usr/bin/env node

import { readFile } from 'node:fs/promises';

const designSystem = await readFile(new URL('../src/styles/design-system.css', import.meta.url), 'utf8');
const requiredTokens = [
  '--color-surface',
  '--color-text',
  '--color-text-muted',
  '--color-inverse-surface',
  '--color-inverse-text',
  '--color-focus',
];
const requiredThemes = ['data-theme', 'theme-academic', 'theme-paper', 'theme-dark', 'high-contrast'];
const missingTokens = requiredTokens.filter((token) => !designSystem.includes(token));
const missingThemes = requiredThemes.filter((theme) => !designSystem.includes(theme));
const requiredPatterns = [
  'contrast-band',
  'site-tools-menu',
  'hover:bg-slate-900',
  'text-teal-200',
  'bg-slate-950',
];
const missingPatterns = requiredPatterns.filter((pattern) => !designSystem.includes(pattern));

if (missingTokens.length || missingThemes.length || missingPatterns.length) {
  throw new Error([
    missingTokens.length ? `tokens: ${missingTokens.join(', ')}` : '',
    missingThemes.length ? `themes: ${missingThemes.join(', ')}` : '',
    missingPatterns.length ? `patterns: ${missingPatterns.join(', ')}` : '',
  ].filter(Boolean).join('; '));
}

console.log('Central contrast token, theme, hover, and surface regressions verified.');
