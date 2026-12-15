import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  FileCheck2,
  MapPin,
  Route,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import type { PortalTab } from '../hooks/useKwinPortal';

interface GuidedJourneyProps {
  isOpen: boolean;
  activeTab: PortalTab;
  onClose: () => void;
  onOpen: () => void;
  onNavigateToTool: (toolId: string) => void;
}

interface JourneyStep {
  id: string;
  title: string;
  question: string;
  outcome: string;
  tool: PortalTab;
  action: string;
  icon: React.ComponentType<{ className?: string }>;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'orient',
    title: 'Orient yourself',
    question: 'What is this corridor, and what is actually known?',
    outcome: 'Start with the project context, scope, and the difference between verified records, proposals, and assumptions.',
    tool: 'overview',
    action: 'Open the overview',
    icon: Compass,
  },
  {
    id: 'survey',
    title: 'Check the parcel',
    question: 'Is a survey number affected by acquisition or constraints?',
    outcome: 'Enter a survey number and review the first-pass acquisition, location, and feasibility signals.',
    tool: 'feasibility',
    action: 'Check a survey number',
    icon: FileCheck2,
  },
  {
    id: 'place',
    title: 'Place it on the map',
    question: 'Where does the parcel sit relative to districts, roads, buffers, and infrastructure?',
    outcome: 'Use spatial context to avoid making a decision from a broker pin or isolated claim.',
    tool: 'spatial',
    action: 'Explore the masterplan GIS',
    icon: MapPin,
  },
  {
    id: 'value',
    title: 'Understand the value',
    question: 'How do guidance value, market context, and scenario assumptions differ?',
    outcome: 'Compare directional valuation inputs without confusing a model with an appraisal or guarantee.',
    tool: 'valuation',
    action: 'Open valuation analysis',
    icon: TrendingUp,
  },
  {
    id: 'risk',
    title: 'Screen the risk',
    question: 'What should be verified before money, title, or commitment changes hands?',
    outcome: 'Run a structured risk pass across title, survey, regulatory, environmental, and transaction signals.',
    tool: 'risks',
    action: 'Run the risk screen',
    icon: ShieldCheck,
  },
  {
    id: 'evidence',
    title: 'Build the evidence trail',
    question: 'Can another person reproduce and challenge the decision?',
    outcome: 'Review source status, limitations, and citation-ready evidence before taking a consequential next step.',
    tool: 'evidence',
    action: 'Review the evidence vault',
    icon: CheckCircle2,
  },
];

const JOURNEY_STORAGE_KEY = 'kwin_guided_journey';

export const GuidedJourney: React.FC<GuidedJourneyProps> = ({
  isOpen,
  activeTab,
  onClose,
  onOpen,
  onNavigateToTool,
}) => {
  const [stepIndex, setStepIndex] = useState(() => {
    const saved = Number(window.localStorage.getItem(JOURNEY_STORAGE_KEY));
    return Number.isInteger(saved) && saved >= 0 && saved < JOURNEY_STEPS.length ? saved : 0;
  });
  const [started, setStarted] = useState(() => window.localStorage.getItem(JOURNEY_STORAGE_KEY) !== null);

  const step = JOURNEY_STEPS[stepIndex];
  const StepIcon = step.icon;
  const isOnStepTool = activeTab === step.tool;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const startJourney = () => {
    setStarted(true);
    window.localStorage.setItem(JOURNEY_STORAGE_KEY, String(stepIndex));
  };

  const openStep = () => {
    startJourney();
    onNavigateToTool(step.tool);
    onClose();
  };

  const continueJourney = () => {
    if (stepIndex >= JOURNEY_STEPS.length - 1) {
      window.localStorage.removeItem(JOURNEY_STORAGE_KEY);
      setStarted(false);
      onClose();
      return;
    }
    const nextIndex = stepIndex + 1;
    setStepIndex(nextIndex);
    window.localStorage.setItem(JOURNEY_STORAGE_KEY, String(nextIndex));
  };

  const selectStep = (index: number) => {
    setStepIndex(index);
    setStarted(true);
    window.localStorage.setItem(JOURNEY_STORAGE_KEY, String(index));
  };

  return (
    <>
      {started && !isOpen && (
        <div className="fixed bottom-5 left-5 z-40 max-w-[calc(100vw-2rem)]">
          <button
            type="button"
            onClick={onOpen}
            className="flex items-center gap-3 rounded-2xl border border-emerald-600 bg-slate-950 px-4 py-3 text-left text-white shadow-2xl transition hover:-translate-y-0.5 hover:bg-slate-900 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
            aria-label={`Resume guided journey, step ${stepIndex + 1} of ${JOURNEY_STEPS.length}`}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <Route className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">Guided journey · {stepIndex + 1}/{JOURNEY_STEPS.length}</span>
              <span className="block truncate text-sm font-bold">{step.title}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-emerald-300" />
          </button>
        </div>
      )}

      {isOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-slate-950/70 p-3 sm:p-4 backdrop-blur-sm"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="guided-journey-title"
            className="w-full max-w-3xl max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-3xl border border-emerald-500/30 bg-white shadow-2xl dark:bg-slate-950"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-gradient-to-r from-emerald-50 to-cyan-50 px-5 py-5 dark:border-slate-800 dark:from-emerald-950/40 dark:to-slate-900">
              <div className="flex gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-lg">
                  <Route className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-800 dark:text-emerald-300">Optional decision journey</p>
                  <h2 id="guided-journey-title" className="mt-1 text-xl font-bold tracking-tight theme-heading">From curiosity to a defensible next step</h2>
                  <p className="mt-1 max-w-2xl text-sm leading-6 theme-text">A six-part path through the portal. Each stop answers one decision question and leaves you with a concrete research output.</p>
                </div>
              </div>
              <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 transition hover:bg-white hover:text-slate-950 dark:hover:bg-slate-800 dark:hover:text-white" aria-label="Close guided journey">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-0 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)]">
              <nav className="border-b border-slate-200 p-3 dark:border-slate-800 md:border-b-0 md:border-r" aria-label="Guided journey steps">
                {JOURNEY_STEPS.map((journeyStep, index) => {
                  const Icon = journeyStep.icon;
                  const selected = index === stepIndex;
                  return (
                    <button
                      key={journeyStep.id}
                      type="button"
                      onClick={() => selectStep(index)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${selected ? 'bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-200' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-900'}`}
                      aria-current={selected ? 'step' : undefined}
                    >
                      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${selected ? 'bg-emerald-700 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>
                        {index < stepIndex ? <Check className="h-3.5 w-3.5" /> : <Icon className="h-3.5 w-3.5" />}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-wider opacity-70">Step {index + 1}</span>
                        <span className="block truncate text-sm font-bold">{journeyStep.title}</span>
                      </span>
                    </button>
                  );
                })}
              </nav>

              <div className="p-5 sm:p-7">
                {!started && stepIndex === 0 ? (
                  <div className="space-y-5">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 dark:border-emerald-900 dark:bg-emerald-950/30">
                      <p className="text-sm font-bold text-emerald-950 dark:text-emerald-200">Why this is different</p>
                      <p className="mt-2 text-sm leading-6 theme-text">This is not a slideshow. You will move through the real research tools, see what each one proves, understand what it cannot prove, and finish with a source-aware decision path.</p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><div className="text-lg font-bold theme-heading">6</div><div className="text-xs theme-text-muted">decision stops</div></div>
                      <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><div className="text-lg font-bold theme-heading">1</div><div className="text-xs theme-text-muted">evidence trail</div></div>
                      <div className="rounded-xl border border-slate-200 p-3 dark:border-slate-800"><div className="text-lg font-bold theme-heading">0</div><div className="text-xs theme-text-muted">broker hype</div></div>
                    </div>
                    <button type="button" onClick={openStep} className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-800 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emerald-700">Start the journey <ArrowRight className="h-4 w-4" /></button>
                  </div>
                ) : (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">Step {stepIndex + 1} of {JOURNEY_STEPS.length}</div>
                      <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800"><div className="h-full rounded-full bg-emerald-600 transition-all" style={{ width: `${((stepIndex + 1) / JOURNEY_STEPS.length) * 100}%` }} /></div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight theme-heading">{step.question}</h3>
                      <p className="mt-3 text-base leading-7 theme-text">{step.outcome}</p>
                    </div>
                    <div className={`rounded-2xl border p-4 ${isOnStepTool ? 'border-emerald-400 bg-emerald-50 dark:border-emerald-700 dark:bg-emerald-950/30' : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900'}`}>
                      <div className="flex items-start gap-3">
                        <StepIcon className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-300" />
                        <div><p className="text-sm font-bold theme-heading">Your next useful action</p><p className="mt-1 text-sm theme-text">{isOnStepTool ? 'You are on this module. Explore it, then return here to continue.' : `Open ${step.action.toLowerCase()} and bring the result back into the next decision.`}</p></div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {!isOnStepTool && <button type="button" onClick={openStep} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-emerald-800">{step.action} <ArrowRight className="h-4 w-4" /></button>}
                      <button type="button" onClick={continueJourney} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800">{stepIndex === JOURNEY_STEPS.length - 1 ? 'Finish journey' : 'Mark complete & continue'} <CheckCircle2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
};
