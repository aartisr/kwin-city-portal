#!/usr/bin/env node

import { readdir, readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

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

const [designSystem, modules, indexCss, themeContext, app] = await Promise.all([
  read('src/styles/design-system.css'),
  read('src/styles/modules.css'),
  read('src/index.css'),
  read('src/context/ThemeContext.tsx'),
  read('src/App.tsx'),
]);

const componentDirectory = new URL('src/components/', root);
const componentFiles = await listTsxFiles(componentDirectory);
const componentSources = await Promise.all(componentFiles.map(({ url }) => readFile(url, 'utf8')));

const failures = [];
const requireText = (condition, message) => {
  if (!condition) failures.push(message);
};

// The application has one canonical theme state model.
requireText(themeContext.includes("setAttribute('data-theme', theme)"), 'ThemeContext must set data-theme.');
requireText(themeContext.includes("setAttribute('data-contrast', highContrast ? 'high' : 'normal')"), 'ThemeContext must set data-contrast.');
requireText(themeContext.includes("setAttribute('data-font-size', fontSize)"), 'ThemeContext must set data-font-size.');
requireText(indexCss.includes('@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));'), 'Tailwind dark utilities must follow canonical data-theme state.');
requireText(indexCss.includes('@media (max-width: 640px)'), 'Mobile responsive contract is missing.');
requireText(indexCss.includes('min-height: 44px'), 'Mobile touch-target contract is missing.');
requireText(indexCss.includes('prefers-reduced-motion'), 'Reduced-motion contract is missing.');
requireText(indexCss.includes('overflow-x: clip'), 'Horizontal overflow guard is missing.');
requireText(designSystem.includes("html[data-theme='academic']"), 'Academic token scope is missing.');
requireText(designSystem.includes("html[data-theme='paper']"), 'Paper token scope is missing.');
requireText(designSystem.includes("html[data-theme='dark']"), 'Dark token scope is missing.');
requireText(designSystem.includes("html[data-contrast='high']"), 'High-contrast token scope is missing.');
requireText(!/html\.theme-|html\.high-contrast/.test(`${designSystem}\n${modules}`), 'Legacy html.theme-* selectors must not be theme sources.');
requireText(!/--(?:bg|ink)-(?:canvas|card|heading|body|muted)/.test(`${designSystem}\n${modules}`), 'Legacy duplicated theme aliases remain.');
requireText(modules.includes('--color-surface: var(--color-inverse-surface)'), 'Inverse modules must establish a controlled semantic surface scope.');
requireText(modules.includes('--color-text-muted: var(--color-inverse-muted)'), 'Inverse modules must establish a controlled muted-text scope.');

// Shared contracts must exist before a feature can use them.
const contracts = [
  '.theme-surface', '.theme-heading', '.theme-text', '.theme-text-muted', '.theme-border',
  '.theme-choice-active', '.theme-choice-inactive', '.theme-inverse-module', '.theme-inverse-card',
  '.theme-inverse-control', '.theme-inverse-choice-active', '.theme-inverse-choice-inactive', '.theme-focusable',
  '.ui-button', '.ui-card', '.ui-modal__panel', '.ui-badge', '.feasibility-module',
];
for (const contract of contracts) requireText(modules.includes(contract), `Missing shared contract: ${contract}`);

// Every routed page must remain represented in the application and source tree.
const routes = [
  ['overview', 'OverviewDashboard'], ['spatial', 'SpatialExplorer'], ['valuation', 'ValuationIndex'],
  ['feasibility', 'LandFeasibilityCalculator'], ['regulatory', 'RegulatoryNavigator'],
  ['insights', 'DataInsightsHub'], ['risks', 'RiskCheckEngine'], ['opportunities', 'OpportunityExchange'],
  ['news', 'NewsIntelligence'], ['social', 'SocialTrendStudio'], ['satellite', 'SatelliteTracker'],
  ['evidence', 'EvidenceVault'], ['contact', 'ContactView'], ['discourse', 'DiscourseLab'],
];
for (const [route, component] of routes) {
  requireText(app.includes(`activeTab === '${route}'`), `Route is not rendered: ${route}`);
  requireText(componentFiles.some(({ path }) => path === `${component}.tsx`), `Route component is missing: ${component}`);
}

// Raw dark surfaces paired with semantic theme text are the recurring regression.
// Intentional inverse surfaces must opt into an explicit inverse contract.
const classAttributePattern = /className=(?:"([^"]*)"|\{`([^`]*)`\})/g;
const mixedSurfacePattern = /(?:bg-slate-950|dark:bg-slate-950)[^\n"`]*theme-(?:text|heading|text-muted)|theme-(?:text|heading|text-muted)[^\n"`]*(?:bg-slate-950|dark:bg-slate-950)/;
for (const [index, fileSource] of componentSources.entries()) {
  for (const match of fileSource.matchAll(classAttributePattern)) {
    const classes = match[1] ?? match[2] ?? '';
    if (mixedSurfacePattern.test(classes) && !/(theme-inverse-(?:module|card|panel)|feasibility-module)/.test(classes)) {
      failures.push(`${componentFiles[index].path} has an uncontracted dark surface with semantic theme text: ${classes}`);
    }
  }
}

// Theme contracts should not be silently bypassed by old broad global rewrites.
const forbiddenGlobalRewrites = [
  ':not(button):not(a):is(',
  'hover:bg-slate-900',
  'text-teal-200',
];
for (const pattern of forbiddenGlobalRewrites) requireText(!designSystem.includes(pattern), `Forbidden broad rewrite remains: ${pattern}`);

if (failures.length) {
  throw new Error(failures.map((failure) => `- ${failure}`).join('\n'));
}

console.log(`Theme architecture verified: ${routes.length} routes, ${contracts.length} shared contracts, canonical root state, and no uncontracted mixed surfaces.`);
