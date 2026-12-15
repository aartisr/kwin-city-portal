import React from 'react';
import { 
  X, 
  Scale, 
  GraduationCap, 
  FileCheck, 
  ExternalLink, 
  AlertTriangle
} from 'lucide-react';

interface AcademicGovernanceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AcademicGovernanceModal: React.FC<AcademicGovernanceModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-3xl max-h-[calc(100dvh-1.5rem)] sm:max-h-[90vh] overflow-y-auto rounded-2xl theme-surface border theme-border shadow-2xl p-4 sm:p-8 theme-text font-['Plus_Jakarta_Sans']"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b theme-border pb-5">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800 mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              Portal authorship & methodology
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif theme-heading">
              Portal authorship & methodology
            </h2>
            <p className="text-xs sm:text-sm theme-text-muted mt-1">
              Source-backed provenance, evidence classification, and clear limits.
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="space-y-6 pt-5 text-sm leading-relaxed">
          
          {/* Statutory Independence Disclaimer */}
          <div className="rounded-xl border border-amber-300/80 bg-amber-50/80 dark:border-amber-900/40 dark:bg-amber-950/20 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-950 dark:text-amber-200 text-sm">
                  Statutory Independence & Non-Governmental Entity Notice
                </h3>
                <p className="text-xs text-amber-900/90 dark:text-amber-300/80 mt-1 leading-normal">
                  The KWIN City Research Portal is an independent academic, spatial, and econometric observatory maintained by urban researchers and data scientists. It is <strong>not</strong> an agency of the Government of Karnataka, the Karnataka Industrial Areas Development Board (KIADB), or the Bangalore Metropolitan Region Development Authority (BMRDA). No government endorsement or official agency relationship is implied.
                </p>
              </div>
            </div>
          </div>

          {/* Portal authorship and provenance */}
          <div>
            <h3 className="text-base font-bold theme-heading flex items-center gap-2 mb-3">
              <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Authorship & provenance
            </h3>
            <div className="rounded-xl border theme-border p-4 bg-slate-50 dark:bg-slate-800/40 space-y-3">
              <div>
                <div className="font-semibold theme-text text-sm">Aarti S Ravikumar</div>
                <div className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">Author & lead spatial investigator</div>
                <p className="text-[11px] theme-text-muted mt-1">
                  The project’s public author page identifies Aarti S Ravikumar as the creator and lead spatial investigator of the KWIN City Research Portal.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 text-[11px]">
                <a href="https://ai-aarti.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border theme-border bg-white dark:bg-slate-900 px-2.5 py-1.5 font-semibold theme-heading hover:border-emerald-500">
                  Author profile <ExternalLink className="h-3 w-3" />
                </a>
                <a href="https://github.com/aartisr/kwin-city-portal" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border theme-border bg-white dark:bg-slate-900 px-2.5 py-1.5 font-semibold theme-heading hover:border-emerald-500">
                  Source repository <ExternalLink className="h-3 w-3" />
                </a>
                <a href="https://kwin-city.com/evidence" target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-lg border theme-border bg-white dark:bg-slate-900 px-2.5 py-1.5 font-semibold theme-heading hover:border-emerald-500">
                  Evidence Vault <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Research methodology */}
          <div>
            <h3 className="text-base font-bold theme-heading flex items-center gap-2 mb-2">
              <FileCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Evidence-first research method
            </h3>
            <p className="text-xs theme-text-muted mb-3">
              The portal separates what a source proves from what it merely suggests. Its documented method uses these classifications:
            </p>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border theme-border">
                <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-mono font-bold text-[10px] shrink-0">01</span>
                <div>
                  <strong className="theme-heading font-semibold">Verified record:</strong> supported by a primary institutional document or responsible authority.
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border theme-border">
                <span className="px-1.5 py-0.5 rounded bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300 font-mono font-bold text-[10px] shrink-0">02</span>
                <div>
                  <strong className="theme-heading font-semibold">Project proposal:</strong> reported in a brief, statement, or announcement and requiring further confirmation.
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border theme-border">
                <span className="px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 font-mono font-bold text-[10px] shrink-0">03</span>
                <div>
                  <strong className="theme-heading font-semibold">Regional context:</strong> evidence about North Bengaluru that cannot prove a KWIN-specific outcome by itself.
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border theme-border">
                <span className="px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-mono font-bold text-[10px] shrink-0">04</span>
                <div>
                  <strong className="theme-heading font-semibold">Derived analysis:</strong> calculations and interpretations whose inputs, assumptions, and limitations must remain visible.
                </div>
              </div>
            </div>
          </div>

          {/* Conflict of Interest & Commercial Disclosures */}
          <div className="border-t theme-border pt-4">
            <h3 className="text-base font-bold theme-heading flex items-center gap-2 mb-2">
              <Scale className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Conflict of Interest & Open Science License
            </h3>
            <p className="text-xs theme-text-muted leading-normal">
              This portal is independent research, not a government service or professional advisory opinion. It does <strong>not</strong> establish land title, acquisition, approval, compensation, investment return, or delivery certainty. Verify consequential decisions against current primary records and qualified professionals.
            </p>
          </div>

        </div>

        {/* Footer */}
        <div className="mt-6 border-t theme-border pt-4 flex items-center justify-between">
          <span className="text-[11px] font-mono text-slate-500">
            Source: portal authorship, methods & evidence standard
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 text-xs font-semibold transition-colors"
          >
            Acknowledge & Close
          </button>
        </div>

      </div>
    </div>
  );
};
