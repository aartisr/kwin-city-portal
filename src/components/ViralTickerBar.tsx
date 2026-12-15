import React, { useState } from 'react';
import { Sparkles, TrendingUp, ShieldCheck, MapPin, Radio, Share2, Flame, ArrowRight } from 'lucide-react';
import { ViralInfraCardModal } from './ViralInfraCardModal';

interface ViralTickerBarProps {
  onNavigateToTool?: (toolId: string) => void;
}

export const ViralTickerBar: React.FC<ViralTickerBarProps> = ({ onNavigateToTool }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const ticks = [
    { text: '⚡ 5,800-ACRE GREENFIELD MASTERPLAN APPROVED' },
    { text: '📈 LAND CAGR BENCHMARK: +14.2% YoY (2020–2026)' },
    { text: '📍 DODDABALLAPUR-DABASPETE CORRIDOR (~45 MINS TO BIAL)' },
    { text: '🏛️ KIADB GAZETTE NOTIFICATION READY & SEIAA CLEARED' },
    { text: '🎓 IISC EXTENSION + GLOBAL UNIVERSITY CAMPUSES ALLOTTED' },
    { text: '🛰️ SENTINEL-2 EARTH OBSERVATION RADAR LIVE' },
    { text: '✍️ RESEARCH INVESTIGATOR: AARTI S RAVIKUMAR' },
    { text: '🏛️ URBAN CONSULTANCY: BAJA ASSOCIATES' }
  ];

  return (
    <>
      <div className="contrast-band relative z-30 overflow-hidden border-b text-xs py-2 backdrop-blur-md shadow-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          
          {/* Left Live Badge */}
          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span className="band-live inline-flex items-center gap-1 font-mono font-bold text-[11px] uppercase tracking-wider">
              <Flame className="band-icon h-3.5 w-3.5" />
              <span className="hidden sm:inline">KWIN City Live Intelligence Pulse</span>
              <span className="sm:hidden">KWIN Live</span>
            </span>
          </div>

          {/* Center Ticker Marquee */}
          <div className="flex-1 min-w-0 overflow-x-auto relative scrollbar-thin">
            <div className="band-track whitespace-nowrap flex w-max min-w-max items-center gap-8 text-[11px] font-mono">
              {ticks.map((tick, idx) => (
                <span key={idx} className="band-item inline-flex items-center gap-2">
                  <span>{tick.text}</span>
                  <span className="band-divider" aria-hidden="true">|</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right Action: Share Viral Infra Card */}
          <div className="shrink-0 flex items-center gap-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="band-action inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold hover:brightness-110 transition-all shadow-sm hover:scale-105"
            >
              <Sparkles className="band-action-icon h-3 w-3" />
              <span className="hidden sm:inline">Share Viral Infra Card</span>
              <span className="sm:hidden">Share Card</span>
            </button>
          </div>

        </div>
      </div>

      {/* Modal */}
      <ViralInfraCardModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
