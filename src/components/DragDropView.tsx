import React, { useState, useEffect, useMemo } from 'react';
import { RotateCcw, CheckCircle2, XCircle, Hand } from 'lucide-react';
import { SubjectData } from '../types';
import { SubjectDiagramSvg } from './visuals/SubjectDiagrams';

interface DragDropViewProps {
  subject: SubjectData;
}

export const DragDropView: React.FC<DragDropViewProps> = ({ subject }) => {
  const [matchedIds, setMatchedIds] = useState<Record<string, boolean>>({});
  const [selectedLabelId, setSelectedLabelId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: 'correct' | 'wrong' | 'info';
    message: string;
  }>({
    type: 'info',
    message: 'Seret label di bawah atau ketuk label lalu ketuk kotak target pada diagram.',
  });
  const [wrongTargetId, setWrongTargetId] = useState<string | null>(null);

  // Deterministic shuffled label order per subject
  const shuffledLabels = useMemo(() => {
    const arr = [...subject.dragTargets];
    return arr.sort((a, b) => a.label.localeCompare(b.label));
  }, [subject.id, subject.dragTargets]);

  const handleReset = () => {
    setMatchedIds({});
    setSelectedLabelId(null);
    setWrongTargetId(null);
    setFeedback({
      type: 'info',
      message: 'Permainan diulang! Seret atau ketuk label untuk menempelkan ke target.',
    });
  };

  useEffect(() => {
    handleReset();
  }, [subject.id]);

  const attemptMatch = (targetId: string, draggedLabelId: string) => {
    if (matchedIds[targetId]) return;
    const targetObj = subject.dragTargets.find((t) => t.id === targetId);
    const labelObj = subject.dragTargets.find((t) => t.id === draggedLabelId);
    if (!targetObj || !labelObj) return;

    if (targetId === draggedLabelId) {
      setMatchedIds((prev) => ({ ...prev, [targetId]: true }));
      setSelectedLabelId(null);
      setWrongTargetId(null);
      setFeedback({
        type: 'correct',
        message: `Benar! "${labelObj.label}" tepat pada posisinya (${targetObj.hint}).`,
      });
    } else {
      setWrongTargetId(targetId);
      setFeedback({
        type: 'wrong',
        message: `Belum tepat! Petunjuk kotak itu: ${targetObj.hint}. Coba lagi ya!`,
      });
    }
  };

  const correctCount = Object.values(matchedIds).filter(Boolean).length;
  const totalCount = subject.dragTargets.length;
  const isCompleted = correctCount === totalCount;

  return (
    <div className="h-full w-full flex flex-col gap-3 min-h-0">
      {/* Top Feedback & Score Bar */}
      <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 bg-white rounded-2xl border border-slate-200 px-4 py-2.5">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          {feedback.type === 'correct' && (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          )}
          {feedback.type === 'wrong' && (
            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
          )}
          {feedback.type === 'info' && (
            <Hand className={`w-5 h-5 shrink-0 ${subject.theme.accentText}`} />
          )}
          <span
            className={`text-xs sm:text-sm font-semibold truncate ${
              feedback.type === 'correct'
                ? 'text-emerald-700'
                : feedback.type === 'wrong'
                ? 'text-rose-700'
                : 'text-slate-700'
            }`}
          >
            {isCompleted
              ? `Hebat! Semua ${totalCount} label berhasil kamu pasangkan dengan benar!`
              : feedback.message}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="font-mono-num text-xs sm:text-sm font-bold text-slate-800">
            Benar: {correctCount} / {totalCount}
          </span>
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer min-h-[40px]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Workspace: Label Bank + Diagram Targets */}
      <div className="flex-1 min-h-0 flex flex-col lg:flex-row gap-3">
        {/* Draggable / Clickable Label Bank */}
        <div className="lg:w-64 shrink-0 bg-white rounded-2xl border border-slate-200 p-3 flex flex-col gap-2 overflow-y-auto panel-scroll">
          <div>
            <h2 className="font-display font-bold text-sm sm:text-base text-slate-900">
              {subject.dragTitle}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Pilih atau seret label:
            </p>
          </div>
          <div className="flex flex-row lg:flex-col flex-wrap gap-2">
            {shuffledLabels.map((item) => {
              const isMatched = Boolean(matchedIds[item.id]);
              const isSelected = selectedLabelId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  draggable={!isMatched}
                  disabled={isMatched}
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', item.id);
                    setSelectedLabelId(item.id);
                  }}
                  onClick={() => {
                    if (!isMatched) {
                      setSelectedLabelId((prev) =>
                        prev === item.id ? null : item.id
                      );
                    }
                  }}
                  className={`px-3.5 py-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition-all min-h-[44px] flex items-center justify-between gap-2 ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-75 cursor-default'
                      : isSelected
                      ? `${subject.theme.accentBg} text-white border-transparent shadow-sm cursor-pointer scale-[1.02]`
                      : 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-slate-100 cursor-grab active:cursor-grabbing'
                  }`}
                >
                  <span>{item.label}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Diagram Drop Zone */}
        <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 p-3 flex items-center justify-center overflow-hidden">
          <div className="relative w-full h-full max-w-[780px] aspect-[8/5] max-h-full rounded-xl overflow-hidden bg-slate-50 border border-slate-100">
            <SubjectDiagramSvg subjectId={subject.id} />

            {subject.dragTargets.map((target, idx) => {
              const isMatched = Boolean(matchedIds[target.id]);
              const isWrong = wrongTargetId === target.id;
              return (
                <button
                  key={target.id}
                  type="button"
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const droppedId =
                      e.dataTransfer.getData('text/plain') || selectedLabelId;
                    if (droppedId) attemptMatch(target.id, droppedId);
                  }}
                  onClick={() => {
                    if (selectedLabelId) {
                      attemptMatch(target.id, selectedLabelId);
                    } else if (!isMatched) {
                      setFeedback({
                        type: 'info',
                        message: `Petunjuk kotak ${idx + 1}: ${target.hint}. Pilih label lalu ketuk kotak ini!`,
                      });
                    }
                  }}
                  style={{ left: `${target.x}%`, top: `${target.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-1.5 rounded-xl border-2 text-xs font-bold transition-all cursor-pointer shadow-md min-h-[36px] flex items-center gap-1 whitespace-nowrap ${
                    isMatched
                      ? 'bg-emerald-600 text-white border-white z-20'
                      : isWrong
                      ? 'bg-rose-600 text-white border-white z-20 animate-bounce'
                      : selectedLabelId
                      ? 'bg-amber-100 text-slate-900 border-amber-500 hover:scale-105 z-10'
                      : 'bg-white/95 text-slate-700 border-dashed border-slate-600 hover:bg-slate-100 z-10'
                  }`}
                >
                  {isMatched ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span>{target.label}</span>
                    </>
                  ) : (
                    <span>Target {idx + 1}</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
