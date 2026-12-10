import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, MousePointerClick } from 'lucide-react';
import { SubjectData } from '../types';
import { FallbackSlotImage } from './visuals/FallbackSlotImage';
import { SubjectDiagramSvg } from './visuals/SubjectDiagrams';

interface DiagramViewProps {
  subject: SubjectData;
}

export const DiagramView: React.FC<DiagramViewProps> = ({ subject }) => {
  const [selectedId, setSelectedId] = useState<string>(
    subject.diagramHotspots[0]?.id ?? ''
  );

  useEffect(() => {
    setSelectedId(subject.diagramHotspots[0]?.id ?? '');
  }, [subject.id, subject.diagramHotspots]);

  const activeIdx = Math.max(
    0,
    subject.diagramHotspots.findIndex((h) => h.id === selectedId)
  );
  const activeHotspot = subject.diagramHotspots[activeIdx] ?? subject.diagramHotspots[0];

  return (
    <div className="h-full w-full flex flex-col lg:flex-row gap-3 sm:gap-4 min-h-0">
      {/* Left/Top Interactive Diagram Stage */}
      <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col">
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-slate-900">
              {subject.diagramTitle}
            </h2>
            <p className="text-xs text-slate-500">{subject.diagramSubtitle}</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <MousePointerClick className="w-4 h-4" />
            <span>Klik titik bernomor</span>
          </div>
        </div>

        <div className="relative flex-1 min-h-0 flex items-center justify-center overflow-hidden rounded-xl bg-slate-50 border border-slate-100">
          <div className="relative w-full h-full max-w-[780px] aspect-[8/5] max-h-full">
            <FallbackSlotImage
              fileName="gambar-utama.png"
              alt={subject.diagramTitle}
            >
              <SubjectDiagramSvg
                subjectId={subject.id}
                activeId={activeHotspot?.id}
              />
            </FallbackSlotImage>

            {/* Interactive Hotspots */}
            {subject.diagramHotspots.map((spot) => {
              const isSelected = spot.id === activeHotspot?.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => setSelectedId(spot.id)}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Pilih bagian ${spot.name}`}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 sm:w-10 sm:h-10 rounded-full font-mono-num text-sm font-extrabold flex items-center justify-center border-2 transition-transform duration-150 cursor-pointer shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                    isSelected
                      ? `${subject.theme.accentBg} text-white border-white scale-115 z-20`
                      : 'bg-white text-slate-900 border-slate-800 hover:scale-110 z-10'
                  }`}
                >
                  {spot.number}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right/Bottom Inspector Deck */}
      <aside className="lg:w-88 shrink-0 bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden max-h-[38%] lg:max-h-full">
        <div className="flex-1 min-h-0 overflow-y-auto panel-scroll p-4 space-y-3">
          {activeHotspot && (
            <>
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-8 h-8 rounded-full font-mono-num text-sm font-extrabold text-white flex items-center justify-center shrink-0 ${subject.theme.accentBg}`}
                >
                  {activeHotspot.number}
                </span>
                <div>
                  <div className={`text-xs font-bold ${subject.theme.accentText}`}>
                    {activeHotspot.role}
                  </div>
                  <h3 className="font-display text-lg font-extrabold text-slate-900 leading-tight">
                    {activeHotspot.name}
                  </h3>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                {activeHotspot.detail}
              </p>
            </>
          )}

          {/* Quick Jump List */}
          <div className="pt-2 border-t border-slate-100 space-y-1.5">
            <div className="text-xs font-bold text-slate-500">Daftar Bagian</div>
            <div className="grid grid-cols-1 gap-1.5">
              {subject.diagramHotspots.map((spot) => {
                const isSelected = spot.id === activeHotspot?.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setSelectedId(spot.id)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-left text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      isSelected
                        ? `${subject.theme.accentSoft} ${subject.theme.accentText} border ${subject.theme.accentBorder}`
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-transparent'
                    }`}
                  >
                    <span className="font-mono-num font-bold">{spot.number}.</span>
                    <span className="truncate">{spot.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Prev / Next Controls */}
        <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2.5 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            onClick={() => {
              const prev =
                (activeIdx - 1 + subject.diagramHotspots.length) %
                subject.diagramHotspots.length;
              setSelectedId(subject.diagramHotspots[prev].id);
            }}
            className="flex items-center gap-1 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer min-h-[40px]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelum</span>
          </button>
          <span className="font-mono-num text-xs font-bold text-slate-500">
            {activeIdx + 1} / {subject.diagramHotspots.length}
          </span>
          <button
            type="button"
            onClick={() => {
              const next = (activeIdx + 1) % subject.diagramHotspots.length;
              setSelectedId(subject.diagramHotspots[next].id);
            }}
            className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-white cursor-pointer min-h-[40px] ${subject.theme.accentBg} ${subject.theme.accentBgHover}`}
          >
            <span>Lanjut</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </aside>
    </div>
  );
};
