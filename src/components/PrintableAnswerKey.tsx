import React from 'react';
import { AUDIT_PASS_LOG, CHAPTER_UNITS, MOCK_EXAMS, WORKBOOK_META } from '../data/workbookBundle';
import { computeWorkbookTotals } from '../utils/workbookStats';
import { indexToLetter } from '../utils/chemMath';
import type { ChapterUnit, MockExam, MultipleChoiceQuestion } from '../types/workbook';

const QuickAnswerGrid: React.FC<{ title: string; questions: MultipleChoiceQuestion[] }> = ({
  title,
  questions,
}) => (
  <div className="mb-5 print-avoid-break">
    <div className="text-[9.5pt] font-bold text-[#1E3A5F] mb-1.5">{title}</div>
    <div className="grid grid-cols-10 gap-1 text-[8.5pt]">
      {questions.map((q) => (
        <div
          key={q.id}
          className="border border-stone-300 rounded px-1.5 py-1 text-center bg-stone-50"
        >
          <span className="text-stone-500 mr-1">{q.number}.</span>
          <strong className="text-[#991B1B] uppercase">{indexToLetter(q.answerIndex)}</strong>
        </div>
      ))}
    </div>
  </div>
);

const PrintMCQSolutionList: React.FC<{ title: string; questions: MultipleChoiceQuestion[] }> = ({
  title,
  questions,
}) => (
  <section className="mb-6">
    <h3 className="text-[11pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1 mb-3">
      {title}
    </h3>
    {questions.map((q) => {
      const letter = indexToLetter(q.answerIndex);
      return (
        <div key={q.id} className="print-answer-block">
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <div className="font-bold text-[9.5pt] text-[#111827]">
              Q{q.number}. Answer:{' '}
              <span className="text-[#991B1B]">
                ({letter}) {q.choices[q.answerIndex]}
              </span>
            </div>
            <span className="text-[8pt] text-stone-500">{q.sectionTag}</span>
          </div>
          <p className="text-[9pt] text-[#374151] leading-relaxed pl-3">{q.explanation}</p>
          {q.verificationNote && (
            <p className="text-[8.5pt] text-[#047857] font-semibold mt-1 pl-3">
              [Audit Verification] {q.verificationNote}
            </p>
          )}
        </div>
      );
    })}
  </section>
);

const PrintUnitAnswerKey: React.FC<{ unit: ChapterUnit; unitIndex: number }> = ({
  unit,
  unitIndex,
}) => (
  <div className="print-page-break">
    <header className="border-b-2 border-[#991B1B] pb-2.5 mb-5">
      <div className="text-[9pt] font-bold uppercase tracking-widest text-[#991B1B]">
        Verified Answer Key · Unit {unitIndex + 1} · {unit.code}
      </div>
      <h1 className="text-[18pt] font-bold text-[#111827] mt-0.5">{unit.title} — Solutions</h1>
    </header>

    {/* Quick Grading Grids */}
    <QuickAnswerGrid
      title={`Part B Quick Answer Key — Subsection MCQs (${unit.subsectionMCQs.length} Qs)`}
      questions={unit.subsectionMCQs}
    />
    {unit.selfTestGroups.map((grp, i) => (
      <QuickAnswerGrid key={i} title={`Part C Quick Key — ${grp.groupTitle}`} questions={grp.questions} />
    ))}

    {/* Detailed Subsection MC Solutions */}
    <PrintMCQSolutionList
      title={`Part B. Detailed Solutions — Subsection Multiple-Choice (${unit.subsectionMCQs.length} Qs)`}
      questions={unit.subsectionMCQs}
    />

    {/* Detailed Textbook Self-Test Solutions */}
    {unit.selfTestGroups.map((grp, i) => (
      <PrintMCQSolutionList
        key={i}
        title={`Part C. Detailed Solutions — ${grp.groupTitle}`}
        questions={grp.questions}
      />
    ))}

    {/* Part D: Curated End-of-Chapter Solutions */}
    <section className="print-page-break mb-6">
      <h3 className="text-[11.5pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-4">
        Part D. Detailed Solutions — Curated End-of-Chapter Problems ({unit.curatedProblems.length} Problems)
      </h3>
      {unit.curatedProblems.map((p) => (
        <div key={p.id} className="print-answer-block">
          <div className="font-bold text-[9.5pt] text-[#111827] mb-1">
            Problem {p.number} ({p.textbookRef} · {p.topicTag})
          </div>
          <div className="text-[9.5pt] font-semibold text-[#991B1B] mb-1.5 pl-3">
            Final Answer: {p.answer}
          </div>
          <ol className="list-decimal pl-7 space-y-1 text-[9pt] text-[#374151]">
            {p.solutionSteps.map((st, idx) => (
              <li key={idx}>{st}</li>
            ))}
          </ol>
          {p.verificationNote && (
            <div className="text-[8.5pt] text-[#047857] font-semibold mt-1 pl-3">
              [Audit Verification] {p.verificationNote}
            </div>
          )}
        </div>
      ))}
    </section>

    {/* Part E: Free-Response Model Answers & Grading Rubrics */}
    <section className="print-page-break mb-6">
      <h3 className="text-[11.5pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-4">
        Part E. Model Solutions &amp; Grading Rubrics — Free-Response Problems (1–{unit.essayQuestions.length})
      </h3>
      {unit.essayQuestions.map((e) => (
        <div key={e.id} className="print-answer-block">
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <div className="font-bold text-[10pt] text-[#111827]">
              Free-Response {e.number} — {e.topicTag}
            </div>
            <span className="text-[8.5pt] font-bold text-[#991B1B]">{e.points} Points</span>
          </div>
          <div className="text-[9pt] text-[#1f2937] whitespace-pre-line leading-relaxed bg-stone-50 border border-stone-200 rounded p-2.5 mb-2">
            {e.modelAnswer}
          </div>
          <div className="pl-2">
            <div className="text-[8.5pt] font-bold text-[#1E3A5F] mb-0.5">Professor’s Grading Rubric:</div>
            <ul className="list-disc pl-5 space-y-0.5 text-[8.5pt] text-[#4b5563]">
              {e.gradingRubric.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
          {e.verificationNote && (
            <div className="text-[8.5pt] text-[#047857] font-semibold mt-1 pl-2">
              [Audit Verification] {e.verificationNote}
            </div>
          )}
        </div>
      ))}
    </section>
  </div>
);

const PrintMockExamAnswerKey: React.FC<{ exam: MockExam }> = ({ exam }) => (
  <div className="print-page-break">
    <header className="border-b-2 border-[#991B1B] pb-2.5 mb-5">
      <div className="text-[9pt] font-bold uppercase tracking-widest text-[#991B1B]">
        Official Verified Answer Key · Practice Exam Set {exam.setNumber}
      </div>
      <h1 className="text-[18pt] font-bold text-[#111827] mt-0.5">{exam.title} — Solutions</h1>
    </header>

    <QuickAnswerGrid
      title={`Part I Quick Grading Grid — Questions 1–${exam.mcQuestions.length} (${exam.mcPointsEach} pts each)`}
      questions={exam.mcQuestions}
    />

    <PrintMCQSolutionList
      title={`Part I. Detailed Explanations — Questions 1–${exam.mcQuestions.length}`}
      questions={exam.mcQuestions}
    />

    <section className="print-page-break mb-6">
      <h3 className="text-[11.5pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-4">
        Part II. Model Solutions &amp; Grading Rubrics — Free-Response Problems 1–{exam.essayQuestions.length}
      </h3>
      {exam.essayQuestions.map((e) => (
        <div key={e.id} className="print-answer-block">
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <div className="font-bold text-[10pt] text-[#111827]">
              Free-Response {e.number} — {e.topicTag}
            </div>
            <span className="text-[8.5pt] font-bold text-[#991B1B]">{e.points} Points</span>
          </div>
          <div className="text-[9pt] text-[#1f2937] whitespace-pre-line leading-relaxed bg-stone-50 border border-stone-200 rounded p-2.5 mb-2">
            {e.modelAnswer}
          </div>
          <div className="pl-2">
            <div className="text-[8.5pt] font-bold text-[#1E3A5F] mb-0.5">Grading Rubric:</div>
            <ul className="list-disc pl-5 space-y-0.5 text-[8.5pt] text-[#4b5563]">
              {e.gradingRubric.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>
          {e.verificationNote && (
            <div className="text-[8.5pt] text-[#047857] font-semibold mt-1 pl-2">
              [Audit Verification] {e.verificationNote}
            </div>
          )}
        </div>
      ))}
    </section>
  </div>
);

export const PrintableAnswerKey: React.FC = () => {
  const totals = computeWorkbookTotals(CHAPTER_UNITS, MOCK_EXAMS);

  return (
    <article className="print-doc" data-testid="printable-answer-key">
      {/* Answer Key Cover Page */}
      <section className="print-cover flex flex-col justify-between p-[22mm] bg-white border-r-[8mm] border-[#991B1B]">
        <div>
          <div className="text-[10pt] font-bold uppercase tracking-[0.2em] text-[#991B1B] border-b-2 border-[#991B1B] pb-3 mb-8">
            Official Verified Answer Key &amp; Solutions Manual
          </div>
          <h1 className="text-[28pt] font-bold text-[#111827] leading-tight mb-4">
            Organic Chemistry
            <br />
            3-Pass Audited Answer Key
          </h1>
          <p className="text-[13pt] text-[#991B1B] font-semibold leading-snug mb-6">
            Complete Step-by-Step Solutions, Grading Rubrics &amp; Quantitative Proofs
            <br />
            Ch. 12 · Spectroscopy A–C · Ch. 13 · Practice Exams 1 &amp; 2
          </p>
          <p className="text-[10pt] text-stone-600 leading-relaxed max-w-[150mm]">
            Every single answer across all {totals.grandTotalProblems} problems ({totals.totalMCQs} Multiple-Choice,{' '}
            {totals.curatedProblems} Curated Textbook Problems, and {totals.totalEssays} Free-Response Problems) has
            undergone three independent verification passes covering chemical concepts, quantitative math, stereochemistry,
            and textbook errata correction.
          </p>
        </div>

        {/* 3-Pass Verification Certification Box */}
        <div className="my-6 border border-[#047857]/40 bg-[#ECFDF5]/60 rounded p-5">
          <div className="text-[10pt] font-bold uppercase tracking-wider text-[#047857] mb-3">
            3-Pass Debugging &amp; Verification Certificate
          </div>
          <div className="space-y-2.5 text-[9pt] text-[#1f2937]">
            {AUDIT_PASS_LOG.map((pass) => (
              <div key={pass.passNumber}>
                <strong className="text-[#111827]">{pass.title}:</strong> {pass.scope}
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-stone-300 pt-4 text-[9pt] text-stone-500">
          {WORKBOOK_META.textbookRef} · Typeset in Arial (A4 Standard)
        </div>
      </section>

      {/* Detailed Audit & Errata Page */}
      <section className="pb-6">
        <h1 className="text-[16pt] font-bold text-[#047857] border-b-2 border-[#047857] pb-2 mb-5">
          3-Pass Chemistry &amp; Mathematical Audit Report
        </h1>
        <div className="space-y-5">
          {AUDIT_PASS_LOG.map((pass) => (
            <div key={pass.passNumber} className="border border-stone-200 rounded p-4 print-avoid-break">
              <div className="font-bold text-[11pt] text-[#111827] mb-1">{pass.title}</div>
              <p className="text-[9pt] text-stone-600 mb-2">{pass.scope}</p>
              <ul className="list-disc pl-5 space-y-1 text-[9pt] text-[#1f2937]">
                {pass.findingsFixed.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Render Unit Solutions 1–3 */}
      {CHAPTER_UNITS.map((unit, idx) => (
        <PrintUnitAnswerKey key={unit.key} unit={unit} unitIndex={idx} />
      ))}

      {/* Render Practice Exam Solutions 1 & 2 */}
      {MOCK_EXAMS.map((exam) => (
        <PrintMockExamAnswerKey key={exam.key} exam={exam} />
      ))}
    </article>
  );
};
