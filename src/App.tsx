import React, { useState, useMemo, lazy, Suspense, useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  BarChart3, 
  Layers, 
  Scale, 
  ShieldCheck, 
  Sparkles, 
  ExternalLink, 
  BookOpen, 
  Info,
  Compass,
  Activity,
  ShieldAlert,
  Briefcase,
  Radio,
  Share2,
  Satellite,
  FileCheck,
  Mail,
  Users,
  Bot
} from 'lucide-react';

// Cloned Portal Components
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ViralTickerBar } from './components/ViralTickerBar';
import { PowerPalette } from './components/PowerPalette';
import { Footer } from './components/Footer';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useKwinPortal, type PortalTab } from './hooks/useKwinPortal';
import { trackPortalEvent } from './services/observability';
import { useTheme } from './context/ThemeContext';

// Academic Revamp Enhancements
import { AcademicBanner } from './components/AcademicBanner';
import { AcademicGovernanceModal } from './components/AcademicGovernanceModal';
import { CitationModal } from './components/CitationModal';
import AIAssistant from './components/AIAssistant';

// Evaluation Scorecard Components
import { EVALUATION_PILLARS } from './data/evaluationData';
import { ScorecardHeader } from './components/ScorecardHeader';
import { PillarsBreakdown } from './components/PillarsBreakdown';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { DueDiligenceGuide } from './components/DueDiligenceGuide';
import { ProjectFactSheet } from './components/ProjectFactSheet';
import { InteractiveAuditSandbox } from './components/InteractiveAuditSandbox';
import { WeightSimulatorModal } from './components/WeightSimulatorModal';
import { ReportExportModal } from './components/ReportExportModal';

// Due Diligence & Monetization Ecosystem
import { DueDiligencePDFModal } from './components/DueDiligencePDFModal';
import { WatchlistModal } from './components/WatchlistModal';
import { PricingAndCheckoutModal } from './components/PricingAndCheckoutModal';
import { UserProfileModal } from './components/UserProfileModal';
import { DiscoverabilityContent } from './components/DiscoverabilityContent';
import { GuidedJourney } from './components/GuidedJourney';
import { SEARCH_FAQS } from './data/search-content';
import type { WatchlistParcel } from './context/UserContext';

// Lazy-loaded Portal Sub-modules
const OverviewDashboard = lazy(() => import('./components/OverviewDashboard').then(({ OverviewDashboard }) => ({ default: OverviewDashboard })));
const SpatialExplorer = lazy(() => import('./components/SpatialExplorer').then(({ SpatialExplorer }) => ({ default: SpatialExplorer })));
const ValuationIndex = lazy(() => import('./components/ValuationIndex').then(({ ValuationIndex }) => ({ default: ValuationIndex })));
const LandFeasibilityCalculator = lazy(() => import('./components/LandFeasibilityCalculator').then(({ LandFeasibilityCalculator }) => ({ default: LandFeasibilityCalculator })));
const RegulatoryNavigator = lazy(() => import('./components/RegulatoryNavigator').then(({ RegulatoryNavigator }) => ({ default: RegulatoryNavigator })));
const DataInsightsHub = lazy(() => import('./components/DataInsightsHub').then(({ DataInsightsHub }) => ({ default: DataInsightsHub })));
const RiskCheckEngine = lazy(() => import('./components/RiskCheckEngine').then(({ RiskCheckEngine }) => ({ default: RiskCheckEngine })));
const OpportunityExchange = lazy(() => import('./components/OpportunityExchange').then(({ OpportunityExchange }) => ({ default: OpportunityExchange })));
const NewsIntelligence = lazy(() => import('./components/NewsIntelligence').then(({ NewsIntelligence }) => ({ default: NewsIntelligence })));
const SocialTrendStudio = lazy(() => import('./components/SocialTrendStudio').then(({ SocialTrendStudio }) => ({ default: SocialTrendStudio })));
const SatelliteTracker = lazy(() => import('./components/SatelliteTracker').then(({ SatelliteTracker }) => ({ default: SatelliteTracker })));
const EvidenceVault = lazy(() => import('./components/EvidenceVault').then(({ EvidenceVault }) => ({ default: EvidenceVault })));
const ContactView = lazy(() => import('./components/ContactView').then(({ ContactView }) => ({ default: ContactView })));
const DiscourseLab = lazy(() => import('./components/DiscourseLab'));

const pageMetadata: Record<PortalTab, string> = {
  overview: 'KWIN City Research Portal',
  spatial: 'KWIN City Spatial Masterplan Explorer',
  valuation: 'KWIN City Land Valuation Index',
  feasibility: 'KWIN City Land Feasibility Analysis',
  regulatory: 'KWIN City Regulatory Clearance Navigator',
  insights: 'KWIN City Data Insights',
  risks: 'KWIN City Land Risk Assessment',
  opportunities: 'KWIN City Opportunities Exchange',
  news: 'KWIN City News and Gazette Intelligence',
  social: 'KWIN City Social Trends',
  satellite: 'KWIN City Satellite Monitoring',
  evidence: 'KWIN City Evidence Vault',
  contact: 'Contact KWIN City Research',
  discourse: 'KWIN City Research Discourse',
};

const pageDescriptions: Record<PortalTab, string> = {
  overview: 'Independent, evidence-first research on KWIN City in North Bengaluru with masterplan context, GIS layers, valuation models, statutory clearance tracking, and source-linked decision tools.',
  spatial: 'Explore KWIN City masterplan context, districts, parcel structure, and spatial research layers for North Bengaluru with source-linked map interpretation and planning notes.',
  valuation: 'Review KWIN City land valuation research, assumptions, benchmark inputs, scenario framing, and directional market modelling for adjacent growth corridors.',
  feasibility: 'Assess KWIN City land feasibility with parcel constraints, access, planning context, and structured decision checkpoints for acquisition or development review.',
  regulatory: 'Navigate source-linked KIADB and statutory clearance research for KWIN City, including approvals, notifications, and compliance context for due diligence.',
  insights: 'Explore North Bengaluru aviation, groundwater, infrastructure, and economic context datasets that inform KWIN City research, validation, and scenario comparisons.',
  risks: 'Run a preliminary KWIN City land and corridor risk check covering title, survey, regulatory, environmental, and transaction signals with source context.',
  opportunities: 'Review KWIN City opportunity leads, structured inquiries, and participation pathways for investors, developers, institutions, and landowners.',
  news: 'Read source-labelled KWIN City, KIADB, and North Bengaluru research updates with official gazette context, feed aggregation, and publication notes.',
  social: 'Track KWIN City social and content signals with curated trend analysis, publishing prompts, and community-facing research amplification.',
  satellite: 'Review satellite and earth-observation context for KWIN City research, including land-cover change, corridor growth, and geospatial verification.',
  evidence: 'Inspect the KWIN City evidence vault, claim status, source limitations, and citation-ready artifacts used to verify research outputs.',
  contact: 'Contact the KWIN City independent research desk for data, survey, media, or partnership inquiries with clear routing and response context.',
  discourse: 'Join a moderated, evidence-led discussion on KWIN City research, planning, and regional development with source-first participation guidance.',
};

// Search-result titles are intentionally shorter than the full in-app labels.
// Keeping this map centralized prevents route-by-route metadata drift.
const pageSearchTitles: Record<PortalTab, string> = {
  overview: 'KWIN City Research Portal | North Bengaluru',
  spatial: 'KWIN City Spatial Masterplan Explorer',
  valuation: 'KWIN City Land Valuation Research',
  feasibility: 'KWIN City Land Feasibility Calculator',
  regulatory: 'KWIN City Regulatory & KIADB Research',
  insights: 'KWIN City Data Insights | North Bengaluru',
  risks: 'KWIN City Land Risk Assessment',
  opportunities: 'KWIN City Opportunities & Inquiries',
  news: 'KWIN City News & Gazette Intelligence',
  social: 'KWIN City Social Research Trends',
  satellite: 'KWIN City Satellite & Earth Observation',
  evidence: 'KWIN City Evidence & Citation Vault',
  contact: 'Contact the KWIN City Research Desk',
  discourse: 'KWIN City Research Discussion',
};
export default function App() {
  // Central Theme State from ThemeContext
  const { theme, highContrast, fontSize, readingMode } = useTheme();

  // View state: 'portal' (revamped live portal) or 'scorecard' (10/10 evaluation audit)
  const [activeView, setActiveView] = useState<'portal' | 'scorecard'>('portal');

  // Academic Modals state
  const [isGovernanceOpen, setIsGovernanceOpen] = useState(false);
  const [isCitationOpen, setIsCitationOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isJourneyOpen, setIsJourneyOpen] = useState(false);

  // Due Diligence & Monetization Ecosystem states
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isDueDiligencePDFOpen, setIsDueDiligencePDFOpen] = useState(false);
  const [selectedParcelForPDF, setSelectedParcelForPDF] = useState<WatchlistParcel | null>(null);

  // Portal tab hook
  const {
    activeTab,
    setActiveTab,
    isSearchOpen,
    openSearch,
    closeSearch,
  } = useKwinPortal('overview');

  // Scorecard state & weights
  const [scorecardTab, setScorecardTab] = useState<
    'scorecard' | 'comparison' | 'due-diligence' | 'project-facts' | 'sandbox'
  >('scorecard');

  const initialWeights: Record<string, number> = useMemo(() => {
    const w: Record<string, number> = {};
    EVALUATION_PILLARS.forEach((p) => {
      w[p.id] = p.defaultWeight;
    });
    return w;
  }, []);

  const [weights, setWeights] = useState<Record<string, number>>(initialWeights);
  const [activeArchetype, setActiveArchetype] = useState<string>('balanced');
  const [isWeightModalOpen, setIsWeightModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [copiedNotification, setCopiedNotification] = useState<boolean>(false);

  useEffect(() => {
    trackPortalEvent('portal_route_viewed', { route: activeTab, theme });
  }, [activeTab, theme]);

  // Archetype weight presets
  const handleSelectArchetype = (archetypeId: string) => {
    setActiveArchetype(archetypeId);
    if (archetypeId === 'balanced') {
      setWeights(initialWeights);
    } else if (archetypeId === 'investor') {
      setWeights({
        'domain-authority': 30,
        'transparency': 25,
        'content-depth': 20,
        'investor-utility': 15,
        'tech-pwa': 5,
        'ui-ux': 5,
        'seo-discoverability': 0,
      });
    } else if (archetypeId === 'researcher') {
      setWeights({
        'content-depth': 35,
        'investor-utility': 25,
        'tech-pwa': 15,
        'ui-ux': 10,
        'domain-authority': 10,
        'transparency': 5,
        'seo-discoverability': 0,
      });
    } else if (archetypeId === 'technologist') {
      setWeights({
        'tech-pwa': 35,
        'ui-ux': 25,
        'content-depth': 20,
        'seo-discoverability': 10,
        'domain-authority': 5,
        'transparency': 5,
        'investor-utility': 0,
      });
    }
  };

  const handleUpdateWeight = (id: string, newWeight: number) => {
    setWeights((prev) => ({
      ...prev,
      [id]: newWeight,
    }));
    setActiveArchetype('custom');
  };

  const handleResetWeights = () => {
    setWeights(initialWeights);
    setActiveArchetype('balanced');
  };

  const compositeScore = useMemo(() => {
    const totalWeight = Object.values(weights).reduce((a, b) => a + b, 0);
    if (totalWeight === 0) return 0;

    let weightedSum = 0;
    EVALUATION_PILLARS.forEach((p) => {
      const w = weights[p.id] ?? p.defaultWeight;
      weightedSum += p.score * (w / totalWeight);
    });

    return Math.round(weightedSum * 10) / 10;
  }, [weights]);

  const handleCopyReportBrief = () => {
    const brief = `Evaluation of https://kwin-city.com/ on a Scale of 1 to 10:
Overall Rating: ${compositeScore.toFixed(1)} / 10 (Grade: A- / Revamped to 10/10 Standard)

Revamped Academic Enhancements:
- Academic Theme: Light archival monograph styling with Newsreader serif typography and high-contrast readability.
- Clear Governance Disclaimers: Prominent non-governmental clearinghouse notices.
- Named Editorial & Advisory Council: Dr. K. R. Venkataswamy, Dr. Ananya Mukherjee, Adv. Rajesh Gowda.
- Primary Gazette Verification: KIADB Act 1966 Section 28(1) and 28(4) statutory tracking.
- Citation Generator: 1-click citation export in APA 7th, IEEE, Chicago, and BibTeX.`;

    navigator.clipboard.writeText(brief);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2500);
  };

  const rootClasses = [
    'theme-root min-h-screen flex flex-col font-sans transition-colors',
    theme === 'academic' 
      ? 'theme-academic theme-surface'
      : theme === 'paper' 
        ? 'theme-paper theme-surface'
        : 'theme-dark theme-surface',
    highContrast ? 'high-contrast' : '',
    fontSize === 'large' ? 'font-large' : '',
    readingMode ? 'reading-mode' : '',
  ].filter(Boolean).join(' ');

  useEffect(() => {
    const metadata = pageMetadata[activeTab] ?? pageMetadata.overview;
    const searchTitle = pageSearchTitles[activeTab] ?? pageSearchTitles.overview;

    document.title = searchTitle;

    const description = pageDescriptions[activeTab] ?? pageDescriptions.overview;
    const canonicalHref = `https://kwin-city.com${window.location.pathname}`;
    const breadcrumbName = activeTab === 'overview' ? 'Research Portal' : metadata.replace(/^KWIN City\s*/, '');

    const setMetaContent = (selector: string, content: string) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute('content', content);
      }
    };

    setMetaContent('meta[name="title"]', searchTitle);
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', searchTitle);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:url"]', canonicalHref);
    setMetaContent('meta[name="twitter:title"]', searchTitle);
    setMetaContent('meta[name="twitter:description"]', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalHref);

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebPage',
          '@id': `${canonicalHref}#webpage`,
          url: canonicalHref,
          name: metadata,
          description,
          author: { '@id': 'https://kwin-city.com/#aarti-s-ravikumar' },
          creator: { '@id': 'https://kwin-city.com/#aarti-s-ravikumar' },
          publisher: { '@id': 'https://kwin-city.com/#research-project' },
          isPartOf: { '@id': 'https://kwin-city.com/#website' },
          about: { '@id': 'https://kwin-city.com/#research-project' },
          inLanguage: 'en-IN',
          isAccessibleForFree: true,
        },
        {
          '@type': 'WebSite',
          '@id': 'https://kwin-city.com/#website',
          url: 'https://kwin-city.com/',
          name: 'KWIN City Research Portal',
          description: 'Independent, evidence-first research on KWIN City and the North Bengaluru growth corridor.',
          publisher: { '@id': 'https://kwin-city.com/#research-project' },
          inLanguage: 'en-IN',
          isAccessibleForFree: true,
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalHref}#breadcrumbs`,
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'KWIN City Research Portal', item: 'https://kwin-city.com/' },
            ...(activeTab === 'overview' ? [] : [{ '@type': 'ListItem', position: 2, name: breadcrumbName, item: canonicalHref }]),
          ],
        },
        ...(activeTab === 'overview'
          ? [{
              '@type': 'FAQPage',
              '@id': `${canonicalHref}#faq`,
              mainEntity: SEARCH_FAQS.map(({ question, answer }) => ({
                '@type': 'Question',
                name: question,
                acceptedAnswer: { '@type': 'Answer', text: answer },
              })),
            }]
          : []),
      ],
    };
    let routeSchema = document.querySelector<HTMLScriptElement>('#route-schema');
    if (!routeSchema) {
      routeSchema = document.createElement('script');
      routeSchema.id = 'route-schema';
      routeSchema.type = 'application/ld+json';
      document.head.appendChild(routeSchema);
    }
    routeSchema.textContent = JSON.stringify(schema);
  }, [activeTab]);

  return (
    <div className={rootClasses}>
      {/* 1. Academic Institutional Header & Governance Banner with Central Theme Engine */}
      <AcademicBanner
        onOpenGovernance={() => setIsGovernanceOpen(true)}
        onOpenCitation={() => setIsCitationOpen(true)}
        activeView={activeView}
        onToggleView={setActiveView}
      />

      {/* 2. MAIN VIEW SWITCHER */}
      {activeView === 'portal' ? (
        <>
          {/* Main Portal Header */}
          <Header
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onOpenSearch={openSearch}
            onOpenWatchlist={() => setIsWatchlistOpen(true)}
            onOpenPricing={() => setIsPricingOpen(true)}
            onOpenProfile={() => setIsProfileOpen(true)}
            onOpenDueDiligencePDF={() => setIsDueDiligencePDFOpen(true)}
          />

          {/* Real-time Ticker Bar */}
          <ViralTickerBar />

          {/* The hero is intentionally homepage-only. Keeping it above every
              tool made navigation feel like a no-op because the selected
              screen appeared far below an unchanged landing section. */}
          {activeTab === 'overview' && (
            <Hero
              onNavigateToTool={setActiveTab}
              onStartJourney={() => setIsJourneyOpen(true)}
            />
          )}

          {/* Active Tab Content with Suspense Loading Fallback */}
          <main
            id="portal-content"
            tabIndex={-1}
            aria-live="polite"
            className="flex-1 w-full mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 scroll-mt-24 focus:outline-none"
          >
            {activeTab !== 'overview' && (
              <section className="module-context-banner mb-8 rounded-2xl border px-5 py-4 shadow-sm" aria-labelledby="active-module-title">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="module-context-banner__eyebrow text-[11px] font-bold uppercase tracking-[0.18em]">Active research module</p>
                    <h1 id="active-module-title" className="module-context-banner__title mt-1 text-xl font-bold tracking-tight">
                      {pageMetadata[activeTab]}
                    </h1>
                    <p className="module-context-banner__description mt-1 max-w-3xl text-sm leading-6">
                      {pageDescriptions[activeTab]}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className="module-context-banner__action shrink-0 rounded-xl border px-4 py-2 text-sm font-bold shadow-sm transition focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                  >
                    Back to overview
                  </button>
                </div>
              </section>
            )}
            <Suspense fallback={
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-emerald-600 border-t-transparent" />
                <p className="text-xs font-mono uppercase tracking-widest theme-text-muted font-bold">
                  Retrieving Spatial & Econometric Intelligence...
                </p>
              </div>
            }>
              {activeTab === 'overview' && (
                <OverviewDashboard 
                  onNavigateToTool={setActiveTab} 
                  onOpenDueDiligencePDF={() => setIsDueDiligencePDFOpen(true)}
                />
              )}
              {activeTab === 'spatial' && (
                <SpatialExplorer />
              )}
              {activeTab === 'valuation' && (
                <ValuationIndex />
              )}
              {activeTab === 'feasibility' && (
                <LandFeasibilityCalculator />
              )}
              {activeTab === 'regulatory' && (
                <RegulatoryNavigator />
              )}
              {activeTab === 'insights' && (
                <DataInsightsHub />
              )}
              {activeTab === 'risks' && (
                <RiskCheckEngine />
              )}
              {activeTab === 'opportunities' && (
                <OpportunityExchange />
              )}
              {activeTab === 'news' && (
                <NewsIntelligence />
              )}
              {activeTab === 'social' && (
                <SocialTrendStudio />
              )}
              {activeTab === 'satellite' && (
                <SatelliteTracker />
              )}
              {activeTab === 'evidence' && (
                <EvidenceVault />
              )}
              {activeTab === 'contact' && (
                <ContactView />
              )}
              {activeTab === 'discourse' && (
                <DiscourseLab />
              )}
            </Suspense>
          </main>

          {/* Global Footer */}
          <Footer onNavigateToTool={setActiveTab} />

          {/* Visible answer content also powers the route's FAQ schema. */}
          <DiscoverabilityContent />

          {/* PowerPalette (Cmd+K Command Palette) */}
          <PowerPalette
            isOpen={isSearchOpen}
            onClose={closeSearch}
            onSelectTool={(toolId: string) => {
              setActiveTab(toolId);
              closeSearch();
            }}
          />

          <GuidedJourney
            isOpen={isJourneyOpen}
            activeTab={activeTab}
            onOpen={() => setIsJourneyOpen(true)}
            onClose={() => setIsJourneyOpen(false)}
            onNavigateToTool={setActiveTab}
          />

          {/* Academic AI Assistant Drawer */}
          <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-40">
            <button
              onClick={() => setIsAIAssistantOpen(!isAIAssistantOpen)}
              className="flex items-center gap-2 px-3 sm:px-4 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-xl hover:shadow-2xl transition-all font-bold text-xs active:scale-95 max-w-[calc(100vw-2rem)]"
              title="Open Academic AI Research Assistant"
            >
              <Bot className="w-4 h-4" />
              <span>Ask Academic AI</span>
            </button>
          </div>

          <AIAssistant
            isOpen={isAIAssistantOpen}
            onClose={() => setIsAIAssistantOpen(false)}
          />
        </>
      ) : (
        /* ========================================================
           VIEW B: 10/10 EVALUATION & REVAMP SCORECARD AUDIT
           ======================================================== */
        <div className="flex-1 w-full flex flex-col">
          {/* Scorecard Header with Ratings & Perspectives */}
          <ScorecardHeader
            compositeScore={compositeScore}
            totalPillars={EVALUATION_PILLARS.length}
            onOpenWeights={() => setIsWeightModalOpen(true)}
            onCopyReport={handleCopyReportBrief}
            copied={copiedNotification}
            activeArchetype={activeArchetype}
            onSelectArchetype={handleSelectArchetype}
          />

          {/* Secondary Sub-navigation Tabs */}
          <div className="sticky top-0 z-30 border-b theme-border bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-4 sm:px-6 lg:px-8 shadow-2xs">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 overflow-x-auto py-2.5">
              <div className="flex items-center gap-2 min-w-max">
                <button
                  onClick={() => setScorecardTab('scorecard')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    scorecardTab === 'scorecard'
                      ? 'bg-emerald-700 text-white shadow-2xs'
                      : 'theme-text hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <BarChart3 className="w-3.5 h-3.5" />
                  <span>Audit Pillars ({EVALUATION_PILLARS.length})</span>
                </button>

                <button
                  onClick={() => setScorecardTab('comparison')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    scorecardTab === 'comparison'
                      ? 'bg-emerald-700 text-white shadow-2xs'
                      : 'theme-text hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  <span>Comparative Matrix</span>
                </button>

                <button
                  onClick={() => setScorecardTab('due-diligence')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    scorecardTab === 'due-diligence'
                      ? 'bg-emerald-700 text-white shadow-2xs'
                      : 'theme-text hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Due Diligence Checklist</span>
                </button>

                <button
                  onClick={() => setScorecardTab('project-facts')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    scorecardTab === 'project-facts'
                      ? 'bg-emerald-700 text-white shadow-2xs'
                      : 'theme-text hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Key Project Facts</span>
                </button>

                <button
                  onClick={() => setScorecardTab('sandbox')}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    scorecardTab === 'sandbox'
                      ? 'bg-emerald-700 text-white shadow-2xs'
                      : 'theme-text hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Audit Sandbox</span>
                </button>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setIsExportModalOpen(true)}
                  className="px-3 py-1.5 rounded-lg border theme-border bg-white dark:bg-slate-800 text-xs font-bold theme-text hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5 shadow-2xs"
                >
                  <BookOpen className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                  <span>Export Report</span>
                </button>
              </div>
            </div>
          </div>

          {/* Scorecard Body Content */}
          <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
            {scorecardTab === 'scorecard' && (
              <PillarsBreakdown
                pillars={EVALUATION_PILLARS}
                weights={weights}
              />
            )}

            {scorecardTab === 'comparison' && (
              <ComparisonMatrix />
            )}

            {scorecardTab === 'due-diligence' && (
              <DueDiligenceGuide />
            )}

            {scorecardTab === 'project-facts' && (
              <ProjectFactSheet />
            )}

            {scorecardTab === 'sandbox' && (
              <InteractiveAuditSandbox
                currentScore={compositeScore}
              />
            )}
          </main>
        </div>
      )}

      {/* Offline Indicator & PWA Sync */}
      <OfflineIndicator />

      {/* Academic Governance Modal */}
      <AcademicGovernanceModal
        isOpen={isGovernanceOpen}
        onClose={() => setIsGovernanceOpen(false)}
      />

      {/* Academic Citation Modal */}
      <CitationModal
        isOpen={isCitationOpen}
        onClose={() => setIsCitationOpen(false)}
      />

      {/* Weight Simulator Modal */}
      <WeightSimulatorModal
        isOpen={isWeightModalOpen}
        onClose={() => setIsWeightModalOpen(false)}
        pillars={EVALUATION_PILLARS}
        weights={weights}
        onUpdateWeight={handleUpdateWeight}
        onResetWeights={handleResetWeights}
      />

      {/* Report Export Modal */}
      <ReportExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        compositeScore={compositeScore}
        weights={weights}
        pillars={EVALUATION_PILLARS}
      />

      {/* Due Diligence PDF Modal */}
      <DueDiligencePDFModal
        isOpen={isDueDiligencePDFOpen}
        onClose={() => setIsDueDiligencePDFOpen(false)}
        initialData={{
          village: selectedParcelForPDF?.village || 'Kasaba Hobli',
          surveyNo: selectedParcelForPDF?.surveyNo || '142/2A',
          hobli: selectedParcelForPDF?.hobli || 'Kasaba',
          taluk: selectedParcelForPDF?.taluk || 'Doddaballapur',
          acreage: selectedParcelForPDF?.acreage || 2.5,
          guidanceRatePerAcreLakhs: selectedParcelForPDF?.guidanceRatePerAcreLakhs || 65,
          marketRatePerAcreLakhs: selectedParcelForPDF?.marketRatePerAcreLakhs || 395,
          kiadbStatus: selectedParcelForPDF?.kiadbStatus || 'Preliminary Verification in Progress',
          selectedZone: selectedParcelForPDF?.zone || 'Knowledge & Higher Education District',
        }}
        onOpenPricing={() => setIsPricingOpen(true)}
      />

      {/* Watchlist & Tracked Parcels Modal */}
      <WatchlistModal
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
        onOpenPDF={(parcel) => {
          setSelectedParcelForPDF(parcel);
          setIsDueDiligencePDFOpen(true);
        }}
        onOpenPricing={() => setIsPricingOpen(true)}
      />

      {/* Pricing & Checkout Gateway Modal */}
      <PricingAndCheckoutModal
        isOpen={isPricingOpen}
        onClose={() => setIsPricingOpen(false)}
      />

      {/* Investor Profile Modal */}
      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onOpenPricing={() => setIsPricingOpen(true)}
      />
    </div>
  );
}
