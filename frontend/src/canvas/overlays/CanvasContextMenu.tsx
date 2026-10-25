import React from 'react';
import type { ElementSymbol, BondType, Atom, Bond } from '../../types/chem';
import type { DocumentManager } from '../../store/documentStore';

export interface CanvasContextMenuProps {
  visible: boolean;
  x: number;
  y: number;
  targetAtomId?: number | null;
  targetBondId?: number | null;
  docId: string;
  store: DocumentManager;
  onClose: () => void;
}

export const CanvasContextMenu: React.FC<CanvasContextMenuProps> = ({
  visible,
  x,
  y,
  targetAtomId,
  targetBondId,
  docId,
  store,
  onClose,
}) => {
  if (!visible) return null;

  return (
    <div
      className="fixed z-50 bg-white border border-slate-200 rounded-md shadow-xl py-1 text-xs text-slate-700 min-w-[140px]"
      style={{ left: x, top: y }}
    >
      {targetAtomId && (
        <>
          <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px]">
            Atom #{targetAtomId}
          </div>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => {
              const mol = store.getMolecule(docId);
              const updated = mol.atoms.map((a: Atom) =>
                a.id === targetAtomId ? { ...a, element: 'O' as ElementSymbol } : a
              );
              store.setMolecule({ ...mol, atoms: updated }, true, docId);
              onClose();
            }}
          >
            <span>Change to Oxygen (O)</span>
            <span className="text-red-500 font-bold">O</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => {
              const mol = store.getMolecule(docId);
              const updated = mol.atoms.map((a: Atom) =>
                a.id === targetAtomId ? { ...a, element: 'N' as ElementSymbol } : a
              );
              store.setMolecule({ ...mol, atoms: updated }, true, docId);
              onClose();
            }}
          >
            <span>Change to Nitrogen (N)</span>
            <span className="text-blue-500 font-bold">N</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => {
              const mol = store.getMolecule(docId);
              const updated = mol.atoms.map((a: Atom) =>
                a.id === targetAtomId ? { ...a, charge: a.charge + 1 } : a
              );
              store.setMolecule({ ...mol, atoms: updated }, true, docId);
              onClose();
            }}
          >
            <span>Add Positive Charge (+)</span>
            <span className="text-sky-600 font-bold">⊕</span>
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100 flex items-center justify-between"
            onClick={() => {
              const mol = store.getMolecule(docId);
              const updated = mol.atoms.map((a: Atom) =>
                a.id === targetAtomId ? { ...a, charge: a.charge - 1 } : a
              );
              store.setMolecule({ ...mol, atoms: updated }, true, docId);
              onClose();
            }}
          >
            <span>Add Negative Charge (−)</span>
            <span className="text-sky-600 font-bold">⊖</span>
          </button>
        </>
      )}

      {targetBondId && (
        <>
          <div className="px-3 py-1 font-bold text-slate-400 border-b border-slate-100 text-[10px]">
            Bond #{targetBondId}
          </div>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100"
            onClick={() => {
              const mol = store.getMolecule(docId);
              const updated = mol.bonds.map((b: Bond) =>
                b.id === targetBondId ? { ...b, bond_type: 'Single' as BondType } : b
              );
              store.setMolecule({ ...mol, bonds: updated }, true, docId);
              onClose();
            }}
          >
            Single Bond (单键)
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100"
            onClick={() => {
              const mol = store.getMolecule(docId);
              const updated = mol.bonds.map((b: Bond) =>
                b.id === targetBondId ? { ...b, bond_type: 'Double' as BondType } : b
              );
              store.setMolecule({ ...mol, bonds: updated }, true, docId);
              onClose();
            }}
          >
            Double Bond (双键)
          </button>
          <button
            className="w-full px-3 py-1.5 text-left hover:bg-slate-100"
            onClick={() => {
              const mol = store.getMolecule(docId);
              const updated = mol.bonds.map((b: Bond) =>
                b.id === targetBondId ? { ...b, bond_type: 'Wedge' as BondType } : b
              );
              store.setMolecule({ ...mol, bonds: updated }, true, docId);
              onClose();
            }}
          >
            Wedge Stereo (楔形键)
          </button>
        </>
      )}

      <div className="border-t border-slate-100 my-1" />
      <button
        className="w-full px-3 py-1.5 text-left hover:bg-slate-100 text-red-600"
        onClick={() => {
          if (targetAtomId) {
            store.setSelection([targetAtomId], [], [], [], [], [], docId);
            store.deleteSelected(docId);
          } else if (targetBondId) {
            store.setSelection([], [targetBondId], [], [], [], [], docId);
            store.deleteSelected(docId);
          }
          onClose();
        }}
      >
        Delete (删除)
      </button>
    </div>
  );
};
