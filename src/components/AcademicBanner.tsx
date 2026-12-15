import React from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Quote
} from 'lucide-react';
import { ThemeController } from './ThemeController';

interface AcademicBannerProps {
  onOpenGovernance: () => void;
  onOpenCitation: () => void;
  // Kept as the global scorecard-to-portal navigation contract. The visible
  // home controls live in the brand and mobile navigation to avoid duplicating
  // them in the compact institutional banner.
  onGoHome: () => void;
}

export const AcademicBanner: React.FC<AcademicBannerProps> = ({
  onOpenGovernance,
  onOpenCitation,
}) => {
  return (
    <div className="w-full border-b border-amber-900/15 bg-amber-50/95 text-amber-950 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-100 py-1.5 px-3 sm:py-2 sm:px-6 transition-colors z-40">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-2 text-xs">
        
        {/* Institutional Identification & Disclaimer */}
        <div className="flex min-w-0 items-center gap-2 text-left">
          <span className="inline-flex shrink-0 items-center gap-1.5 px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-950 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-[10px] sm:text-[11px] border border-amber-300 dark:border-emerald-800">
            <GraduationCap className="w-3.5 h-3.5 shrink-0 text-amber-900 dark:text-emerald-400" />
            <span className="sm:hidden">Independent research</span>
            <span className="hidden sm:inline">Independent Academic Monograph</span>
          </span>

          <span className="hidden lg:inline text-amber-700/60 dark:text-slate-500">|</span>

          <span className="hidden lg:inline truncate font-medium text-amber-950/90 dark:text-slate-300 text-[11px] leading-tight">
            <strong className="font-bold text-amber-950 dark:text-white">Public Notice:</strong> Non-governmental research clearinghouse. Not affiliated with Govt of Karnataka, KIADB, or BMRDA.
          </span>
        </div>

        {/* Action Controls & Navigation Switcher */}
        <div className="flex items-center gap-1.5 shrink-0">

          {/* Academic Governance Modal Trigger */}
          <button
            onClick={onOpenGovernance}
            className="px-2 py-1 rounded-md bg-white hover:bg-amber-100/60 text-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 border theme-border text-[11px] font-semibold transition-colors flex items-center gap-1 shadow-xs"
            title="View portal authorship and methodology"
          >
            <BookOpen className="w-3 h-3 text-amber-800 dark:text-emerald-400" />
            <span className="hidden sm:inline">Method</span>
          </button>

          {/* Citation Generator Trigger */}
          <button
            onClick={onOpenCitation}
            className="px-2 py-1 rounded-md bg-white hover:bg-amber-100/60 text-slate-900 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-slate-200 border theme-border text-[11px] font-semibold transition-colors flex items-center gap-1 shadow-xs"
            title="Generate academic citation in APA, IEEE, or BibTeX"
          >
            <Quote className="w-3 h-3 text-amber-800 dark:text-cyan-400" />
            <span className="hidden sm:inline">Cite</span>
          </button>

          {/* Centralized Theme & Accessibility Controller */}
          <ThemeController />

        </div>

      </div>
    </div>
  );
};
