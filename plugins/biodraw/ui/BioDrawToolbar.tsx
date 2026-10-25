import React from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@plugins/structure/ui';

interface BioItem {
  id: string;
  label: string;
  icon: string;
  smiles?: string;
  tool?: string;
  description: string;
}

const BIO_ITEMS: BioItem[] = [
  { id: 'atp', label: 'ATP 三磷酸腺苷', icon: '⚡', smiles: 'Nc1ncnc2n(cnc12)[C@@H]3O[C@H](COP(=O)(O)OP(=O)(O)OP(=O)(O)O)[C@@H](O)[C@H]3O', description: '能量代谢核心底物' },
  { id: 'glucose', label: 'D-葡萄糖 (Glucose)', icon: '🍬', smiles: 'OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O', description: '细胞核心碳源' },
  { id: 'dna_helix', label: '双链 DNA (Double Helix)', icon: '🧬', description: '核酸双螺旋模式图元' },
  { id: 'membrane', label: '磷脂双分子层 (Membrane)', icon: '🫧', description: '细胞膜磷脂分子图元' },
  { id: 'protein', label: '球状蛋白质 (Protein)', icon: '🏉', description: '蛋白质三级结构模式' },
  { id: 'channel', label: '离子通道受体 (Channel)', icon: '🕳️', description: '跨膜离子转运通道' },
  { id: 'antibody', label: 'Y型抗体 IgG (Antibody)', icon: '🛡️', description: '免疫球蛋白图元' },
  { id: 'microtubule', label: '微管骨架 (Microtubule)', icon: '🧪', description: '细胞骨架纤维束' },
  { id: 'porphyrin', label: '卟啉环 (Porphyrin)', icon: '🟣', smiles: 'C1=CC2=CC3=CC=C(N3)C=C4C=CC(=N4)C=C5C=CC(=N5)C=C1N2', description: '血红素/叶绿素配体母核' },
];

export const BioDrawToolbar: React.FC = () => {
  const store = useDocumentStore();

  const handleClick = async (item: BioItem) => {
    if (item.smiles) {
      // Direct SMILES molecule stamp
      await stampSmiles(item.smiles, undefined, item.label);
    } else {
      // Schematic drawing annotation
      store.setActiveTool('bracket_polymer');
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已激活 [${item.label}] 生物标注绘制模式`, type: 'info' },
        })
      );
    }
  };

  return (
    <DockableToolbarFrame toolbarId="biodraw" title="BioDraw 生物绘制" defaultWidth={190} minWidth={150}>
      <div className="flex flex-col gap-1 w-full min-w-[150px] select-none p-0.5">
        <div className="text-[10px] text-slate-400">
          点击置入生物分子母核或激活宏观图元模式
        </div>
        <div className="flex flex-wrap gap-1">
          {BIO_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => handleClick(item)}
              className={`w-8 h-8 rounded border flex items-center justify-center text-sm shadow-2xs hover:scale-105 active:scale-95 transition-all ${
                item.smiles
                  ? 'bg-sky-50 border-sky-300 hover:bg-sky-100 text-sky-800'
                  : 'bg-white border-slate-200 hover:bg-slate-100 text-slate-700'
              }`}
              title={`${item.label}\n${item.description}${item.smiles ? '\n[支持真实化学结构置入]' : ''}`}
            >
              {item.icon}
            </button>
          ))}
        </div>
      </div>
    </DockableToolbarFrame>
  );
};
