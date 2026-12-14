import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import { ThemeProvider } from './context/ThemeContext';
import { UserProvider } from './context/UserContext';
import './index.css';

// Built route documents include a semantic HTML fallback for crawlers that do
// not execute JavaScript. Remove it before React mounts so the application has
// one visible, route-owned heading rather than a duplicate fallback heading.
document.getElementById('crawlable-route-heading')?.remove();

// Automatically register and activate latest service worker version
if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      // Promptly activate new version
      updateSW(true);
    },
    onOfflineReady() {
      console.log('KWIN City PWA offline capability ready.');
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <UserProvider>
        <App />
      </UserProvider>
    </ThemeProvider>
  </StrictMode>,
);


