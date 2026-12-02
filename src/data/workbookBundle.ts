import type { AuditPassRecord, ChapterUnit, MockExam } from '../types/workbook';
import { UNIT_12 } from './unit12';
import { UNIT_SPEC } from './unitSpec';
import { UNIT_13 } from './unit13';
import { MOCK_EXAM_1 } from './mockExam1';
import { MOCK_EXAM_2 } from './mockExam2';

export const CHAPTER_UNITS: ChapterUnit[] = [UNIT_12, UNIT_SPEC, UNIT_13];
export const MOCK_EXAMS: MockExam[] = [MOCK_EXAM_1, MOCK_EXAM_2];

export const WORKBOOK_META = {
  courseTitle: 'Organic Chemistry II — Comprehensive Workbook & Verified Answer Key',
  subtitle: 'Chapter 12 (Oxidation & Reduction) · Spectroscopy A, B & C (MS, IR, NMR) · Chapter 13 (Radical Reactions) · Two Full-Length Practice Exams',
  edition: 'Professor’s Audited Edition (3-Pass Chemistry & Math Verification)',
  textbookRef: 'Adapted from Janice Gorzynski Smith, Organic Chemistry & Prof. Chan-Jin Kim Lecture Series',
  fontSpec: 'Arial (A4 Print Standard — 1 Dedicated Page per Free-Response Problem)',
  workbookPdfUrl: './downloads/Organic_Chemistry_Workbook_Ch12_SpecABC_Ch13.pdf',
  answerKeyPdfUrl: './downloads/Organic_Chemistry_AnswerKey_Ch12_SpecABC_Ch13.pdf',
  workbookPdfFilename: 'Organic_Chemistry_Workbook_Ch12_SpecABC_Ch13.pdf',
  answerKeyPdfFilename: 'Organic_Chemistry_AnswerKey_Ch12_SpecABC_Ch13.pdf',
};

export const AUDIT_PASS_LOG: AuditPassRecord[] = [
  {
    passNumber: 1,
    title: 'Pass 1 — Conceptual & Textbook Self-Test Cross-Verification',
    scope: 'Audited all 170 Multiple-Choice Questions, 42 Textbook Self-Test items, 36 Curated Problems, and 46 Free-Response rubrics against Smith Organic Chemistry and lecture slides.',
    findingsFixed: [
      'Corrected Smith Ch. 12 Self-Test Q1 textbook key erratum: C₁₅H₂₆ (DoU = 3) → C₁₅H₂₈ (DoU = 2) absorbs 1 equiv H₂ (1 π bond) and retains 2 rings → verified answer (b), not printed key (c).',
      'Confirmed Ch. 12 Sharpless (+)-DET vs. (-)-DET facial selectivity rules and CIP assignments on (E)-but-2-en-1-ol and (E)-cinnamyl alcohol.',
      'Verified Spec B carbonyl IR basicity/resonance order (amide ~1662 < enone ~1685 < ketone ~1715 < ester ~1743 < cyclobutanone ~1780 cm⁻¹).',
      'Confirmed Ch. 13 radical non-rearrangement rule, NBS low-[Br₂] selectivity, and HBr-only peroxide effect thermodynamics.',
    ],
  },
  {
    passNumber: 2,
    title: 'Pass 2 — Independent Quantitative & Spectral Arithmetic Audit',
    scope: 'Programmatically and manually recomputed every DoU, nominal mass, HRMS exact mass, M+1/M+2 ratio, BDE ΔH°, statistical chlorination %, NMR Hz/ppm conversion, and ee% value.',
    findingsFixed: [
      'Verified all molecular formulas, hydrogen integration sums, and ¹³C unique-carbon counts across Spec A–C and both Practice Exams (including C₉H₁₁ClO M=170/172, C₉H₁₀O₂ M=150, C₉H₉BrO M=212/214, and C₇H₈O benzyl alcohol).',
      'Verified all BDE ΔH° calculations (ethane bromination −43 kJ/mol; cyclopentane chlorination −143 kJ/mol; propane chlorination −130 kJ/mol; isobutane bromination RDS +38 kJ/mol) and statistical distributions (isobutane 64.3%/35.7%, 2,3-dimethylbutane 54.5%/45.5%, propane 55.9%/44.1%).',
      'Verified ozonolysis ring-opening carbon numbering for 1-ethyl-4-methylcyclohex-1-ene → 3-methyl-6-oxooctanal (C₉) and 1,2-dimethylcyclooctene → decane-2,9-dione (C₁₀).',
    ],
  },
  {
    passNumber: 3,
    title: 'Pass 3 — Stereochemistry, Choice-Index Alignment & Zero-Leakage Structural Check',
    scope: 'Audited every R/S, cis/trans, meso vs. racemic, enantiotopic vs. diastereotopic assignment, every SVG diagram ID mapping, and every MC choice letter vs. explanation reference.',
    findingsFixed: [
      'Confirmed 100% alignment between answerIndex (0–3) and the answer letter cited inside every single explanation across all 170 MCQs.',
      'Verified chiral chlorination stereochemistry for (R)-2-chlorobutane (C3 gives meso-(2R,3S) + active (2R,3R) diastereomers) and (S)-2-bromobutane (C2 racemizes; C3 forms diastereomers).',
      'Confirmed all 16 vector SVG chemical/spectral diagrams match their exact question parameters and verified zero stray draft notes, zero duplicate IDs, and strict 1-page-per-essay pagination.',
    ],
  },
];
