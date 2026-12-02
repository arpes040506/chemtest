import React from 'react';

export const DIAGRAM_IDS = [
  'ch12-alkene-stability',
  'ch12-sharpless-rule',
  'ch12-ozonolysis-diene',
  'ch12-syn-anti-diol',
  'ch12-alkyne-stereochem',
  'spec-ms-halogen',
  'spec-ir-carbonyl',
  'spec-nmr-ethyl',
  'spec-nmr-diastereotopic',
  'spec-nmr-anisotropy',
  'spec-elucidation-mock1',
  'spec-elucidation-mock2',
  'ch13-hammond-halogen',
  'ch13-nbs-allylic',
  'ch13-stereo-chlorination',
  'ch13-antioxidant-bht',
] as const;

export type DiagramId = (typeof DIAGRAM_IDS)[number];

interface ChemDiagramProps {
  id: string;
  compact?: boolean;
}

export const ChemDiagram: React.FC<ChemDiagramProps> = ({ id, compact = false }) => {
  const wrapperClass = compact
    ? 'my-2.5 rounded-lg border border-stone-200 bg-white p-2.5 print-avoid-break'
    : 'my-3.5 rounded-lg border border-stone-200/90 bg-white p-4 print-avoid-break';

  switch (id) {
    case 'ch12-alkene-stability':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 640 132" className="w-full max-w-[600px] mx-auto h-auto" role="img" aria-label="Alkene structures A through D for heat of hydrogenation comparison">
            {/* A: 1,2-dimethylcyclohexene (tetrasubstituted) */}
            <g transform="translate(22, 16)">
              <polygon points="40,14 68,30 68,62 40,78 12,62 12,30" fill="none" stroke="#18181B" strokeWidth="2" />
              <line x1="62" y1="33" x2="62" y2="59" stroke="#1E3A5F" strokeWidth="2.2" />
              <line x1="68" y1="30" x2="94" y2="18" stroke="#18181B" strokeWidth="2" />
              <line x1="68" y1="62" x2="94" y2="74" stroke="#18181B" strokeWidth="2" />
              <text x="97" y="21" fontSize="11" fill="#18181B">CH₃</text>
              <text x="97" y="79" fontSize="11" fill="#18181B">CH₃</text>
              <text x="48" y="102" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">A (Tetrasubstituted)</text>
            </g>
            {/* B: methylenecyclohexane (exocyclic disubstituted) */}
            <g transform="translate(178, 16)">
              <polygon points="40,14 68,30 68,62 40,78 12,62 12,30" fill="none" stroke="#18181B" strokeWidth="2" />
              <line x1="68" y1="27" x2="95" y2="14" stroke="#1E3A5F" strokeWidth="2" />
              <line x1="71" y1="33" x2="98" y2="20" stroke="#1E3A5F" strokeWidth="2" />
              <text x="100" y="20" fontSize="11" fill="#18181B">CH₂</text>
              <text x="48" y="102" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">B (Exocyclic 2°)</text>
            </g>
            {/* C: 1-methylcyclohexene (trisubstituted) */}
            <g transform="translate(338, 16)">
              <polygon points="40,14 68,30 68,62 40,78 12,62 12,30" fill="none" stroke="#18181B" strokeWidth="2" />
              <line x1="62" y1="33" x2="62" y2="59" stroke="#1E3A5F" strokeWidth="2.2" />
              <line x1="68" y1="30" x2="94" y2="18" stroke="#18181B" strokeWidth="2" />
              <text x="97" y="21" fontSize="11" fill="#18181B">CH₃</text>
              <text x="48" y="102" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">C (Trisubstituted)</text>
            </g>
            {/* D: cyclohexene (endocyclic disubstituted) */}
            <g transform="translate(496, 16)">
              <polygon points="40,14 68,30 68,62 40,78 12,62 12,30" fill="none" stroke="#18181B" strokeWidth="2" />
              <line x1="62" y1="33" x2="62" y2="59" stroke="#1E3A5F" strokeWidth="2.2" />
              <text x="44" y="102" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">D (Endocyclic 2°)</text>
            </g>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Alkenes A–D: Substitution pattern and double-bond location governing heat of hydrogenation (|ΔH°|)
          </figcaption>
        </figure>
      );

    case 'ch12-sharpless-rule':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 600 158" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Sharpless asymmetric epoxidation face selectivity mnemonic">
            <polygon points="170,96 245,54 435,54 360,96" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4,3" />
            <line x1="255" y1="73" x2="345" y2="73" stroke="#18181B" strokeWidth="2.5" />
            <line x1="255" y1="79" x2="345" y2="79" stroke="#18181B" strokeWidth="2.5" />
            <line x1="255" y1="76" x2="225" y2="58" stroke="#18181B" strokeWidth="1.8" />
            <line x1="255" y1="76" x2="225" y2="94" stroke="#18181B" strokeWidth="1.8" />
            <line x1="345" y1="76" x2="380" y2="58" stroke="#1E3A5F" strokeWidth="2.2" />
            <line x1="345" y1="76" x2="375" y2="94" stroke="#18181B" strokeWidth="1.8" />
            <text x="206" y="59" fontSize="11" fill="#475569">R²</text>
            <text x="206" y="100" fontSize="11" fill="#475569">R³</text>
            <text x="384" y="60" fontSize="12" fontWeight="700" fill="#1E3A5F">CH₂OH (upper right)</text>
            <text x="380" y="100" fontSize="11" fill="#475569">R¹</text>

            <path d="M 300 24 L 300 60" stroke="#991B1B" strokeWidth="2.4" markerEnd="url(#arrow-red)" />
            <rect x="190" y="5" width="220" height="22" rx="4" fill="#FEF2F2" stroke="#FECACA" />
            <text x="300" y="20" fontSize="11" fontWeight="700" textAnchor="middle" fill="#991B1B">(-)-DET : Top face (wedge, ▲) delivery</text>

            <path d="M 300 130 L 300 94" stroke="#047857" strokeWidth="2.4" markerEnd="url(#arrow-green)" />
            <rect x="190" y="132" width="220" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" />
            <text x="300" y="147" fontSize="11" fontWeight="700" textAnchor="middle" fill="#047857">(+)-DET : Bottom face (dash, ▽) delivery</text>

            <defs>
              <marker id="arrow-red" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#991B1B" />
              </marker>
              <marker id="arrow-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#047857" />
              </marker>
            </defs>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Sharpless Asymmetric Epoxidation Mnemonic — Reagents: t-BuOOH, Ti(OⁱPr)₄, (+)- or (-)-DET (allylic alcohols only)
          </figcaption>
        </figure>
      );

    case 'ch12-ozonolysis-diene':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 600 116" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Reductive ozonolysis cleavage sites of 2-methylhepta-2,6-diene">
            <text x="16" y="34" fontSize="12" fill="#18181B">CH₃</text>
            <text x="16" y="88" fontSize="12" fill="#18181B">CH₃</text>
            <line x1="45" y1="34" x2="72" y2="56" stroke="#18181B" strokeWidth="2" />
            <line x1="45" y1="80" x2="72" y2="56" stroke="#18181B" strokeWidth="2" />
            <line x1="72" y1="53" x2="122" y2="53" stroke="#18181B" strokeWidth="2.2" />
            <line x1="72" y1="59" x2="122" y2="59" stroke="#18181B" strokeWidth="2.2" />
            <line x1="97" y1="22" x2="97" y2="92" stroke="#991B1B" strokeWidth="1.8" strokeDasharray="4,3" />
            <polyline points="122,56 154,34 188,56 220,34" fill="none" stroke="#18181B" strokeWidth="2" />
            <line x1="220" y1="31" x2="270" y2="31" stroke="#18181B" strokeWidth="2.2" />
            <line x1="220" y1="37" x2="270" y2="37" stroke="#18181B" strokeWidth="2.2" />
            <text x="276" y="39" fontSize="12" fill="#18181B">CH₂</text>
            <line x1="245" y1="10" x2="245" y2="70" stroke="#991B1B" strokeWidth="1.8" strokeDasharray="4,3" />
            <text x="145" y="102" fontSize="11" fill="#475569" textAnchor="middle">2-methylhepta-2,6-diene</text>

            <line x1="318" y1="54" x2="395" y2="54" stroke="#1E3A5F" strokeWidth="2" />
            <polygon points="395,49 405,54 395,59" fill="#1E3A5F" />
            <text x="360" y="45" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">1. O₃</text>
            <text x="360" y="70" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">2. Zn, H₂O</text>

            <rect x="415" y="16" width="174" height="82" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="502" y="38" fontSize="11" fontWeight="700" textAnchor="middle" fill="#18181B">(CH₃)₂C=O (acetone)</text>
            <text x="502" y="60" fontSize="11" fontWeight="700" textAnchor="middle" fill="#18181B">+ OHC–CH₂CH₂–CHO</text>
            <text x="502" y="82" fontSize="11" fontWeight="700" textAnchor="middle" fill="#18181B">+ H₂C=O (formaldehyde)</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Reductive ozonolysis cleaves each C=C bond completely into two C=O groups (C₈ diene → C₃ + C₄ + C₁)
          </figcaption>
        </figure>
      );

    case 'ch12-syn-anti-diol':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 620 146" className="w-full max-w-[580px] mx-auto h-auto" role="img" aria-label="Stereospecific syn vs anti dihydroxylation of cyclohexene">
            <g transform="translate(22, 26)">
              <polygon points="36,12 64,28 64,60 36,76 8,60 8,28" fill="none" stroke="#18181B" strokeWidth="2" />
              <line x1="58" y1="31" x2="58" y2="57" stroke="#1E3A5F" strokeWidth="2.2" />
              <text x="36" y="96" fontSize="11" textAnchor="middle" fill="#475569">Cyclohexene</text>
            </g>

            <path d="M 105 58 L 220 32" stroke="#047857" strokeWidth="1.8" />
            <polygon points="219,27 229,30 221,37" fill="#047857" />
            <text x="160" y="28" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#047857">OsO₄, NMO (syn)</text>

            <g transform="translate(245, 6)">
              <polygon points="28,8 50,20 50,46 28,58 6,46 6,20" fill="none" stroke="#18181B" strokeWidth="1.8" />
              <polygon points="50,20 74,10 72,17" fill="#047857" />
              <polygon points="50,46 74,56 72,49" fill="#047857" />
              <text x="77" y="17" fontSize="11" fontWeight="700" fill="#047857">OH</text>
              <text x="77" y="57" fontSize="11" fontWeight="700" fill="#047857">OH</text>
              <text x="122" y="29" fontSize="11" fontWeight="700" fill="#18181B">cis-1,2-cyclohexanediol</text>
              <text x="122" y="45" fontSize="10.5" fill="#047857">Single achiral meso compound</text>
            </g>

            <path d="M 105 84 L 220 110" stroke="#991B1B" strokeWidth="1.8" />
            <polygon points="221,105 229,112 219,115" fill="#991B1B" />
            <text x="160" y="122" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#991B1B">1. mCPBA  2. H₃O⁺ (anti)</text>

            <g transform="translate(245, 80)">
              <polygon points="28,8 50,20 50,46 28,58 6,46 6,20" fill="none" stroke="#18181B" strokeWidth="1.8" />
              <polygon points="50,20 74,10 72,17" fill="#991B1B" />
              <line x1="54" y1="48" x2="73" y2="54" stroke="#991B1B" strokeWidth="2" strokeDasharray="3,2" />
              <text x="77" y="17" fontSize="11" fontWeight="700" fill="#991B1B">OH</text>
              <text x="77" y="57" fontSize="11" fontWeight="700" fill="#991B1B">OH</text>
              <text x="122" y="29" fontSize="11" fontWeight="700" fill="#18181B">trans-1,2-cyclohexanediol (+ enantiomer)</text>
              <text x="122" y="45" fontSize="10.5" fill="#991B1B">50:50 racemic mixture (1R,2R + 1S,2S)</text>
            </g>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Stereospecific dihydroxylation of cyclohexene: syn → cis (meso) vs. anti → trans (racemic)
          </figcaption>
        </figure>
      );

    case 'ch12-alkyne-stereochem':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 620 132" className="w-full max-w-[580px] mx-auto h-auto" role="img" aria-label="Stereoselective reduction of hex-3-yne followed by mCPBA epoxidation">
            <text x="14" y="69" fontSize="12" fontWeight="700" fill="#18181B">Et–C≡C–Et</text>
            <text x="50" y="88" fontSize="10" textAnchor="middle" fill="#64748B">hex-3-yne</text>

            <line x1="100" y1="54" x2="188" y2="30" stroke="#1E3A5F" strokeWidth="1.8" />
            <polygon points="187,25 196,28 189,35" fill="#1E3A5F" />
            <text x="142" y="28" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">H₂ / Lindlar</text>
            <rect x="200" y="12" width="128" height="34" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="264" y="33" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#18181B">cis-hex-3-ene</text>
            <line x1="328" y1="29" x2="398" y2="29" stroke="#1E3A5F" strokeWidth="1.8" />
            <polygon points="398,24 407,29 398,34" fill="#1E3A5F" />
            <text x="364" y="22" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">mCPBA</text>
            <rect x="410" y="10" width="198" height="38" rx="5" fill="#EFF6FF" stroke="#BFDBFE" />
            <text x="509" y="27" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1E3A5F">cis-epoxide (meso, 1 isomer)</text>
            <text x="509" y="42" fontSize="10" textAnchor="middle" fill="#475569">(3R,4S)-3,4-epoxyhexane</text>

            <line x1="100" y1="78" x2="188" y2="102" stroke="#991B1B" strokeWidth="1.8" />
            <polygon points="189,97 196,104 187,107" fill="#991B1B" />
            <text x="142" y="114" fontSize="10" fontWeight="700" textAnchor="middle" fill="#991B1B">Na / NH₃(l)</text>
            <rect x="200" y="84" width="128" height="34" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="264" y="105" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#18181B">trans-hex-3-ene</text>
            <line x1="328" y1="101" x2="398" y2="101" stroke="#991B1B" strokeWidth="1.8" />
            <polygon points="398,96 407,101 398,106" fill="#991B1B" />
            <text x="364" y="94" fontSize="10" fontWeight="700" textAnchor="middle" fill="#991B1B">mCPBA</text>
            <rect x="410" y="82" width="198" height="38" rx="5" fill="#FEF2F2" stroke="#FECACA" />
            <text x="509" y="99" fontSize="11" fontWeight="700" textAnchor="middle" fill="#991B1B">trans-epoxide (racemic pair)</text>
            <text x="509" y="114" fontSize="10" textAnchor="middle" fill="#475569">(3R,4R) + (3S,4S) 50:50</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Stereoselective alkyne reduction (Lindlar vs. Na/NH₃) paired with stereospecific syn epoxidation
          </figcaption>
        </figure>
      );

    case 'spec-ms-halogen':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 620 148" className="w-full max-w-[580px] mx-auto h-auto" role="img" aria-label="Mass spectrometry M+2 isotope patterns for Cl (3:1) and Br (1:1)">
            <g transform="translate(24, 14)">
              <text x="128" y="12" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">Chlorine (Cl) — ³⁵Cl : ³⁷Cl ≈ 3 : 1</text>
              <line x1="28" y1="106" x2="250" y2="106" stroke="#334155" strokeWidth="1.5" />
              <line x1="28" y1="22" x2="28" y2="106" stroke="#334155" strokeWidth="1.5" />
              <line x1="78" y1="106" x2="78" y2="30" stroke="#94A3B8" strokeWidth="3.5" />
              <text x="78" y="119" fontSize="9.5" textAnchor="middle" fill="#64748B">43 (base)</text>
              <line x1="176" y1="106" x2="176" y2="40" stroke="#1E3A5F" strokeWidth="4.5" />
              <line x1="208" y1="106" x2="208" y2="84" stroke="#991B1B" strokeWidth="4.5" />
              <text x="176" y="34" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">M (75%)</text>
              <text x="208" y="78" fontSize="10" fontWeight="700" textAnchor="middle" fill="#991B1B">M+2 (25%)</text>
              <text x="176" y="119" fontSize="10" textAnchor="middle" fill="#18181B">78</text>
              <text x="208" y="119" fontSize="10" textAnchor="middle" fill="#18181B">80</text>
            </g>

            <g transform="translate(332, 14)">
              <text x="128" y="12" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#991B1B">Bromine (Br) — ⁷⁹Br : ⁸¹Br ≈ 1 : 1</text>
              <line x1="28" y1="106" x2="250" y2="106" stroke="#334155" strokeWidth="1.5" />
              <line x1="28" y1="22" x2="28" y2="106" stroke="#334155" strokeWidth="1.5" />
              <line x1="78" y1="106" x2="78" y2="30" stroke="#94A3B8" strokeWidth="3.5" />
              <text x="78" y="119" fontSize="9.5" textAnchor="middle" fill="#64748B">43 (base)</text>
              <line x1="164" y1="106" x2="164" y2="44" stroke="#1E3A5F" strokeWidth="4.5" />
              <line x1="216" y1="106" x2="216" y2="45" stroke="#991B1B" strokeWidth="4.5" />
              <text x="158" y="38" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">M (50%)</text>
              <text x="222" y="38" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#991B1B">M+2 (50%)</text>
              <text x="164" y="119" fontSize="10" textAnchor="middle" fill="#18181B">122</text>
              <text x="216" y="119" fontSize="10" textAnchor="middle" fill="#18181B">124</text>
            </g>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Characteristic M and M+2 isotope clusters: 1-chloropropane (78/80, 3:1) vs. 1-bromopropane (122/124, 1:1)
          </figcaption>
        </figure>
      );

    case 'spec-ir-carbonyl':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 640 124" className="w-full max-w-[600px] mx-auto h-auto" role="img" aria-label="IR carbonyl stretching wavenumber comparison scale">
            <line x1="36" y1="74" x2="604" y2="74" stroke="#18181B" strokeWidth="2" />
            {[
              { x: 50, v: '1800' },
              { x: 185, v: '1760' },
              { x: 320, v: '1720' },
              { x: 455, v: '1680' },
              { x: 590, v: '1640' },
            ].map((t) => (
              <g key={t.v}>
                <line x1={t.x} y1="70" x2={t.x} y2="79" stroke="#18181B" strokeWidth="1.5" />
                <text x={t.x} y="95" fontSize="10.5" textAnchor="middle" fill="#475569">{t.v}</text>
              </g>
            ))}
            <text x="320" y="114" fontSize="10.5" textAnchor="middle" fill="#64748B">Wavenumber ν̃ (cm⁻¹) — Stronger C=O / higher double-bond character shifts LEFT</text>

            {[
              { x: 118, label: 'Cyclobutanone', val: '1780', color: '#991B1B', yTop: 18 },
              { x: 242, label: 'Ester / 5-ring ketone', val: '1743–1745', color: '#1E3A5F', yTop: 40 },
              { x: 337, label: 'Acyclic ketone', val: '1715', color: '#0F172A', yTop: 18 },
              { x: 438, label: 'Conj. ketone', val: '1685', color: '#047857', yTop: 40 },
              { x: 516, label: 'Amide', val: '1662', color: '#7C2D12', yTop: 18 },
            ].map((p) => (
              <g key={p.label}>
                <line x1={p.x} y1={p.yTop + 18} x2={p.x} y2="74" stroke={p.color} strokeWidth="2" strokeDasharray="3,2" />
                <circle cx={p.x} cy="74" r="4" fill={p.color} />
                <text x={p.x} y={p.yTop + 4} fontSize="10" fontWeight="700" textAnchor="middle" fill={p.color}>{p.label}</text>
                <text x={p.x} y={p.yTop + 15} fontSize="9.5" textAnchor="middle" fill="#475569">{p.val}</text>
              </g>
            ))}
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Resonance lowers ν̃(C=O) by ~30 cm⁻¹ (more C–O single-bond character); ring strain raises ν̃(C=O)
          </figcaption>
        </figure>
      );

    case 'spec-nmr-ethyl':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 640 156" className="w-full max-w-[600px] mx-auto h-auto" role="img" aria-label="1H NMR schematic spectrum of ethyl acetate">
            <line x1="30" y1="122" x2="610" y2="122" stroke="#18181B" strokeWidth="1.6" />
            {[5, 4, 3, 2, 1, 0].map((ppm, idx) => {
              const x = 60 + idx * 104;
              return (
                <g key={ppm}>
                  <line x1={x} y1="122" x2={x} y2="128" stroke="#18181B" strokeWidth="1.4" />
                  <text x={x} y="142" fontSize="10.5" textAnchor="middle" fill="#334155">{ppm}</text>
                </g>
              );
            })}
            <text x="580" y="114" fontSize="9.5" textAnchor="middle" fill="#64748B">TMS</text>
            <line x1="580" y1="122" x2="580" y2="106" stroke="#94A3B8" strokeWidth="1.5" />
            <text x="320" y="153" fontSize="10" textAnchor="middle" fill="#64748B">Chemical shift δ (ppm) — ← Downfield (deshielded) | Upfield (shielded) →</text>

            <g stroke="#1E3A5F" strokeWidth="2">
              <line x1="142" y1="122" x2="142" y2="92" />
              <line x1="149" y1="122" x2="149" y2="48" />
              <line x1="156" y1="122" x2="156" y2="48" />
              <line x1="163" y1="122" x2="163" y2="92" />
            </g>
            <text x="152" y="24" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">δ 4.12 (q, 2H)</text>
            <text x="152" y="38" fontSize="9.5" textAnchor="middle" fill="#475569">–O–CH₂–CH₃</text>

            <line x1="367" y1="122" x2="367" y2="34" stroke="#991B1B" strokeWidth="2.4" />
            <text x="367" y="20" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#991B1B">δ 2.05 (s, 3H)</text>
            <text x="367" y="32" fontSize="9.5" textAnchor="middle" fill="#475569">CH₃–C(=O)–</text>

            <g stroke="#047857" strokeWidth="2">
              <line x1="441" y1="122" x2="441" y2="74" />
              <line x1="449" y1="122" x2="449" y2="38" />
              <line x1="457" y1="122" x2="457" y2="74" />
            </g>
            <text x="449" y="20" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#047857">δ 1.26 (t, 3H)</text>
            <text x="449" y="32" fontSize="9.5" textAnchor="middle" fill="#475569">–O–CH₂–CH₃</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            ¹H NMR of ethyl acetate (CH₃CO₂CH₂CH₃): diagnostic ethyl pattern (2H quartet + 3H triplet, J = 7 Hz) and 3H acetyl singlet
          </figcaption>
        </figure>
      );

    case 'spec-nmr-diastereotopic':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 600 120" className="w-full max-w-[540px] mx-auto h-auto" role="img" aria-label="Diastereotopic C3 methylene protons in butan-2-ol">
            <text x="32" y="66" fontSize="13" fontWeight="700" fill="#18181B">H₃C</text>
            <text x="48" y="84" fontSize="10" fill="#1E3A5F" textAnchor="middle">(1)</text>
            <line x1="66" y1="61" x2="112" y2="61" stroke="#18181B" strokeWidth="2" />
            <text x="122" y="66" fontSize="13" fontWeight="700" fill="#991B1B">C*</text>
            <line x1="128" y1="48" x2="128" y2="24" stroke="#18181B" strokeWidth="2" />
            <text x="128" y="18" fontSize="12" fontWeight="700" textAnchor="middle" fill="#1E3A5F">OH (2)</text>
            <line x1="128" y1="74" x2="128" y2="96" stroke="#18181B" strokeWidth="2" />
            <text x="128" y="110" fontSize="12" fontWeight="700" textAnchor="middle" fill="#1E3A5F">H (3)</text>

            <line x1="142" y1="61" x2="210" y2="61" stroke="#18181B" strokeWidth="2" />
            <text x="218" y="66" fontSize="13" fontWeight="700" fill="#18181B">C</text>
            <polygon points="223,50 242,26 248,31" fill="#991B1B" />
            <text x="256" y="26" fontSize="12" fontWeight="700" fill="#991B1B">Hₐ (4)</text>
            <line x1="224" y1="74" x2="246" y2="96" stroke="#047857" strokeWidth="2.2" strokeDasharray="3,2" />
            <text x="254" y="106" fontSize="12" fontWeight="700" fill="#047857">H_b (5)</text>

            <line x1="234" y1="61" x2="310" y2="61" stroke="#18181B" strokeWidth="2" />
            <text x="318" y="66" fontSize="13" fontWeight="700" fill="#18181B">CH₃</text>
            <text x="332" y="84" fontSize="10" fill="#1E3A5F" textAnchor="middle">(6)</text>

            <rect x="372" y="18" width="218" height="84" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="481" y="40" fontSize="11" fontWeight="700" textAnchor="middle" fill="#18181B">Total ¹H Signals in Butan-2-ol = 6</text>
            <text x="481" y="59" fontSize="10" textAnchor="middle" fill="#991B1B">Adjacent stereocenter at C2 (*)</text>
            <text x="481" y="75" fontSize="10" textAnchor="middle" fill="#475569">renders C3 Hₐ and H_b diastereotopic</text>
            <text x="481" y="90" fontSize="10" textAnchor="middle" fill="#475569">→ chemically nonequivalent signals</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Replacing Hₐ vs. H_b on C3 of butan-2-ol generates diastereomers → 6 distinct ¹H environments (Smith Spec C Self-Test Q1)
          </figcaption>
        </figure>
      );

    case 'spec-nmr-anisotropy':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 620 132" className="w-full max-w-[580px] mx-auto h-auto" role="img" aria-label="Magnetic anisotropy in benzene vs terminal alkynes">
            <g transform="translate(26, 12)">
              <text x="120" y="14" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#991B1B">Aromatic Ring Current (Deshielded, δ 6.5–8.0)</text>
              <ellipse cx="120" cy="64" rx="58" ry="20" fill="#FEF2F2" stroke="#991B1B" strokeWidth="2" />
              <ellipse cx="120" cy="64" rx="34" ry="11" fill="none" stroke="#991B1B" strokeWidth="1.3" strokeDasharray="3,2" />
              <line x1="22" y1="92" x2="22" y2="34" stroke="#18181B" strokeWidth="2" />
              <polygon points="18,36 22,26 26,36" fill="#18181B" />
              <text x="22" y="106" fontSize="10" fontWeight="700" textAnchor="middle" fill="#18181B">B₀</text>
              <line x1="178" y1="64" x2="206" y2="64" stroke="#18181B" strokeWidth="2" />
              <text x="216" y="69" fontSize="12" fontWeight="700" fill="#991B1B">H</text>
              <line x1="218" y1="84" x2="218" y2="44" stroke="#991B1B" strokeWidth="1.8" strokeDasharray="3,2" />
              <polygon points="214,46 218,38 222,46" fill="#991B1B" />
              <text x="120" y="108" fontSize="10" textAnchor="middle" fill="#475569">Induced field reinforces B₀ at outer H</text>
            </g>

            <g transform="translate(332, 12)">
              <text x="125" y="14" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#047857">Terminal Alkyne (Shielded, δ ~2.5)</text>
              <line x1="125" y1="36" x2="125" y2="74" stroke="#18181B" strokeWidth="2.5" />
              <line x1="119" y1="40" x2="119" y2="70" stroke="#18181B" strokeWidth="1.5" />
              <line x1="131" y1="40" x2="131" y2="70" stroke="#18181B" strokeWidth="1.5" />
              <ellipse cx="125" cy="55" rx="34" ry="12" fill="#ECFDF5" fillOpacity="0.6" stroke="#047857" strokeWidth="1.6" />
              <text x="125" y="30" fontSize="12" fontWeight="700" textAnchor="middle" fill="#047857">H</text>
              <text x="125" y="88" fontSize="12" fontWeight="700" textAnchor="middle" fill="#18181B">R</text>
              <line x1="158" y1="32" x2="158" y2="56" stroke="#047857" strokeWidth="1.8" strokeDasharray="3,2" />
              <polygon points="154,54 158,62 162,54" fill="#047857" />
              <text x="200" y="48" fontSize="9.5" fill="#047857">Opposes B₀</text>
              <text x="125" y="108" fontSize="10" textAnchor="middle" fill="#475569">Cylindrical π-cloud shields axial ≡C–H</text>
            </g>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Magnetic anisotropy explains why sp alkyne H (δ ~2.5) resonates upfield of sp² alkene H (δ 4.5–6.0)
          </figcaption>
        </figure>
      );

    case 'spec-elucidation-mock1':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 640 156" className="w-full max-w-[600px] mx-auto h-auto" role="img" aria-label="1H NMR spectrum for Unknown Compound X (C9H10O2)">
            <line x1="28" y1="122" x2="612" y2="122" stroke="#18181B" strokeWidth="1.6" />
            {[9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((ppm, i) => {
              const x = 44 + i * 61;
              return (
                <g key={ppm}>
                  <line x1={x} y1="122" x2={x} y2="128" stroke="#18181B" strokeWidth="1.3" />
                  <text x={x} y="141" fontSize="10" textAnchor="middle" fill="#334155">{ppm}</text>
                </g>
              );
            })}
            <text x="320" y="153" fontSize="10" textAnchor="middle" fill="#64748B">δ (ppm) | Formula: C₉H₁₀O₂ | IR: 1680 cm⁻¹ (strong), 1600/1505 cm⁻¹, 1260 cm⁻¹ (no OH)</text>

            <line x1="107" y1="122" x2="107" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <line x1="114" y1="122" x2="114" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <text x="110" y="34" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">7.92</text>
            <text x="110" y="46" fontSize="9.5" textAnchor="middle" fill="#475569">d, 2H (J=9Hz)</text>

            <line x1="167" y1="122" x2="167" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <line x1="174" y1="122" x2="174" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <text x="170" y="34" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">6.94</text>
            <text x="170" y="46" fontSize="9.5" textAnchor="middle" fill="#475569">d, 2H (J=9Hz)</text>

            <line x1="358" y1="122" x2="358" y2="34" stroke="#991B1B" strokeWidth="2.4" />
            <text x="358" y="20" fontSize="10" fontWeight="700" textAnchor="middle" fill="#991B1B">3.86 (s, 3H)</text>

            <line x1="437" y1="122" x2="437" y2="34" stroke="#047857" strokeWidth="2.4" />
            <text x="437" y="20" fontSize="10" fontWeight="700" textAnchor="middle" fill="#047857">2.55 (s, 3H)</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            ¹H NMR Spectrum of Unknown Compound X (C₉H₁₀O₂, 300 MHz, CDCl₃)
          </figcaption>
        </figure>
      );

    case 'spec-elucidation-mock2':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 640 156" className="w-full max-w-[600px] mx-auto h-auto" role="img" aria-label="1H NMR spectrum for Unknown Compound Y (C9H9BrO)">
            <line x1="28" y1="122" x2="612" y2="122" stroke="#18181B" strokeWidth="1.6" />
            {[9, 8, 7, 6, 5, 4, 3, 2, 1, 0].map((ppm, i) => {
              const x = 44 + i * 61;
              return (
                <g key={ppm}>
                  <line x1={x} y1="122" x2={x} y2="128" stroke="#18181B" strokeWidth="1.3" />
                  <text x={x} y="141" fontSize="10" textAnchor="middle" fill="#334155">{ppm}</text>
                </g>
              );
            })}
            <text x="320" y="153" fontSize="10" textAnchor="middle" fill="#64748B">δ (ppm) | MS: M⁺·=212 (100%), M+2=214 (98%) | IR: 1685 cm⁻¹ (strong), 1585 cm⁻¹</text>

            <line x1="112" y1="122" x2="112" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <line x1="119" y1="122" x2="119" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <text x="115" y="34" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">7.82</text>
            <text x="115" y="46" fontSize="9.5" textAnchor="middle" fill="#475569">d, 2H (J=8.5Hz)</text>

            <line x1="171" y1="122" x2="171" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <line x1="178" y1="122" x2="178" y2="54" stroke="#1E3A5F" strokeWidth="2.2" />
            <text x="175" y="34" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">7.60</text>
            <text x="175" y="46" fontSize="9.5" textAnchor="middle" fill="#475569">d, 2H (J=8.5Hz)</text>

            <g stroke="#991B1B" strokeWidth="2">
              <line x1="402" y1="122" x2="402" y2="92" />
              <line x1="409" y1="122" x2="409" y2="50" />
              <line x1="416" y1="122" x2="416" y2="50" />
              <line x1="423" y1="122" x2="423" y2="92" />
            </g>
            <text x="412" y="28" fontSize="10" fontWeight="700" textAnchor="middle" fill="#991B1B">2.96 (q, 2H)</text>
            <text x="412" y="41" fontSize="9.5" textAnchor="middle" fill="#475569">J = 7.2 Hz</text>

            <g stroke="#047857" strokeWidth="2">
              <line x1="511" y1="122" x2="511" y2="76" />
              <line x1="518" y1="122" x2="518" y2="40" />
              <line x1="525" y1="122" x2="525" y2="76" />
            </g>
            <text x="518" y="24" fontSize="10" fontWeight="700" textAnchor="middle" fill="#047857">1.22 (t, 3H)</text>
            <text x="518" y="36" fontSize="9.5" textAnchor="middle" fill="#475569">J = 7.2 Hz</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Combined ¹H NMR, MS, and IR data for Unknown Compound Y (C₉H₉BrO)
          </figcaption>
        </figure>
      );

    case 'ch13-hammond-halogen':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 620 154" className="w-full max-w-[580px] mx-auto h-auto" role="img" aria-label="Energy diagrams comparing chlorination and bromination rate-determining steps">
            <g transform="translate(20, 12)">
              <text x="135" y="12" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">Chlorination Step 1 (Exothermic, ΔH° &lt; 0)</text>
              <line x1="28" y1="118" x2="262" y2="118" stroke="#334155" strokeWidth="1.5" />
              <line x1="28" y1="22" x2="28" y2="118" stroke="#334155" strokeWidth="1.5" />
              <line x1="36" y1="62" x2="72" y2="62" stroke="#18181B" strokeWidth="2" />
              <path d="M 72 62 Q 105 32 145 78 Q 185 104 238 96" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4,2" />
              <path d="M 72 62 Q 102 42 145 92 Q 185 112 238 108" fill="none" stroke="#1E3A5F" strokeWidth="2.4" />
              <text x="112" y="28" fontSize="9.5" fill="#475569">Early TS (small ΔEₐ)</text>
              <text x="236" y="92" fontSize="9.5" fill="#64748B">1° R·</text>
              <text x="236" y="106" fontSize="9.5" fontWeight="700" fill="#1E3A5F">3° R·</text>
              <text x="145" y="133" fontSize="10" textAnchor="middle" fill="#475569">Fast &amp; unselective (3°:1° ≈ 5:1)</text>
            </g>

            <g transform="translate(322, 12)">
              <text x="135" y="12" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#991B1B">Bromination Step 1 (Endothermic, ΔH° &gt; 0)</text>
              <line x1="28" y1="118" x2="262" y2="118" stroke="#334155" strokeWidth="1.5" />
              <line x1="28" y1="22" x2="28" y2="118" stroke="#334155" strokeWidth="1.5" />
              <line x1="36" y1="102" x2="72" y2="102" stroke="#18181B" strokeWidth="2" />
              <path d="M 72 102 Q 155 24 195 36 Q 218 44 242 44" fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4,2" />
              <path d="M 72 102 Q 150 64 195 72 Q 218 76 242 76" fill="none" stroke="#991B1B" strokeWidth="2.4" />
              <text x="186" y="26" fontSize="9.5" fontWeight="700" fill="#991B1B">Late TS (large ΔEₐ)</text>
              <text x="245" y="47" fontSize="9.5" fill="#64748B">1° R·</text>
              <text x="245" y="79" fontSize="9.5" fontWeight="700" fill="#991B1B">3° R·</text>
              <text x="145" y="133" fontSize="10" textAnchor="middle" fill="#991B1B">Slow &amp; highly selective (3°:1° ≈ 1600:1)</text>
            </g>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Hammond Postulate: Exothermic H-abstraction by Cl· has a reactant-like TS; endothermic H-abstraction by Br· has a radical-like TS
          </figcaption>
        </figure>
      );

    case 'ch13-nbs-allylic':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 620 122" className="w-full max-w-[580px] mx-auto h-auto" role="img" aria-label="NBS allylic bromination giving resonance mixture">
            <text x="14" y="64" fontSize="11.5" fontWeight="700" fill="#18181B">R–CH₂–CH=CH₂</text>
            <text x="64" y="82" fontSize="10" textAnchor="middle" fill="#64748B">(R = C₅H₁₁)</text>

            <line x1="126" y1="60" x2="188" y2="60" stroke="#1E3A5F" strokeWidth="1.8" />
            <polygon points="188,55 196,60 188,65" fill="#1E3A5F" />
            <text x="158" y="52" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">NBS, hν</text>

            <rect x="202" y="20" width="186" height="82" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="295" y="42" fontSize="11" fontWeight="700" textAnchor="middle" fill="#991B1B">[ R–CH·–CH=CH₂</text>
            <text x="295" y="62" fontSize="11" fontWeight="700" textAnchor="middle" fill="#18181B">↔</text>
            <text x="295" y="82" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1E3A5F">R–CH=CH–CH₂· ]</text>

            <line x1="392" y1="60" x2="432" y2="60" stroke="#1E3A5F" strokeWidth="1.8" />
            <polygon points="432,55 440,60 432,65" fill="#1E3A5F" />

            <rect x="444" y="16" width="166" height="90" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
            <text x="527" y="40" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#18181B">R–CH(Br)–CH=CH₂</text>
            <text x="527" y="56" fontSize="9.5" textAnchor="middle" fill="#475569">(3-bromo-1-alkene, racemic)</text>
            <text x="527" y="78" fontSize="10.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">+ R–CH=CH–CH₂Br</text>
            <text x="527" y="94" fontSize="9.5" textAnchor="middle" fill="#1E3A5F">(1-bromo-2-alkene, major)</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Resonance delocalization of an unsymmetrical allylic radical yields two constitutional isomers (more substituted alkene major)
          </figcaption>
        </figure>
      );

    case 'ch13-stereo-chlorination':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 620 132" className="w-full max-w-[580px] mx-auto h-auto" role="img" aria-label="Stereochemistry of radical chlorination of (S)-2-bromobutane at C2 vs C3">
            <rect x="14" y="40" width="146" height="52" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
            <text x="87" y="61" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#18181B">(S)-2-bromobutane</text>
            <text x="87" y="79" fontSize="10" textAnchor="middle" fill="#475569">CH₃–C*H(Br)–CH₂–CH₃</text>

            <line x1="162" y1="54" x2="256" y2="30" stroke="#991B1B" strokeWidth="1.8" />
            <polygon points="255,25 264,28 257,35" fill="#991B1B" />
            <text x="208" y="28" fontSize="10" fontWeight="700" textAnchor="middle" fill="#991B1B">At C2 (stereocenter)</text>
            <rect x="268" y="10" width="338" height="42" rx="5" fill="#FEF2F2" stroke="#FECACA" />
            <text x="437" y="28" fontSize="11" fontWeight="700" textAnchor="middle" fill="#991B1B">Planar sp² radical → equal attack from both faces</text>
            <text x="437" y="44" fontSize="10.5" textAnchor="middle" fill="#475569">(R)- + (S)-2-bromo-2-chlorobutane (50:50 racemic)</text>

            <line x1="162" y1="78" x2="256" y2="102" stroke="#1E3A5F" strokeWidth="1.8" />
            <polygon points="257,97 264,104 255,107" fill="#1E3A5F" />
            <text x="208" y="114" fontSize="10" fontWeight="700" textAnchor="middle" fill="#1E3A5F">At C3 (new center)</text>
            <rect x="268" y="80" width="338" height="42" rx="5" fill="#EFF6FF" stroke="#BFDBFE" />
            <text x="437" y="98" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1E3A5F">C2 stays (S) + new C3 center forms as (R) or (S)</text>
            <text x="437" y="114" fontSize="10.5" textAnchor="middle" fill="#475569">(2S,3R) + (2S,3S) diastereomers (unequal ratio, optically active)</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Halogenation of a chiral alkane: reaction at existing stereocenter → racemization; at a new center → diastereomers
          </figcaption>
        </figure>
      );

    case 'ch13-antioxidant-bht':
      return (
        <figure className={wrapperClass}>
          <svg viewBox="0 0 600 118" className="w-full max-w-[560px] mx-auto h-auto" role="img" aria-label="Antioxidant radical scavenging mechanism of BHT and Vitamin E">
            <rect x="16" y="24" width="142" height="68" rx="6" fill="#FEF2F2" stroke="#FECACA" />
            <text x="87" y="48" fontSize="11" fontWeight="700" textAnchor="middle" fill="#991B1B">ROO· (Peroxy radical)</text>
            <text x="87" y="66" fontSize="10" textAnchor="middle" fill="#475569">+ Ar–OH (BHT / Vit E)</text>
            <text x="87" y="82" fontSize="9.5" textAnchor="middle" fill="#64748B">Donates weak phenolic H·</text>

            <line x1="164" y1="58" x2="226" y2="58" stroke="#047857" strokeWidth="2" />
            <polygon points="226,53 235,58 226,63" fill="#047857" />
            <text x="198" y="48" fontSize="10" fontWeight="700" textAnchor="middle" fill="#047857">H· transfer</text>

            <rect x="240" y="24" width="114" height="68" rx="6" fill="#ECFDF5" stroke="#A7F3D0" />
            <text x="297" y="50" fontSize="11" fontWeight="700" textAnchor="middle" fill="#047857">ROOH</text>
            <text x="297" y="70" fontSize="10" textAnchor="middle" fill="#475569">Chain halted</text>

            <text x="372" y="63" fontSize="14" fontWeight="700" textAnchor="middle" fill="#18181B">+</text>

            <rect x="390" y="18" width="194" height="80" rx="6" fill="#EFF6FF" stroke="#BFDBFE" />
            <text x="487" y="40" fontSize="11" fontWeight="700" textAnchor="middle" fill="#1E3A5F">Ar–O· (Phenoxy radical)</text>
            <text x="487" y="59" fontSize="10" textAnchor="middle" fill="#475569">① Delocalized over 4–5 resonance forms</text>
            <text x="487" y="76" fontSize="10" textAnchor="middle" fill="#475569">② Sterically shielded by bulky t-Bu groups</text>
            <text x="487" y="91" fontSize="9.5" fontWeight="700" textAnchor="middle" fill="#1E3A5F">→ Unreactive radical scavenger</text>
          </svg>
          <figcaption className="mt-1.5 text-center text-[11px] text-stone-500">
            Phenolic antioxidants (Vitamin E, BHT) terminate lipid autoxidation via resonance-stabilized, sterically hindered phenoxy radicals
          </figcaption>
        </figure>
      );

    default:
      return null;
  }
};
