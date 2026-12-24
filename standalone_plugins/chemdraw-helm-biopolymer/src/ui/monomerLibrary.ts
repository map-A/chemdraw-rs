import { t } from '@/i18n';

export interface HelmMonomerItem {
  id: string;
  name: string;
  category: 'peptide' | 'd_polymorph' | 'unnatural' | 'nucleic' | 'chem';
  polymerType: 'PEPTIDE' | 'RNA' | 'CHEM';
  smiles: string;
  dSmiles?: string;
  naturalAnalog?: string;
  color: string;
  badgeBg: string;
}

export function getHelmMonomerDisplayName(item: Pick<HelmMonomerItem, 'id' | 'name'>): string {
  return t(`monomer.${item.id}`, item.name);
}

export const COMPREHENSIVE_HELM_MONOMERS: HelmMonomerItem[] = [
  // 1. Natural Standard Amino Acids (20) with explicit L/D chiral SMILES
  { id: 'Ala', name: 'L-Alanine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C[C@H](N)C(=O)O', dSmiles: 'C[C@@H](N)C(=O)O', naturalAnalog: 'A', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },
  { id: 'Arg', name: 'L-Arginine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'NC(=N)NCCC[C@H](N)C(=O)O', dSmiles: 'NC(=N)NCCC[C@@H](N)C(=O)O', naturalAnalog: 'R', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Asn', name: 'L-Asparagine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'NC(=O)C[C@H](N)C(=O)O', dSmiles: 'NC(=O)C[C@@H](N)C(=O)O', naturalAnalog: 'N', color: 'border-teal-300 text-teal-800 bg-teal-50/70', badgeBg: 'bg-teal-500' },
  { id: 'Asp', name: 'L-Aspartic Acid', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'OC(=O)C[C@H](N)C(=O)O', dSmiles: 'OC(=O)C[C@@H](N)C(=O)O', naturalAnalog: 'D', color: 'border-rose-300 text-rose-800 bg-rose-50/70', badgeBg: 'bg-rose-500' },
  { id: 'Cys', name: 'L-Cysteine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'SC[C@H](N)C(=O)O', dSmiles: 'SC[C@@H](N)C(=O)O', naturalAnalog: 'C', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'Gln', name: 'L-Glutamine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'NC(=O)CC[C@H](N)C(=O)O', dSmiles: 'NC(=O)CC[C@@H](N)C(=O)O', naturalAnalog: 'Q', color: 'border-teal-300 text-teal-800 bg-teal-50/70', badgeBg: 'bg-teal-500' },
  { id: 'Glu', name: 'L-Glutamic Acid', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'OC(=O)CC[C@H](N)C(=O)O', dSmiles: 'OC(=O)CC[C@@H](N)C(=O)O', naturalAnalog: 'E', color: 'border-rose-300 text-rose-800 bg-rose-50/70', badgeBg: 'bg-rose-500' },
  { id: 'Gly', name: 'Glycine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'NCC(=O)O', naturalAnalog: 'G', color: 'border-slate-300 text-slate-800 bg-slate-50/70', badgeBg: 'bg-slate-500' },
  { id: 'His', name: 'L-Histidine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'N[C@@H](Cc1c[nH]cn1)C(=O)O', dSmiles: 'N[C@H](Cc1c[nH]cn1)C(=O)O', naturalAnalog: 'H', color: 'border-sky-300 text-sky-800 bg-sky-50/70', badgeBg: 'bg-sky-500' },
  { id: 'Ile', name: 'L-Isoleucine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CC[C@H](C)[C@H](N)C(=O)O', dSmiles: 'CC[C@H](C)[C@@H](N)C(=O)O', naturalAnalog: 'I', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },
  { id: 'Leu', name: 'L-Leucine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CC(C)C[C@H](N)C(=O)O', dSmiles: 'CC(C)C[C@@H](N)C(=O)O', naturalAnalog: 'L', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },
  { id: 'Lys', name: 'L-Lysine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'NCCCC[C@H](N)C(=O)O', dSmiles: 'NCCCC[C@@H](N)C(=O)O', naturalAnalog: 'K', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Met', name: 'L-Methionine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CSCC[C@H](N)C(=O)O', dSmiles: 'CSCC[C@@H](N)C(=O)O', naturalAnalog: 'M', color: 'border-yellow-300 text-yellow-800 bg-yellow-50/70', badgeBg: 'bg-yellow-500' },
  { id: 'Phe', name: 'L-Phenylalanine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'N[C@@H](Cc1ccccc1)C(=O)O', dSmiles: 'N[C@H](Cc1ccccc1)C(=O)O', naturalAnalog: 'F', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'Pro', name: 'L-Proline', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'O=C(O)[C@@H]1CCCN1', dSmiles: 'O=C(O)[C@H]1CCCN1', naturalAnalog: 'P', color: 'border-violet-300 text-violet-800 bg-violet-50/70', badgeBg: 'bg-violet-500' },
  { id: 'Ser', name: 'L-Serine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'OC[C@H](N)C(=O)O', dSmiles: 'OC[C@@H](N)C(=O)O', naturalAnalog: 'S', color: 'border-cyan-300 text-cyan-800 bg-cyan-50/70', badgeBg: 'bg-cyan-500' },
  { id: 'Thr', name: 'L-Threonine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C[C@@H](O)[C@H](N)C(=O)O', dSmiles: 'C[C@H](O)[C@@H](N)C(=O)O', naturalAnalog: 'T', color: 'border-cyan-300 text-cyan-800 bg-cyan-50/70', badgeBg: 'bg-cyan-500' },
  { id: 'Trp', name: 'L-Tryptophan', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'N[C@@H](Cc1c[nH]c2ccccc12)C(=O)O', dSmiles: 'N[C@H](Cc1c[nH]c2ccccc12)C(=O)O', naturalAnalog: 'W', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'Tyr', name: 'L-Tyrosine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'N[C@@H](Cc1ccc(O)cc1)C(=O)O', dSmiles: 'N[C@H](Cc1ccc(O)cc1)C(=O)O', naturalAnalog: 'Y', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Val', name: 'L-Valine', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CC(C)[C@H](N)C(=O)O', dSmiles: 'CC(C)[C@@H](N)C(=O)O', naturalAnalog: 'V', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },

  // 2. Dedicated D-Polymorph Enantiomers (merged from polymorph_monomers)
  { id: 'D-Ala', name: 'D-Alanine', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'C[C@@H](N)C(=O)O', naturalAnalog: 'A', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },
  { id: 'D-Phe', name: 'D-Phenylalanine', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'N[C@H](Cc1ccccc1)C(=O)O', naturalAnalog: 'F', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },
  { id: 'D-Ser', name: 'D-Serine', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'OC[C@@H](N)C(=O)O', naturalAnalog: 'S', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },
  { id: 'D-Leu', name: 'D-Leucine', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'CC(C)C[C@@H](N)C(=O)O', naturalAnalog: 'L', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },
  { id: 'D-Val', name: 'D-Valine', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'CC(C)[C@@H](N)C(=O)O', naturalAnalog: 'V', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },
  { id: 'D-Trp', name: 'D-Tryptophan', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'N[C@H](Cc1c[nH]c2ccccc12)C(=O)O', naturalAnalog: 'W', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },
  { id: 'D-Pro', name: 'D-Proline', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'O=C(O)[C@H]1CCCN1', naturalAnalog: 'P', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },
  { id: 'D-Arg', name: 'D-Arginine', category: 'd_polymorph', polymerType: 'PEPTIDE', smiles: 'NC(=N)NCCC[C@@H](N)C(=O)O', naturalAnalog: 'R', color: 'border-purple-400 text-purple-900 bg-purple-100/80', badgeBg: 'bg-purple-600' },

  // 3. Unnatural / Synthetic Amino Acids (merged from helm_monomer + polymorph_monomers)
  { id: 'Aib', name: '2-Aminoisobutyric Acid (Aib)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'CC(C)(N)C(=O)O', naturalAnalog: 'A', color: 'border-orange-300 text-orange-900 bg-orange-50/80', badgeBg: 'bg-orange-600' },
  { id: 'Orn', name: 'L-Ornithine', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'NCCC[C@H](N)C(=O)O', dSmiles: 'NCCC[C@@H](N)C(=O)O', naturalAnalog: 'K', color: 'border-orange-300 text-orange-900 bg-orange-50/80', badgeBg: 'bg-orange-600' },
  { id: 'Cit', name: 'L-Citrulline', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'NC(=O)NCCC[C@H](N)C(=O)O', dSmiles: 'NC(=O)NCCC[C@@H](N)C(=O)O', naturalAnalog: 'R', color: 'border-orange-300 text-orange-900 bg-orange-50/80', badgeBg: 'bg-orange-600' },
  { id: 'Abu', name: '2-Aminobutyric Acid (Abu)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'CC[C@H](N)C(=O)O', dSmiles: 'CC[C@@H](N)C(=O)O', naturalAnalog: 'A', color: 'border-orange-300 text-orange-900 bg-orange-50/80', badgeBg: 'bg-orange-600' },
  { id: 'Nle', name: 'Norleucine', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'CCCC[C@H](N)C(=O)O', dSmiles: 'CCCC[C@@H](N)C(=O)O', naturalAnalog: 'L', color: 'border-orange-300 text-orange-900 bg-orange-50/80', badgeBg: 'bg-orange-600' },
  { id: 'b-Ala', name: 'Beta-Alanine', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'NCCC(=O)O', naturalAnalog: 'A', color: 'border-teal-300 text-teal-900 bg-teal-50/80', badgeBg: 'bg-teal-600' },
  { id: 'GABA', name: 'gamma-Aminobutyric Acid (GABA)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'NCCCC(=O)O', color: 'border-rose-300 text-rose-900 bg-rose-50/80', badgeBg: 'bg-rose-600' },
  { id: 'Phg', name: 'L-Phenylglycine', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'N[C@@H](c1ccccc1)C(=O)O', dSmiles: 'N[C@H](c1ccccc1)C(=O)O', naturalAnalog: 'F', color: 'border-indigo-300 text-indigo-900 bg-indigo-50/80', badgeBg: 'bg-indigo-600' },

  // 4. Nucleic Acid Bases & Nucleotides (RNA/DNA)
  { id: 'A', name: 'Adenine', category: 'nucleic', polymerType: 'RNA', smiles: 'c1ncnc2[nH]cnc12', naturalAnalog: 'A', color: 'border-rose-300 text-rose-800 bg-rose-50/70', badgeBg: 'bg-rose-500' },
  { id: 'C', name: 'Cytosine', category: 'nucleic', polymerType: 'RNA', smiles: 'Nc1ccnc(=O)[nH]1', naturalAnalog: 'C', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'G', name: 'Guanine', category: 'nucleic', polymerType: 'RNA', smiles: 'Nc1nc2c([nH]1)nc(=O)[nH]c2=O', naturalAnalog: 'G', color: 'border-purple-300 text-purple-800 bg-purple-50/70', badgeBg: 'bg-purple-500' },
  { id: 'U', name: 'Uracil', category: 'nucleic', polymerType: 'RNA', smiles: 'O=c1cc[nH]c(=O)[nH]1', naturalAnalog: 'U', color: 'border-teal-300 text-teal-800 bg-teal-50/70', badgeBg: 'bg-teal-500' },
  { id: 'T', name: 'Thymine', category: 'nucleic', polymerType: 'RNA', smiles: 'Cc1c[nH]c(=O)nc1=O', naturalAnalog: 'T', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'I', name: 'Inosine Base', category: 'nucleic', polymerType: 'RNA', smiles: 'O=c1[nH]cnc2[nH]cnc12', naturalAnalog: 'G', color: 'border-purple-300 text-purple-800 bg-purple-50/70', badgeBg: 'bg-purple-500' },
  { id: '5mC', name: '5-Methylcytosine', category: 'nucleic', polymerType: 'RNA', smiles: 'Cc1cnc(=O)[nH]c1N', naturalAnalog: 'C', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Rib', name: 'D-Ribose Backbone', category: 'nucleic', polymerType: 'RNA', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H]1O', naturalAnalog: 'R', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'dRib', name: '2-Deoxyribose', category: 'nucleic', polymerType: 'RNA', smiles: 'OC[C@H]1OCC(O)[C@@H]1O', naturalAnalog: 'dR', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'Pi', name: 'Phosphate Linker', category: 'nucleic', polymerType: 'RNA', smiles: 'OP(=O)(O)O', naturalAnalog: 'P', color: 'border-orange-300 text-orange-800 bg-orange-50/70', badgeBg: 'bg-orange-500' },

  // 5. Chemical Linkers & Bioconjugation Caps
  { id: 'PEG2', name: 'PEG2 Short Linker', category: 'chem', polymerType: 'CHEM', smiles: 'OCCOCCO', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'PEG4', name: 'PEG4 Linker', category: 'chem', polymerType: 'CHEM', smiles: 'OCCOCCOCCOCCOCC', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'Biotin', name: 'Biotin Affinity Tag', category: 'chem', polymerType: 'CHEM', smiles: 'C1CC2C(S1)NC(=O)N2CCCCC(=O)O', color: 'border-stone-300 text-stone-800 bg-stone-50/70', badgeBg: 'bg-stone-500' },
  { id: 'Mal', name: 'Maleimide Thiol-Click', category: 'chem', polymerType: 'CHEM', smiles: 'O=C1C=CC(=O)N1', color: 'border-red-300 text-red-800 bg-red-50/70', badgeBg: 'bg-red-500' },
  { id: 'FITC', name: 'Fluorescein Isothiocyanate (FITC)', category: 'chem', polymerType: 'CHEM', smiles: 'O=C1OC2(c3ccc(N=C=S)cc31)c1ccc(O)cc1Oc1cc(O)ccc12', color: 'border-lime-300 text-lime-800 bg-lime-50/70', badgeBg: 'bg-lime-500' },
];
