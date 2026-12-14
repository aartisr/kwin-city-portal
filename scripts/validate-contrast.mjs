#!/usr/bin/env node

import { readdir, readFile } from 'node:fs/promises';

const listTsxFiles = async (directory, relativeDirectory = '') => {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const relativePath = relativeDirectory ? `${relativeDirectory}/${entry.name}` : entry.name;
    if (entry.isDirectory()) files.push(...await listTsxFiles(new URL(`${entry.name}/`, directory), relativePath));
    if (entry.isFile() && entry.name.endsWith('.tsx')) files.push({ path: relativePath, url: new URL(entry.name, directory) });
  }
  return files;
};

const designSystem = await readFile(new URL('../src/styles/design-system.css', import.meta.url), 'utf8');
const modules = await readFile(new URL('../src/styles/modules.css', import.meta.url), 'utf8');
const styleSources = `${designSystem}\n${modules}`;
const componentDirectory = new URL('../src/components/', import.meta.url);
const componentFiles = await listTsxFiles(componentDirectory);
const componentSources = await Promise.all(componentFiles.map(({ url }) => readFile(url, 'utf8')));
const requiredTokens = [
  '--color-surface',
  '--color-text',
  '--color-text-muted',
  '--color-inverse-surface',
  '--color-inverse-text',
  '--color-focus',
];
const requiredThemes = ["data-theme='academic'", "data-theme='paper'", "data-theme='dark'", "data-contrast='high'"];
const missingTokens = requiredTokens.filter((token) => !designSystem.includes(token));
const missingThemes = requiredThemes.filter((theme) => !designSystem.includes(theme));
const requiredPatterns = [
  'contrast-band',
  'site-tools-menu',
  'theme-choice-active',
  'theme-inverse-panel',
  'theme-inverse-card',
  'theme-inverse-control',
  'theme-inverse-choice-active',
  'theme-inverse-choice-inactive',
  'feasibility-module',
  'theme-hero',
  'theme-hero__description',
  'theme-inverse-module',
  'module-context-banner',
  '--color-control-selected-bg',
];
const missingPatterns = requiredPatterns.filter((pattern) => !styleSources.includes(pattern));

const removedGlobalRewrites = [
  ':not(button):not(a):not([data-force-dark]):is(',
  'hover:bg-slate-900',
  'text-teal-200',
].filter((pattern) => designSystem.includes(pattern));

const luminance = (hex) => {
  const value = hex.replace('#', '');
  const channels = value.length === 3
    ? value.split('').map((channel) => parseInt(`${channel}${channel}`, 16) / 255)
    : [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16) / 255);
  const linear = channels.map((channel) => (channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4));
  return (0.2126 * linear[0]) + (0.7152 * linear[1]) + (0.0722 * linear[2]);
};

const contrastRatio = (foreground, background) => {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
};

const contrastChecks = [
  ['paper heading', '#020617', '#ffffff', 7],
  ['paper body', '#0f172a', '#ffffff', 7],
  ['paper muted', '#334155', '#ffffff', 4.5],
  ['dark heading', '#f8fafc', '#0f172a', 7],
  ['dark body', '#e2e8f0', '#0f172a', 7],
  ['dark muted', '#94a3b8', '#0f172a', 4.5],
  ['inverse body', '#e6f4f1', '#07111f', 7],
  ['inverse muted', '#b6c8d1', '#07111f', 4.5],
  ['hero title', '#f8fafc', '#07111f', 7],
  ['hero description', '#e6f4f1', '#07111f', 7],
  ['selected light', '#065f46', '#d1fae5', 4.5],
  ['selected dark', '#d1fae5', '#123d38', 4.5],
  ['action light', '#065f46', '#d1fae5', 4.5],
  ['action dark', '#d1fae5', '#123d38', 4.5],
  ['high contrast inverse', '#ffffff', '#000000', 7],
];
const failedContrast = contrastChecks
  .map(([name, foreground, background, minimum]) => ({ name, ratio: contrastRatio(foreground, background), minimum }))
  .filter(({ ratio, minimum }) => ratio < minimum);

const mixedSurfacePattern = /className=["`][^"`]*(?:bg-slate-950|dark:bg-slate-950)[^"`]*theme-(?:text|heading|text-muted)[^"`]*["`]/;
const mixedSurfaceFiles = componentFiles.filter(({ path }, index) => mixedSurfacePattern.test(componentSources[index])).map(({ path }) => path);

if (missingTokens.length || missingThemes.length || missingPatterns.length || removedGlobalRewrites.length || failedContrast.length || mixedSurfaceFiles.length) {
  throw new Error([
    missingTokens.length ? `tokens: ${missingTokens.join(', ')}` : '',
    missingThemes.length ? `themes: ${missingThemes.join(', ')}` : '',
    missingPatterns.length ? `patterns: ${missingPatterns.join(', ')}` : '',
    removedGlobalRewrites.length ? `legacy global rewrites: ${removedGlobalRewrites.join(', ')}` : '',
    failedContrast.length ? `contrast: ${failedContrast.map(({ name, ratio, minimum }) => `${name} ${ratio.toFixed(2)}:1 < ${minimum}:1`).join(', ')}` : '',
    mixedSurfaceFiles.length ? `mixed raw inverse surfaces: ${mixedSurfaceFiles.join(', ')}` : '',
  ].filter(Boolean).join('; '));
}

console.log(`Central contrast token, theme, hover, surface, and ${contrastChecks.length} WCAG contrast regressions verified.`);
