import type { Molecule } from '../../types/chem';
import { documentStore } from '../../store/documentStore';

export interface PrimitiveGeneratorContext {
  center: [number, number];
  rotationAngle: number;
  scale: number;
}

export type PrimitiveGenerator = (ctx: PrimitiveGeneratorContext) => Molecule | Promise<Molecule>;

export interface RegisteredPrimitive {
  id: string;
  name: string;
  category?: string;
  generate: PrimitiveGenerator;
  renderGhost?: (
    ctx: CanvasRenderingContext2D,
    center: [number, number],
    rotationAngle: number,
    scale: number
  ) => void;
}

/**
 * Universal Primitive & Stamp Registry.
 * Decouples canvas stamp/rotation behavior from specific plugins.
 * Any plugin can register rotatable primitives into this registry.
 */
class PrimitiveRegistry {
  private primitives = new Map<string, RegisteredPrimitive>();
  private listeners = new Set<() => void>();

  public registerPrimitive(primitive: RegisteredPrimitive): void {
    this.primitives.set(primitive.id, primitive);
    this.notify();
  }

  public unregisterPrimitive(id: string): void {
    if (this.primitives.delete(id)) {
      this.notify();
    }
  }

  public has(id: string): boolean {
    return this.primitives.has(id);
  }

  public get(id: string): RegisteredPrimitive | undefined {
    return this.primitives.get(id);
  }

  public getAll(): RegisteredPrimitive[] {
    return Array.from(this.primitives.values());
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const l of this.listeners) {
      l();
    }
  }

  /**
   * Universal placement execution: generates molecule topology at (cx, cy)
   * rotated by rotationAngle, scaled by scale, and stamps it into the active document.
   */
  public async placePrimitive(
    primitiveId: string,
    center: [number, number],
    rotationAngle = 0,
    scale = 1.0
  ): Promise<boolean> {
    const prim = this.primitives.get(primitiveId);
    if (!prim) return false;

    const mol = await prim.generate({ center, rotationAngle, scale });
    if (!mol) return false;

    await documentStore.stampMolecule(mol, center, prim.name, rotationAngle, scale);
    return true;
  }
}

declare global {
  interface Window {
    __CHEMDRAW_PRIMITIVE_REGISTRY__?: PrimitiveRegistry;
  }
}

export const primitiveRegistry = new PrimitiveRegistry();

if (typeof window !== 'undefined') {
  window.__CHEMDRAW_PRIMITIVE_REGISTRY__ = primitiveRegistry;
}
