import { t } from '../../i18n';
import type { Molecule, ElementSymbol } from '@/types/chem';
import { getStandardValence } from '@plugins/periodic_table/ui';

export interface ChemicalWarning {
  atomId: number;
  element: ElementSymbol;
  message: string;
  actualValence: number;
  maxValence: number;
  severity: 'warning' | 'error';
}

export interface ReactionInterpretation {
  hasReaction: boolean;
  reactantFormula: string;
  productFormula: string;
  isBalanced: boolean;
  message: string;
}

/**
 * High-performance chemical warnings analyzer.
 * Checks for invalid valences (e.g. 5-valent carbon, 2-valent hydrogen) according to standard IUPAC rules.
 */
export function analyzeChemicalWarnings(mol: Molecule): ChemicalWarning[] {
  const warnings: ChemicalWarning[] = [];
  if (!mol.atoms || mol.atoms.length === 0) return warnings;

  // 1. Calculate bond order sum per atom
  const bondOrderMap = new Map<number, number>();
  for (const b of mol.bonds) {
    const order =
      b.bond_type === 'Double'
        ? 2
        : b.bond_type === 'Triple'
        ? 3
        : b.bond_type === 'Quadruple'
        ? 4
        : 1;
    bondOrderMap.set(b.source, (bondOrderMap.get(b.source) || 0) + order);
    bondOrderMap.set(b.target, (bondOrderMap.get(b.target) || 0) + order);
  }

  // 2. Validate against IUPAC valences
  for (const a of mol.atoms) {
    const used = bondOrderMap.get(a.id) || 0;
    const stdValence = getStandardValence(a.element);

    let maxAllowed = stdValence;
    if (a.element === 'P' || a.element === 'S') {
      maxAllowed = a.element === 'P' ? 5 : 6;
    } else if (a.element === 'N' && a.charge > 0) {
      maxAllowed = 4;
    } else if (a.element === 'O' && a.charge > 0) {
      maxAllowed = 3;
    } else if (a.element === 'C' && a.charge !== 0) {
      maxAllowed = 4;
    }

    if (used > maxAllowed) {
      warnings.push({
        atomId: a.id,
        element: a.element,
        message: t('warning.valence_exceeded', 'Valence warning on {element}: ({used} > {max})', { element: a.element, used, max: maxAllowed }),
        actualValence: used,
        maxValence: maxAllowed,
        severity: 'error',
      });
    }
  }

  return warnings;
}

/**
 * Analyzes reaction arrows and interprets reactants vs products stoichiometry.
 */
export function analyzeReaction(mol: Molecule): ReactionInterpretation {
  if (!mol.arrows || mol.arrows.length === 0) {
    return {
      hasReaction: false,
      reactantFormula: '',
      productFormula: '',
      isBalanced: true,
      message: t('warning.no_reaction_arrow', 'No reaction arrow on canvas'),
    };
  }

  const mainArrow = mol.arrows[0];
  const midX = (mainArrow.start_pos[0] + mainArrow.end_pos[0]) / 2;

  const reactantAtoms = mol.atoms.filter(a => a.pos[0] < midX);
  const productAtoms = mol.atoms.filter(a => a.pos[0] >= midX);

  const reactantCounts = new Map<string, number>();
  for (const a of reactantAtoms) {
    reactantCounts.set(a.element, (reactantCounts.get(a.element) || 0) + 1);
  }

  const productCounts = new Map<string, number>();
  for (const a of productAtoms) {
    productCounts.set(a.element, (productCounts.get(a.element) || 0) + 1);
  }

  let isBalanced = true;
  for (const [elem, cnt] of reactantCounts) {
    if (productCounts.get(elem) !== cnt) {
      isBalanced = false;
      break;
    }
  }
  if (isBalanced && reactantCounts.size !== productCounts.size) {
    isBalanced = false;
  }

  return {
    hasReaction: true,
    reactantFormula: Array.from(reactantCounts.entries()).map(([e, n]) => `${e}${n > 1 ? n : ''}`).join(''),
    productFormula: Array.from(productCounts.entries()).map(([e, n]) => `${e}${n > 1 ? n : ''}`).join(''),
    isBalanced,
    message: isBalanced ? t('warning.reaction_balanced', 'Reaction mass balanced') : t('warning.reaction_unbalanced', 'Reaction equation not balanced'),
  };
}
