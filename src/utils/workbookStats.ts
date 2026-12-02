import type { ChapterUnit, MockExam, MultipleChoiceQuestion } from '../types/workbook';

export interface WorkbookTotals {
  chapterUnits: number;
  mockExams: number;
  subsectionMCQs: number;
  selfTestMCQs: number;
  mockExamMCQs: number;
  totalMCQs: number;
  curatedProblems: number;
  unitEssays: number;
  mockExamEssays: number;
  totalEssays: number;
  grandTotalProblems: number;
}

export function computeWorkbookTotals(
  units: ChapterUnit[],
  mockExams: MockExam[]
): WorkbookTotals {
  const subsectionMCQs = units.reduce((sum, u) => sum + u.subsectionMCQs.length, 0);
  const selfTestMCQs = units.reduce(
    (sum, u) => sum + u.selfTestGroups.reduce((s, g) => s + g.questions.length, 0),
    0
  );
  const mockExamMCQs = mockExams.reduce((sum, m) => sum + m.mcQuestions.length, 0);
  const curatedProblems = units.reduce((sum, u) => sum + u.curatedProblems.length, 0);
  const unitEssays = units.reduce((sum, u) => sum + u.essayQuestions.length, 0);
  const mockExamEssays = mockExams.reduce((sum, m) => sum + m.essayQuestions.length, 0);

  const totalMCQs = subsectionMCQs + selfTestMCQs + mockExamMCQs;
  const totalEssays = unitEssays + mockExamEssays;
  const grandTotalProblems = totalMCQs + curatedProblems + totalEssays;

  return {
    chapterUnits: units.length,
    mockExams: mockExams.length,
    subsectionMCQs,
    selfTestMCQs,
    mockExamMCQs,
    totalMCQs,
    curatedProblems,
    unitEssays,
    mockExamEssays,
    totalEssays,
    grandTotalProblems,
  };
}

export function getAllMCQs(units: ChapterUnit[], mockExams: MockExam[]): MultipleChoiceQuestion[] {
  const all: MultipleChoiceQuestion[] = [];
  for (const u of units) {
    all.push(...u.subsectionMCQs);
    for (const g of u.selfTestGroups) {
      all.push(...g.questions);
    }
  }
  for (const m of mockExams) {
    all.push(...m.mcQuestions);
  }
  return all;
}

export function scoreQuizAttempt(
  questions: MultipleChoiceQuestion[],
  selectedAnswers: Record<string, number>
): { answered: number; correct: number; total: number; accuracyPct: number } {
  let answered = 0;
  let correct = 0;
  for (const q of questions) {
    const pick = selectedAnswers[q.id];
    if (typeof pick === 'number') {
      answered += 1;
      if (pick === q.answerIndex) {
        correct += 1;
      }
    }
  }
  const accuracyPct = answered === 0 ? 0 : Math.round((correct / answered) * 100);
  return { answered, correct, total: questions.length, accuracyPct };
}

export function toggleChoiceSelection(
  prev: Record<string, number>,
  questionId: string,
  choiceIndex: number
): Record<string, number> {
  if (prev[questionId] === choiceIndex) {
    const next = { ...prev };
    delete next[questionId];
    return next;
  }
  return { ...prev, [questionId]: choiceIndex };
}

export interface MockExamGradeSummary {
  answered: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  total: number;
  earnedPoints: number;
  maxPoints: number;
  scorePct: number;
}

export function gradeMockExamMC(
  questions: MultipleChoiceQuestion[],
  selectedAnswers: Record<string, number>,
  pointsEach: number
): MockExamGradeSummary {
  let answered = 0;
  let correct = 0;
  let incorrect = 0;

  for (const q of questions) {
    const pick = selectedAnswers[q.id];
    if (typeof pick === 'number') {
      answered += 1;
      if (pick === q.answerIndex) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    }
  }

  const total = questions.length;
  const unanswered = total - answered;
  const earnedPoints = correct * pointsEach;
  const maxPoints = total * pointsEach;
  const scorePct = total === 0 ? 0 : Math.round((correct / total) * 100);

  return {
    answered,
    correct,
    incorrect,
    unanswered,
    total,
    earnedPoints,
    maxPoints,
    scorePct,
  };
}

export function computeEssaySelfScoreTotal(
  essays: { id: string; points: number }[],
  selfScores: Record<string, number>
): { scoredCount: number; earnedPoints: number; maxPoints: number } {
  let scoredCount = 0;
  let earnedPoints = 0;
  let maxPoints = 0;
  for (const e of essays) {
    maxPoints += e.points;
    const val = selfScores[e.id];
    if (typeof val === 'number' && !Number.isNaN(val)) {
      scoredCount += 1;
      earnedPoints += Math.max(0, Math.min(e.points, val));
    }
  }
  return { scoredCount, earnedPoints, maxPoints };
}


