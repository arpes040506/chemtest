import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileCheck2,
  FileText,
  FlaskConical,
  Printer,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { AUDIT_PASS_LOG, CHAPTER_UNITS, MOCK_EXAMS, WORKBOOK_META } from './data/workbookBundle';
import {
  computeEssaySelfScoreTotal,
  computeWorkbookTotals,
  gradeMockExamMC,
  scoreQuizAttempt,
  toggleChoiceSelection,
} from './utils/workbookStats';
import { CHOICE_LETTERS, indexToLetter } from './utils/chemMath';
import { ChemDiagram } from './components/ChemDiagram';
import { PrintableWorkbook } from './components/PrintableWorkbook';
import { PrintableAnswerKey } from './components/PrintableAnswerKey';
import type { ChapterUnit, MockExam, MultipleChoiceQuestion, UnitKey } from './types/workbook';

type ViewMode = 'workbook' | 'interactive' | 'answerKey';
type UnitSubTab = 'summary' | 'subsection' | 'selfTest' | 'curated' | 'essay';
type ExamSubTab = 'full' | 'mc' | 'essay' | 'audit';

export default function App() {
  // Check dedicated A4 print routes used by Playwright PDF generation and browser print
  const printMode =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('print')
      : null;

  if (printMode === 'workbook') {
    return <PrintableWorkbook />;
  }
  if (printMode === 'answers') {
    return <PrintableAnswerKey />;
  }

  return <WorkbookHub />;
}

const WorkbookHub: React.FC = () => {
  const [activeKey, setActiveKey] = useState<UnitKey>('ch12');
  const [viewMode, setViewMode] = useState<ViewMode>('interactive');
  const [unitSubTab, setUnitSubTab] = useState<UnitSubTab>('summary');
  const [examSubTab, setExamSubTab] = useState<ExamSubTab>('full');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [essayDrafts, setEssayDrafts] = useState<Record<string, string>>({});
  const [essaySelfScores, setEssaySelfScores] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [submittedExams, setSubmittedExams] = useState<Record<'mock1' | 'mock2', boolean>>({
    mock1: false,
    mock2: false,
  });
  const [showAuditDrawer, setShowAuditDrawer] = useState<boolean>(false);
  const examGradingPanelRef = useRef<HTMLElement | null>(null);

  const totals = useMemo(() => computeWorkbookTotals(CHAPTER_UNITS, MOCK_EXAMS), []);

  const activeUnit: ChapterUnit | undefined = CHAPTER_UNITS.find((u) => u.key === activeKey);
  const activeExam: MockExam | undefined = MOCK_EXAMS.find((e) => e.key === activeKey);
  const isCurrentExamSubmitted = activeExam ? submittedExams[activeExam.key] : false;

  const currentSectionMCQs: MultipleChoiceQuestion[] = useMemo(() => {
    if (activeUnit) {
      if (unitSubTab === 'subsection') return activeUnit.subsectionMCQs;
      if (unitSubTab === 'selfTest') {
        return activeUnit.selfTestGroups.flatMap((g) => g.questions);
      }
      return [
        ...activeUnit.subsectionMCQs,
        ...activeUnit.selfTestGroups.flatMap((g) => g.questions),
      ];
    }
    if (activeExam) {
      return activeExam.mcQuestions;
    }
    return [];
  }, [activeUnit, activeExam, unitSubTab]);

  const score = useMemo(
    () => scoreQuizAttempt(currentSectionMCQs, selectedAnswers),
    [currentSectionMCQs, selectedAnswers]
  );

  const activeExamGrade = useMemo(() => {
    if (!activeExam) return null;
    return gradeMockExamMC(activeExam.mcQuestions, selectedAnswers, activeExam.mcPointsEach);
  }, [activeExam, selectedAnswers]);

  const activeExamEssayScore = useMemo(() => {
    if (!activeExam) return null;
    return computeEssaySelfScoreTotal(activeExam.essayQuestions, essaySelfScores);
  }, [activeExam, essaySelfScores]);

  const handleSelectChoice = (qId: string, idx: number) => {
    setSelectedAnswers((prev) => toggleChoiceSelection(prev, qId, idx));
  };

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubmitExam = (examKey: 'mock1' | 'mock2') => {
    setSubmittedExams((prev) => ({ ...prev, [examKey]: true }));
    requestAnimationFrame(() => {
      examGradingPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleResetExam = (exam: MockExam) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of exam.mcQuestions) {
        delete next[q.id];
      }
      return next;
    });
    setEssayDrafts((prev) => {
      const next = { ...prev };
      for (const e of exam.essayQuestions) {
        delete next[e.id];
      }
      return next;
    });
    setEssaySelfScores((prev) => {
      const next = { ...prev };
      for (const e of exam.essayQuestions) {
        delete next[e.id];
      }
      return next;
    });
    setSubmittedExams((prev) => ({ ...prev, [exam.key]: false }));
  };

  const handleResetUnitSection = () => {
    setSelectedAnswers((prev) => {
      const next = { ...prev };
      for (const q of currentSectionMCQs) {
        delete next[q.id];
      }
      return next;
    });
    setRevealedIds({});
  };

  const navItems: { key: UnitKey; label: string; shortMeta: string }[] = [
    { key: 'ch12', label: 'Ch. 12', shortMeta: '47 Qs' },
    { key: 'spec', label: 'Spec A–C', shortMeta: '62 Qs' },
    { key: 'ch13', label: 'Ch. 13', shortMeta: '47 Qs' },
    { key: 'mock1', label: 'Exam 1', shortMeta: '40+8' },
    { key: 'mock2', label: 'Exam 2', shortMeta: '40+8' },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#18181B]">
      {/* 3-Zone Editorial Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E3DA] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap lg:flex-nowrap items-center justify-between gap-2.5 px-4 py-3 sm:px-6">
          {/* Left Zone: Identity */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1E3A5F] text-white">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-[#111827] whitespace-nowrap">
                Organic Chemistry Workbook
              </div>
              <div className="text-[11px] text-stone-500 whitespace-nowrap">
                Ch. 12 · Spec A–C · Ch. 13 · 2 Exams
              </div>
            </div>
          </div>

          {/* Center Zone: Primary Unit Navigation */}
          <nav aria-label="Workbook Sections" className="flex items-center gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const isActive = activeKey === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    setActiveKey(item.key);
                    if (item.key === 'mock1' || item.key === 'mock2') {
                      setExamSubTab('full');
                    }
                  }}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1E3A5F] text-white'
                      : 'text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {item.label}{' '}
                  <span className={isActive ? 'text-blue-200 ml-0.5' : 'text-stone-400 ml-0.5'}>
                    ({item.shortMeta})
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Right Zone: Primary PDF Downloads */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={WORKBOOK_META.workbookPdfUrl}
              download={WORKBOOK_META.workbookPdfFilename}
              data-testid="download-workbook-pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A5F] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#162C49] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              Workbook PDF
            </a>
            <a
              href={WORKBOOK_META.answerKeyPdfUrl}
              download={WORKBOOK_META.answerKeyPdfFilename}
              data-testid="download-answerkey-pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#991B1B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#7F1D1D] transition-colors whitespace-nowrap"
            >
              <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
              Answer Key PDF
            </a>
          </div>
        </div>
      </header>

      {/* Compact Executive Download & Verification Strip */}
      <section className="border-b border-[#E5E3DA] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                Professor’s Audited Edition · 100% English · Arial Font
              </div>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#111827]">
                {activeUnit
                  ? `${activeUnit.code}: ${activeUnit.title}`
                  : activeExam?.title}
              </h1>
              <p className="mt-1 text-sm text-stone-600">
                {activeUnit ? activeUnit.subtitle : activeExam?.subtitle}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-2.5 sm:items-end">
              {/* Key Metrics Row (clean editorial border boxes, zero pills) */}
              <div className="grid grid-cols-4 gap-2 w-full sm:w-auto text-center">
                <div className="rounded border border-[#E5E3DA] bg-[#FAFAF7] px-2.5 py-1.5">
                  <div className="text-sm font-bold text-[#111827]">{totals.grandTotalProblems}</div>
                  <div className="text-[11px] text-stone-500">Total Qs</div>
                </div>
                <div className="rounded border border-[#E5E3DA] bg-[#FAFAF7] px-2.5 py-1.5">
                  <div className="text-sm font-bold text-[#1E3A5F]">{totals.totalMCQs}</div>
                  <div className="text-[11px] text-stone-500">MCQs</div>
                </div>
                <div className="rounded border border-[#E5E3DA] bg-[#FAFAF7] px-2.5 py-1.5">
                  <div className="text-sm font-bold text-[#111827]">{totals.totalEssays}</div>
                  <div className="text-[11px] text-stone-500">1-Pg FR</div>
                </div>
                <div className="rounded border border-[#047857]/30 bg-[#ECFDF5] px-2.5 py-1.5">
                  <div className="text-sm font-bold text-[#047857]">3-Pass</div>
                  <div className="text-[11px] text-[#047857]">Verified</div>
                </div>
              </div>

              {/* Print Preview & Audit Log utility links */}
              <div className="flex flex-wrap items-center justify-start sm:justify-end gap-x-4 gap-y-1.5 text-xs text-stone-600">
                <a
                  href="/?print=workbook"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#1E3A5F] hover:underline whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5 shrink-0" />
                  Preview Workbook Sheet
                </a>
                <a
                  href="/?print=answers"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#991B1B] hover:underline whitespace-nowrap"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  Preview Answer Key Sheet
                </a>
                <button
                  type="button"
                  onClick={() => setShowAuditDrawer((v) => !v)}
                  className="inline-flex items-center gap-1 font-semibold text-[#047857] hover:underline whitespace-nowrap"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                  {showAuditDrawer ? 'Hide 3-Pass Audit Log' : 'View 3-Pass Audit Log'}
                </button>
              </div>
            </div>
          </div>

          {/* Collapsible 3-Pass Verification Audit Panel */}
          {showAuditDrawer && (
            <div className="mt-4 rounded-lg border border-[#047857]/30 bg-[#ECFDF5]/60 p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="text-sm font-bold text-[#047857]">
                  3-Pass Chemistry &amp; Mathematical Answer-Key Audit Log
                </div>
                <span className="text-xs font-semibold text-[#047857]">
                  252 / 252 Problems Verified · 0 Discrepancies
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {AUDIT_PASS_LOG.map((pass) => (
                  <div key={pass.passNumber} className="rounded border border-stone-200 bg-white p-3">
                    <div className="text-xs font-bold text-[#111827] mb-1">{pass.title}</div>
                    <p className="text-xs text-stone-500 mb-2">{pass.scope}</p>
                    <ul className="list-disc pl-4 space-y-1 text-xs text-stone-700">
                      {pass.findingsFixed.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Main Content Container */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {/* Control Bar: Sub-Section Tabs + Study Mode Selector + Live Score */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E3DA] pb-3">
          {/* Sub-section tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            {activeUnit ? (
              (
                [
                  { id: 'summary', label: 'A. Summary' },
                  { id: 'subsection', label: `B. Subsection MC (${activeUnit.subsectionMCQs.length})` },
                  {
                    id: 'selfTest',
                    label: `C. Self-Test (${activeUnit.selfTestGroups.reduce(
                      (s, g) => s + g.questions.length,
                      0
                    )})`,
                  },
                  { id: 'curated', label: `D. Curated (${activeUnit.curatedProblems.length})` },
                  { id: 'essay', label: `E. Free-Response (${activeUnit.essayQuestions.length})` },
                ] as { id: UnitSubTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setUnitSubTab(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    unitSubTab === tab.id
                      ? 'border-[#1E3A5F] bg-[#1E3A5F]/10 text-[#1E3A5F]'
                      : 'border-transparent text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))
            ) : (
              (
                [
                  {
                    id: 'full',
                    label: `Full Exam (${activeExam?.mcQuestions.length ?? 40} MC + ${activeExam?.essayQuestions.length ?? 8} FR)`,
                  },
                  { id: 'mc', label: `Part I: Multiple-Choice (${activeExam?.mcQuestions.length ?? 40})` },
                  { id: 'essay', label: `Part II: Free-Response (${activeExam?.essayQuestions.length ?? 8})` },
                  { id: 'audit', label: 'Quick Grading Grid' },
                ] as { id: ExamSubTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setExamSubTab(tab.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    examSubTab === tab.id
                      ? 'border-[#1E3A5F] bg-[#1E3A5F]/10 text-[#1E3A5F]'
                      : 'border-transparent text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))
            )}
          </div>

          {/* Right Controls: View Mode + Interactive Score / Exam Progress */}
          <div className="flex flex-wrap items-center gap-2">
            {activeUnit && score.answered > 0 && (
              <div
                data-testid="unit-score-badge"
                className="flex items-center gap-2 rounded border border-[#E5E3DA] bg-white px-2.5 py-1 text-xs"
              >
                <span className="font-bold text-[#1E3A5F]">
                  Score: {score.correct}/{score.answered} ({score.accuracyPct}%)
                </span>
                <button
                  type="button"
                  onClick={handleResetUnitSection}
                  className="text-stone-500 hover:text-[#991B1B]"
                  title="Reset section selections"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {activeExam && activeExamGrade && viewMode === 'interactive' && (
              <div
                data-testid="exam-header-status"
                className={`flex items-center gap-2 rounded border px-2.5 py-1 text-xs ${
                  isCurrentExamSubmitted
                    ? 'border-[#047857]/40 bg-[#ECFDF5] text-[#065F46]'
                    : 'border-[#E5E3DA] bg-white text-[#1E3A5F]'
                }`}
              >
                {isCurrentExamSubmitted ? (
                  <span className="font-bold">
                    Final Score: {activeExamGrade.earnedPoints}/{activeExamGrade.maxPoints} pts (
                    {activeExamGrade.correct}/{activeExamGrade.total} · {activeExamGrade.scorePct}%)
                  </span>
                ) : (
                  <span className="font-semibold">
                    Answered: {activeExamGrade.answered} / {activeExamGrade.total}
                  </span>
                )}
                {(activeExamGrade.answered > 0 || isCurrentExamSubmitted) && (
                  <button
                    type="button"
                    onClick={() => handleResetExam(activeExam)}
                    className="text-stone-500 hover:text-[#991B1B]"
                    title="Reset exam answers"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            <div className="inline-flex rounded-md border border-[#E5E3DA] bg-white p-0.5 text-xs">
              {(
                [
                  { id: 'workbook', label: 'Workbook' },
                  { id: 'interactive', label: 'Self-Check' },
                  { id: 'answerKey', label: 'Answer Key' },
                ] as { id: ViewMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setViewMode(m.id)}
                  className={`rounded px-2.5 py-1 font-semibold transition-colors ${
                    viewMode === m.id
                      ? m.id === 'answerKey'
                        ? 'bg-[#991B1B] text-white'
                        : 'bg-[#1E3A5F] text-white'
                      : 'text-stone-600 hover:text-[#111827]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* CHAPTER UNIT CONTENT */}
        {activeUnit && unitSubTab === 'summary' && (
          <div className="space-y-6">
            <div className="rounded-lg border border-[#E5E3DA] bg-white p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-[#1E3A5F] mb-2">
                <BookOpen className="h-4 w-4" />
                Chapter Overview
              </div>
              <p className="text-sm text-stone-700 leading-relaxed">{activeUnit.summary.overview}</p>
            </div>

            <div className="rounded-lg border border-[#991B1B]/25 bg-white p-5">
              <div className="text-sm font-bold text-[#991B1B] mb-2.5">
                Professor’s High-Yield Exam Checklist
              </div>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700">
                {activeUnit.summary.examTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {activeUnit.summary.sections.map((sec) => (
                <div key={sec.code} className="rounded-lg border border-[#E5E3DA] bg-white p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#1E3A5F]">
                    {sec.code}
                  </div>
                  <h3 className="mt-0.5 text-base font-bold text-[#111827]">{sec.title}</h3>
                  {sec.keyFormulaOrReagent && (
                    <div className="mt-1.5 rounded bg-stone-50 border border-stone-200 px-2.5 py-1 text-xs font-semibold text-[#1E3A5F]">
                      {sec.keyFormulaOrReagent}
                    </div>
                  )}
                  <ul className="mt-2.5 list-disc pl-5 space-y-1.5 text-sm text-stone-700">
                    {sec.points.map((pt, idx) => (
                      <li key={idx}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {activeUnit.summary.tables.map((tbl, tIdx) => (
              <div key={tIdx} className="rounded-lg border border-[#E5E3DA] bg-white p-5 overflow-x-auto">
                <h3 className="text-sm font-bold text-[#111827] mb-3">{tbl.title}</h3>
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#1E3A5F] text-white">
                      {tbl.headers.map((h, i) => (
                        <th key={i} className="border border-[#1E3A5F] px-3 py-2 text-left text-xs font-bold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-stone-50'}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="border border-stone-200 px-3 py-2 text-xs text-stone-700 align-top">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        )}

        {activeUnit && unitSubTab === 'subsection' && (
          <div className="space-y-6">
            {activeUnit.subsectionMCQs.map((q) => (
              <InteractiveMCQCard
                key={q.id}
                q={q}
                viewMode={viewMode}
                selected={selectedAnswers[q.id]}
                onSelect={(idx) => handleSelectChoice(q.id, idx)}
              />
            ))}
          </div>
        )}

        {activeUnit && unitSubTab === 'selfTest' && (
          <div className="space-y-8">
            {activeUnit.selfTestGroups.map((grp, gIdx) => (
              <section key={gIdx}>
                <div className="mb-4 border-b border-[#E5E3DA] pb-2">
                  <h2 className="text-lg font-bold text-[#111827]">{grp.groupTitle}</h2>
                  <p className="text-xs text-stone-500">{grp.sourceRef}</p>
                </div>
                <div className="space-y-6">
                  {grp.questions.map((q) => (
                    <InteractiveMCQCard
                      key={q.id}
                      q={q}
                      viewMode={viewMode}
                      selected={selectedAnswers[q.id]}
                      onSelect={(idx) => handleSelectChoice(q.id, idx)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {activeUnit && unitSubTab === 'curated' && (
          <div className="space-y-6">
            {activeUnit.curatedProblems.map((p) => {
              const showSol = viewMode === 'answerKey' || Boolean(revealedIds[p.id]);
              return (
                <div key={p.id} className="rounded-lg border border-[#E5E3DA] bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div className="text-sm font-bold text-[#111827]">
                      Problem {p.number}.{' '}
                      <span className="font-normal text-xs text-stone-500">
                        {p.textbookRef} · {p.topicTag}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-stone-500">{p.difficulty}</span>
                  </div>
                  <p className="text-sm text-stone-800 whitespace-pre-line leading-relaxed">{p.prompt}</p>
                  {p.subQuestions && (
                    <div className="mt-2.5 pl-4 space-y-1 text-sm text-stone-700">
                      {p.subQuestions.map((sq, i) => (
                        <div key={i}>{sq}</div>
                      ))}
                    </div>
                  )}
                  {p.diagramId && <ChemDiagram id={p.diagramId} />}

                  {viewMode !== 'workbook' && (
                    <div className="mt-4 pt-3 border-t border-stone-200">
                      {viewMode === 'interactive' && (
                        <button
                          type="button"
                          onClick={() => toggleReveal(p.id)}
                          className="text-xs font-bold text-[#1E3A5F] hover:underline"
                        >
                          {showSol ? 'Hide Verified Solution' : 'Reveal Verified Solution'}
                        </button>
                      )}
                      {showSol && (
                        <div className="mt-2.5 rounded border border-stone-200 bg-stone-50 p-3.5">
                          <div className="text-sm font-bold text-[#991B1B] mb-2">
                            Answer: {p.answer}
                          </div>
                          <ol className="list-decimal pl-5 space-y-1 text-sm text-stone-700">
                            {p.solutionSteps.map((s, idx) => (
                              <li key={idx}>{s}</li>
                            ))}
                          </ol>
                          {p.verificationNote && (
                            <div className="mt-2 text-xs font-semibold text-[#047857]">
                              [Audit Verified] {p.verificationNote}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {activeUnit && unitSubTab === 'essay' && (
          <div className="space-y-6">
            <div className="rounded-lg border border-[#1E3A5F]/25 bg-white p-3.5 text-xs text-stone-600">
              In the downloadable <strong>Workbook PDF</strong>, each of the{' '}
              <strong>{activeUnit.essayQuestions.length} Free-Response Problems</strong> below is formatted on its own{' '}
              <strong>dedicated full A4 page</strong> with dotted academic workspace.
            </div>
            {activeUnit.essayQuestions.map((e) => {
              const showSol = viewMode === 'answerKey' || Boolean(revealedIds[e.id]);
              return (
                <div key={e.id} className="rounded-lg border border-[#E5E3DA] bg-white p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <div className="text-sm font-bold text-[#111827]">
                      Free-Response {e.number} — {e.topicTag}
                    </div>
                    <span className="text-xs font-bold text-[#1E3A5F]">
                      {e.points} Points · 1 Full Page in PDF
                    </span>
                  </div>
                  <p className="text-sm text-stone-800 whitespace-pre-line leading-relaxed">{e.prompt}</p>
                  {e.diagramId && <ChemDiagram id={e.diagramId} />}

                  {viewMode !== 'workbook' && (
                    <div className="mt-4 pt-3 border-t border-stone-200">
                      {viewMode === 'interactive' && (
                        <button
                          type="button"
                          onClick={() => toggleReveal(e.id)}
                          className="text-xs font-bold text-[#1E3A5F] hover:underline"
                        >
                          {showSol ? 'Hide Model Answer & Rubric' : 'Reveal Model Answer & Rubric'}
                        </button>
                      )}
                      {showSol && (
                        <div className="mt-2.5 rounded border border-stone-200 bg-stone-50 p-4 space-y-3">
                          <div className="text-sm text-stone-800 whitespace-pre-line leading-relaxed">
                            {e.modelAnswer}
                          </div>
                          <div className="border-t border-stone-200 pt-2.5">
                            <div className="text-xs font-bold text-[#1E3A5F] mb-1">
                              Professor’s Grading Rubric
                            </div>
                            <ul className="list-disc pl-5 space-y-1 text-xs text-stone-600">
                              {e.gradingRubric.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          </div>
                          {e.verificationNote && (
                            <div className="text-xs font-semibold text-[#047857]">
                              [Audit Verified] {e.verificationNote}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* PRACTICE EXAM CONTENT (Full Exam / Part I / Part II) */}
        {activeExam && examSubTab !== 'audit' && (
          <div className="space-y-6">
            {/* Exam Instructions Banner */}
            <div className="rounded-lg border border-[#E5E3DA] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1E3A5F]">
                  <ClipboardCheck className="h-4 w-4" />
                  Examination Instructions ({activeExam.timeLimitMinutes} Minutes · {activeExam.totalPoints} Points)
                </div>
                {viewMode === 'interactive' && (
                  <span className="text-xs font-semibold text-stone-500">
                    {isCurrentExamSubmitted
                      ? 'Graded — Review Part I answers & Part II model solutions below'
                      : 'Exam Mode — All answers & rubrics stay hidden until you submit at the bottom'}
                  </span>
                )}
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs text-stone-600">
                {activeExam.instructions.map((inst, i) => (
                  <li key={i}>{inst}</li>
                ))}
                {viewMode === 'interactive' && (
                  <li>
                    Click any choice to select it; click the same choice again to deselect. Complete Part I (40
                    MC) and Part II (8 Free-Response), then click <strong>Submit &amp; Grade Exam</strong> at
                    the bottom to reveal all answers, explanations, rubrics, and your final score.
                  </li>
                )}
              </ul>
            </div>

            {/* Part I: Multiple-Choice (Q1–Q40) */}
            {(examSubTab === 'full' || examSubTab === 'mc') && (
              <section className="space-y-6" data-testid="exam-part1-section">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#1E3A5F] pb-2">
                  <h2 className="text-base font-bold text-[#111827]">
                    Part I. Multiple-Choice Questions (Questions 1–{activeExam.mcQuestions.length})
                  </h2>
                  <span className="text-xs font-semibold text-[#1E3A5F]">
                    {activeExam.mcPointsEach} pts each ·{' '}
                    {activeExam.mcQuestions.length * activeExam.mcPointsEach} pts total
                  </span>
                </div>

                {activeExam.mcQuestions.map((q) => (
                  <InteractiveMCQCard
                    key={q.id}
                    q={q}
                    viewMode={viewMode}
                    selected={selectedAnswers[q.id]}
                    onSelect={(idx) => handleSelectChoice(q.id, idx)}
                    isExamMode
                    isExamSubmitted={isCurrentExamSubmitted}
                    pointsEach={activeExam.mcPointsEach}
                  />
                ))}
              </section>
            )}

            {/* Part II: Free-Response Problems (1–8) */}
            {(examSubTab === 'full' || examSubTab === 'essay') && (
              <section className="space-y-6 pt-4" data-testid="exam-part2-section">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#991B1B] pb-2">
                  <h2 className="text-base font-bold text-[#111827]">
                    Part II. Free-Response Problems (Problems 1–{activeExam.essayQuestions.length})
                  </h2>
                  <span className="text-xs font-semibold text-[#991B1B]">
                    10 pts each · {activeExam.essayQuestions.length * 10} pts total · 1 Full Page Each in PDF
                  </span>
                </div>

                {activeExam.essayQuestions.map((e) => {
                  const showSol =
                    viewMode === 'answerKey' || (viewMode === 'interactive' && isCurrentExamSubmitted);
                  const currentSelfScore = essaySelfScores[e.id];
                  return (
                    <div
                      key={e.id}
                      data-testid={`exam-essay-card-${e.id}`}
                      className={`rounded-lg border bg-white p-5 ${
                        showSol && viewMode === 'interactive'
                          ? 'border-[#1E3A5F]/40'
                          : 'border-[#E5E3DA]'
                      }`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                        <div className="text-sm font-bold text-[#111827]">
                          Part II · Free-Response {e.number} — {e.topicTag}
                        </div>
                        <span className="text-xs font-bold text-[#1E3A5F]">
                          {e.points} Points · 1 Full Page in PDF
                        </span>
                      </div>
                      <p className="text-sm text-stone-800 whitespace-pre-line leading-relaxed">{e.prompt}</p>
                      {e.subQuestions && e.subQuestions.length > 0 && (
                        <div className="mt-2.5 pl-4 space-y-1 text-sm text-stone-700">
                          {e.subQuestions.map((sq, i) => (
                            <div key={i}>{sq}</div>
                          ))}
                        </div>
                      )}
                      {e.diagramId && <ChemDiagram id={e.diagramId} />}

                      {/* Student Scratchpad Box in Interactive Exam Mode */}
                      {viewMode === 'interactive' && (
                        <div className="mt-4">
                          <label
                            htmlFor={`draft-${e.id}`}
                            className="block text-xs font-semibold text-stone-500 mb-1.5"
                          >
                            Your Free-Response Draft / Work Notes (optional — kept during grading for self-comparison):
                          </label>
                          <textarea
                            id={`draft-${e.id}`}
                            rows={3}
                            disabled={isCurrentExamSubmitted}
                            value={essayDrafts[e.id] ?? ''}
                            onChange={(ev) =>
                              setEssayDrafts((prev) => ({ ...prev, [e.id]: ev.target.value }))
                            }
                            placeholder="Write key reagents, stereochemistry, spectral assignments, or synthesis steps here..."
                            className="w-full rounded-md border border-stone-200 bg-[#FAFAF7] px-3 py-2 text-sm text-stone-800 placeholder:text-stone-400 focus:border-[#1E3A5F] focus:bg-white focus:outline-none disabled:bg-stone-50 disabled:text-stone-600"
                          />
                        </div>
                      )}

                      {showSol && (
                        <div
                          data-testid={`exam-essay-solution-${e.id}`}
                          className="mt-4 rounded border border-stone-200 bg-stone-50 p-4 space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#047857]">
                              Verified Model Solution
                            </div>
                            {viewMode === 'interactive' && isCurrentExamSubmitted && (
                              <div className="flex items-center gap-2 text-xs">
                                <label
                                  htmlFor={`self-score-${e.id}`}
                                  className="font-semibold text-[#1E3A5F]"
                                >
                                  Self-Grade (0–{e.points} pts):
                                </label>
                                <select
                                  id={`self-score-${e.id}`}
                                  value={typeof currentSelfScore === 'number' ? String(currentSelfScore) : ''}
                                  onChange={(ev) => {
                                    const raw = ev.target.value;
                                    setEssaySelfScores((prev) => {
                                      const next = { ...prev };
                                      if (raw === '') {
                                        delete next[e.id];
                                      } else {
                                        next[e.id] = Number(raw);
                                      }
                                      return next;
                                    });
                                  }}
                                  className="rounded border border-stone-300 bg-white px-2 py-1 text-xs font-bold text-[#111827]"
                                >
                                  <option value="">--</option>
                                  {Array.from({ length: e.points + 1 }, (_, n) => (
                                    <option key={n} value={n}>
                                      {n} / {e.points} pts
                                    </option>
                                  ))}
                                </select>
                              </div>
                            )}
                          </div>
                          <div className="text-sm text-stone-800 whitespace-pre-line leading-relaxed">
                            {e.modelAnswer}
                          </div>
                          <div className="border-t border-stone-200 pt-2.5">
                            <div className="text-xs font-bold text-[#1E3A5F] mb-1">
                              Professor’s Grading Rubric
                            </div>
                            <ul className="list-disc pl-5 space-y-1 text-xs text-stone-600">
                              {e.gradingRubric.map((r, i) => (
                                <li key={i}>{r}</li>
                              ))}
                            </ul>
                          </div>
                          {e.verificationNote && (
                            <div className="text-xs font-semibold text-[#047857]">
                              [Audit Verified] {e.verificationNote}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </section>
            )}

            {/* Bottom Exam Submit & Final Score Report */}
            {viewMode === 'interactive' && activeExamGrade && activeExamEssayScore && (
              <section
                ref={examGradingPanelRef}
                data-testid="exam-grading-panel"
                className={`rounded-lg border-2 p-6 ${
                  isCurrentExamSubmitted
                    ? 'border-[#047857] bg-white'
                    : 'border-[#1E3A5F] bg-white'
                }`}
              >
                {!isCurrentExamSubmitted ? (
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="text-base font-bold text-[#111827]">
                        Ready to Submit &amp; Grade Practice Exam {activeExam.setNumber}?
                      </h3>
                      <p className="mt-1 text-sm text-stone-600">
                        Part I Multiple-Choice answered:{' '}
                        <strong>
                          {activeExamGrade.answered} / {activeExamGrade.total}
                        </strong>
                        {activeExamGrade.unanswered > 0
                          ? ` (${activeExamGrade.unanswered} unanswered)`
                          : ' (complete)'}
                        {' · '}Part II Free-Response: <strong>{activeExam.essayQuestions.length} problems</strong>.
                      </p>
                      <p className="mt-0.5 text-xs text-stone-500">
                        Submitting highlights correct Part I answers in green, marks wrong answers with the
                        correct choice checked + full explanations, unlocks all 8 Part II model solutions &amp;
                        rubrics, and calculates your total score.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {activeExamGrade.answered > 0 && (
                        <button
                          type="button"
                          onClick={() => handleResetExam(activeExam)}
                          className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Clear Selections
                        </button>
                      )}
                      <button
                        type="button"
                        data-testid="submit-exam-btn"
                        onClick={() => handleSubmitExam(activeExam.key)}
                        className="inline-flex items-center gap-2 rounded-md bg-[#1E3A5F] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#162C49] transition-colors"
                      >
                        <ClipboardCheck className="h-4 w-4" />
                        Submit &amp; Grade Exam
                      </button>
                    </div>
                  </div>
                ) : (
                  <div data-testid="exam-score-summary" className="space-y-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-stone-200 pb-4">
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#047857]">
                          Practice Exam {activeExam.setNumber} · Grading Complete
                        </div>
                        <h3 className="mt-1 text-2xl font-bold text-[#111827]">
                          Part I Score: {activeExamGrade.earnedPoints} / {activeExamGrade.maxPoints} pts{' '}
                          <span className="text-lg font-semibold text-[#1E3A5F]">
                            ({activeExamGrade.scorePct}%)
                          </span>
                          {activeExamEssayScore.scoredCount > 0 && (
                            <span className="ml-3 text-base font-bold text-[#047857]">
                              · Combined Total:{' '}
                              {activeExamGrade.earnedPoints + activeExamEssayScore.earnedPoints} /{' '}
                              {activeExamGrade.maxPoints + activeExamEssayScore.maxPoints} pts
                            </span>
                          )}
                        </h3>
                        <p className="mt-1 text-sm text-stone-600">
                          All 40 Part I questions are graded above (green = correct; red + green check = wrong
                          with verified solution) and all 8 Part II model answers &amp; rubrics are now
                          unlocked. Use the self-grade dropdown on each Part II problem to compute your combined
                          160-point total.
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                          className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition-colors"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                          Review from Q1
                        </button>
                        <button
                          type="button"
                          data-testid="retake-exam-btn"
                          onClick={() => handleResetExam(activeExam)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#1E3A5F] px-4 py-2 text-xs font-bold text-white hover:bg-[#162C49] transition-colors"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          Retake Exam (Reset)
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 text-center">
                      <div className="rounded-md border border-[#1E3A5F]/25 bg-[#FAFAF7] p-3">
                        <div className="text-xl font-bold text-[#1E3A5F]">
                          {activeExamGrade.earnedPoints} / {activeExamGrade.maxPoints}
                        </div>
                        <div className="text-xs text-stone-600">Part I MC ({activeExam.mcPointsEach} pts/Q)</div>
                      </div>
                      <div className="rounded-md border border-[#047857]/30 bg-[#ECFDF5] p-3">
                        <div className="text-xl font-bold text-[#047857]">
                          {activeExamGrade.correct} / {activeExamGrade.total}
                        </div>
                        <div className="text-xs text-[#065F46]">Correct MCQs</div>
                      </div>
                      <div className="rounded-md border border-[#991B1B]/25 bg-[#FEF2F2] p-3">
                        <div className="text-xl font-bold text-[#991B1B]">{activeExamGrade.incorrect}</div>
                        <div className="text-xs text-[#991B1B]">Incorrect MCQs</div>
                      </div>
                      <div className="rounded-md border border-stone-200 bg-stone-50 p-3">
                        <div className="text-xl font-bold text-stone-700">{activeExamGrade.unanswered}</div>
                        <div className="text-xs text-stone-500">Unanswered</div>
                      </div>
                      <div className="rounded-md border border-[#1E3A5F]/25 bg-[#EFF6FF]/60 p-3 col-span-2 sm:col-span-1">
                        <div className="text-xl font-bold text-[#1E3A5F]">
                          {activeExamEssayScore.earnedPoints} / {activeExamEssayScore.maxPoints}
                        </div>
                        <div className="text-xs text-stone-600">
                          Part II FR ({activeExamEssayScore.scoredCount}/{activeExam.essayQuestions.length} graded)
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {activeExam && examSubTab === 'audit' && (
          <div className="rounded-lg border border-[#E5E3DA] bg-white p-5">
            <h2 className="text-base font-bold text-[#111827] mb-3">
              Practice Exam {activeExam.setNumber} — Quick Multiple-Choice Grading Grid (Q1–Q40)
            </h2>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
              {activeExam.mcQuestions.map((q) => (
                <div
                  key={q.id}
                  className="rounded border border-stone-200 bg-stone-50 px-2 py-1.5 text-center text-xs"
                >
                  <span className="text-stone-500 mr-1">{q.number}.</span>
                  <strong className="text-[#991B1B] uppercase">{indexToLetter(q.answerIndex)}</strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

interface InteractiveMCQCardProps {
  q: MultipleChoiceQuestion;
  viewMode: ViewMode;
  selected?: number;
  onSelect: (idx: number) => void;
  isExamMode?: boolean;
  isExamSubmitted?: boolean;
  pointsEach?: number;
}

const InteractiveMCQCard: React.FC<InteractiveMCQCardProps> = ({
  q,
  viewMode,
  selected,
  onSelect,
  isExamMode = false,
  isExamSubmitted = false,
  pointsEach,
}) => {
  const hasAnswered = typeof selected === 'number';
  const isUserCorrect = hasAnswered && selected === q.answerIndex;
  const showSolution =
    viewMode === 'answerKey' ||
    (viewMode === 'interactive' && (isExamMode ? isExamSubmitted : hasAnswered));
  const isChoiceDisabled = viewMode === 'workbook' || (isExamMode && isExamSubmitted);

  let cardBorderClass = 'border-[#E5E3DA]';
  if (showSolution && viewMode === 'interactive') {
    if (isUserCorrect) {
      cardBorderClass = 'border-[#047857]/60';
    } else if (hasAnswered) {
      cardBorderClass = 'border-[#991B1B]/50';
    } else if (isExamMode && isExamSubmitted) {
      cardBorderClass = 'border-amber-400/70';
    }
  }

  return (
    <div
      data-testid={`mcq-card-${q.id}`}
      className={`rounded-lg border ${cardBorderClass} bg-white p-5 transition-colors`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
        <div className="text-sm font-bold text-[#111827]">
          Q{q.number}.{' '}
          <span className="font-normal text-xs text-stone-500 ml-1">
            {q.sectionTag}
            {q.sourceNote ? ` · ${q.sourceNote}` : ''}
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          {showSolution && viewMode === 'interactive' && (
            <span
              data-testid={`mcq-status-${q.id}`}
              className={`text-xs font-bold ${
                isUserCorrect
                  ? 'text-[#047857]'
                  : hasAnswered
                  ? 'text-[#991B1B]'
                  : 'text-amber-700'
              }`}
            >
              {isUserCorrect
                ? pointsEach
                  ? `Correct (+${pointsEach} pts)`
                  : 'Correct'
                : hasAnswered
                ? pointsEach
                  ? 'Incorrect (0 pts)'
                  : 'Incorrect'
                : pointsEach
                ? 'Unanswered (0 pts)'
                : 'Unanswered'}
            </span>
          )}
          <span className="text-xs font-semibold text-stone-500">{q.difficulty}</span>
        </div>
      </div>

      <p className="text-sm text-stone-900 whitespace-pre-line leading-relaxed mb-3">{q.prompt}</p>

      {q.diagramId && <ChemDiagram id={q.diagramId} />}

      <div className="space-y-2 mt-3">
        {q.choices.map((choice, idx) => {
          const isCorrect = idx === q.answerIndex;
          const isPicked = selected === idx;

          let btnClass =
            'w-full text-left rounded-md border px-3.5 py-2.5 text-sm transition-colors flex items-start gap-2.5 ';
          if (showSolution && isCorrect) {
            btnClass += 'border-[#047857] bg-[#ECFDF5] text-[#065F46] font-semibold';
          } else if (showSolution && isPicked && !isCorrect) {
            btnClass += 'border-[#991B1B] bg-[#FEF2F2] text-[#991B1B] font-medium';
          } else if (isPicked) {
            btnClass += 'border-[#1E3A5F] bg-[#EFF6FF] text-[#1E3A5F] font-semibold';
          } else {
            btnClass += isChoiceDisabled
              ? 'border-stone-200 bg-white text-stone-700'
              : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isChoiceDisabled}
              aria-pressed={isPicked}
              onClick={() => onSelect(idx)}
              className={btnClass}
            >
              <span className="font-bold min-w-[24px]">({CHOICE_LETTERS[idx]})</span>
              <span className="flex-1">{choice}</span>
              {showSolution && isCorrect && (
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857] shrink-0 mt-0.5">
                  <CheckCircle2 className="h-4 w-4" />
                  {!isUserCorrect && viewMode === 'interactive' && <span>Correct Answer</span>}
                </span>
              )}
              {showSolution && isPicked && !isCorrect && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#991B1B] shrink-0 mt-0.5">
                  <XCircle className="h-4 w-4" />
                  <span>Your Answer</span>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {showSolution && (
        <div
          data-testid={`mcq-solution-${q.id}`}
          className="mt-4 rounded border border-stone-200 bg-stone-50 p-3.5 text-sm"
        >
          <div className="font-bold text-[#047857] mb-1">
            Verified Answer: ({indexToLetter(q.answerIndex)})
          </div>
          <p className="text-stone-700 leading-relaxed">{q.explanation}</p>
          {q.verificationNote && (
            <p className="mt-1.5 text-xs font-semibold text-[#1E3A5F]">
              [3-Pass Audit Note] {q.verificationNote}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

