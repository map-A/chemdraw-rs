export interface HelmMonomerItem {
  id: string;
  name: string;
  category: 'peptide' | 'nucleic' | 'chem' | 'unnatural';
  polymerType: 'PEPTIDE' | 'RNA' | 'CHEM';
  smiles: string;
  naturalAnalog?: string;
  color: string;
  badgeBg: string;
}

export const COMPREHENSIVE_HELM_MONOMERS: HelmMonomerItem[] = [
  // 1. Natural Standard Amino Acids (20)
  { id: 'Ala', name: 'L-丙氨酸 (Alanine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CC(C(=O)O)N', naturalAnalog: 'A', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },
  { id: 'Arg', name: 'L-精氨酸 (Arginine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(CC(C(=O)O)N)CN=C(N)N', naturalAnalog: 'R', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Asn', name: 'L-天冬酰胺 (Asparagine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(C(C(=O)O)N)C(=O)N', naturalAnalog: 'N', color: 'border-teal-300 text-teal-800 bg-teal-50/70', badgeBg: 'bg-teal-500' },
  { id: 'Asp', name: 'L-天冬氨酸 (Aspartic Acid)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(C(C(=O)O)N)C(=O)O', naturalAnalog: 'D', color: 'border-rose-300 text-rose-800 bg-rose-50/70', badgeBg: 'bg-rose-500' },
  { id: 'Cys', name: 'L-半胱氨酸 (Cysteine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(C(C(=O)O)N)S', naturalAnalog: 'C', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'Gln', name: 'L-谷氨酰胺 (Glutamine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(CC(=O)N)C(C(=O)O)N', naturalAnalog: 'Q', color: 'border-teal-300 text-teal-800 bg-teal-50/70', badgeBg: 'bg-teal-500' },
  { id: 'Glu', name: 'L-谷氨酸 (Glutamic Acid)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(CC(=O)O)C(C(=O)O)N', naturalAnalog: 'E', color: 'border-rose-300 text-rose-800 bg-rose-50/70', badgeBg: 'bg-rose-500' },
  { id: 'Gly', name: '甘氨酸 (Glycine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(C(=O)O)N', naturalAnalog: 'G', color: 'border-slate-300 text-slate-800 bg-slate-50/70', badgeBg: 'bg-slate-500' },
  { id: 'His', name: 'L-组氨酸 (Histidine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'c1c(ncn1)CC(C(=O)O)N', naturalAnalog: 'H', color: 'border-sky-300 text-sky-800 bg-sky-50/70', badgeBg: 'bg-sky-500' },
  { id: 'Ile', name: 'L-异亮氨酸 (Isoleucine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CCC(C)C(C(=O)O)N', naturalAnalog: 'I', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },
  { id: 'Leu', name: 'L-亮氨酸 (Leucine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CC(C)CC(C(=O)O)N', naturalAnalog: 'L', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },
  { id: 'Lys', name: 'L-赖氨酸 (Lysine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(CCN)CC(C(=O)O)N', naturalAnalog: 'K', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Met', name: 'L-甲硫氨酸 (Methionine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CSCCC(C(=O)O)N', naturalAnalog: 'M', color: 'border-yellow-300 text-yellow-800 bg-yellow-50/70', badgeBg: 'bg-yellow-500' },
  { id: 'Phe', name: 'L-苯丙氨酸 (Phenylalanine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C1=CC=C(C=C1)CC(C(=O)O)N', naturalAnalog: 'F', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'Pro', name: 'L-脯氨酸 (Proline)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C1CC(NC1)C(=O)O', naturalAnalog: 'P', color: 'border-violet-300 text-violet-800 bg-violet-50/70', badgeBg: 'bg-violet-500' },
  { id: 'Ser', name: 'L-丝氨酸 (Serine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'C(C(C(=O)O)N)O', naturalAnalog: 'S', color: 'border-cyan-300 text-cyan-800 bg-cyan-50/70', badgeBg: 'bg-cyan-500' },
  { id: 'Thr', name: 'L-苏氨酸 (Threonine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CC(C(C(=O)O)N)O', naturalAnalog: 'T', color: 'border-cyan-300 text-cyan-800 bg-cyan-50/70', badgeBg: 'bg-cyan-500' },
  { id: 'Trp', name: 'L-色氨酸 (Tryptophan)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'c1ccc2c(c1)c(c[nH]2)CC(C(=O)O)N', naturalAnalog: 'W', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'Tyr', name: 'L-酪氨酸 (Tyrosine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'c1cc(ccc1CC(C(=O)O)N)O', naturalAnalog: 'Y', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Val', name: 'L-缬氨酸 (Valine)', category: 'peptide', polymerType: 'PEPTIDE', smiles: 'CC(C)C(C(=O)O)N', naturalAnalog: 'V', color: 'border-emerald-300 text-emerald-800 bg-emerald-50/70', badgeBg: 'bg-emerald-500' },

  // 2. Unnatural / Modified Amino Acids
  { id: 'Aib', name: '2-氨基异丁酸 (Aib)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'CC(C)(C(=O)O)N', naturalAnalog: 'A', color: 'border-emerald-300 text-emerald-900 bg-emerald-50/80', badgeBg: 'bg-emerald-600' },
  { id: 'Orn', name: 'L-鸟氨酸 (Ornithine)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'NCCCC(N)C(=O)O', naturalAnalog: 'K', color: 'border-blue-300 text-blue-900 bg-blue-50/80', badgeBg: 'bg-blue-600' },
  { id: 'Cit', name: 'L-瓜氨酸 (Citrulline)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'NC(=O)NCCCC(N)C(=O)O', naturalAnalog: 'R', color: 'border-blue-300 text-blue-900 bg-blue-50/80', badgeBg: 'bg-blue-600' },
  { id: 'Abu', name: '2-氨基丁酸 (Abu)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'CCC(N)C(=O)O', naturalAnalog: 'A', color: 'border-emerald-300 text-emerald-900 bg-emerald-50/80', badgeBg: 'bg-emerald-600' },
  { id: 'Nle', name: '正亮氨酸 (Norleucine)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'CCCCC(N)C(=O)O', naturalAnalog: 'L', color: 'border-emerald-300 text-emerald-900 bg-emerald-50/80', badgeBg: 'bg-emerald-600' },
  { id: 'D-Ala', name: 'D-丙氨酸 (D-Alanine)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'C[C@@H](N)C(=O)O', naturalAnalog: 'A', color: 'border-orange-300 text-orange-900 bg-orange-50/80', badgeBg: 'bg-orange-600' },
  { id: 'D-Phe', name: 'D-苯丙氨酸 (D-Phenylalanine)', category: 'unnatural', polymerType: 'PEPTIDE', smiles: 'c1ccccc1C[C@@H](N)C(=O)O', naturalAnalog: 'F', color: 'border-orange-300 text-orange-900 bg-orange-50/80', badgeBg: 'bg-orange-600' },

  // 3. Nucleic Acid Bases & Nucleotides (RNA/DNA)
  { id: 'A', name: '腺嘌呤 (Adenine)', category: 'nucleic', polymerType: 'RNA', smiles: 'c1ncnc2[nH]cnc12', naturalAnalog: 'A', color: 'border-rose-300 text-rose-800 bg-rose-50/70', badgeBg: 'bg-rose-500' },
  { id: 'C', name: '胞嘧啶 (Cytosine)', category: 'nucleic', polymerType: 'RNA', smiles: 'Nc1ccnc(=O)[nH]1', naturalAnalog: 'C', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'G', name: '鸟嘌呤 (Guanine)', category: 'nucleic', polymerType: 'RNA', smiles: 'Nc1nc2c([nH]1)nc(=O)[nH]c2=O', naturalAnalog: 'G', color: 'border-purple-300 text-purple-800 bg-purple-50/70', badgeBg: 'bg-purple-500' },
  { id: 'U', name: '尿嘧啶 (Uracil)', category: 'nucleic', polymerType: 'RNA', smiles: 'O=c1cc[nH]c(=O)[nH]1', naturalAnalog: 'U', color: 'border-teal-300 text-teal-800 bg-teal-50/70', badgeBg: 'bg-teal-500' },
  { id: 'T', name: '胸腺嘧啶 (Thymine)', category: 'nucleic', polymerType: 'RNA', smiles: 'Cc1c[nH]c(=O)nc1=O', naturalAnalog: 'T', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'I', name: '次黄嘌呤 (Inosine Base)', category: 'nucleic', polymerType: 'RNA', smiles: 'O=c1[nH]cnc2[nH]cnc12', naturalAnalog: 'G', color: 'border-purple-300 text-purple-800 bg-purple-50/70', badgeBg: 'bg-purple-500' },
  { id: '5mC', name: '5-甲基胞嘧啶 (5-Methylcytosine)', category: 'nucleic', polymerType: 'RNA', smiles: 'Cc1cnc(=O)[nH]c1N', naturalAnalog: 'C', color: 'border-blue-300 text-blue-800 bg-blue-50/70', badgeBg: 'bg-blue-500' },
  { id: 'Rib', name: 'D-核糖 (Ribose Backbone)', category: 'nucleic', polymerType: 'RNA', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H]1O', naturalAnalog: 'R', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'dRib', name: '2-脱氧核糖 (Deoxyribose)', category: 'nucleic', polymerType: 'RNA', smiles: 'OC[C@H]1OCC(O)[C@@H]1O', naturalAnalog: 'dR', color: 'border-amber-300 text-amber-800 bg-amber-50/70', badgeBg: 'bg-amber-500' },
  { id: 'Pi', name: '磷酸基团 (Phosphate Linker)', category: 'nucleic', polymerType: 'RNA', smiles: 'OP(=O)(O)O', naturalAnalog: 'P', color: 'border-orange-300 text-orange-800 bg-orange-50/70', badgeBg: 'bg-orange-500' },

  // 4. Chemical Linkers & Bioconjugation Caps
  { id: 'PEG2', name: 'PEG2 短链二聚醚', category: 'chem', polymerType: 'CHEM', smiles: 'OCCOCCO', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'PEG4', name: 'PEG4 四聚乙二醇连接子', category: 'chem', polymerType: 'CHEM', smiles: 'OCCOCCOCCOCCOCC', color: 'border-indigo-300 text-indigo-800 bg-indigo-50/70', badgeBg: 'bg-indigo-500' },
  { id: 'Biotin', name: '生物素 (Biotin Affinity Tag)', category: 'chem', polymerType: 'CHEM', smiles: 'C1CC2C(S1)NC(=O)N2CCCCC(=O)O', color: 'border-stone-300 text-stone-800 bg-stone-50/70', badgeBg: 'bg-stone-500' },
  { id: 'Mal', name: '马来酰亚胺 (Maleimide Thiol-Click)', category: 'chem', polymerType: 'CHEM', smiles: 'O=C1C=CC(=O)N1', color: 'border-red-300 text-red-800 bg-red-50/70', badgeBg: 'bg-red-500' },
  { id: 'FITC', name: '荧光素异硫氰酸酯 (FITC)', category: 'chem', polymerType: 'CHEM', smiles: 'O=C1OC2(c3ccc(N=C=S)cc31)c1ccc(O)cc1Oc1cc(O)ccc12', color: 'border-lime-300 text-lime-800 bg-lime-50/70', badgeBg: 'bg-lime-500' },
];
