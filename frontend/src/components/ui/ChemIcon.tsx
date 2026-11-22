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
    case 'bond_wedged':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
          <polygon points="5,19 16,5 20,8" fill="currentColor" />
        </svg>
      );

    case 'bond_hashed_wedged':
    case 'bond_hash':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5.5" y1="16.5" x2="6.5" y2="17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="7.5" y1="12.5" x2="10.5" y2="15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="9.5" y1="8.5" x2="14.5" y2="13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="11.5" y1="4.5" x2="18.5" y2="11.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'bond_hashed':
    case 'bond_hash_parallel':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="15" x2="8" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="12" x2="11" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="11" y1="9" x2="14" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="14" y1="6" x2="17" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'bond_hashed_line':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3" strokeLinecap="round" />
        </svg>
      );

    case 'bond_wavy':
    case 'bond_wave':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <path d="M 4 19 Q 7 14 10 16 T 16 10 T 20 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'bond_hollow_wedge':
    case 'bond_hollow_wedged':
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

    case 'Bracket_CurlyBrackets':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 8 4 C 6 4 6 8 6 10 C 6 11 4 12 4 12 C 4 12 6 13 6 14 C 6 16 6 20 8 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 16 4 C 18 4 18 8 18 10 C 18 11 20 12 20 12 C 20 12 18 13 18 14 C 18 16 18 20 16 20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      );

    case 'Bracket_DoubleDagger':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="7" y1="8" x2="17" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="7" y1="13" x2="17" y2="13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Bracket_LeftParenthesis':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 15 4 C 10 8 10 16 15 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Bracket_LeftSquareBracket':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 14 5 L 9 5 L 9 19 L 14 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Bracket_Parenthesis':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 8 4 C 5 8 5 16 8 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M 16 4 C 19 8 19 16 16 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Bracket_SquareBrackets':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 8 5 L 5 5 L 5 19 L 8 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M 16 5 L 19 5 L 19 19 L 16 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Draw_Circle_Hollow':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      );

    case 'Draw_Line':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Draw_Line_Bold':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </svg>
      );

    case 'Draw_Line_Dashed':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" strokeLinecap="round" />
      </svg>
      );

    case 'Draw_Line_Wavy':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 20 Q 8 14 12 16 T 20 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Draw_Oval_Dashed':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <ellipse cx="12" cy="12" rx="8" ry="6" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
      </svg>
      );

    case 'Draw_Oval_Hollow':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <ellipse cx="12" cy="12" rx="8" ry="6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      );

    case 'Draw_Oval_Solid':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <ellipse cx="12" cy="12" rx="8" ry="6" fill="currentColor" />
      </svg>
      );

    case 'Draw_Rectangle_Dashed':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="4" y="5" width="16" height="14" rx="1" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
      </svg>
      );

    case 'Draw_Rectangle_Hollow':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="4" y="5" width="16" height="14" rx="1" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      );

    case 'Draw_Rectangle_Shadowed':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="6" y="7" width="14" height="12" rx="1" fill="currentColor" fillOpacity="0.25" />
        <rect x="4" y="5" width="14" height="12" rx="1" stroke="currentColor" strokeWidth="1.8" fill="white" />
      </svg>
      );

    case 'Draw_Rectangle_Solid':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <rect x="4" y="5" width="16" height="14" rx="1" fill="currentColor" />
      </svg>
      );

    case 'Fragmentation_MassFrag':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="20" x2="20" y2="4" stroke="currentColor" strokeWidth="1.8" />
        <line x1="7" y1="8" x2="11" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="13" y1="14" x2="17" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
      );

    case 'Fragmentation_RetroSynth':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="10" x2="16" y2="10" stroke="currentColor" strokeWidth="2" />
        <line x1="4" y1="14" x2="16" y2="14" stroke="currentColor" strokeWidth="2" />
        <path d="M 14 6 L 20 12 L 14 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="10" y1="4" x2="10" y2="20" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
      );

    case 'Fragmentation_Synthesis':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2" />
        <line x1="12" y1="6" x2="12" y2="18" stroke="currentColor" strokeWidth="2" strokeDasharray="2 2" />
        <path d="M 10 9 L 12 6 L 14 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      );

    case 'GEPPlateTool':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="4" y="2" width="16" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="6.5" y="5" width="3" height="1.5" fill="currentColor" />
        <rect x="10.5" y="5" width="3" height="1.5" fill="currentColor" />
        <rect x="14.5" y="5" width="3" height="1.5" fill="currentColor" />
        <line x1="8" y1="9" x2="8" y2="11" stroke="currentColor" strokeWidth="2.5" />
        <line x1="8" y1="14" x2="8" y2="16" stroke="currentColor" strokeWidth="2.5" />
        <line x1="12" y1="10" x2="12" y2="12" stroke="currentColor" strokeWidth="2.5" />
        <line x1="16" y1="8" x2="16" y2="10" stroke="currentColor" strokeWidth="2.5" />
        <line x1="16" y1="13" x2="16" y2="15" stroke="currentColor" strokeWidth="2.5" />
      </svg>
      );

    case 'bond_any':
    case 'MB_AnyBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeDasharray="1 2" strokeLinecap="round" />
        <text x="12" y="16" fontSize="10" fontWeight="bold" fill="currentColor" textAnchor="middle">?</text>
      </svg>
      );

    case 'bond_bold_double':
    case 'MB_BoldDoubleBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="16" x2="19" y2="4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <line x1="5" y1="20" x2="19" y2="8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
      );

    case 'bond_dashed_double':
    case 'MB_DashedDoubleBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="16" x2="19" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="20" x2="19" y2="8" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" strokeLinecap="round" />
      </svg>
      );

    case 'bond_dative':
    case 'MB_DativeBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="18" x2="18" y2="7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <polyline points="12,6 19,6 19,13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      );

    case 'bond_double':
    case 'MB_DoubleBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="16" x2="19" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="20" x2="19" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'bond_double_dashed':
    case 'MB_DoubleDashedDoubleBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="16" x2="19" y2="4" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" strokeLinecap="round" />
        <line x1="5" y1="20" x2="19" y2="8" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2" strokeLinecap="round" />
      </svg>
      );

    case 'bond_double_either':
    case 'MB_DoubleEitherBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M 5 20 Q 8 16 11 18 T 17 13 T 20 10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      );

    case 'bond_double_or_aromatic':
    case 'MB_DoubleOrAromaticBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="16" x2="19" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="20" x2="19" y2="8" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" />
      </svg>
      );

    case 'bond_quadruple':
    case 'MB_QuadrupleBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="13" x2="18" y2="3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="5" y1="16" x2="19" y2="6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="6" y1="19" x2="20" y2="9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="7" y1="22" x2="21" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      );

    case 'bond_single_or_aromatic':
    case 'MB_SingleOrAromaticBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="16" x2="19" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="14" r="1.5" fill="currentColor" />
      </svg>
      );

    case 'bond_single_or_double':
    case 'MB_SingleOrDoubleBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="16" x2="19" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="20" x2="19" y2="8" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2 2" strokeLinecap="round" />
      </svg>
      );

    case 'bond_triple':
    case 'MB_TripleBond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="14" x2="19" y2="4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="5" y1="18" x2="19" y2="8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="5" y1="22" x2="19" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Acyclic_Chain':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 3 15 L 7 9 L 11 15 L 15 9 L 19 15 L 22 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Benzene':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="12,4 19,8 19,16 12,20 5,16 5,8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      );

    case 'Main_Bold_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Chair_Cyclohexane1':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 14 L 8 9 L 14 10 L 19 6 M 4 14 L 9 18 L 15 17 L 19 6" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Chair_Cyclohexane2':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 10 L 8 15 L 14 14 L 19 18 M 4 10 L 9 6 L 15 7 L 19 18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Cyclobutane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="5" y="5" width="14" height="14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Cycloheptane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="12,3 18,6 20,13 16,19 8,19 4,13 6,6" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Cyclohexane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="12,4 19,8 19,16 12,20 5,16 5,8" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Cyclooctane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="9,4 15,4 20,9 20,15 15,20 9,20 4,15 4,9" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Cyclopentadiene':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="12,4 20,10 17,19 7,19 4,10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <line x1="17" y1="11" x2="15" y2="17" stroke="currentColor" strokeWidth="1.5" />
        <line x1="7" y1="11" x2="9" y2="17" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      );

    case 'Main_Cyclopentane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="12,4 20,10 17,19 7,19 4,10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Cyclopropane':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="12,4 4,19 20,19" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
      );

    case 'bond_dashed':
    case 'Main_Dashed_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2.5 2" strokeLinecap="round" />
      </svg>
      );

    case 'bond_dotted':
    case 'bond_hydrogen':
    case 'Main_Dotted_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="2.2" strokeDasharray="1 3" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Eraser':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 16.5 4.5 L 20 8 L 9 19 L 4 19 L 4 14 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="12" y1="9" x2="7.5" y2="13.5" stroke="currentColor" strokeWidth="1.4" />
        <line x1="3" y1="20" x2="21" y2="20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Hashed_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5" y1="15" x2="8" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="8" y1="12" x2="11" y2="15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="11" y1="9" x2="14" y2="12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="14" y1="6" x2="17" y2="9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Main_Hashed_Wedged_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
          <line x1="5.5" y1="16.5" x2="6.5" y2="17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="7.5" y1="12.5" x2="10.5" y2="15.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="9.5" y1="8.5" x2="14.5" y2="13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="11.5" y1="4.5" x2="18.5" y2="11.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'Main_Hollow_Wedged_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="5,19 16,5 20,8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Lasso':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 6 5 C 14 3 20 6 19 11 C 18 15 15 19 10 20 C 5 21 3 16 4 12 C 5 8 5 6 6 5 Z" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2.5 1.5" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Marquee':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="3.5" y="3.5" width="17" height="17" rx="1" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 2" />
      </svg>
      );

    case 'Main_Snaking_Chain':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 3 12 Q 6 6 9 12 T 15 12 T 21 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Solid_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="5" y1="18" x2="19" y2="6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Structure_Perspective':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <ellipse cx="12" cy="12" rx="8.5" ry="3.2" stroke="currentColor" strokeWidth="1.2" />
        <ellipse cx="12" cy="12" rx="3.2" ry="8.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      );

    case 'Main_Templates':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <polygon points="12,3 19,7 19,15 12,19 5,15 5,7" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="12,7 16,9.5 16,14 12,16.5 8,14 8,9.5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
      );

    case 'Main_Text':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 5 6 L 19 6 M 12 6 L 12 19 M 9 19 L 15 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Wavy_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 19 Q 7 14 10 16 T 16 11 T 21 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Main_Wedged_Bond':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <polygon points="5,19 16,5 20,8" fill="currentColor" />
      </svg>
      );

    case 'Orbitals_Sigma_Shaded':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <ellipse cx="12" cy="12" rx="8" ry="5" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="8" cy="12" r="1.5" fill="currentColor" />
        <circle cx="16" cy="12" r="1.5" fill="currentColor" />
      </svg>
      );

    case 'Orbitals_dxy_Shaded':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 12 12 C 9 9 9 5 12 5 C 15 5 15 9 12 12 Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M 12 12 C 9 15 9 19 12 19 C 15 19 15 15 12 12 Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.2" />
        <path d="M 12 12 C 9 9 5 9 5 12 C 5 15 9 15 12 12 Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M 12 12 C 15 9 19 9 19 12 C 19 15 15 15 12 12 Z" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      );

    case 'Orbitals_dz2_Shaded':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <ellipse cx="12" cy="12" rx="7.5" ry="3.5" stroke="currentColor" strokeWidth="1.3" />
        <path d="M 12 12 C 10 9 10 4 12 4 C 14 4 14 9 12 12 Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.3" />
        <path d="M 12 12 C 10 15 10 20 12 20 C 14 20 14 15 12 12 Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      );

    case 'Orbitals_p_Shaded':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 12 12 C 9 8 9 4 12 4 C 15 4 15 8 12 12 Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 12 12 C 9 16 9 20 12 20 C 15 20 15 16 12 12 Z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      );

    case 'Orbitals_p_Solid':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <path d="M 12 12 C 9 8 9 4 12 4 C 15 4 15 8 12 12 Z" fill="currentColor" />
        <path d="M 12 12 C 9 16 9 20 12 20 C 15 20 15 16 12 12 Z" fill="currentColor" />
      </svg>
      );

    case 'Orbitals_s_Open':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      );

    case 'Orbitals_s_Shaded':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="7.5" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      );

    case 'Orbitals_s_Solid':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <circle cx="12" cy="12" r="7.5" fill="currentColor" />
      </svg>
      );

    case 'Orbitals_sp3_Shaded':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 12 12 C 8 8 9 3 13 4 C 16 5 15 9 12 12 Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 12 12 C 10 14 10 18 12 18 C 13 18 13 14 12 12 Z" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      );

    case 'Orbitals_sp3_Solid':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <path d="M 12 12 C 8 8 9 3 13 4 C 16 5 15 9 12 12 Z" fill="currentColor" />
        <path d="M 12 12 C 10 14 10 18 12 18 C 13 18 13 14 12 12 Z" fill="currentColor" />
      </svg>
      );

    case 'Pen_DrawCurve':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 20 L 7 19 L 18 8 L 15 5 L 4 16 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 12 17 C 15 14 18 17 21 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      );

    case 'Pen_EditCurve':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 18 C 8 8 16 8 20 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="10.5" r="2.5" stroke="currentColor" strokeWidth="1.5" fill="white" />
        <circle cx="4" cy="18" r="2" fill="currentColor" />
        <circle cx="20" cy="18" r="2" fill="currentColor" />
      </svg>
      );

    case 'Query_AbsoluteStereo':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="12" y="16" fontSize="11" fontWeight="bold" fill="currentColor" textAnchor="middle">abs</text>
        <rect x="3.5" y="4" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      );

    case 'Query_AlternativeGroup':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="12" y="16" fontSize="13" fontWeight="bold" fill="currentColor" textAnchor="middle">G</text>
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 2" />
      </svg>
      );

    case 'Query_FreeSite':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2 1.5" />
        <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="1.5" />
        <line x1="12" y1="4" x2="12" y2="20" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      );

    case 'Query_RacemicStereo':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="12" y="16" fontSize="11" fontWeight="bold" fill="currentColor" textAnchor="middle">rac</text>
        <rect x="3.5" y="4" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
      </svg>
      );

    case 'Query_ReactAtomAtomMap':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="6" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 1" />
        <text x="12" y="9" fontSize="8" fontWeight="bold" fill="currentColor" textAnchor="middle">1:1</text>
      </svg>
      );

    case 'Query_RelativeStereo':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="12" y="16" fontSize="11" fontWeight="bold" fill="currentColor" textAnchor="middle">rel</text>
        <rect x="3.5" y="4" width="17" height="16" rx="2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
      );

    case 'Symbol_CircleMinus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Symbol_CirclePlus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Symbol_DoubleRadical':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <circle cx="8.5" cy="12" r="3" fill="currentColor" />
        <circle cx="15.5" cy="12" r="3" fill="currentColor" />
      </svg>
      );

    case 'Symbol_Minus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="6" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      );

    case 'Symbol_Plus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="12" y1="6" x2="12" y2="18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="6" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      );

    case 'Symbol_Radical':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <circle cx="12" cy="12" r="3.5" fill="currentColor" />
      </svg>
      );

    case 'Symbol_RadicalAnion':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <circle cx="7" cy="12" r="2.8" fill="currentColor" />
        <line x1="11" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Symbol_RadicalCation':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className}>
        <circle cx="7" cy="12" r="2.8" fill="currentColor" />
        <path d="M 14 8 L 14 16 M 10 12 L 18 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'TLCPlateTool':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="5" y="2" width="14" height="20" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <line x1="7" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
        <line x1="7" y1="18" x2="17" y2="18" stroke="currentColor" strokeWidth="1" />
        <circle cx="12" cy="11" r="1.5" fill="currentColor" />
        <circle cx="12" cy="15" r="1.5" fill="currentColor" />
      </svg>
      );

    case 'TableTool':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1.5" />
        <line x1="3" y1="15" x2="21" y2="15" stroke="currentColor" strokeWidth="1.5" />
        <line x1="9" y1="3" x2="9" y2="21" stroke="currentColor" strokeWidth="1.5" />
        <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      );

    case 'AppSwitcher':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="4" y="4" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="10" y="4" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="16" y="4" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="4" y="10" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="10" y="10" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="16" y="10" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="4" y="16" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="10" y="16" width="4" height="4" rx="1" fill="currentColor" />
        <rect x="16" y="16" width="4" height="4" rx="1" fill="currentColor" />
      </svg>
      );

    case 'General_Choose_Zoom':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
        <line x1="16" y1="16" x2="21" y2="21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="10,10 13,10 11.5,12.5" fill="currentColor" />
      </svg>
      );

    case 'General_Copy':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="8" y="8" width="12" height="12" rx="1.5" stroke="currentColor" strokeWidth="1.8" fill="white" />
        <path d="M 5 15 L 4 15 C 3.5 15 3 14.5 3 14 L 3 5 C 3 4.5 3.5 4 4 4 L 13 4 C 13.5 4 14 4.5 14 5 L 14 6" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      );

    case 'General_CopyAs_3MF':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 12 3 L 20 7.5 L 20 16.5 L 12 21 L 4 16.5 L 4 7.5 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" strokeWidth="1.5" />
        <line x1="20" y1="7.5" x2="12" y2="12" stroke="currentColor" strokeWidth="1.5" />
        <line x1="4" y1="7.5" x2="12" y2="12" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      );

    case 'General_Cut':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="6" cy="17" r="3" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="6" cy="7" r="3" stroke="currentColor" strokeWidth="1.8" />
        <line x1="8.5" y1="8" x2="19" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="8.5" y1="16" x2="19" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'General_Help':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M 9.5 9 C 9.5 7.5 10.5 6.5 12 6.5 C 13.5 6.5 14.5 7.5 14.5 9 C 14.5 11 12 11.5 12 13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="12" cy="17" r="1" fill="currentColor" />
      </svg>
      );

    case 'General_New_Document':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 6 3 L 14 3 L 19 8 L 19 21 L 6 21 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <polyline points="14,3 14,8 19,8" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="9" y1="12" x2="15" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="12" y1="9" x2="12" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      );

    case 'General_Open_Document':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 5 L 10 5 L 12 7 L 20 7 L 20 19 L 4 19 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 3 10 L 21 10 L 19 19 L 5 19 Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      );

    case 'General_Paste':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="5" y="7" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" fill="white" />
        <rect x="9" y="3" width="6" height="4" rx="1" stroke="currentColor" strokeWidth="1.6" fill="white" />
        <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="8" y1="16" x2="14" y2="16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      );

    case 'General_Print_Document':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 6 8 L 6 3 L 18 3 L 18 8" stroke="currentColor" strokeWidth="1.8" />
        <rect x="4" y="8" width="16" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M 6 13 L 6 20 L 18 20 L 18 13" stroke="currentColor" strokeWidth="1.8" fill="white" />
        <line x1="8" y1="16" x2="16" y2="16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      );

    case 'General_Redo':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 20 9 L 15 4 L 15 8 C 9 8 5 11 4 18 C 6 14 10 13 15 13 L 15 17 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
      </svg>
      );

    case 'General_Save_Document':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 5 4 L 16 4 L 20 8 L 20 20 L 5 20 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <rect x="8" y="13" width="8" height="7" stroke="currentColor" strokeWidth="1.5" />
        <rect x="8" y="4" width="7" height="4" fill="currentColor" fillOpacity="0.2" />
      </svg>
      );

    case 'General_Undo':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 4 9 L 9 4 L 9 8 C 15 8 19 11 20 18 C 18 14 14 13 9 13 L 9 17 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
      </svg>
      );

    case 'General_Zoom_In':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
        <line x1="16" y1="16" x2="21" y2="21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="11" y1="8" x2="11" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'General_Zoom_Out':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
        <line x1="16" y1="16" x2="21" y2="21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="8" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'OpenInChemDrawPlus':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 5 15 C 3 15 2 13 3 11 C 3.5 9.5 5 9 6 9 C 7 6 11 6 13 8 C 14 7 17 7 18 9 C 20 9.5 21 11 20 13 C 20 15 18 16 16 16 L 5 16 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M 17 12 L 21 12 M 19 10 L 19 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Text_AlignCenter':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="7" y1="11" x2="17" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Text_AlignFull':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="4" y1="11" x2="20" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="4" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Text_AlignLeft':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="4" y1="11" x2="14" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="4" y1="16" x2="18" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Text_AlignRight':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="10" y1="11" x2="20" y2="11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="6" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Text_Default_Color_Block':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <rect x="4" y="4" width="16" height="12" rx="2" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
        <line x1="3" y1="19" x2="21" y2="19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      );

    case 'Text_FontFace':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="5" y="16" fontSize="13" fontWeight="bold" fontFamily="serif" fill="currentColor">F</text>
        <path d="M 14 14 L 18 10 L 22 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      );

    case 'Text_Size':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="3" y="18" fontSize="16" fontWeight="bold" fill="currentColor">T</text>
        <text x="14" y="18" fontSize="10" fontWeight="bold" fill="currentColor">t</text>
      </svg>
      );

    case 'Text_StyleBold':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 6 4 L 13 4 C 15.5 4 17 5.5 17 7.5 C 17 9 16 10.5 14 11 C 16.5 11.5 18 13 18 15.5 C 18 18 16 20 13 20 L 6 20 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="6" y1="11.5" x2="14" y2="11.5" stroke="currentColor" strokeWidth="2.5" />
      </svg>
      );

    case 'Text_StyleFormula':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="3" y="17" fontSize="13" fontWeight="bold" fill="currentColor">CH</text>
        <text x="18" y="20" fontSize="10" fontWeight="bold" fill="currentColor">4</text>
      </svg>
      );

    case 'Text_StyleItalic':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <line x1="14" y1="4" x2="8" y2="20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="10" y1="4" x2="18" y2="4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <line x1="5" y1="20" x2="13" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      );

    case 'Text_StyleSubscript':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="4" y="16" fontSize="15" fontWeight="bold" fill="currentColor">X</text>
        <text x="15" y="20" fontSize="11" fontWeight="bold" fill="currentColor">2</text>
      </svg>
      );

    case 'Text_StyleSuperscript':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <text x="4" y="19" fontSize="15" fontWeight="bold" fill="currentColor">X</text>
        <text x="15" y="10" fontSize="11" fontWeight="bold" fill="currentColor">2</text>
      </svg>
      );

    case 'Text_StyleUnderlined':
      return (
        <svg viewBox="0 0 24 24" width={s} height={s} className={className} fill="none">
        <path d="M 6 4 L 6 12 C 6 15.5 8.5 18 12 18 C 15.5 18 18 15.5 18 12 L 18 4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="4" y1="21" x2="20" y2="21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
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
