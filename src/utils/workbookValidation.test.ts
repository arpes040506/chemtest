import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTER_UNITS, MOCK_EXAMS } from '../data/workbookBundle.ts';
import {
  computeEssaySelfScoreTotal,
  computeWorkbookTotals,
  getAllMCQs,
  gradeMockExamMC,
  scoreQuizAttempt,
  toggleChoiceSelection,
} from './workbookStats.ts';
import {
  calcChemicalShiftPpm,
  calcDoU,
  calcEnantiomericExcess,
  calcExactMass,
  calcNominalMass,
  calcReactionDeltaH,
  calcShiftHz,
  indexToLetter,
} from './chemMath.ts';
import { DIAGRAM_IDS } from '../components/ChemDiagram.tsx';

test('Workbook exact structural counts match professor specification', () => {
  const totals = computeWorkbookTotals(CHAPTER_UNITS, MOCK_EXAMS);

  // 3 units: Ch. 12, Spec A-C combined, Ch. 13
  assert.equal(totals.chapterUnits, 3);
  assert.equal(totals.mockExams, 2);

  // Unit-by-unit essay & self-test requirements
  const [ch12, spec, ch13] = CHAPTER_UNITS;
  assert.equal(ch12.essayQuestions.length, 10, 'Ch. 12 must have 10 essay questions');
  assert.equal(spec.essayQuestions.length, 10, 'Spec A-C must have 10 essay questions');
  assert.equal(ch13.essayQuestions.length, 10, 'Ch. 13 must have 10 essay questions');

  assert.equal(ch12.selfTestGroups[0].questions.length, 10, 'Ch. 12 Self-Test must have 10 Qs');
  assert.equal(spec.selfTestGroups.length, 3, 'Spec unit must include A, B, and C Self-Test groups');
  assert.equal(spec.selfTestGroups[0].questions.length, 6, 'Spec A Self-Test must have 6 Qs');
  assert.equal(spec.selfTestGroups[1].questions.length, 6, 'Spec B Self-Test must have 6 Qs');
  assert.equal(spec.selfTestGroups[2].questions.length, 10, 'Spec C Self-Test must have 10 Qs');
  assert.equal(ch13.selfTestGroups[0].questions.length, 10, 'Ch. 13 Self-Test must have 10 Qs');

  // Mock Exam 1 & 2: 40 MC + 8 Free-Response each
  assert.equal(MOCK_EXAMS[0].mcQuestions.length, 40, 'Mock Exam 1 must have 40 MCQs');
  assert.equal(MOCK_EXAMS[0].essayQuestions.length, 8, 'Mock Exam 1 must have 8 essays');
  assert.equal(MOCK_EXAMS[1].mcQuestions.length, 40, 'Mock Exam 2 must have 40 MCQs');
  assert.equal(MOCK_EXAMS[1].essayQuestions.length, 8, 'Mock Exam 2 must have 8 essays');

  assert.equal(totals.totalMCQs, 170);
  assert.equal(totals.curatedProblems, 36);
  assert.equal(totals.totalEssays, 46);
  assert.equal(totals.grandTotalProblems, 252);
});

test('Pass 1-3 Integrity Audit: unique IDs, valid choices, valid diagram IDs, zero draft leakage, English-only text', () => {
  const seenIds = new Set<string>();
  const validDiagrams = new Set<string>(DIAGRAM_IDS);
  const forbiddenDraftPattern = /\b(WAIT|TODO|FIXME|check H count|let us check)\b/i;
  const hangulPattern = /[\uAC00-\uD7A3]/;

  const checkText = (label: string, text: string) => {
    assert.ok(text.trim().length > 0, `${label} must not be empty`);
    assert.equal(forbiddenDraftPattern.test(text), false, `${label} contains draft note: ${text}`);
    assert.equal(hangulPattern.test(text), false, `${label} must be 100% English (found Korean): ${text}`);
  };

  for (const unit of CHAPTER_UNITS) {
    checkText(`${unit.key}.title`, unit.title);
    checkText(`${unit.key}.overview`, unit.summary.overview);

    const allUnitMcqs = [
      ...unit.subsectionMCQs,
      ...unit.selfTestGroups.flatMap((g) => g.questions),
    ];

    for (const q of allUnitMcqs) {
      assert.equal(seenIds.has(q.id), false, `Duplicate ID: ${q.id}`);
      seenIds.add(q.id);
      assert.equal(q.choices.length, 4, `${q.id} must have 4 choices`);
      assert.ok(q.answerIndex >= 0 && q.answerIndex <= 3, `${q.id} answerIndex out of range`);
      if (q.diagramId) {
        assert.ok(validDiagrams.has(q.diagramId), `${q.id} references unknown diagramId: ${q.diagramId}`);
      }
      checkText(`${q.id}.prompt`, q.prompt);
      checkText(`${q.id}.explanation`, q.explanation);
      q.choices.forEach((c, idx) => checkText(`${q.id}.choice[${idx}]`, c));

      // Verify the explanation explicitly references the matching answer letter "(a)" or ", a)"
      const expectedLetter = indexToLetter(q.answerIndex);
      const letterPattern = new RegExp(`(\\(${expectedLetter}[\\),]|,\\s*${expectedLetter}\\))`);
      assert.ok(
        letterPattern.test(q.explanation),
        `${q.id}: explanation should explicitly confirm answer letter (${expectedLetter}) — got: ${q.explanation}`
      );
    }

    for (const p of unit.curatedProblems) {
      assert.equal(seenIds.has(p.id), false, `Duplicate ID: ${p.id}`);
      seenIds.add(p.id);
      if (p.diagramId) {
        assert.ok(validDiagrams.has(p.diagramId), `${p.id} references unknown diagramId: ${p.diagramId}`);
      }
      checkText(`${p.id}.prompt`, p.prompt);
      checkText(`${p.id}.answer`, p.answer);
      assert.ok(p.solutionSteps.length >= 2, `${p.id} must have at least 2 solution steps`);
      p.solutionSteps.forEach((s, i) => checkText(`${p.id}.step[${i}]`, s));
    }

    for (const e of unit.essayQuestions) {
      assert.equal(seenIds.has(e.id), false, `Duplicate ID: ${e.id}`);
      seenIds.add(e.id);
      if (e.diagramId) {
        assert.ok(validDiagrams.has(e.diagramId), `${e.id} references unknown diagramId: ${e.diagramId}`);
      }
      checkText(`${e.id}.prompt`, e.prompt);
      checkText(`${e.id}.modelAnswer`, e.modelAnswer);
      assert.ok(e.gradingRubric.length >= 1, `${e.id} must have grading rubric`);
      e.gradingRubric.forEach((r, i) => checkText(`${e.id}.rubric[${i}]`, r));
    }
  }

  for (const exam of MOCK_EXAMS) {
    exam.mcQuestions.forEach((q, idx) => {
      assert.equal(q.number, idx + 1, `${exam.key} MC numbering mismatch at ${q.id}`);
      assert.equal(seenIds.has(q.id), false, `Duplicate ID: ${q.id}`);
      seenIds.add(q.id);
      assert.equal(q.choices.length, 4);
      assert.ok(q.answerIndex >= 0 && q.answerIndex <= 3);
      if (q.diagramId) {
        assert.ok(validDiagrams.has(q.diagramId), `${q.id} unknown diagramId: ${q.diagramId}`);
      }
      checkText(`${q.id}.prompt`, q.prompt);
      checkText(`${q.id}.explanation`, q.explanation);
      q.choices.forEach((c, i) => checkText(`${q.id}.choice[${i}]`, c));
      const expectedLetter = indexToLetter(q.answerIndex);
      const letterPattern = new RegExp(`(\\(${expectedLetter}[\\),]|,\\s*${expectedLetter}\\))`);
      assert.ok(
        letterPattern.test(q.explanation),
        `${q.id}: explanation must explicitly confirm answer letter (${expectedLetter}) — got: ${q.explanation}`
      );
    });

    exam.essayQuestions.forEach((e, idx) => {
      assert.equal(e.number, idx + 1, `${exam.key} Essay numbering mismatch at ${e.id}`);
      assert.equal(seenIds.has(e.id), false, `Duplicate ID: ${e.id}`);
      seenIds.add(e.id);
      if (e.diagramId) {
        assert.ok(validDiagrams.has(e.diagramId), `${e.id} unknown diagramId: ${e.diagramId}`);
      }
      checkText(`${e.id}.prompt`, e.prompt);
      checkText(`${e.id}.modelAnswer`, e.modelAnswer);
      e.gradingRubric.forEach((r, i) => checkText(`${e.id}.rubric[${i}]`, r));
    });
  }
});

test('Pass 2 Quantitative Chemistry Math Audit (DoU, MS, HRMS, BDE, NMR, ee%)', () => {
  // Ch. 12 Self-Test Q1 erratum proof: C15H26 -> C15H28
  assert.equal(calcDoU({ C: 15, H: 26 }), 3);
  assert.equal(calcDoU({ C: 15, H: 28 }), 2);

  // Mock 1 Q2 & Q18 & Mock 2 Q2
  assert.equal(calcDoU({ C: 12, H: 18 }), 4);
  assert.equal(calcDoU({ C: 12, H: 22 }), 2);
  assert.equal(calcDoU({ C: 8, H: 9, N: 1, O: 2 }), 5);
  assert.equal(calcDoU({ C: 18, H: 30, O: 2 }), 4);
  assert.equal(calcDoU({ C: 18, H: 36, O: 2 }), 1);

  // MS nominal & exact masses
  assert.equal(calcNominalMass({ C: 4, H: 11, N: 1 }), 73);
  assert.equal(calcNominalMass({ C: 4, H: 9, Br: 1 }), 136);
  assert.equal(calcNominalMass({ C: 7, H: 14, O: 1 }), 114);
  assert.equal(calcNominalMass({ C: 6, H: 5, Br: 1 }), 156);
  assert.equal(calcNominalMass({ C: 9, H: 11, Cl: 1, O: 1 }), 170);
  assert.equal(calcNominalMass({ C: 8, H: 8, O: 2 }), 136);
  assert.equal(calcNominalMass({ C: 9, H: 9, Br: 1, O: 1 }), 212);
  assert.equal(calcExactMass({ C: 5, H: 10, O: 1 }), 86.0732);
  assert.equal(calcExactMass({ C: 4, H: 8, O: 1 }), 72.0576);

  // BDE reaction enthalpies (kJ/mol)
  assert.equal(calcReactionDeltaH([423, 193], [293, 366]), -43); // Ethane bromination
  assert.equal(calcReactionDeltaH([400, 243], [355, 431]), -143); // Cyclopentane chlorination
  assert.equal(calcReactionDeltaH([412, 243], [354, 431]), -130); // Propane chlorination
  assert.equal(calcReactionDeltaH([404], [366]), 38); // Isobutane bromination RDS

  // NMR shift conversions & ee%
  assert.equal(calcChemicalShiftPpm(960, 300), 3.2);
  assert.equal(calcShiftHz(3.2, 500), 1600);
  assert.equal(calcShiftHz(7.25, 400), 2900);
  assert.equal(calcEnantiomericExcess(96, 4), 92);
});

test('Interactive quiz scoring, re-click toggle, and deferred exam grading behave accurately', () => {
  const all = getAllMCQs(CHAPTER_UNITS, MOCK_EXAMS);
  assert.equal(all.length, 170);

  const sample = all.slice(0, 4);
  let picks: Record<string, number> = {};
  picks = toggleChoiceSelection(picks, sample[0].id, sample[0].answerIndex);
  assert.equal(picks[sample[0].id], sample[0].answerIndex);

  // Re-clicking the same option reverts to unselected state
  picks = toggleChoiceSelection(picks, sample[0].id, sample[0].answerIndex);
  assert.equal(sample[0].id in picks, false);

  // Re-select and build a 3-answered sample (2 correct, 1 wrong, 1 unanswered)
  picks = toggleChoiceSelection(picks, sample[0].id, sample[0].answerIndex);
  picks = toggleChoiceSelection(picks, sample[1].id, sample[1].answerIndex);
  picks = toggleChoiceSelection(picks, sample[2].id, (sample[2].answerIndex + 1) % 4);

  const result = scoreQuizAttempt(sample, picks);
  assert.deepEqual(result, { answered: 3, correct: 2, total: 4, accuracyPct: 67 });

  // Exam grading math (40 MCQs x 2 pts = 80 pts)
  const exam1 = MOCK_EXAMS[0];
  const examPicks: Record<string, number> = {};
  exam1.mcQuestions.forEach((q, idx) => {
    if (idx < 30) {
      examPicks[q.id] = q.answerIndex; // 30 correct
    } else if (idx < 37) {
      examPicks[q.id] = (q.answerIndex + 1) % 4; // 7 incorrect
    }
    // 3 unanswered
  });

  const examGrade = gradeMockExamMC(exam1.mcQuestions, examPicks, exam1.mcPointsEach);
  assert.deepEqual(examGrade, {
    answered: 37,
    correct: 30,
    incorrect: 7,
    unanswered: 3,
    total: 40,
    earnedPoints: 60,
    maxPoints: 80,
    scorePct: 75,
  });

  // Part II Free-Response self-score check (8 essays x 10 pts = 80 pts)
  const essayScore = computeEssaySelfScoreTotal(exam1.essayQuestions, {
    [exam1.essayQuestions[0].id]: 10,
    [exam1.essayQuestions[1].id]: 8,
    [exam1.essayQuestions[2].id]: 15, // clamped to max 10
  });
  assert.deepEqual(essayScore, { scoredCount: 3, earnedPoints: 28, maxPoints: 80 });
});

