import React from 'react';
import type { ChemTool } from '../../types/chem';

interface ChemIconProps {
  name: ChemTool | string;
  className?: string;
  size?: number;
}

/**
 * ChemIcon: Native Vector Icon Component based on assets/icons specifications.
 * Renders SVG paths using `currentColor` so it seamlessly adapts to active/hover/dark themes.
 */
export const ChemIcon: React.FC<ChemIconProps> = ({ name, className = '', size = 18 }) => {
  const s = size;

  switch (name) {
    // === Selection Tools ===
    case 'lasso':
    case 'select_lasso':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path
            d="M 6 5 C 14 3 20 6 19 11 C 18 15 15 19 10 20 C 5 21 3 16 4 12 C 5 8 5 6 6 5 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeDasharray="2.5 1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'marquee':
    case 'select_marquee':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
        </svg>
      );

    // === View / 3D / Eraser ===
    case 'rotate_3d':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="12" cy="12" rx="8.5" ry="3.2" stroke="currentColor" strokeWidth="1.2" />
          <ellipse cx="12" cy="12" rx="3.2" ry="8.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      );

    case 'eraser':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path
            d="M 16.5 4.5 L 20 8 L 9 19 L 4 19 L 4 14 Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="12" y1="9" x2="7.5" y2="13.5" stroke="currentColor" strokeWidth="1.4" />
          <line x1="3" y1="20" x2="21" y2="20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'text':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path
            d="M 5 19 L 11 4 L 13 4 L 19 19 M 7.5 14 L 16.5 14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // === Covalent Bonds ===
    case 'bond_single':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'bond_double':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="4" y1="16" x2="17" y2="5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="7" y1="19" x2="20" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'bond_triple':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="3" y1="14" x2="15" y2="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="6" y1="17" x2="18" y2="7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="9" y1="20" x2="21" y2="10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'bond_quadruple':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="2" y1="13" x2="14" y2="3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="5" y1="15.5" x2="17" y2="5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="8" y1="18" x2="20" y2="8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="11" y1="20.5" x2="23" y2="10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'bond_bold':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'bond_dative':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="18" x2="18" y2="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <polyline
            points="12,6 19,6 19,13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // === Stereobonds ===
    case 'bond_wedge':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
          <polygon points="5,19 16,5 20,8" fill="currentColor" />
        </svg>
      );

    case 'bond_hash':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="19" x2="6.5" y2="17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="6.5" y1="16" x2="9.5" y2="13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8.5" y1="13" x2="13" y2="8.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="10.5" y1="10" x2="16.5" y2="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'bond_hashed_line':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
        </svg>
      );

    case 'bond_wavy':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 4 19 Q 7 14 10 16 T 16 10 T 20 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'bond_hollow_wedge':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon points="5,19 16,5 20,8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    // === Reaction Arrows ===
    case 'arrow_reaction':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="3" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <polyline points="14,6 20,12 14,18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'arrow_equilibrium':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="3" y1="9" x2="20" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <polyline points="15,5 20,9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="15" x2="3" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <polyline points="8,19 3,15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'arrow_resonance':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <polyline points="8,8 4,12 8,16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="16,8 20,12 16,16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'arrow_retrosynthetic':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 4 10 L 14 10 L 14 6 L 20 12 L 14 18 L 14 14 L 4 14 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );

    case 'arrow_dashed':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="3" y1="12" x2="19" y2="12" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" strokeLinecap="round" />
          <polyline points="14,6 20,12 14,18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'arrow_failed':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="3" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <polyline points="14,6 20,12 14,18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="8.5" y1="7.5" x2="14.5" y2="16.5" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
          <line x1="14.5" y1="7.5" x2="8.5" y2="16.5" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'arrow_curved':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 5 18 C 5 9 14 6 18 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <polyline points="14,6 18,9 15,13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'arrow_curved_half':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 5 18 C 5 9 14 6 18 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <polyline points="14,6 18,9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    // === Rings ===
    case 'ring_benzene':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon
            points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'ring_cyclohexane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon
            points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ring_cyclopentane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon
            points="12,3 21,9.5 17.5,20 6.5,20 3,9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ring_cyclopentadiene':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon
            points="12,3 21,9.5 17.5,20 6.5,20 3,9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="18.5" y1="10" x2="15.8" y2="18" stroke="currentColor" strokeWidth="1.5" />
          <line x1="5.5" y1="10" x2="8.2" y2="18" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'ring_cyclobutane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon points="12,3 21,12 12,21 3,12" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    case 'ring_cyclopropane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon points="12,4 4,19 20,19" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );

    case 'ring_chair':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polyline points="4,15 9,15 15,9 20,9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="4" y1="15" x2="8" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="8" x2="15" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="9" y1="15" x2="16" y2="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="16" x2="20" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'ring_cycloheptane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon
            points="12,3 18.7,6.2 20.9,13.4 16.5,19.6 7.5,19.6 3.1,13.4 5.3,6.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'ring_cyclooctane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon
            points="8.5,3.5 15.5,3.5 20.5,8.5 20.5,15.5 15.5,20.5 8.5,20.5 3.5,15.5 3.5,8.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    // === Brackets ===
    case 'bracket':
    case 'bracket_square':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 8 4 L 5 4 L 5 20 L 8 20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          <path d="M 16 4 L 19 4 L 19 20 L 16 20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
        </svg>
      );

    case 'bracket_polymer':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 8 4 L 5 4 L 5 20 L 8 20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          <path d="M 15 4 L 18 4 L 18 20 L 15 20" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          <text x="18" y="22" fill="currentColor" fontSize="8" fontWeight="bold" fontStyle="italic">n</text>
        </svg>
      );

    case 'bracket_curve':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 8 4 C 4 9 4 15 8 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M 16 4 C 20 9 20 15 16 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // === Charges & Symbols ===
    case 'charge_plus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'charge_minus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
          <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'radical':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
          <circle cx="12" cy="12" r="3.2" fill="currentColor" />
        </svg>
      );

    case 'lone_pair':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
          <circle cx="12" cy="8.5" r="2.2" fill="currentColor" />
          <circle cx="12" cy="15.5" r="2.2" fill="currentColor" />
        </svg>
      );

    case 'delta_plus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
          <text x="12" y="16" fill="currentColor" fontSize="13" fontWeight="bold" textAnchor="middle">δ+</text>
        </svg>
      );

    case 'delta_minus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
          <text x="12" y="16" fill="currentColor" fontSize="13" fontWeight="bold" textAnchor="middle">δ−</text>
        </svg>
      );

    case 'ring_chair2':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polyline points="20,15 15,15 9,9 4,9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="20" y1="15" x2="16" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="16" y1="8" x2="9" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="15" y1="15" x2="8" y2="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="16" x2="4" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'chain_acyclic':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polyline points="3,15 7,9 12,15 17,9 21,15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'chain_snaking':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 3 16 C 5 8 9 8 11 16 C 13 24 17 24 21 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'table':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5" />
          <line x1="3" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="1.5" />
          <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="1.5" />
          <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'pen_curve':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 4 20 L 7 19 L 18 8 L 15 5 L 4 16 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M 12 17 C 15 14 18 17 21 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case 'tlc_plate':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <rect x="5" y="2" width="14" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <line x1="7" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
          <line x1="7" y1="18" x2="17" y2="18" stroke="currentColor" strokeWidth="1" />
          <circle cx="12" cy="11" r="1.5" fill="currentColor" />
          <circle cx="12" cy="15" r="1.5" fill="currentColor" />
        </svg>
      );

    case 'template':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <polygon points="12,3 19,7 19,15 12,19 5,15 5,7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="12,7 16,9.5 16,14 12,16.5 8,14 8,9.5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      );

    default:
      // If name matches a ChemDraw icon graphic filename
      // Clean vector placeholder if not directly matched
      if (typeof name === 'string' && (name.startsWith('Main_') || name.startsWith('MB_') || name.startsWith('Arrow_') || name.startsWith('Draw_') || name.startsWith('Bracket_') || name.startsWith('Symbol_') || name.startsWith('Orbitals_') || name.startsWith('Query_') || name === 'TableTool' || name === 'TLCPlateTool')) {
        const cleanLabel = name.replace(/^(Main_|MB_|Arrow_|Draw_|Bracket_|Symbol_|Orbitals_|Query_)/, '').slice(0, 3);
        return (
          <span className={`inline-flex items-center justify-center font-bold text-[10px] select-none text-slate-700 dark:text-slate-300 ${className}`} style={{ width: s, height: s }}>
            {cleanLabel}
          </span>
        );
      }
      return (
        <span className="font-bold text-xs select-none">
          {name}
        </span>
      );
  }
};
