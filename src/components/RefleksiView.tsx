import React, { useState, useEffect } from 'react';
import { CheckCircle2, Trash2, BookCheck } from 'lucide-react';
import { SubjectData } from '../types';

interface RefleksiViewProps {
  subject: SubjectData;
}

export const RefleksiView: React.FC<RefleksiViewProps> = ({ subject }) => {
  const storageKey = `acc_refleksi_${subject.id}`;
  const [answers, setAnswers] = useState<string[]>([]);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setAnswers(parsed);
          return;
        }
      }
    } catch {
      // ignore storage read issues
    }
    setAnswers(subject.reflectionPrompts.map(() => ''));
  }, [storageKey, subject.reflectionPrompts]);

  const handleChange = (index: number, value: string) => {
    const next = [...answers];
    next[index] = value;
    setAnswers(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next));
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 1200);
    } catch {
      // ignore storage write issues
    }
  };

  const handleClear = () => {
    const empty = subject.reflectionPrompts.map(() => '');
    setAnswers(empty);
    try {
      window.localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  return (
    <div className="h-full w-full flex flex-col lg:flex-row gap-3 sm:gap-4 min-h-0">
      {/* Left: Reflection Questions Form */}
      <div className="flex-1 min-h-0 bg-white rounded-2xl border border-slate-200 flex flex-col overflow-hidden">
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-3 bg-slate-50 border-b border-slate-200">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-slate-900">
              Refleksi Belajar · {subject.name}
            </h2>
            <p className="text-xs text-slate-500">
              Tuliskan pendapatmu sendiri — catatan tersimpan otomatis di perangkat ini
            </p>
          </div>
          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="text-xs font-bold text-emerald-700">
                Tersimpan
              </span>
            )}
            <button
              type="button"
              onClick={handleClear}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-xs font-bold text-slate-700 cursor-pointer min-h-[38px]"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Kosongkan</span>
            </button>
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto panel-scroll p-4 sm:p-6 space-y-4">
          {subject.reflectionPrompts.map((prompt, idx) => (
            <div key={idx} className="space-y-1.5">
              <label
                htmlFor={`ref-${subject.id}-${idx}`}
                className="block text-sm font-bold text-slate-800"
              >
                <span className={`font-mono-num mr-1.5 ${subject.theme.accentText}`}>
                  {idx + 1}.
                </span>
                {prompt}
              </label>
              <textarea
                id={`ref-${subject.id}-${idx}`}
                rows={2}
                value={answers[idx] ?? ''}
                onChange={(e) => handleChange(idx, e.target.value)}
                placeholder="Tulis jawaban atau catatanmu di sini..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 focus:bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 resize-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Right: Yang Sudah Kupelajari Summary */}
      <aside className="lg:w-88 shrink-0 bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 flex flex-col gap-3 overflow-y-auto panel-scroll max-h-[36%] lg:max-h-full">
        <div className="flex items-center gap-2">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${subject.theme.accentSoft} ${subject.theme.accentText}`}>
            <BookCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-900">
              Yang Sudah Kupelajari
            </h3>
            <p className="text-xs text-slate-500">{subject.name} · Ringkasan Inti</p>
          </div>
        </div>

        <ul className="space-y-2.5">
          {subject.learnedSummary.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs sm:text-sm text-slate-700 leading-relaxed"
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${subject.theme.accentText}`}
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
};
