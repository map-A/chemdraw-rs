import {
  elementsListAll,
  elementsListFavorites,
  elementsToggleFavorite,
  type ElementRecordDto,
} from '@/api';

/**
 * Authoritative IUPAC Periodic Table Element Record.
 * Data is persisted in and queried from the backend SQLite database (chemdraw-storage).
 */
export type ElementData = ElementRecordDto;

let cachedElements: ElementData[] | null = null;
const cachedElementsMap = new Map<string, ElementData>();

// Lightweight fallbacks for common elements before SQLite data arrives
const COMMON_VALENCES: Record<string, number> = {
  H: 1, He: 0, Li: 1, Be: 2, B: 3, C: 4, N: 3, O: 2, F: 1, Ne: 0,
  Na: 1, Mg: 2, Al: 3, Si: 4, P: 3, S: 2, Cl: 1, Ar: 0,
  K: 1, Ca: 2, Br: 1, I: 1,
};

const COMMON_WEIGHTS: Record<string, number> = {
  H: 1.008, He: 4.0026, Li: 6.94, Be: 9.0122, B: 10.81, C: 12.011,
  N: 14.007, O: 15.999, F: 18.998, Ne: 20.180, Na: 22.990, Mg: 24.305,
  Al: 26.982, Si: 28.085, P: 30.974, S: 32.06, Cl: 35.45, Ar: 39.948,
  K: 39.098, Ca: 40.078, Br: 79.904, I: 126.90,
};

const COMMON_MONO_MASS: Record<string, number> = {
  H: 1.007825, C: 12.000000, N: 14.003074, O: 15.994915, F: 18.998403,
  P: 30.973762, S: 31.972071, Cl: 34.968853, Br: 78.918338, I: 126.904473,
};

/**
 * Asynchronously loads all 118 elements from the authoritative SQLite database.
 * Uses an in-memory cache for instant subsequent opens.
 */
export async function getPeriodicTableElements(): Promise<ElementData[]> {
  if (cachedElements && cachedElements.length > 0) {
    return cachedElements;
  }
  try {
    const list = await elementsListAll();
    if (list && list.length > 0) {
      cachedElements = list;
      cachedElementsMap.clear();
      for (const e of list) {
        cachedElementsMap.set(e.symbol.toLowerCase(), e);
      }
      return list;
    }
  } catch {
    // Fallback if IPC or storage fails
  }
  return [];
}

/**
 * Asynchronously loads user pinned/favorite elements.
 */
export async function getFavoriteElements(): Promise<ElementData[]> {
  try {
    return await elementsListFavorites();
  } catch {
    return [];
  }
}

/**
 * Recent elements storage key
 */
const RECENT_ELEMENTS_KEY = 'chemdraw_recent_elements';
const MAX_RECENT_ELEMENTS = 8;

export function getRecentAtomicNumbers(): number[] {
  try {
    const raw = localStorage.getItem(RECENT_ELEMENTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(n => typeof n === 'number');
    }
  } catch {
    // fallback
  }
  return [];
}

export function recordRecentAtomicNumber(atomicNumber: number): number[] {
  try {
    const current = getRecentAtomicNumbers();
    const updated = [atomicNumber, ...current.filter(n => n !== atomicNumber)].slice(
      0,
      MAX_RECENT_ELEMENTS
    );
    localStorage.setItem(RECENT_ELEMENTS_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('chemdraw-recent-elements-updated'));
    return updated;
  } catch {
    return [];
  }
}

export function clearRecentAtomicNumbers(): void {
  try {
    localStorage.removeItem(RECENT_ELEMENTS_KEY);
    window.dispatchEvent(new CustomEvent('chemdraw-recent-elements-updated'));
  } catch {
    // ignore
  }
}

/**
 * Toggle favorite state in SQLite
 */
export async function toggleFavoriteElement(atomicNumber: number): Promise<boolean> {
  try {
    const res = await elementsToggleFavorite(atomicNumber);
    // Invalidate cache so is_favorite reflects current state
    if (cachedElements) {
      const target = cachedElements.find(e => e.atomic_number === atomicNumber);
      if (target) {
        target.is_favorite = res;
      }
    }
    return res;
  } catch {
    return false;
  }
}

/**
 * Get standard nominal valence for hydrogen count calculation
 */
export function getStandardValence(symbol: string): number {
  const norm = symbol.trim().toLowerCase();
  if (cachedElementsMap.has(norm)) {
    return cachedElementsMap.get(norm)!.standard_valence;
  }
  const sym = symbol.trim();
  return COMMON_VALENCES[sym] ?? 4;
}

/**
 * Get atomic weight (g/mol)
 */
export function getAtomicWeight(symbol: string): number {
  const norm = symbol.trim().toLowerCase();
  if (cachedElementsMap.has(norm)) {
    return cachedElementsMap.get(norm)!.atomic_weight;
  }
  const sym = symbol.trim();
  return COMMON_WEIGHTS[sym] ?? 12.011;
}

/**
 * Get monoisotopic mass (Da)
 */
export function getMonoisotopicMass(symbol: string): number {
  const norm = symbol.trim().toLowerCase();
  if (cachedElementsMap.has(norm)) {
    return cachedElementsMap.get(norm)!.monoisotopic_mass;
  }
  const sym = symbol.trim();
  return COMMON_MONO_MASS[sym] ?? 12.0;
}
