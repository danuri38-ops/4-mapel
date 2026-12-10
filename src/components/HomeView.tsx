import React from 'react';
import {
  BookOpen,
  Compass,
  Puzzle,
  PlayCircle,
  Trophy,
  PenLine,
  GraduationCap,
  Atom,
  Calculator,
  BookText,
  Languages,
  ArrowRight,
} from 'lucide-react';
import { ActivityId, SubjectData, SubjectId } from '../types';
import { SUBJECT_LIST } from '../data/curriculum';

interface HomeViewProps {
  activeSubject: SubjectData;
  onSelectSubject: (id: SubjectId) => void;
  onSelectActivity: (activity: ActivityId) => void;
  quizScores: Partial<Record<SubjectId, number>>;
}

const SUBJECT_ICONS: Record<SubjectId, React.ReactNode> = {
  ipas: <Atom className="w-5 h-5" />,
  matematika: <Calculator className="w-5 h-5" />,
  bind: <BookText className="w-5 h-5" />,
  bing: <Languages className="w-5 h-5" />,
};

interface ActivityCardConfig {
  id: Exclude<ActivityId, 'home'>;
  number: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  bgClass: string;
  iconBgClass: string;
  borderClass: string;
}

const ACTIVITIES: ActivityCardConfig[] = [
  {
    id: 'materi',
    number: '01',
    title: 'Materi & Konsep Kunci',
    subtitle: 'Ringkasan kisi-kisi & contoh soal',
    icon: <BookOpen className="w-6 h-6 text-sky-700" />,
    bgClass: 'bg-sky-50 hover:bg-sky-100/90',
    iconBgClass: 'bg-sky-200/80',
    borderClass: 'border-sky-200',
  },
  {
    id: 'diagram',
    number: '02',
    title: 'Diagram Interaktif',
    subtitle: 'Klik titik untuk lihat fungsi bagian',
    icon: <Compass className="w-6 h-6 text-amber-700" />,
    bgClass: 'bg-amber-50 hover:bg-amber-100/90',
    iconBgClass: 'bg-amber-200/80',
    borderClass: 'border-amber-200',
  },
  {
    id: 'dragdrop',
    number: '03',
    title: 'Cocokkan Label',
    subtitle: 'Seret & tempel label ke diagram',
    icon: <Puzzle className="w-6 h-6 text-violet-700" />,
    bgClass: 'bg-violet-50 hover:bg-violet-100/90',
    iconBgClass: 'bg-violet-200/80',
    borderClass: 'border-violet-200',
  },
  {
    id: 'simulasi',
    number: '04',
    title: 'Animasi Simulasi',
    subtitle: 'Lihat alur proses bertahap',
    icon: <PlayCircle className="w-6 h-6 text-emerald-700" />,
    bgClass: 'bg-emerald-50 hover:bg-emerald-100/90',
    iconBgClass: 'bg-emerald-200/80',
    borderClass: 'border-emerald-200',
  },
  {
    id: 'kuis',
    number: '05',
    title: 'Kuis Cerdas Cermat',
    subtitle: '10 soal pilihan ganda & pembahasan',
    icon: <Trophy className="w-6 h-6 text-rose-700" />,
    bgClass: 'bg-rose-50 hover:bg-rose-100/90',
    iconBgClass: 'bg-rose-200/80',
    borderClass: 'border-rose-200',
  },
  {
    id: 'refleksi',
    number: '06',
    title: 'Refleksi Belajar',
    subtitle: 'Catat pemahaman & ringkasan',
    icon: <PenLine className="w-6 h-6 text-orange-700" />,
    bgClass: 'bg-orange-50 hover:bg-orange-100/90',
    iconBgClass: 'bg-orange-200/80',
    borderClass: 'border-orange-200',
  },
  {
    id: 'panduan',
    number: '07',
    title: 'Panduan Guru',
    subtitle: 'Tujuan, langkah kelas & tips',
    icon: <GraduationCap className="w-6 h-6 text-teal-700" />,
    bgClass: 'bg-teal-50 hover:bg-teal-100/90',
    iconBgClass: 'bg-teal-200/80',
    borderClass: 'border-teal-200',
  },
];

export const HomeView: React.FC<HomeViewProps> = ({
  activeSubject,
  onSelectSubject,
  onSelectActivity,
  quizScores,
}) => {
  const savedScore = quizScores[activeSubject.id];

  return (
    <div className="flex flex-col h-full w-full max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-5 gap-3 sm:gap-4 overflow-hidden">
      {/* Arena Header */}
      <header className="shrink-0 flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-2 border-b border-slate-200">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-slate-500">
            Kelas 6 SD · Kisi-Kisi Tes Akademik Lomba Cerdas Cermat
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
            Arena Cerdas Cermat
          </h1>
        </div>
        <div className="flex items-center gap-3 text-sm text-slate-600">
          <span>Mapel Aktif:</span>
          <strong className={`font-bold ${activeSubject.theme.accentText}`}>
            {activeSubject.name}
          </strong>
          {typeof savedScore === 'number' && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num font-bold text-slate-800">
                Skor Kuis: {savedScore}/100
              </span>
            </>
          )}
        </div>
      </header>

      {/* Integrated 4-Subject Selector */}
      <section aria-label="Pilih Mata Pelajaran" className="shrink-0">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {SUBJECT_LIST.map((subject) => {
            const isActive = subject.id === activeSubject.id;
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className={`group flex items-center gap-3 p-3 sm:px-4 sm:py-3 rounded-2xl border text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${subject.theme.ringColor} ${
                  isActive
                    ? `${subject.theme.accentBg} text-white border-transparent shadow-sm`
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : `${subject.theme.accentSoft} ${subject.theme.accentText}`
                  }`}
                >
                  {SUBJECT_ICONS[subject.id]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-bold text-sm sm:text-base truncate">
                    {subject.name}
                  </div>
                  <div
                    className={`text-xs truncate ${
                      isActive ? 'text-white/85' : 'text-slate-500'
                    }`}
                  >
                    {subject.topics.length} Topik · 10 Soal
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 7 Activity Colorful Grid (Internal scroll only on very short screens) */}
      <section
        aria-label="Pilih Aktivitas Belajar"
        className="flex-1 min-h-0 flex flex-col justify-between gap-3 overflow-y-auto panel-scroll pr-0.5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5 auto-rows-fr">
          {ACTIVITIES.map((act, index) => {
            const isPanduan = index === 6;
            return (
              <button
                key={act.id}
                type="button"
                onClick={() => onSelectActivity(act.id)}
                className={`group relative flex items-center gap-3.5 p-3.5 sm:p-4 rounded-2xl border text-left transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 min-h-[76px] ${
                  act.bgClass
                } ${act.borderClass} ${
                  isPanduan ? 'sm:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${act.iconBgClass}`}
                >
                  {act.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-500">
                    <span className="font-mono-num">{act.number}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{activeSubject.shortName}</span>
                  </div>
                  <h2 className="font-display font-bold text-base sm:text-lg text-slate-900 leading-snug">
                    {act.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 truncate">
                    {act.subtitle}
                  </p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-slate-800 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Clean Minimal Footer */}
        <footer className="shrink-0 flex flex-wrap items-center justify-between gap-2 pt-1 text-xs text-slate-500">
          <span>
            {activeSubject.name}: {activeSubject.tagline}
          </span>
          <span>Disusun oleh Puja Setiawan · Situs Belajar Interaktif</span>
        </footer>
      </section>
    </div>
  );
};
