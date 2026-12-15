import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => {
  const routeMetadata = JSON.parse(readFileSync(path.resolve(__dirname, 'seo-routes.json'), 'utf8')) as Array<{ path: string; title: string; description: string }>;
  const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const routeHeading = (route: { title: string; description: string }) => `
    <section id="crawlable-route-heading" aria-label="Page summary">
      <h1>${escapeHtml(route.title)}</h1>
      <p>${escapeHtml(route.description)}</p>
    </section>`;
  const createRouteDocuments = () => {
    const distDir = path.resolve(__dirname, 'dist');
    const template = readFileSync(path.join(distDir, 'index.html'), 'utf8');
    for (const route of routeMetadata) {
      const canonical = `https://kwin-city.com${route.path === '/' ? '/' : route.path}`;
      const routeHtml = template
        .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(route.title)}</title>`)
        .replace(/(<meta name="title" content=")[^"]*(")/, `$1${escapeHtml(route.title)}$2`)
        .replace(/(<meta name="description" content=")[^"]*(")/, `$1${escapeHtml(route.description)}$2`)
        .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`)
        .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${escapeHtml(route.title)}$2`)
        .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${escapeHtml(route.description)}$2`)
        .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`)
        .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${escapeHtml(route.title)}$2`)
        .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${escapeHtml(route.description)}$2`)
        .replace('<div id="root"></div>', `${routeHeading(route)}<div id="root"></div>`)
        .replace('</head>', `<script id="route-schema" type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: route.title, description: route.description, url: canonical, isAccessibleForFree: true })}</script></head>`);
      const outputDir = route.path === '/' ? distDir : path.join(distDir, route.path.slice(1));
      mkdirSync(outputDir, { recursive: true });
      writeFileSync(path.join(outputDir, 'index.html'), routeHtml);
    }
  };
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
      // Do not replace an active page while a user is working in a dialog or
      // form. New builds become active on the next normal navigation/reload.
      registerType: 'prompt',
        includeAssets: [
          'favicon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
          'robots.txt',
          'sitemap.xml',
          'ai.txt',
        ],
        manifest: {
          id: '/',
          name: 'KWIN City Research & Spatial Analytics Portal',
          short_name: 'KWIN City',
          description: 'Independent research, spatial analytics, cadastral boundaries, and valuation intelligence portal for KWIN City, Bengaluru.',
          theme_color: '#030712',
          background_color: '#030712',
          display: 'standalone',
          orientation: 'any',
          start_url: '/',
          scope: '/',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 6 * 1024 * 1024,
          cleanupOutdatedCaches: true,
          skipWaiting: false,
          clientsClaim: false,
          globPatterns: ['**/*.{js,css,html,ico,png,svg,json,woff,woff2}'],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api/],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365, // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: false,
        },
      }),
      { name: 'generate-crawlable-route-documents', closeBundle: createRouteDocuments },
    ],
    optimizeDeps: {
      include: ['react-is', 'recharts'],
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
