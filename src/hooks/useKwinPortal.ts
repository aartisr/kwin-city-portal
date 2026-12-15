import { useState, useCallback, useEffect } from 'react';

export type PortalTab = 
  | 'overview' 
  | 'spatial' 
  | 'valuation' 
  | 'feasibility'
  | 'regulatory' 
  | 'insights' 
  | 'risks' 
  | 'opportunities' 
  | 'news' 
  | 'social' 
  | 'satellite' 
  | 'evidence' 
  | 'contact'
  | 'discourse';

const tabPaths: Record<PortalTab, string> = {
  overview: '/',
  spatial: '/spatial',
  valuation: '/valuation',
  feasibility: '/feasibility',
  regulatory: '/regulatory',
  insights: '/insights',
  risks: '/risks',
  opportunities: '/opportunities',
  news: '/news',
  social: '/social',
  satellite: '/satellite',
  evidence: '/evidence',
  contact: '/contact',
  discourse: '/discourse',
};

const pathTabs = Object.entries(tabPaths).reduce<Record<string, PortalTab>>((paths, [tab, path]) => {
  paths[path] = tab as PortalTab;
  return paths;
}, {});

function tabFromLocation(): PortalTab | undefined {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  return pathTabs[path];
}

function isPortalTab(value: string): value is PortalTab {
  return Object.prototype.hasOwnProperty.call(tabPaths, value);
}

// iOS Safari can ignore a smooth window scroll when a lazy-loaded route is
// replacing the current view. Reset all possible document scroll containers
// immediately and once after paint so navigation always starts at the top.
function scrollPortalToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;

  window.requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  });
}

export function useKwinPortal(initialTab: PortalTab = 'overview') {
  const [activeTab, setActiveTabState] = useState<PortalTab>(() => {
    const pathTab = tabFromLocation();
    if (pathTab) return pathTab;
    const normalizedPath = window.location.pathname.replace(/\/$/, '') || '/';
    if (normalizedPath !== '/') return initialTab;
    const saved = localStorage.getItem('kwin_active_tab');
    if (saved === 'evaluation' || !saved) return initialTab;
    return isPortalTab(saved) ? saved : initialTab;
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Prevent the browser from restoring the previous document position while
  // this app is switching its in-place portal routes.
  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => {
      window.history.scrollRestoration = previousRestoration;
    };
  }, []);

  const setActiveTab = useCallback((tab: PortalTab | string) => {
    const validTab: PortalTab = tab === 'evaluation' || !isPortalTab(tab) ? 'overview' : tab;
    setActiveTabState(validTab);
    localStorage.setItem('kwin_active_tab', validTab);
    const nextPath = tabPaths[validTab];
    if (nextPath && window.location.pathname !== nextPath) {
      window.history.pushState({ tab: validTab }, '', nextPath);
    }
    scrollPortalToTop();
  }, []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  // Keyboard shortcut listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const pathTab = tabFromLocation();
      if (pathTab) {
        setActiveTabState(pathTab);
        localStorage.setItem('kwin_active_tab', pathTab);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    scrollPortalToTop();
  }, [activeTab]);

  return {
    activeTab,
    setActiveTab,
    isSearchOpen,
    openSearch,
    closeSearch,
  };
}
