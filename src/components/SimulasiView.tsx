import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from 'lucide-react';
import { SubjectData } from '../types';
import { SubjectSimulationSvg } from './visuals/SubjectSimulations';

interface SimulasiViewProps {
  subject: SubjectData;
}

export const SimulasiView: React.FC<SimulasiViewProps> = ({ subject }) => {
  const [stageIdx, setStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const totalStages = subject.simulationStages.length;

  useEffect(() => {
    setStageIdx(0);
    setIsPlaying(false);
  }, [subject.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => {
        if (prev >= totalStages - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalStages]);

  const currentStage = subject.simulationStages[stageIdx] ?? subject.simulationStages[0];

  const handlePlayToggle = () => {
    if (!isPlaying && stageIdx >= totalStages - 1) {
      setStageIdx(0);
    }
    setIsPlaying((p) => !p);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStageIdx(0);
  };

  return (
    <div className="h-full w-full flex flex-col lg:flex-row gap-3 sm:gap-4 min-h-0">
      {/* Left/Top Animated SVG Stage */}
      <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 p-3 sm:p-4 flex flex-col">
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 mb-2">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-slate-900">
              {subject.simulationTitle}
            </h2>
            <p className="text-xs text-slate-500">{subject.simulationSubtitle}</p>
          </div>
          <span className={`font-mono-num text-xs font-bold ${subject.theme.accentText}`}>
            Tahap {stageIdx + 1} / {totalStages}
          </span>
        </div>

        <div className="flex-1 min-h-0 flex items-center justify-center rounded-xl bg-slate-50 border border-slate-100 overflow-hidden p-2">
          <div className="w-full h-full max-w-[780px] aspect-[800/380] max-h-full">
            <SubjectSimulationSvg subjectId={subject.id} stageIndex={stageIdx} />
          </div>
        </div>

        {/* Playback Controls Bar */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 pt-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePlayToggle}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white cursor-pointer min-h-[44px] transition-colors ${subject.theme.accentBg} ${subject.theme.accentBgHover}`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Jeda</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Putar Otomatis</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-700 cursor-pointer min-h-[44px]"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulang</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={stageIdx === 0}
              onClick={() => {
                setIsPlaying(false);
                setStageIdx((s) => Math.max(0, s - 1));
              }}
              className="p-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Tahap sebelumnya"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              disabled={stageIdx === totalStages - 1}
              onClick={() => {
                setIsPlaying(false);
                setStageIdx((s) => Math.min(totalStages - 1, s + 1));
              }}
              className="p-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Tahap berikutnya"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Right/Bottom Stage Explanation Deck */}
      <aside className="lg:w-88 shrink-0 bg-white rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3 overflow-y-auto panel-scroll max-h-[38%] lg:max-h-full">
        <div className="space-y-3">
          <div className="text-xs font-bold text-slate-500">
            {currentStage.badge}
          </div>
          <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900">
            {currentStage.title}
          </h3>
          <p className="text-sm text-slate-700 leading-relaxed">
            {currentStage.description}
          </p>

          <div className={`p-3 rounded-xl border ${subject.theme.accentSoft} ${subject.theme.accentBorder}`}>
            <div className={`flex items-center gap-1.5 text-xs font-bold mb-1 ${subject.theme.accentText}`}>
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>Inti Konsep Tahap Ini</span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
              {currentStage.keyTakeaway}
            </p>
          </div>
        </div>

        {/* Stepper Selector */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <div className="text-xs font-bold text-slate-500">Pilih Tahap Langsung</div>
          <div className="grid grid-cols-4 lg:grid-cols-2 gap-1.5">
            {subject.simulationStages.map((st, idx) => {
              const active = idx === stageIdx;
              return (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setStageIdx(idx);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer min-h-[40px] ${
                    active
                      ? `${subject.theme.accentBg} text-white`
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  Tahap {st.step}
                </button>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
};
