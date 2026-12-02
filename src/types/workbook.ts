export type UnitKey = 'ch12' | 'spec' | 'ch13' | 'mock1' | 'mock2';

export type ChoiceLetter = 'a' | 'b' | 'c' | 'd';

export type DifficultyLevel = 'Fundamental' | 'Core' | 'Advanced';

export interface SummaryTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface SummarySection {
  code: string;
  title: string;
  points: string[];
  keyFormulaOrReagent?: string;
}

export interface UnitSummary {
  overview: string;
  examTips: string[];
  sections: SummarySection[];
  tables: SummaryTable[];
}

export interface MultipleChoiceQuestion {
  id: string;
  number: number;
  sectionTag: string;
  sourceNote?: string;
  difficulty: DifficultyLevel;
  prompt: string;
  diagramId?: string;
  choices: [string, string, string, string];
  answerIndex: 0 | 1 | 2 | 3; // 0=a, 1=b, 2=c, 3=d
  explanation: string;
  verificationNote?: string;
}

export interface TextbookProblem {
  id: string;
  number: number;
  textbookRef: string;
  topicTag: string;
  difficulty: 'Core' | 'Advanced';
  prompt: string;
  subQuestions?: string[];
  diagramId?: string;
  answer: string;
  solutionSteps: string[];
  verificationNote?: string;
}

export interface EssayQuestion {
  id: string;
  number: number;
  topicTag: string;
  points: number;
  prompt: string;
  subQuestions?: string[];
  diagramId?: string;
  modelAnswer: string;
  gradingRubric: string[];
  verificationNote?: string;
}

export interface ChapterUnit {
  key: 'ch12' | 'spec' | 'ch13';
  code: string;
  title: string;
  subtitle: string;
  sourceFiles: string[];
  summary: UnitSummary;
  subsectionMCQs: MultipleChoiceQuestion[];
  selfTestGroups: {
    groupTitle: string;
    sourceRef: string;
    questions: MultipleChoiceQuestion[];
  }[];
  curatedProblems: TextbookProblem[];
  essayQuestions: EssayQuestion[];
}

export interface MockExam {
  key: 'mock1' | 'mock2';
  setNumber: 1 | 2;
  title: string;
  subtitle: string;
  timeLimitMinutes: number;
  totalPoints: number;
  mcPointsEach: number;
  instructions: string[];
  mcQuestions: MultipleChoiceQuestion[]; // exactly 40
  essayQuestions: EssayQuestion[]; // exactly 8
}

export interface AuditPassRecord {
  passNumber: 1 | 2 | 3;
  title: string;
  scope: string;
  findingsFixed: string[];
}
