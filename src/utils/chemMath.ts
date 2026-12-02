/**
 * Pure organic chemistry quantitative helpers used both for
 * display verification and automated node:test answer-key auditing.
 */

export interface FormulaInput {
  C: number;
  H: number;
  N?: number;
  O?: number;
  X?: number; // Halogens: F, Cl, Br, I
}

/**
 * Degrees of Unsaturation (IHD / RDB):
 * DoU = (2C + 2 + N - H - X) / 2
 */
export function calcDoU({ C, H, N = 0, X = 0 }: FormulaInput): number {
  return (2 * C + 2 + N - H - X) / 2;
}

/**
 * Nominal molecular ion mass (M+.) using most abundant isotopes:
 * C=12, H=1, N=14, O=16, F=19, Cl=35, Br=79, I=127
 */
export function calcNominalMass(atoms: {
  C?: number;
  H?: number;
  N?: number;
  O?: number;
  F?: number;
  Cl?: number;
  Br?: number;
  I?: number;
}): number {
  return (
    (atoms.C ?? 0) * 12 +
    (atoms.H ?? 0) * 1 +
    (atoms.N ?? 0) * 14 +
    (atoms.O ?? 0) * 16 +
    (atoms.F ?? 0) * 19 +
    (atoms.Cl ?? 0) * 35 +
    (atoms.Br ?? 0) * 79 +
    (atoms.I ?? 0) * 127
  );
}

/**
 * Exact monoisotopic mass (for HRMS verification)
 */
export function calcExactMass(atoms: {
  C?: number;
  H?: number;
  N?: number;
  O?: number;
}): number {
  return Number(
    (
      (atoms.C ?? 0) * 12.0 +
      (atoms.H ?? 0) * 1.00783 +
      (atoms.N ?? 0) * 14.00307 +
      (atoms.O ?? 0) * 15.99491
    ).toFixed(4)
  );
}

/**
 * Enthalpy change from Bond Dissociation Energies (kJ/mol or kcal/mol):
 * deltaH = sum(BDE broken) - sum(BDE formed)
 */
export function calcReactionDeltaH(broken: number[], formed: number[]): number {
  const sumBroken = broken.reduce((acc, v) => acc + v, 0);
  const sumFormed = formed.reduce((acc, v) => acc + v, 0);
  return sumBroken - sumFormed;
}

/**
 * NMR chemical shift conversion:
 * delta (ppm) = shiftHz / spectrometerMHz
 */
export function calcChemicalShiftPpm(shiftHz: number, spectrometerMHz: number): number {
  return Number((shiftHz / spectrometerMHz).toFixed(2));
}

export function calcShiftHz(ppm: number, spectrometerMHz: number): number {
  return Number((ppm * spectrometerMHz).toFixed(1));
}

/**
 * Enantiomeric excess (%) from major and minor percentages:
 * ee = |major - minor|
 */
export function calcEnantiomericExcess(majorPct: number, minorPct: number): number {
  return Number(Math.abs(majorPct - minorPct).toFixed(1));
}

export const CHOICE_LETTERS = ['a', 'b', 'c', 'd'] as const;
export const CHOICE_CIRCLES = ['①', '②', '③', '④'] as const;

export function indexToLetter(index: 0 | 1 | 2 | 3): 'a' | 'b' | 'c' | 'd' {
  return CHOICE_LETTERS[index];
}
