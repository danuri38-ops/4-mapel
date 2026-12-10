import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ActivityId, SubjectId } from './types';
import { SUBJECTS, SUBJECT_LIST } from './data/curriculum';
import { HomeView } from './components/HomeView';
import { MateriView } from './components/MateriView';
import { DiagramView } from './components/DiagramView';
import { DragDropView } from './components/DragDropView';
import { SimulasiView } from './components/SimulasiView';
import { KuisView } from './components/KuisView';
import { RefleksiView } from './components/RefleksiView';
import { PanduanGuruView } from './components/PanduanGuruView';

const ACTIVITY_TITLES: Record<Exclude<ActivityId, 'home'>, string> = {
  materi: 'Materi & Konsep Kunci',
  diagram: 'Diagram Berlabel Interaktif',
  dragdrop: 'Cocokkan Label',
  simulasi: 'Animasi & Simulasi Konsep',
  kuis: 'Kuis Interaktif Cerdas Cermat',
  refleksi: 'Refleksi Belajar',
  panduan: 'Panduan Guru',
};

export default function App() {
  const [activeSubjectId, setActiveSubjectId] = useState<SubjectId>('ipas');
  const [activeView, setActiveView] = useState<ActivityId>('home');
  const [quizScores, setQuizScores] = useState<Partial<Record<SubjectId, number>>>({});

  const activeSubject = SUBJECTS[activeSubjectId];

  const handleFinishQuiz = (score: number) => {
    setQuizScores((prev) => ({
      ...prev,
      [activeSubjectId]: score,
    }));
  };

  return (
    <div className="h-[100dvh] w-full overflow-hidden flex flex-col bg-slate-50 text-slate-900">
      {activeView === 'home' ? (
        <main className="flex-1 min-h-0 overflow-hidden">
          <HomeView
            activeSubject={activeSubject}
            onSelectSubject={setActiveSubjectId}
            onSelectActivity={setActiveView}
            quizScores={quizScores}
          />
        </main>
      ) : (
        <>
          {/* Fixed Compact Top Bar on Activity Screens */}
          <header className="shrink-0 bg-white border-b border-slate-200 px-3 sm:px-6 py-2.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setActiveView('home')}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs sm:text-sm font-bold text-slate-800 cursor-pointer shrink-0 min-h-[40px] whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Beranda</span>
              </button>

              <div className="min-w-0">
                <h1 className="font-display font-extrabold text-sm sm:text-lg text-slate-900 truncate">
                  {ACTIVITY_TITLES[activeView]}
                </h1>
              </div>
            </div>

            {/* Quick Subject Switcher (hidden on Panduan Guru where all 4 subjects are covered together) */}
            {activeView !== 'panduan' && (
              <nav
                aria-label="Pindah Mata Pelajaran"
                className="flex items-center gap-1 p-1 bg-slate-100 rounded-xl shrink-0 overflow-x-auto"
              >
                {SUBJECT_LIST.map((sub) => {
                  const active = sub.id === activeSubjectId;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setActiveSubjectId(sub.id)}
                      className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[34px] ${
                        active
                          ? `${sub.theme.accentBg} text-white shadow-xs`
                          : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                      }`}
                    >
                      {sub.shortName}
                    </button>
                  );
                })}
              </nav>
            )}
          </header>

          {/* Main Activity Workspace */}
          <main className="flex-1 min-h-0 overflow-hidden p-3 sm:p-5">
            {activeView === 'materi' && <MateriView subject={activeSubject} />}
            {activeView === 'diagram' && <DiagramView subject={activeSubject} />}
            {activeView === 'dragdrop' && <DragDropView subject={activeSubject} />}
            {activeView === 'simulasi' && <SimulasiView subject={activeSubject} />}
            {activeView === 'kuis' && (
              <KuisView
                subject={activeSubject}
                onFinishQuiz={handleFinishQuiz}
                onBackHome={() => setActiveView('home')}
              />
            )}
            {activeView === 'refleksi' && <RefleksiView subject={activeSubject} />}
            {activeView === 'panduan' && <PanduanGuruView />}
          </main>
        </>
      )}
    </div>
  );
}
