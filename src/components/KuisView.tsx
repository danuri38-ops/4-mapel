import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Trophy,
  Home,
} from 'lucide-react';
import { SubjectData } from '../types';

interface KuisViewProps {
  subject: SubjectData;
  onFinishQuiz: (score: number) => void;
  onBackHome: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const KuisView: React.FC<KuisViewProps> = ({
  subject,
  onFinishQuiz,
  onBackHome,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = subject.quizQuestions;
  const totalQ = questions.length;
  const currentQ = questions[currentIdx] ?? questions[0];

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setCorrectTotal(0);
    setIsFinished(false);
  };

  useEffect(() => {
    resetQuiz();
  }, [subject.id]);

  const handleChooseOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQ.correctIndex) {
      setCorrectTotal((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= totalQ) {
      const finalScore = Math.round((correctTotal / totalQ) * 100);
      setIsFinished(true);
      onFinishQuiz(finalScore);
    } else {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    }
  };

  if (isFinished) {
    const finalScore = Math.round((correctTotal / totalQ) * 100);
    let motivation = 'Terus berlatih! Baca lagi bagian Materi & Diagram untuk memperkuat pemahamanmu.';
    if (finalScore >= 90) {
      motivation = 'Luar biasa! Kamu sudah siap menjadi juara di Arena Cerdas Cermat!';
    } else if (finalScore >= 70) {
      motivation = 'Bagus sekali! Sedikit latihan lagi, nilaimu pasti tembus sempurna!';
    }

    return (
      <div className="h-full w-full flex items-center justify-center p-2">
        <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 text-center space-y-5 shadow-sm">
          <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center ${subject.theme.accentSoft} ${subject.theme.accentText}`}>
            <Trophy className="w-9 h-9" />
          </div>

          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-500">
              Hasil Kuis · {subject.name}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 font-mono-num">
              Skor: {finalScore} / 100
            </h2>
            <p className="text-sm font-bold text-slate-700 font-mono-num">
              Jawaban Benar: {correctTotal} dari {totalQ} soal
            </p>
          </div>

          <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
            {motivation}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={resetQuiz}
              className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white cursor-pointer min-h-[48px] ${subject.theme.accentBg} ${subject.theme.accentBgHover}`}
            >
              <RotateCcw className="w-4 h-4" />
              <span>Ulangi Kuis</span>
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-bold text-slate-800 cursor-pointer min-h-[48px]"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ.correctIndex;

  return (
    <div className="h-full w-full max-w-4xl mx-auto flex flex-col gap-3 min-h-0">
      {/* Quiz Progress Strip */}
      <div className="shrink-0 bg-white rounded-2xl border border-slate-200 px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700">
          <span className="font-mono-num">
            Soal {currentIdx + 1} / {totalQ}
          </span>
          <span aria-hidden="true">·</span>
          <span className={subject.theme.accentText}>{currentQ.topicTag}</span>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono-num text-xs sm:text-sm font-bold text-emerald-700">
            Benar: {correctTotal}
          </span>
          <div className="w-24 sm:w-36 h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${subject.theme.accentBg}`}
              style={{ width: `${((currentIdx + 1) / totalQ) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question Card */}
      <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="flex-1 min-h-0 overflow-y-auto panel-scroll p-4 sm:p-6 space-y-4">
          <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
            {currentQ.question}
          </h2>

          {/* Options Grid */}
          <div className="grid grid-cols-1 gap-2.5">
            {currentQ.options.map((opt, idx) => {
              const isChosen = selectedOption === idx;
              const isAnswerKey = idx === currentQ.correctIndex;

              let styleClass =
                'bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-800';
              if (hasAnswered) {
                if (isAnswerKey) {
                  styleClass =
                    'bg-emerald-50 border-emerald-500 text-emerald-900';
                } else if (isChosen) {
                  styleClass = 'bg-rose-50 border-rose-500 text-rose-900';
                } else {
                  styleClass =
                    'bg-slate-50 border-slate-200 text-slate-400 opacity-75';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnswered}
                  onClick={() => handleChooseOption(idx)}
                  className={`flex items-center gap-3 p-3.5 rounded-xl border-2 text-left transition-all min-h-[52px] ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                  } ${styleClass}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-mono-num text-sm font-extrabold flex items-center justify-center shrink-0 ${
                      hasAnswered && isAnswerKey
                        ? 'bg-emerald-600 text-white'
                        : hasAnswered && isChosen
                        ? 'bg-rose-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-800'
                    }`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="flex-1 text-sm sm:text-base font-semibold leading-snug">
                    {opt}
                  </span>
                  {hasAnswered && isAnswerKey && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {hasAnswered && isChosen && !isAnswerKey && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Explanation */}
          {hasAnswered && (
            <div
              className={`p-4 rounded-2xl border ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50 border-rose-200 text-rose-950'
              }`}
            >
              <div className="flex items-center gap-2 font-display font-bold text-sm sm:text-base mb-1">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Jawabanmu Benar!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    <span>
                      Kurang Tepat — Jawaban Benar: {OPTION_LETTERS[currentQ.correctIndex]}
                    </span>
                  </>
                )}
              </div>
              <p className="text-xs sm:text-sm leading-relaxed">
                {currentQ.explanation}
              </p>
            </div>
          )}
        </div>

        {/* Sticky Next Action */}
        <div className="shrink-0 flex items-center justify-between px-4 py-3 bg-slate-50 border-t border-slate-200">
          <span className="text-xs text-slate-500">
            {hasAnswered
              ? 'Baca pembahasan singkat lalu lanjutkan.'
              : 'Pilih salah satu jawaban A, B, C, atau D.'}
          </span>
          <button
            type="button"
            disabled={!hasAnswered}
            onClick={handleNext}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer min-h-[44px] ${subject.theme.accentBg} ${subject.theme.accentBgHover}`}
          >
            <span>
              {currentIdx + 1 >= totalQ ? 'Lihat Skor Akhir' : 'Soal Berikutnya'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
