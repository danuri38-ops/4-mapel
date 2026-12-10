import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, CheckCircle2 } from 'lucide-react';
import { SubjectData } from '../types';
import { FallbackSlotImage } from './visuals/FallbackSlotImage';
import { SubjectIllustration } from './visuals/SubjectIllustration';

interface MateriViewProps {
  subject: SubjectData;
}

export const MateriView: React.FC<MateriViewProps> = ({ subject }) => {
  const [topicIdx, setTopicIdx] = useState(0);

  useEffect(() => {
    setTopicIdx(0);
  }, [subject.id]);

  const currentTopic = subject.topics[topicIdx] ?? subject.topics[0];

  return (
    <div className="h-full w-full flex flex-col lg:flex-row gap-3 sm:gap-4 min-h-0">
      {/* Left/Top Topic Selector */}
      <aside className="lg:w-72 shrink-0 flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible lg:overflow-y-auto panel-scroll pb-1 lg:pb-0">
        {subject.topics.map((topic, idx) => {
          const isSelected = idx === topicIdx;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => setTopicIdx(idx)}
              className={`shrink-0 lg:shrink text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${subject.theme.ringColor} ${
                isSelected
                  ? `${subject.theme.accentBg} text-white border-transparent shadow-sm`
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div
                className={`text-xs font-mono-num font-bold ${
                  isSelected ? 'text-white/80' : 'text-slate-400'
                }`}
              >
                Topik {idx + 1} / {subject.topics.length}
              </div>
              <div className="font-display font-bold text-sm leading-snug line-clamp-2">
                {topic.title}
              </div>
            </button>
          );
        })}
      </aside>

      {/* Right Content Panel */}
      <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="flex-1 min-h-0 overflow-y-auto panel-scroll p-4 sm:p-6 space-y-4">
          {/* Header of Topic */}
          <div className="space-y-1">
            <p className="text-xs font-semibold text-slate-500">
              {subject.name} · Indikator: {currentTopic.indicator}
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              {currentTopic.title}
            </h2>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-slate-700">
            {currentTopic.summary}
          </p>

          {/* Key Points */}
          <div className="space-y-2.5">
            <h3 className="font-display text-sm sm:text-base font-bold text-slate-900">
              Poin Konsep Kunci
            </h3>
            <ul className="space-y-2">
              {currentTopic.keyPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700 leading-relaxed"
                >
                  <CheckCircle2
                    className={`w-5 h-5 shrink-0 mt-0.5 ${subject.theme.accentText}`}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Example Callout */}
          <div
            className={`p-3.5 sm:p-4 rounded-xl border ${subject.theme.accentSoft} ${subject.theme.accentBorder}`}
          >
            <div className={`flex items-center gap-2 font-display font-bold text-sm mb-1 ${subject.theme.accentText}`}>
              <Lightbulb className="w-4 h-4 shrink-0" />
              <span>{currentTopic.exampleBox.label}</span>
            </div>
            <p className="text-sm text-slate-800 leading-relaxed">
              {currentTopic.exampleBox.content}
            </p>
          </div>

          {/* Supporting Illustrations with Fallback Slots */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 h-40">
              <FallbackSlotImage
                fileName="ilustrasi-1.png"
                alt={`Ilustrasi pendukung 1 ${subject.name}`}
              >
                <SubjectIllustration subjectId={subject.id} variant={1} />
              </FallbackSlotImage>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 h-40">
              <FallbackSlotImage
                fileName="ilustrasi-2.png"
                alt={`Ilustrasi pendukung 2 ${subject.name}`}
              >
                <SubjectIllustration subjectId={subject.id} variant={2} />
              </FallbackSlotImage>
            </div>
          </div>
        </div>

        {/* Sticky Bottom Topic Navigation */}
        <div className="shrink-0 flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-t border-slate-200">
          <button
            type="button"
            disabled={topicIdx === 0}
            onClick={() => setTopicIdx((i) => Math.max(0, i - 1))}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[44px]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <span className="font-mono-num text-xs sm:text-sm font-bold text-slate-600">
            {topicIdx + 1} / {subject.topics.length}
          </span>

          <button
            type="button"
            disabled={topicIdx === subject.topics.length - 1}
            onClick={() =>
              setTopicIdx((i) => Math.min(subject.topics.length - 1, i + 1))
            }
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-bold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[44px] ${subject.theme.accentBg} ${subject.theme.accentBgHover}`}
          >
            <span>Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
