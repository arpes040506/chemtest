import React from 'react';
import { CHAPTER_UNITS, MOCK_EXAMS, WORKBOOK_META } from '../data/workbookBundle';
import { computeWorkbookTotals } from '../utils/workbookStats';
import { CHOICE_LETTERS } from '../utils/chemMath';
import { ChemDiagram } from './ChemDiagram';
import type { ChapterUnit, EssayQuestion, MockExam, MultipleChoiceQuestion } from '../types/workbook';

const PrintMCQItem: React.FC<{ q: MultipleChoiceQuestion; prefix?: string }> = ({ q, prefix }) => (
  <div className="print-question-block">
    <div className="flex items-baseline justify-between gap-3 mb-2">
      <div className="font-bold text-[10.5pt] text-[#111827]">
        {prefix ? `${prefix} ` : ''}Q{q.number}.{' '}
        <span className="font-normal text-[8.5pt] text-stone-500 ml-1">[{q.sectionTag}]</span>
      </div>
      <span className="text-[8pt] font-semibold uppercase tracking-wider text-stone-500">
        {q.difficulty}
      </span>
    </div>
    <p className="text-[10pt] text-[#111827] whitespace-pre-line leading-relaxed mb-2.5">{q.prompt}</p>
    {q.diagramId && <ChemDiagram id={q.diagramId} compact />}
    <div className="grid grid-cols-1 gap-1.5 pl-4 mt-2.5">
      {q.choices.map((choice, idx) => (
        <div key={idx} className="flex items-start gap-2 text-[9.5pt] text-[#1f2937] leading-snug">
          <span className="font-bold text-[#1E3A5F] min-w-[20px]">({CHOICE_LETTERS[idx]})</span>
          <span>{choice}</span>
        </div>
      ))}
    </div>
  </div>
);

const PrintEssayFullPage: React.FC<{
  essay: EssayQuestion;
  unitLabel: string;
  sectionSubtitle: string;
}> = ({ essay, unitLabel, sectionSubtitle }) => (
  <section className="print-essay-page">
    <div className="flex items-center justify-between border-b-2 border-[#1E3A5F] pb-2 mb-4">
      <div>
        <div className="text-[8.5pt] font-bold uppercase tracking-wider text-[#1E3A5F]">{unitLabel}</div>
        <div className="text-[8.5pt] text-stone-500">{sectionSubtitle}</div>
      </div>
      <div className="text-right">
        <div className="text-[10pt] font-bold text-[#111827]">
          Free-Response Problem {essay.number}
        </div>
        <div className="text-[8.5pt] text-stone-500">{essay.points} Points · {essay.topicTag}</div>
      </div>
    </div>

    <div className="mb-3">
      <p className="text-[10.5pt] text-[#111827] whitespace-pre-line leading-relaxed font-medium">
        {essay.prompt}
      </p>
      {essay.subQuestions && essay.subQuestions.length > 0 && (
        <div className="mt-2.5 pl-4 space-y-1.5 text-[10pt] text-[#1f2937]">
          {essay.subQuestions.map((sq, i) => (
            <div key={i}>{sq}</div>
          ))}
        </div>
      )}
    </div>

    {essay.diagramId && <ChemDiagram id={essay.diagramId} compact />}

    <div className="essay-workspace">
      <div className="text-[8pt] uppercase tracking-wider text-stone-400 font-semibold">
        Workspace — Draw structures, curved arrows, stereochemistry, and step-by-step derivations below:
      </div>
    </div>
  </section>
);

const PrintUnitWorkbook: React.FC<{ unit: ChapterUnit; unitIndex: number }> = ({ unit, unitIndex }) => (
  <div className="print-page-break">
    {/* Unit Banner */}
    <header className="border-b-2 border-[#1E3A5F] pb-3 mb-5">
      <div className="text-[9pt] font-bold uppercase tracking-widest text-[#1E3A5F]">
        Unit {unitIndex + 1} · {unit.code}
      </div>
      <h1 className="text-[20pt] font-bold text-[#111827] mt-0.5">{unit.title}</h1>
      <p className="text-[9.5pt] text-stone-600 mt-1">{unit.subtitle}</p>
    </header>

    {/* Part A: Concise Unit Summary */}
    <section className="mb-8">
      <h2 className="text-[13pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-3">
        Part A. Concise Chapter Summary &amp; Key Exam Principles
      </h2>
      <p className="text-[9.5pt] text-[#1f2937] leading-relaxed mb-4 bg-stone-50 border border-stone-200 p-3 rounded">
        {unit.summary.overview}
      </p>

      <div className="mb-4 border border-stone-200 rounded p-3 bg-white print-avoid-break">
        <div className="text-[9.5pt] font-bold text-[#991B1B] mb-1.5">Professor’s High-Yield Exam Checklist</div>
        <ul className="list-disc pl-5 space-y-1 text-[9pt] text-[#1f2937]">
          {unit.summary.examTips.map((tip, i) => (
            <li key={i}>{tip}</li>
          ))}
        </ul>
      </div>

      <div className="space-y-3 mb-5">
        {unit.summary.sections.map((sec) => (
          <div key={sec.code} className="border border-stone-200 rounded p-3 print-avoid-break">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
              <div className="font-bold text-[10pt] text-[#111827]">
                {sec.code} — {sec.title}
              </div>
              {sec.keyFormulaOrReagent && (
                <div className="text-[8.5pt] font-semibold text-[#1E3A5F]">{sec.keyFormulaOrReagent}</div>
              )}
            </div>
            <ul className="list-disc pl-5 space-y-1 text-[9pt] text-[#374151]">
              {sec.points.map((pt, idx) => (
                <li key={idx}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {unit.summary.tables.map((tbl, tIdx) => (
        <div key={tIdx} className="mb-4 print-avoid-break">
          <div className="text-[9.5pt] font-bold text-[#111827] mb-1.5">{tbl.title}</div>
          <table className="w-full border-collapse text-[8.5pt]">
            <thead>
              <tr className="bg-[#1E3A5F] text-white">
                {tbl.headers.map((h, i) => (
                  <th key={i} className="border border-[#1E3A5F] px-2 py-1.5 text-left font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tbl.rows.map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-stone-50'}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="border border-stone-300 px-2 py-1.5 align-top text-[#1f2937]">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </section>

    {/* Part B: Subsection MCQs */}
    <section className="print-page-break mb-6">
      <h2 className="text-[13pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-5">
        Part B. Subsection Multiple-Choice Problems ({unit.subsectionMCQs.length} Questions)
      </h2>
      {unit.subsectionMCQs.map((q) => (
        <PrintMCQItem key={q.id} q={q} />
      ))}
    </section>

    {/* Part C: Textbook Multiple-Choice Self-Test */}
    <section className="print-page-break mb-6">
      <h2 className="text-[13pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-4">
        Part C. Textbook Multiple-Choice Self-Test
      </h2>
      {unit.selfTestGroups.map((grp, gIdx) => (
        <div key={gIdx} className={gIdx > 0 ? 'print-page-break mt-4' : 'mt-2'}>
          <div className="mb-4 pb-1.5 border-b border-stone-200">
            <div className="font-bold text-[11pt] text-[#111827]">{grp.groupTitle}</div>
            <div className="text-[8.5pt] text-stone-500">{grp.sourceRef}</div>
          </div>
          {grp.questions.map((q) => (
            <PrintMCQItem key={q.id} q={q} />
          ))}
        </div>
      ))}
    </section>

    {/* Part D: Curated End-of-Chapter Textbook Problems */}
    <section className="print-page-break mb-6">
      <h2 className="text-[13pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-5">
        Part D. Curated End-of-Chapter Textbook Problems ({unit.curatedProblems.length} Problems)
      </h2>
      {unit.curatedProblems.map((prob) => (
        <div key={prob.id} className="print-question-block">
          <div className="flex items-baseline justify-between gap-2 mb-1.5">
            <div className="font-bold text-[10.5pt] text-[#111827]">
              Problem {prob.number}.{' '}
              <span className="font-normal text-[8.5pt] text-stone-500">
                [{prob.textbookRef} · {prob.topicTag}]
              </span>
            </div>
            <span className="text-[8pt] font-semibold uppercase text-stone-500">{prob.difficulty}</span>
          </div>
          <p className="text-[10pt] text-[#111827] whitespace-pre-line leading-relaxed mb-2">{prob.prompt}</p>
          {prob.subQuestions && (
            <div className="pl-4 space-y-1 text-[9.5pt] text-[#1f2937] mb-2">
              {prob.subQuestions.map((sq, i) => (
                <div key={i}>{sq}</div>
              ))}
            </div>
          )}
          {prob.diagramId && <ChemDiagram id={prob.diagramId} compact />}
          <div className="mt-3 h-[26mm] border border-stone-200 rounded bg-stone-50/40 p-2 text-[7.5pt] text-stone-400">
            Answer / Work:
          </div>
        </div>
      ))}
    </section>

    {/* Part E: Free-Response / Essay Questions (STRICTLY 1 PER PAGE) */}
    <div>
      {unit.essayQuestions.map((essay) => (
        <PrintEssayFullPage
          key={essay.id}
          essay={essay}
          unitLabel={`Unit ${unitIndex + 1} · ${unit.code} — ${unit.title}`}
          sectionSubtitle={`Part E. Free-Response / Essay Problems (${unit.essayQuestions.length} Total — One Problem per Page)`}
        />
      ))}
    </div>
  </div>
);

const PrintMockExamWorkbook: React.FC<{ exam: MockExam }> = ({ exam }) => (
  <div className="print-page-break">
    <header className="border-2 border-[#1E3A5F] rounded p-4 mb-6 bg-stone-50/60">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-[9pt] font-bold uppercase tracking-widest text-[#991B1B]">
            Full-Length Practice Examination · Set {exam.setNumber}
          </div>
          <h1 className="text-[18pt] font-bold text-[#111827] mt-1">{exam.title}</h1>
          <p className="text-[9.5pt] text-stone-600 mt-1">{exam.subtitle}</p>
        </div>
        <div className="border border-stone-300 bg-white rounded px-3 py-2 text-[8.5pt] min-w-[165px]">
          <div className="mb-1.5">Name: _________________</div>
          <div className="mb-1.5">ID: ___________________</div>
          <div>Score: _______ / {exam.totalPoints}</div>
        </div>
      </div>
      <ul className="list-disc pl-5 mt-3 pt-2.5 border-t border-stone-200 space-y-1 text-[8.5pt] text-[#374151]">
        {exam.instructions.map((inst, i) => (
          <li key={i}>{inst}</li>
        ))}
      </ul>
    </header>

    <h2 className="text-[12.5pt] font-bold text-[#1E3A5F] border-b border-stone-300 pb-1.5 mb-5">
      Part I. Multiple-Choice Questions (Questions 1–{exam.mcQuestions.length}, {exam.mcPointsEach} pts each ={' '}
      {exam.mcQuestions.length * exam.mcPointsEach} pts)
    </h2>

    {exam.mcQuestions.map((q) => (
      <PrintMCQItem key={q.id} q={q} />
    ))}

    {/* Part II: 8 Free-Response Questions — STRICTLY 1 PER PAGE */}
    <div>
      {exam.essayQuestions.map((essay) => (
        <PrintEssayFullPage
          key={essay.id}
          essay={essay}
          unitLabel={`Practice Exam ${exam.setNumber} — Comprehensive Simulation`}
          sectionSubtitle={`Part II. Free-Response Problems (${exam.essayQuestions.length} Problems · 10 Points Each · One Problem per Page)`}
        />
      ))}
    </div>
  </div>
);

export const PrintableWorkbook: React.FC = () => {
  const totals = computeWorkbookTotals(CHAPTER_UNITS, MOCK_EXAMS);

  return (
    <article className="print-doc" data-testid="printable-workbook">
      {/* Publication Cover Page */}
      <section className="print-cover flex flex-col justify-between p-[22mm] bg-white border-r-[8mm] border-[#1E3A5F]">
        <div>
          <div className="text-[10pt] font-bold uppercase tracking-[0.2em] text-[#1E3A5F] border-b-2 border-[#1E3A5F] pb-3 mb-8">
            University Organic Chemistry · Professor’s Problem Workbook
          </div>
          <h1 className="text-[28pt] font-bold text-[#111827] leading-tight mb-4">
            Organic Chemistry
            <br />
            Comprehensive Problem Workbook
          </h1>
          <p className="text-[13pt] text-[#1E3A5F] font-semibold leading-snug mb-6">
            Chapter 12: Oxidation &amp; Reduction
            <br />
            Spectroscopy A, B &amp; C: MS, IR &amp; NMR (Combined)
            <br />
            Chapter 13: Radical Reactions
            <br />+ Two Full-Length Practice Examinations
          </p>
          <p className="text-[10pt] text-stone-600 leading-relaxed max-w-[150mm]">
            {WORKBOOK_META.textbookRef}. Designed with structured chapter summaries, subsection multiple-choice drills,
            textbook Multiple-Choice Self-Tests, curated end-of-chapter problems, dedicated single-page free-response
            worksheets, and two full-length 40 MC + 8 Free-Response practice examinations.
          </p>
        </div>

        {/* Problem Inventory Summary Box */}
        <div className="my-8 border border-stone-300 rounded p-5 bg-stone-50">
          <div className="text-[10pt] font-bold uppercase tracking-wider text-[#1E3A5F] mb-3">
            Workbook Inventory &amp; Specifications
          </div>
          <div className="grid grid-cols-2 gap-y-2 gap-x-6 text-[9.5pt] text-[#1f2937]">
            <div>• Total Curated Problems: <strong>{totals.grandTotalProblems}</strong></div>
            <div>• Multiple-Choice Questions: <strong>{totals.totalMCQs}</strong></div>
            <div>• Textbook Self-Test MCQs: <strong>{totals.selfTestMCQs}</strong></div>
            <div>• End-of-Chapter Problems: <strong>{totals.curatedProblems}</strong></div>
            <div>• Free-Response (1 Page Each): <strong>{totals.totalEssays}</strong></div>
            <div>• Practice Exams (40 MC + 8 FR): <strong>{totals.mockExams} Full Sets</strong></div>
          </div>
          <div className="mt-3 pt-2.5 border-t border-stone-200 text-[9pt] text-stone-600">
            Typography: <strong>Arial</strong> · Language: <strong>English</strong> · Companion Document:{' '}
            <strong>Verified Answer Key PDF (3-Pass Audited)</strong>
          </div>
        </div>

        {/* Student Info Footer */}
        <div className="border-t border-stone-300 pt-5 grid grid-cols-2 gap-6 text-[10pt] text-[#111827]">
          <div>Student Name: ___________________________</div>
          <div>Student ID: _____________________________</div>
          <div>Course / Section: _______________________</div>
          <div>Term / Date: ____________________________</div>
        </div>
      </section>

      {/* Table of Contents Page */}
      <section className="pb-8">
        <h1 className="text-[18pt] font-bold text-[#1E3A5F] border-b-2 border-[#1E3A5F] pb-2 mb-6">
          Table of Contents
        </h1>
        <div className="space-y-5 text-[10pt]">
          {CHAPTER_UNITS.map((unit, idx) => (
            <div key={unit.key} className="border border-stone-200 rounded p-4">
              <div className="font-bold text-[11.5pt] text-[#111827]">
                Unit {idx + 1}: {unit.code} — {unit.title}
              </div>
              <div className="text-[9pt] text-stone-500 mt-0.5 mb-2.5">{unit.subtitle}</div>
              <div className="grid grid-cols-2 gap-1.5 text-[9.5pt] text-[#374151] pl-3">
                <div>A. Concise Chapter Summary &amp; Reference Table</div>
                <div>B. Subsection Multiple-Choice ({unit.subsectionMCQs.length} Qs)</div>
                <div>
                  C. Textbook Multiple-Choice Self-Test (
                  {unit.selfTestGroups.reduce((s, g) => s + g.questions.length, 0)} Qs)
                </div>
                <div>D. Curated End-of-Chapter Problems ({unit.curatedProblems.length} Problems)</div>
                <div className="col-span-2 font-semibold text-[#1E3A5F]">
                  E. Free-Response / Essay Problems ({unit.essayQuestions.length} Problems — 1 Dedicated Page Each)
                </div>
              </div>
            </div>
          ))}

          {MOCK_EXAMS.map((exam) => (
            <div key={exam.key} className="border border-[#1E3A5F]/40 bg-stone-50 rounded p-4">
              <div className="font-bold text-[11.5pt] text-[#991B1B]">{exam.title}</div>
              <div className="text-[9.5pt] text-[#374151] mt-1 pl-3">
                • Part I: {exam.mcQuestions.length} Multiple-Choice Questions ({exam.mcPointsEach} pts each ={' '}
                {exam.mcQuestions.length * exam.mcPointsEach} pts)
                <br />• Part II: {exam.essayQuestions.length} Free-Response Problems (10 pts each = 80 pts — 1 Dedicated Page Each)
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Render Units 1–3 */}
      {CHAPTER_UNITS.map((unit, idx) => (
        <PrintUnitWorkbook key={unit.key} unit={unit} unitIndex={idx} />
      ))}

      {/* Render Practice Exams 1 & 2 */}
      {MOCK_EXAMS.map((exam) => (
        <PrintMockExamWorkbook key={exam.key} exam={exam} />
      ))}
    </article>
  );
};
