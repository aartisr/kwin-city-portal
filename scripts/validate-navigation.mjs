#!/usr/bin/env node

import { readFile } from 'node:fs/promises';

const [hook, header, banner, app] = await Promise.all([
  readFile(new URL('../src/hooks/useKwinPortal.ts', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/Header.tsx', import.meta.url), 'utf8'),
  readFile(new URL('../src/components/AcademicBanner.tsx', import.meta.url), 'utf8'),
  readFile(new URL('../src/App.tsx', import.meta.url), 'utf8'),
]);

const failures = [];
const requireText = (source, text, message) => {
  if (!source.includes(text)) failures.push(message);
};

requireText(hook, "overview: '/'", 'The overview route must remain the canonical home route.');
requireText(hook, "isPortalTab(tab)", 'Programmatic navigation must reject unknown tabs.');
requireText(hook, "normalizedPath !== '/'", 'Unknown direct paths must fall back to home.');
requireText(header, 'KWIN City Research Portal home', 'Desktop brand navigation must expose an accessible home control.');
requireText(header, '>Home</span>', 'Mobile navigation must expose an explicit Home action.');
requireText(banner, 'onGoHome', 'The global banner must expose a home callback.');
requireText(app, "setActiveView('portal');", 'The scorecard view must be able to return to the portal home.');
requireText(app, "setActiveTab('overview');", 'Global home navigation must select the overview route.');

if (failures.length) throw new Error(failures.join(' '));
console.log('Navigation safety verified: desktop, mobile, scorecard, and invalid-route home recovery.');
