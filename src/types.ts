export type SubjectId = 'ipas' | 'matematika' | 'bind' | 'bing';

export type ActivityId =
  | 'home'
  | 'materi'
  | 'diagram'
  | 'dragdrop'
  | 'simulasi'
  | 'kuis'
  | 'refleksi'
  | 'panduan';

export interface TopicItem {
  id: string;
  title: string;
  indicator: string;
  summary: string;
  keyPoints: string[];
  exampleBox: {
    label: string;
    content: string;
  };
}

export interface DiagramHotspot {
  id: string;
  number: number;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  name: string;
  role: string;
  detail: string;
}

export interface DragTarget {
  id: string;
  label: string;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  hint: string;
}

export interface SimulationStage {
  step: number;
  title: string;
  badge: string;
  description: string;
  keyTakeaway: string;
}

export interface QuizQuestion {
  id: string;
  topicTag: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface SubjectTheme {
  accentHex: string;
  accentBg: string;
  accentBgHover: string;
  accentSoft: string;
  accentBorder: string;
  accentText: string;
  ringColor: string;
}

export interface SubjectData {
  id: SubjectId;
  name: string;
  shortName: string;
  tagline: string;
  theme: SubjectTheme;
  topics: TopicItem[];
  diagramTitle: string;
  diagramSubtitle: string;
  diagramHotspots: DiagramHotspot[];
  dragTitle: string;
  dragInstruction: string;
  dragTargets: DragTarget[];
  simulationTitle: string;
  simulationSubtitle: string;
  simulationStages: SimulationStage[];
  quizQuestions: QuizQuestion[];
  reflectionPrompts: string[];
  learnedSummary: string[];
}
