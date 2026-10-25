/**
 * Dynamic reusable Float32Array buffer pool to eliminate per-frame GC allocations
 * when uploading geometry instances to WebGPU / Wasm.
 */
export class GpuBufferPool {
  private atomBuffer: Float32Array;
  private bondBuffer: Float32Array;

  // Stride constants:
  // Atom: 8 floats = [x, y, radius, flags, r, g, b, a]
  // Bond: 12 floats = [p1.x, p1.y, p2.x, p2.y, width, bond_type, flags, _pad, r, g, b, a]
  static readonly ATOM_STRIDE = 8;
  static readonly BOND_STRIDE = 12;

  constructor(initialAtomCapacity = 512, initialBondCapacity = 512) {
    this.atomBuffer = new Float32Array(initialAtomCapacity * GpuBufferPool.ATOM_STRIDE);
    this.bondBuffer = new Float32Array(initialBondCapacity * GpuBufferPool.BOND_STRIDE);
  }

  /**
   * Acquire a Float32Array slice sized for `atomCount` atoms.
   */
  acquireAtomBuffer(atomCount: number): Float32Array {
    const requiredLength = atomCount * GpuBufferPool.ATOM_STRIDE;
    if (this.atomBuffer.length < requiredLength) {
      const nextCap = Math.max(requiredLength, Math.floor(this.atomBuffer.length * 1.5));
      this.atomBuffer = new Float32Array(nextCap);
    }
    return this.atomBuffer.subarray(0, requiredLength);
  }

  /**
   * Acquire a Float32Array slice sized for `bondCount` bonds.
   */
  acquireBondBuffer(bondCount: number): Float32Array {
    const requiredLength = bondCount * GpuBufferPool.BOND_STRIDE;
    if (this.bondBuffer.length < requiredLength) {
      const nextCap = Math.max(requiredLength, Math.floor(this.bondBuffer.length * 1.5));
      this.bondBuffer = new Float32Array(nextCap);
    }
    return this.bondBuffer.subarray(0, requiredLength);
  }
}

export const sharedGpuBufferPool = new GpuBufferPool();
