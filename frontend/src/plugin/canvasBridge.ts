import { moleculeStore } from '../store/moleculeStore';
import type {
  Molecule,
  Atom,
  Bond,
  ReactionArrow,
  DrawingBracket,
  TextAnnotation,
  DrawingShape,
  ElementGroup,
} from '../types/chem';
import type { ChemOp } from '../core/transaction';
import {
  smilesToMolecule,
  calculateChemStats,
  generate3dCoordinates,
  calculateStoichiometry,
  validateStructureDetailed,
  computeCadGeometry,
  type Molecule3D,
  type StoichiometryReport,
  type ChemicalWarningDetail,
  type CadGeometryMetrics,
} from '../api/chemApi';

export interface CanvasSelectionInfo {
  atoms: Atom[];
  bonds: Bond[];
  arrows: ReactionArrow[];
  brackets: DrawingBracket[];
  texts: TextAnnotation[];
  shapes: DrawingShape[];
  groups: ElementGroup[];
}

export interface BoundingBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
}

/**
 * ChemdrawCanvasBridge
 * Comprehensive typed Canvas SDK exposed to third-party and builtin plugins.
 */
export class ChemdrawCanvasBridge {
  public getMolecule(): Molecule {
    const doc = moleculeStore.activeDoc;
    return doc ? JSON.parse(JSON.stringify(doc.molecule)) : { atoms: [], bonds: [] };
  }

  public getSelection(): CanvasSelectionInfo {
    const doc = moleculeStore.activeDoc;
    if (!doc) {
      return { atoms: [], bonds: [], arrows: [], brackets: [], texts: [], shapes: [], groups: [] };
    }
    const mol = doc.molecule;
    return {
      atoms: mol.atoms.filter(a => doc.selectedAtomIds.has(a.id)),
      bonds: mol.bonds.filter(b => doc.selectedBondIds.has(b.id)),
      arrows: (mol.arrows || []).filter(a => doc.selectedArrowIds.has(a.id)),
      brackets: (mol.brackets || []).filter(b => doc.selectedBracketIds.has(b.id)),
      texts: (mol.texts || []).filter(t => doc.selectedTextIds.has(t.id)),
      shapes: (mol.shapes || []).filter(s => doc.selectedShapeIds.has(s.id)),
      groups: (mol.groups || []).filter(g =>
        (g.atom_ids || []).some(id => doc.selectedAtomIds.has(id)) ||
        (g.bond_ids || []).some(id => doc.selectedBondIds.has(id))
      ),
    };
  }

  public getBoundingBox(onlySelected = false): BoundingBox | null {
    const doc = moleculeStore.activeDoc;
    if (!doc) return null;
    const mol = doc.molecule;
    let atoms = mol.atoms;
    if (onlySelected && doc.selectedAtomIds.size > 0) {
      atoms = atoms.filter(a => doc.selectedAtomIds.has(a.id));
    }
    if (atoms.length === 0) return null;
    const xs = atoms.map(a => a.pos[0]);
    const ys = atoms.map(a => a.pos[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return {
      minX,
      minY,
      maxX,
      maxY,
      width: maxX - minX,
      height: maxY - minY,
    };
  }

  public async insertSmiles(smiles: string, center?: [number, number]): Promise<void> {
    const doc = moleculeStore.activeDoc;
    if (!doc) return;
    const targetPos = center || [-doc.pan[0] / doc.zoom + 350, -doc.pan[1] / doc.zoom + 250];
    const importedMol = await smilesToMolecule(smiles, targetPos);
    if (!importedMol || importedMol.atoms.length === 0) return;

    const maxId = doc.molecule.atoms.reduce((m, a) => Math.max(m, a.id), 0) + 1;
    const idMap = new Map<number, number>();
    const newAtoms = importedMol.atoms.map((a, i) => {
      const newId = maxId + i;
      idMap.set(a.id, newId);
      return { ...a, id: newId };
    });
    const maxBondId = doc.molecule.bonds.reduce((m, b) => Math.max(m, b.id), 0) + 1;
    const newBonds = importedMol.bonds.map((b, i) => ({
      ...b,
      id: maxBondId + i,
      source: idMap.get(b.source) ?? b.source,
      target: idMap.get(b.target) ?? b.target,
    }));

    moleculeStore.setMolecule(
      {
        ...doc.molecule,
        atoms: [...doc.molecule.atoms, ...newAtoms],
        bonds: [...doc.molecule.bonds, ...newBonds],
      },
      true
    );
    moleculeStore.setSelection(
      newAtoms.map(a => a.id),
      newBonds.map(b => b.id)
    );
  }

  public insertElements(elements: {
    atoms?: Atom[];
    bonds?: Bond[];
    texts?: TextAnnotation[];
    shapes?: DrawingShape[];
  }): void {
    const doc = moleculeStore.activeDoc;
    if (!doc) return;
    const prevMol = doc.molecule;
    const nextMol: Molecule = {
      ...prevMol,
      atoms: elements.atoms ? [...prevMol.atoms, ...elements.atoms] : prevMol.atoms,
      bonds: elements.bonds ? [...prevMol.bonds, ...elements.bonds] : prevMol.bonds,
      texts: elements.texts ? [...(prevMol.texts || []), ...elements.texts] : prevMol.texts,
      shapes: elements.shapes ? [...(prevMol.shapes || []), ...elements.shapes] : prevMol.shapes,
    };
    moleculeStore.setMolecule(nextMol, true);
  }

  public addText(textData: Partial<TextAnnotation>): TextAnnotation | undefined {
    return moleculeStore.addTextAnnotation(textData);
  }

  public addShape(shapeData: Partial<DrawingShape>): DrawingShape | undefined {
    return moleculeStore.addDrawingShape(shapeData);
  }

  public groupSelected(): void {
    moleculeStore.groupSelected();
  }

  public ungroupSelected(): void {
    moleculeStore.ungroupSelected();
  }

  public bringToFront(): void {
    moleculeStore.bringToFront();
  }

  public sendToBack(): void {
    moleculeStore.sendToBack();
  }

  public applyTransform(transform: {
    type: 'rotate' | 'scale' | 'flip' | 'align' | 'distribute';
    value?: any;
  }): void {
    switch (transform.type) {
      case 'rotate':
        moleculeStore.rotateSelected(typeof transform.value === 'number' ? transform.value : Math.PI / 2);
        break;
      case 'scale':
        moleculeStore.scaleSelected(typeof transform.value === 'number' ? transform.value : 1.2);
        break;
      case 'flip':
        moleculeStore.flipSelected(transform.value === 'horizontal' || transform.value === true);
        break;
      case 'align':
        moleculeStore.alignSelected(transform.value || 'left');
        break;
      case 'distribute':
        moleculeStore.distributeSelected(transform.value || 'horizontal');
        break;
    }
  }

  public async cleanUp(): Promise<void> {
    await moleculeStore.cleanUp();
  }

  public async calculateProperties() {
    const doc = moleculeStore.activeDoc;
    if (!doc) return null;
    const atoms = Array.from(doc.selectedAtomIds);
    const bonds = Array.from(doc.selectedBondIds);
    return await calculateChemStats(doc.molecule, atoms, bonds);
  }

  public async generate3D(): Promise<Molecule3D | null> {
    const doc = moleculeStore.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) return null;
    return await generate3dCoordinates(doc.molecule);
  }

  public async calculateStoichiometry(limitingScaleMg?: number, isolatedMg?: number): Promise<StoichiometryReport | null> {
    const doc = moleculeStore.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) return null;
    return await calculateStoichiometry(doc.molecule, limitingScaleMg, isolatedMg);
  }

  public async validateStructure(): Promise<ChemicalWarningDetail[]> {
    const doc = moleculeStore.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) return [];
    return await validateStructureDetailed(doc.molecule);
  }

  public async getCadGeometry(): Promise<CadGeometryMetrics | null> {
    const doc = moleculeStore.activeDoc;
    if (!doc || doc.molecule.atoms.length === 0) return null;
    const selAtoms = Array.from(doc.selectedAtomIds);
    return await computeCadGeometry(doc.molecule, selAtoms.length > 0 ? selAtoms : undefined);
  }

  public async fitToScreen(): Promise<void> {
    await moleculeStore.fitToScreen();
  }

  public executeTransaction(op: ChemOp): void {
    moleculeStore.applyTransaction(op);
  }

  public on(event: string, callback: (...args: any[]) => void): () => void {
    const handler = (e: any) => callback(e.detail);
    window.addEventListener(event, handler);
    return () => window.removeEventListener(event, handler);
  }

  public emit(event: string, payload?: any): void {
    window.dispatchEvent(new CustomEvent(event, { detail: payload }));
  }
}

export const chemCanvasBridge = new ChemdrawCanvasBridge();

// Expose globally to window for dynamic external and sandboxed plugins
if (typeof window !== 'undefined') {
  (window as any).chemCanvasAPI = chemCanvasBridge;
  (window as any).chemdrawCanvasBridge = chemCanvasBridge;
}
